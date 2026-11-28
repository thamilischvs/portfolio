import { useEffect, useRef, useState } from 'react';
import { DEFAULT_ERA, ERAS, type EraId } from '../data/portfolio';
import { getCurrentEra, getEraTheme, setCurrentEra, subscribeEra } from '../lib/era';

const ERA_PHENOMENON: Record<EraId, string> = {
  red: 'SUPERNOVA · POEIRA SOLAR',
  ttpd: 'ECLIPSE LUNAR · MANUSCRITO',
  midnights: 'CONSTELAÇÕES · METEOROS',
};

export default function ObservatoryPlate() {
  const [eraId, setEraId] = useState<EraId>(DEFAULT_ERA);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setEraId(getCurrentEra());
    return subscribeEra(setEraId);
  }, []);

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!stage || !svg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = nx * 12;
    const rotateX = -ny * 12;
    const shiftX = nx * 8;
    const shiftY = ny * 8;

    svg.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  const activeEra = getEraTheme(eraId);

  return (
    <aside className="plate plate--marked observatory-card" aria-label="Observatório de Eras">
      <div className="observatory-top">
        <span>{ERA_PHENOMENON[eraId]}</span>
        <span>{activeEra.coordinates}</span>
      </div>

      <div
        ref={stageRef}
        className="astrolabe-stage"
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        <svg
          ref={svgRef}
          className="astrolabe-svg"
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Outer Meridian Circle */}
          <circle cx="160" cy="160" r="142" stroke="var(--rule-strong)" strokeWidth="0.9" />

          {/* Rotating Degree Ring */}
          <g className="orbit-slow-cw">
            <circle
              cx="160"
              cy="160"
              r="128"
              stroke="var(--rule)"
              strokeWidth="0.8"
              strokeDasharray={eraId === 'ttpd' ? '1 5' : '3 7'}
            />
            {Array.from({ length: 24 }).map((_, index) => {
              const angle = (index * 15 * Math.PI) / 180;
              const inner = index % 6 === 0 ? 119 : 124;
              const outer = 132;
              return (
                <line
                  key={index}
                  x1={160 + Math.cos(angle) * inner}
                  y1={160 + Math.sin(angle) * inner}
                  x2={160 + Math.cos(angle) * outer}
                  y2={160 + Math.sin(angle) * outer}
                  stroke={index === 1 ? 'var(--accent)' : 'var(--rule-strong)'}
                  strokeWidth={index % 6 === 0 ? '1.2' : '0.7'}
                />
              );
            })}
            {/* Orbital Star Marker */}
            <circle cx="284" cy="189" r="3.5" fill="var(--accent)" />
          </g>

          {/* ERA-SPECIFIC CELESTIAL GEOMETRY */}
          {eraId === 'red' && (
            <g className="orbit-slow-ccw">
              {/* Supernova solar corona rays + double inclined orbit */}
              <circle
                cx="160"
                cy="160"
                r="74"
                stroke="var(--accent)"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <ellipse
                cx="160"
                cy="160"
                rx="112"
                ry="54"
                transform="rotate(-24 160 160)"
                stroke="var(--accent-border)"
                strokeWidth="1"
              />
              <ellipse
                cx="160"
                cy="160"
                rx="106"
                ry="44"
                transform="rotate(34 160 160)"
                stroke="var(--rule-strong)"
                strokeWidth="0.7"
                strokeDasharray="4 6"
              />
              <circle cx="256" cy="116" r="3.2" fill="var(--accent-2)" />
              <circle cx="72" cy="198" r="2.4" fill="var(--accent)" />
            </g>
          )}

          {eraId === 'ttpd' && (
            <g className="orbit-slow-ccw">
              {/* Lunar Eclipse overlapping archival plates */}
              <circle
                cx="148"
                cy="160"
                r="82"
                stroke="var(--rule-strong)"
                strokeWidth="0.9"
              />
              <circle
                cx="172"
                cy="160"
                r="82"
                stroke="var(--accent-border)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle
                cx="160"
                cy="160"
                r="102"
                stroke="var(--rule)"
                strokeWidth="0.7"
              />
              {/* Eclipse nodes */}
              <circle cx="160" cy="79" r="3" fill="var(--accent)" />
              <circle cx="160" cy="241" r="2.5" fill="var(--accent-2)" />
            </g>
          )}

          {eraId === 'midnights' && (
            <g className="orbit-slow-ccw">
              {/* Midnight Constellation Chart & 4-point star flares */}
              <circle cx="160" cy="160" r="96" stroke="var(--rule)" strokeWidth="0.75" />
              <polyline
                points="88,124 134,82 212,98 242,166 198,232 114,220 88,124"
                stroke="var(--accent-border)"
                strokeWidth="0.9"
                fill="none"
              />
              {[
                [88, 124],
                [134, 82],
                [212, 98],
                [242, 166],
                [198, 232],
                [114, 220],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={idx % 2 === 0 ? 3 : 2.2}
                  fill={idx % 2 === 0 ? 'var(--accent)' : 'var(--accent-2)'}
                />
              ))}
              {/* 4-point Polaris flare */}
              <path
                d="M212 88 L212 108 M202 98 L222 98"
                stroke="var(--ink-primary)"
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />
            </g>
          )}

          {/* Precision Crosshair Axes */}
          <line x1="160" y1="8" x2="160" y2="34" stroke="var(--rule-strong)" strokeWidth="0.8" />
          <line x1="160" y1="286" x2="160" y2="312" stroke="var(--rule-strong)" strokeWidth="0.8" />
          <line x1="8" y1="160" x2="34" y2="160" stroke="var(--rule-strong)" strokeWidth="0.8" />
          <line x1="286" y1="160" x2="312" y2="160" stroke="var(--rule-strong)" strokeWidth="0.8" />

          {/* Subtle 13 deg astronomical inscription */}
          <text
            x="284"
            y="148"
            fill="var(--accent)"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1"
          >
            13°
          </text>
        </svg>

        <div className="astrolabe-center">
          <div className="astrolabe-era-roman">ERA {activeEra.roman}</div>
          <div className="astrolabe-era-name">{activeEra.name}</div>
          <div className="astrolabe-era-sub">{activeEra.celestialLabel}</div>
        </div>
      </div>

      <p className="observatory-quote">“{activeEra.colophon}”</p>

      <div className="observatory-era-list" role="group" aria-label="Alternar atmosfera de Era">
        {ERAS.map((era) => {
          const isActive = era.id === activeEra.id;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => setCurrentEra(era.id)}
              className={`observatory-era-tab ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
            >
              <span className="obs-tab-roman">{era.roman}.</span>
              <span className="obs-tab-name">{era.name}</span>
              <span className="obs-tab-mode">{era.mode === 'light' ? 'Claro' : 'Escuro'}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
