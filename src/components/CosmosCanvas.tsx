import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { EraId } from '../data/portfolio';
import { getCurrentEra, getEraTheme, subscribeEra } from '../lib/era';

const NEBULA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const NEBULA_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec3 uBg;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uIntensity;
  uniform float uIsLight;
  uniform float uRedWeight;
  uniform float uTtpdWeight;
  uniform float uMidnightsWeight;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 drift = vec2(uTime * 0.018, -uTime * 0.011);
    vec2 parallax = (uMouse - 0.5) * 0.14;

    float q = fbm(p * 1.45 + drift + parallax);
    float r = fbm(p * 2.15 + vec2(q * 1.35, -q * 0.9) - drift * 0.7);
    float cloud = smoothstep(0.22, 0.88, r);

    // Off-center celestial focal glow (supernova core in Red / zenith in Midnights)
    float coreDist = length(p - vec2(0.32 * aspect * 0.45, 0.16) + parallax * 0.5);
    float coreGlow = exp(-coreDist * coreDist * mix(2.2, 1.65, uRedWeight));

    float lowerDist = length(p - vec2(-0.34 * aspect * 0.45, -0.28) - parallax * 0.35);
    float lowerGlow = exp(-lowerDist * lowerDist * 1.9);

    // Subtle Red supernova solar-corona pulse
    float redPulse = (0.9 + 0.1 * sin(uTime * 0.8)) * uRedWeight;

    // Subtle TTPD lunar eclipse ring halo on archival parchment (avoid pow on negative values in GLSL)
    float eclipseDist = length(p - vec2(0.28 * aspect * 0.4, 0.14) + parallax * 0.3);
    float eclipseDelta = (eclipseDist - 0.34) * 9.0;
    float eclipseRing = exp(-(eclipseDelta * eclipseDelta)) * 0.24 * uTtpdWeight;

    // Subtle Midnights deep-zenith band
    float milkyAxis = (p.y + p.x * 0.38 - 0.05) * 2.8;
    float milkyBand = exp(-(milkyAxis * milkyAxis)) * cloud * 0.45 * uMidnightsWeight;

    vec3 nebula = mix(uColorC, uColorA, cloud);
    nebula = mix(nebula, uColorB, clamp(coreGlow * (0.78 + 0.18 * redPulse) + q * 0.28, 0.0, 1.0));

    float mixFactor = clamp(
      (cloud * 0.52 + coreGlow * 0.52 + lowerGlow * 0.24 + milkyBand + eclipseRing) * uIntensity,
      0.0,
      0.9
    );
    vec3 col = mix(uBg, nebula, mixFactor);

    // Astronomical vignette
    float vig = 1.0 - dot(p * 0.62, p * 0.62);
    float vigStrength = mix(0.34, 0.07, uIsLight);
    col = mix(col * (1.0 - vigStrength), col, clamp(vig, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

const STAR_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aAccentMix;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vAccentMix;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.56 + 0.44 * sin(uTime * 1.55 + aPhase);
    vAlpha = twinkle;
    vAccentMix = aAccentMix;

    float sizeAtten = aSize * uPixelRatio * (185.0 / max(-mvPosition.z, 10.0));
    gl_PointSize = clamp(sizeAtten, 1.2, 11.5);
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform vec3 uStarCore;
  uniform vec3 uStarAccent;
  uniform float uIsLight;

  varying float vAlpha;
  varying float vAccentMix;

  void main() {
    vec2 center = gl_PointCoord - 0.5;
    float d = length(center);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.04, d);
    float halo = pow(max(core, 0.0001), mix(2.2, 1.6, uIsLight));
    vec3 color = mix(uStarCore, uStarAccent, vAccentMix);
    float opacity = halo * vAlpha * mix(0.88, 0.42, uIsLight);

    gl_FragColor = vec4(color, opacity);
  }
`;

interface Meteor {
  line: THREE.Line;
  material: THREE.LineBasicMaterial;
  origin: THREE.Vector3;
  velocity: THREE.Vector3;
  length: number;
  life: number;
  maxLife: number;
  active: boolean;
}

export default function CosmosCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const initialEra = getCurrentEra();
    const initialTheme = getEraTheme(initialEra);

    const eraWeights = {
      red: initialEra === 'red' ? 1 : 0,
      ttpd: initialEra === 'ttpd' ? 1 : 0,
      midnights: initialEra === 'midnights' ? 1 : 0,
      targetRed: initialEra === 'red' ? 1 : 0,
      targetTtpd: initialEra === 'ttpd' ? 1 : 0,
      targetMidnights: initialEra === 'midnights' ? 1 : 0,
    };

    const targetColors = {
      bg: new THREE.Color(initialTheme.webgl.bg),
      nebulaA: new THREE.Color(initialTheme.webgl.nebulaA),
      nebulaB: new THREE.Color(initialTheme.webgl.nebulaB),
      nebulaC: new THREE.Color(initialTheme.webgl.nebulaC),
      starCore: new THREE.Color(initialTheme.webgl.starCore),
      starAccent: new THREE.Color(initialTheme.webgl.starAccent),
      ringColor: new THREE.Color(initialTheme.webgl.ringColor),
      intensity: initialTheme.webgl.nebulaIntensity,
      isLight: initialTheme.webgl.isLight ? 1 : 0,
    };

    const nebulaUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uBg: { value: targetColors.bg.clone() },
      uColorA: { value: targetColors.nebulaA.clone() },
      uColorB: { value: targetColors.nebulaB.clone() },
      uColorC: { value: targetColors.nebulaC.clone() },
      uIntensity: { value: targetColors.intensity },
      uIsLight: { value: targetColors.isLight },
      uRedWeight: { value: eraWeights.red },
      uTtpdWeight: { value: eraWeights.ttpd },
      uMidnightsWeight: { value: eraWeights.midnights },
    };

    const nebulaGeo = new THREE.PlaneGeometry(2, 2);
    const nebulaMat = new THREE.ShaderMaterial({
      vertexShader: NEBULA_VERTEX,
      fragmentShader: NEBULA_FRAGMENT,
      uniforms: nebulaUniforms,
      depthWrite: false,
      depthTest: false,
    });
    bgScene.add(new THREE.Mesh(nebulaGeo, nebulaMat));

    const spaceScene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      400
    );
    camera.position.set(0, 0, 68);

    // ------------------------------------------------------------------
    // 1. Shared Deep 3D Starfield
    // ------------------------------------------------------------------
    const starCount = window.innerWidth < 768 ? 750 : 1400;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starPhases = new Float32Array(starCount);
    const starAccentMix = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const radius = 38 + Math.random() * 140;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      starPositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 140 - 25;

      starSizes[i] = Math.random() > 0.9 ? 2.4 + Math.random() * 2.1 : 0.9 + Math.random() * 1.4;
      starPhases[i] = Math.random() * Math.PI * 2;
      starAccentMix[i] = Math.random() > 0.62 ? 0.85 : 0.15;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));
    starGeo.setAttribute('aAccentMix', new THREE.BufferAttribute(starAccentMix, 1));

    const starUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uStarCore: { value: targetColors.starCore.clone() },
      uStarAccent: { value: targetColors.starAccent.clone() },
      uIsLight: { value: targetColors.isLight },
    };

    const starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX,
      fragmentShader: STAR_FRAGMENT,
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    spaceScene.add(starField);

    // ------------------------------------------------------------------
    // 2. Shared Tilted Orbital Dust Ring
    // ------------------------------------------------------------------
    const ringCount = 340;
    const ringPositions = new Float32Array(ringCount * 3);
    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
      const radius = 34 + (Math.random() - 0.5) * 3.4;
      ringPositions[i * 3] = Math.cos(angle) * radius;
      ringPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.2;
      ringPositions[i * 3 + 2] = Math.sin(angle) * radius;
    }

    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));
    const ringMat = new THREE.PointsMaterial({
      color: targetColors.ringColor.clone(),
      size: 0.42,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    const orbitalRing = new THREE.Points(ringGeo, ringMat);
    orbitalRing.position.set(16, 4, -18);
    orbitalRing.rotation.x = Math.PI * 0.36;
    orbitalRing.rotation.z = -0.26;
    spaceScene.add(orbitalRing);

    // ------------------------------------------------------------------
    // 3. ERA I (RED) — Supernova Solar Embers (Warm Rising Gold-Crimson Dust)
    // ------------------------------------------------------------------
    const emberCount = 190;
    const emberPositions = new Float32Array(emberCount * 3);
    const emberSpeeds = new Float32Array(emberCount);

    for (let i = 0; i < emberCount; i++) {
      emberPositions[i * 3] = (Math.random() - 0.5) * 110;
      emberPositions[i * 3 + 1] = (Math.random() - 0.5) * 75;
      emberPositions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 8;
      emberSpeeds[i] = 0.03 + Math.random() * 0.055;
    }

    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
    const emberMat = new THREE.PointsMaterial({
      color: new THREE.Color('#eba663'),
      size: 0.62,
      transparent: true,
      opacity: eraWeights.red * 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const redEmbers = new THREE.Points(emberGeo, emberMat);
    spaceScene.add(redEmbers);

    // ------------------------------------------------------------------
    // 4. ERA II (TTPD) — Archival Celestial Engraving Meridian Rings
    // ------------------------------------------------------------------
    const ttpdGroup = new THREE.Group();
    const ttpdLineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#6f5a4d'),
      transparent: true,
      opacity: eraWeights.ttpd * 0.22,
      depthWrite: false,
    });

    const createCircleGeo = (radius: number, segments = 96) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };

    const meridianGeoA = createCircleGeo(28);
    const meridianGeoB = createCircleGeo(36);
    const meridianGeoC = createCircleGeo(20);

    const ringA = new THREE.LineLoop(meridianGeoA, ttpdLineMat);
    ringA.rotation.set(0.55, 0.35, 0);
    const ringB = new THREE.LineLoop(meridianGeoB, ttpdLineMat);
    ringB.rotation.set(-0.42, 0.8, 0.2);
    const ringC = new THREE.LineLoop(meridianGeoC, ttpdLineMat);
    ringC.rotation.set(0.15, -0.5, 0.4);

    ttpdGroup.add(ringA, ringB, ringC);
    ttpdGroup.position.set(16, 4, -18);
    spaceScene.add(ttpdGroup);

    // ------------------------------------------------------------------
    // 5. ERA III (MIDNIGHTS) — Constellation Threads + 3D Shooting Stars
    // ------------------------------------------------------------------
    const constellationNodes: THREE.Vector3[] = [];
    for (let i = 0; i < 36; i++) {
      constellationNodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 95,
          (Math.random() - 0.5) * 60,
          (Math.random() - 0.5) * 36 - 16
        )
      );
    }

    const lineCoords: number[] = [];
    for (let i = 0; i < constellationNodes.length; i++) {
      for (let j = i + 1; j < constellationNodes.length; j++) {
        const d = constellationNodes[i].distanceTo(constellationNodes[j]);
        if (d < 23) {
          lineCoords.push(
            constellationNodes[i].x,
            constellationNodes[i].y,
            constellationNodes[i].z,
            constellationNodes[j].x,
            constellationNodes[j].y,
            constellationNodes[j].z
          );
        }
      }
    }

    const constellationGeo = new THREE.BufferGeometry();
    constellationGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(lineCoords, 3)
    );
    const constellationMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#97a8f8'),
      transparent: true,
      opacity: eraWeights.midnights * 0.24,
      depthWrite: false,
    });
    const constellationLines = new THREE.LineSegments(constellationGeo, constellationMat);
    spaceScene.add(constellationLines);

    // 3D Shooting Stars Pool (active in Midnights)
    const meteors: Meteor[] = [];
    const meteorPoolCount = 3;
    for (let i = 0; i < meteorPoolCount; i++) {
      const mGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(),
        new THREE.Vector3(),
      ]);
      const mMat = new THREE.LineBasicMaterial({
        color: new THREE.Color('#e2e8ff'),
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mLine = new THREE.Line(mGeo, mMat);
      spaceScene.add(mLine);
      meteors.push({
        line: mLine,
        material: mMat,
        origin: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        length: 9,
        life: 0,
        maxLife: 1.2,
        active: false,
      });
    }

    const spawnMeteor = (m: Meteor) => {
      m.origin.set(18 + Math.random() * 44, 14 + Math.random() * 24, -12 - Math.random() * 22);
      const speed = 42 + Math.random() * 18;
      m.velocity.set(-speed, -speed * (0.45 + Math.random() * 0.25), 0);
      m.length = 7 + Math.random() * 6;
      m.life = 0;
      m.maxLife = 0.85 + Math.random() * 0.55;
      m.active = true;
    };

    // Mouse & Scroll tracking
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let scrollProgress = 0;

    const handleMouseMove = (event: MouseEvent) => {
      pointer.targetX = event.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = 1 - event.clientY / Math.max(window.innerHeight, 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      nebulaUniforms.uResolution.value.set(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    const applyEraTarget = (eraId: EraId) => {
      const theme = getEraTheme(eraId);
      targetColors.bg.set(theme.webgl.bg);
      targetColors.nebulaA.set(theme.webgl.nebulaA);
      targetColors.nebulaB.set(theme.webgl.nebulaB);
      targetColors.nebulaC.set(theme.webgl.nebulaC);
      targetColors.starCore.set(theme.webgl.starCore);
      targetColors.starAccent.set(theme.webgl.starAccent);
      targetColors.ringColor.set(theme.webgl.ringColor);
      targetColors.intensity = theme.webgl.nebulaIntensity;
      targetColors.isLight = theme.webgl.isLight ? 1 : 0;

      eraWeights.targetRed = eraId === 'red' ? 1 : 0;
      eraWeights.targetTtpd = eraId === 'ttpd' ? 1 : 0;
      eraWeights.targetMidnights = eraId === 'midnights' ? 1 : 0;
    };

    const unsubscribe = subscribeEra(applyEraTarget);

    renderer.autoClear = false;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const lerpAlpha = 0.048;

      // Smooth Era color & phenomenon weights morphing
      eraWeights.red += (eraWeights.targetRed - eraWeights.red) * lerpAlpha;
      eraWeights.ttpd += (eraWeights.targetTtpd - eraWeights.ttpd) * lerpAlpha;
      eraWeights.midnights += (eraWeights.targetMidnights - eraWeights.midnights) * lerpAlpha;

      nebulaUniforms.uBg.value.lerp(targetColors.bg, lerpAlpha);
      nebulaUniforms.uColorA.value.lerp(targetColors.nebulaA, lerpAlpha);
      nebulaUniforms.uColorB.value.lerp(targetColors.nebulaB, lerpAlpha);
      nebulaUniforms.uColorC.value.lerp(targetColors.nebulaC, lerpAlpha);
      nebulaUniforms.uIntensity.value +=
        (targetColors.intensity - nebulaUniforms.uIntensity.value) * lerpAlpha;
      nebulaUniforms.uIsLight.value +=
        (targetColors.isLight - nebulaUniforms.uIsLight.value) * lerpAlpha;
      nebulaUniforms.uRedWeight.value = eraWeights.red;
      nebulaUniforms.uTtpdWeight.value = eraWeights.ttpd;
      nebulaUniforms.uMidnightsWeight.value = eraWeights.midnights;

      starUniforms.uStarCore.value.lerp(targetColors.starCore, lerpAlpha);
      starUniforms.uStarAccent.value.lerp(targetColors.starAccent, lerpAlpha);
      starUniforms.uIsLight.value = nebulaUniforms.uIsLight.value;

      ringMat.color.lerp(targetColors.ringColor, lerpAlpha);
      ringMat.opacity = THREE.MathUtils.lerp(
        ringMat.opacity,
        targetColors.isLight > 0.5 ? 0.16 : 0.34,
        lerpAlpha
      );

      // Era-specific layer opacities
      emberMat.opacity = eraWeights.red * 0.5;
      ttpdLineMat.opacity = eraWeights.ttpd * 0.24;
      constellationMat.opacity = eraWeights.midnights * 0.24;

      // Smooth pointer parallax
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      nebulaUniforms.uMouse.value.set(pointer.x, pointer.y);

      if (!prefersReducedMotion) {
        nebulaUniforms.uTime.value = elapsed;
        starUniforms.uTime.value = elapsed;

        starField.rotation.y = elapsed * 0.012 + (pointer.x - 0.5) * 0.14;
        starField.rotation.x = scrollProgress * 0.24 + (pointer.y - 0.5) * 0.09;

        orbitalRing.rotation.y = -elapsed * 0.038;
        orbitalRing.position.y = 4 + scrollProgress * 14;

        // Animate Red solar embers rising gently
        if (eraWeights.red > 0.02) {
          const posAttr = emberGeo.getAttribute('position') as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i < emberCount; i++) {
            arr[i * 3 + 1] += emberSpeeds[i];
            arr[i * 3] += Math.sin(elapsed * 0.6 + i) * 0.012;
            if (arr[i * 3 + 1] > 40) {
              arr[i * 3 + 1] = -40;
              arr[i * 3] = (Math.random() - 0.5) * 110;
            }
          }
          posAttr.needsUpdate = true;
        }

        // Animate TTPD archival meridian engraving rings
        if (eraWeights.ttpd > 0.02) {
          ttpdGroup.rotation.y = elapsed * 0.035 + (pointer.x - 0.5) * 0.2;
          ttpdGroup.rotation.x = scrollProgress * 0.3 + (pointer.y - 0.5) * 0.12;
          ttpdGroup.position.y = 4 + scrollProgress * 10;
        }

        // Animate Midnights constellations & shooting stars
        if (eraWeights.midnights > 0.02) {
          constellationLines.rotation.y = elapsed * 0.01 + (pointer.x - 0.5) * 0.12;
          constellationLines.rotation.x = scrollProgress * 0.18 + (pointer.y - 0.5) * 0.08;

          for (const m of meteors) {
            if (!m.active) {
              if (Math.random() < 0.009) {
                spawnMeteor(m);
              }
              m.material.opacity = 0;
              continue;
            }

            m.life += delta;
            if (m.life >= m.maxLife) {
              m.active = false;
              m.material.opacity = 0;
              continue;
            }

            const progress = m.life / m.maxLife;
            const head = m.origin.clone().addScaledVector(m.velocity, m.life);
            const dir = m.velocity.clone().normalize();
            const tail = head.clone().addScaledVector(dir, -m.length);

            const posAttr = m.line.geometry.getAttribute('position') as THREE.BufferAttribute;
            posAttr.setXYZ(0, head.x, head.y, head.z);
            posAttr.setXYZ(1, tail.x, tail.y, tail.z);
            posAttr.needsUpdate = true;

            const fade = Math.sin(progress * Math.PI);
            m.material.opacity = fade * 0.78 * eraWeights.midnights;
          }
        } else {
          for (const m of meteors) {
            m.material.opacity = 0;
          }
        }
      }

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(spaceScene, camera);

      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      unsubscribe();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      nebulaGeo.dispose();
      nebulaMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      meridianGeoA.dispose();
      meridianGeoB.dispose();
      meridianGeoC.dispose();
      ttpdLineMat.dispose();
      constellationGeo.dispose();
      constellationMat.dispose();
      for (const m of meteors) {
        m.line.geometry.dispose();
        m.material.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="cosmos-canvas-wrap" aria-hidden="true" />;
}
