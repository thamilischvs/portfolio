import React, { useState, useEffect, useRef } from 'react';

const THEMES = {
  midnights: {
    id: 'midnights',
    name: 'Midnights',
    subtitle: 'Cosmic Indigo & Lavender Haze (Escuro)',
    primary: '#a855f7',
    secondary: '#ec4899',
    tertiary: '#6366f1',
    particleColor: '168, 85, 247',
    isLight: false,
    quote: '"Meet me at midnight" — transformando café e Python em soluções.',
    eraYear: 'v19.89 // 13',
  },
  ttpd: {
    id: 'ttpd',
    name: '☀️ TTPD (White)',
    subtitle: 'Alabaster Pearl & Poetic Violet (Tema Claro)',
    primary: '#7c3aed',
    secondary: '#db2777',
    tertiary: '#b45309',
    particleColor: '124, 58, 237',
    isLight: true,
    quote: '"All\'s fair in love and poetry... and clean code." — Era Clara.',
    eraYear: 'v20.24 // TTPD',
  },
  reputation: {
    id: 'reputation',
    name: 'Reputation',
    subtitle: 'Cyber Emerald & Obsidian (Escuro)',
    primary: '#10b981',
    secondary: '#06b6d4',
    tertiary: '#3b82f6',
    particleColor: '16, 185, 129',
    isLight: false,
    quote: '"Are you ready for it?" — Automação, Sistemas e Performance.',
    eraYear: 'v20.26 // REP',
  },
  lover: {
    id: 'lover',
    name: 'Lover Glow',
    subtitle: 'Sunset Rose & Golden Hour (Escuro)',
    primary: '#f43f5e',
    secondary: '#f59e0b',
    tertiary: '#ec4899',
    particleColor: '244, 63, 94',
    isLight: false,
    quote: '"Daylight" — Clareza nos processos e criatividade no código.',
    eraYear: 'v13.00 // GLOW',
  },
};

function StarfieldCanvas({ particleRGB }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, active: false, radius: 150 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const starCount = Math.min(220, Math.floor((width * height) / 6500));
    const stars = Array.from({ length: starCount }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        size: depth * 1.9 + 0.4,
        speedX: (depth * 0.35 + 0.06) * -1,
        speedY: depth * 0.15 + 0.02,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
        isCrossStar: depth > 0.84,
      };
    });

    const count = Math.min(60, Math.floor((width * height) / 22000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.8 + 0.8,
    }));

    const shootingStars = [];
    const spawnShootingStar = (customX, customY) => {
      const startX = customX ?? Math.random() * width * 1.2;
      const startY = customY ?? Math.random() * (height * 0.45);
      const angle = Math.PI / 4 + (Math.random() * 0.2 - 0.1);
      const speed = Math.random() * 9 + 10;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: -Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: Math.random() * 110 + 70,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.008,
        size: Math.random() * 1.6 + 1.2,
      });
    };

    spawnShootingStar();

    const handleClick = (e) => {
      spawnShootingStar(e.clientX + 120, Math.max(20, e.clientY - 120));
    };
    window.addEventListener('click', handleClick);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const parallaxX = (mouse.x - width / 2) * 0.015;
      const parallaxY = (mouse.y - height / 2) * 0.015;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.speedX;
        s.y += s.speedY;
        s.twinklePhase += s.twinkleSpeed;

        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        if (s.y > height + 10) s.y = -10;

        const drawX = s.x + parallaxX * s.depth;
        const drawY = s.y + parallaxY * s.depth;
        const alpha = 0.25 + ((Math.sin(s.twinklePhase) + 1) / 2) * 0.7;

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.size, 0, Math.PI * 2);
        ctx.fillStyle =
          s.depth > 0.65
            ? `rgba(255, 255, 255, ${alpha})`
            : `rgba(${particleRGB}, ${alpha * 0.85})`;
        ctx.fill();

        if (s.isCrossStar && alpha > 0.65) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.45})`;
          ctx.lineWidth = 0.7;
          const flare = s.size * 3.2;
          ctx.beginPath();
          ctx.moveTo(drawX - flare, drawY);
          ctx.lineTo(drawX + flare, drawY);
          ctx.moveTo(drawX, drawY - flare);
          ctx.lineTo(drawX, drawY + flare);
          ctx.stroke();
        }
      }

      if (Math.random() < 0.022 && shootingStars.length < 4) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.alpha -= st.decay;

        if (st.alpha <= 0 || st.x < -200 || st.y > height + 200) {
          shootingStars.splice(i, 1);
          continue;
        }

        const tailX = st.x - (st.vx / Math.hypot(st.vx, st.vy)) * st.length;
        const tailY = st.y - (st.vy / Math.hypot(st.vx, st.vy)) * st.length;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${st.alpha})`);
        grad.addColorStop(0.3, `rgba(${particleRGB}, ${st.alpha * 0.8})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = st.size;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(st.x, st.y, st.size * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${st.alpha})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleRGB}, 0.6)`;
        ctx.fill();

        if (mouse.active) {
          const dxMouse = mouse.x - p.x;
          const dyMouse = mouse.y - p.y;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
          if (distMouse < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${particleRGB}, ${1 - distMouse / mouse.radius})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${particleRGB}, ${(1 - dist / 110) * 0.2})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [particleRGB]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-95 no-print"
    />
  );
}

function InteractiveCard({ children, className = '', tilt = true }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);

    if (tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (tilt) {
      el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)`;
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card rounded-3xl ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function useTypewriter(words, speed = 75, pause = 1800) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? speed / 2.2 : speed
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words, speed, pause]);

  return words[index].substring(0, subIndex);
}

export default function App() {
  const [themeKey, setThemeKey] = useState('midnights');
  const theme = THEMES[themeKey];

  const [terminalHistory, setTerminalHistory] = useState([
    {
      type: 'system',
      text: 'Thamilis OS v19.89 iniciado. Clique em um comando abaixo ou digite "help":',
    },
    {
      type: 'output',
      text: '👩‍💻 Thamilis Chaves | 20 anos | Aprendiz de TI (Sistemas) @ Imbera | Gestão de TI @ Fatec Itu',
    },
  ]);
  const [terminalInput, setTerminalInput] = useState('');

  const [autoStep, setAutoStep] = useState(0);
  const [autoLogs, setAutoLogs] = useState([
    '⏳ Aguardando execução do script de automação...',
  ]);

  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState('todos');

  const typedRole = useTypewriter([
    'Aprendiz de TI (Sistemas) @ Imbera',
    'Python & Automação de Processos',
    'Desenvolvimento Web Criativo',
    'Gestão de T.I. @ Fatec Itu',
  ]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', theme.primary);
    document.documentElement.style.setProperty('--accent-2', theme.secondary);
    document.documentElement.style.setProperty('--accent-3', theme.tertiary);
  }, [theme]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    let response = '';
    if (cmd === 'help') {
      response =
        'Comandos disponíveis: whoami | skills | imbera | fatec | python | projetos | 13 | clear';
    } else if (cmd === 'whoami') {
      response =
        'Thamilis Chaves, 20 anos. Estudante de Gestão de T.I. na Fatec Itu e Aprendiz de TI na área de Sistemas da Imbera Refrigerações.';
    } else if (cmd === 'skills') {
      response =
        '🐍 Python (Scripts & Automação) | 🌐 Web (HTML5, CSS3, JS, React, Tailwind) | ⚙️ Sistemas Corporativos & Processos de TI';
    } else if (cmd === 'imbera') {
      response =
        '🏢 Imbera Refrigerações — Atuação como Aprendiz de TI na área de Sistemas corporativos.';
    } else if (cmd === 'fatec') {
      response =
        '🎓 Fatec Itu — Graduação em Gestão da Tecnologia da Informação.';
    } else if (cmd === 'python') {
      response =
        '⚡ Facilidade em criar automações para eliminar tarefas repetitivas e transformar dados em produtividade.';
    } else if (cmd === 'projetos') {
      response =
        '🚀 Repositório em destaque: github.com/thamilischvs/hello-kitty';
    } else if (cmd === '13' || cmd === 'taylor' || cmd === 'swift') {
      response =
        '✨ Easter Egg: "Long story short, I survived (and automated it in Python)." 🌙';
    } else if (cmd === 'clear') {
      setTerminalHistory([
        { type: 'system', text: 'Terminal limpo. Digite ou clique em um comando:' },
      ]);
      setTerminalInput('');
      return;
    } else {
      response = `Comando "${rawCmd}" executado! Experimente "whoami", "skills", "imbera", "python" ou "13".`;
    }

    setTerminalHistory((prev) => [
      ...prev,
      { type: 'user', text: `$ ${rawCmd}` },
      { type: 'output', text: response },
    ]);
    setTerminalInput('');
  };

  const runAutomationSimulator = () => {
    if (autoStep === 1) return;
    setAutoStep(1);
    setAutoLogs(['🚀 Iniciando script: python optimize_systems.py...']);

    setTimeout(() => {
      setAutoLogs((prev) => [
        ...prev,
        '🔍 [1/3] Lendo planilhas e registros do sistema corporativo...',
      ]);
    }, 650);

    setTimeout(() => {
      setAutoLogs((prev) => [
        ...prev,
        '⚙️ [2/3] Validando regras de negócio e removendo tarefas manuais repetitivas...',
      ]);
    }, 1400);

    setTimeout(() => {
      setAutoLogs((prev) => [
        ...prev,
        '✅ [3/3] Fluxo automatizado com sucesso! Tempo reduzido de 45 min para 3 segundos.',
      ]);
      setAutoStep(2);
    }, 2200);
  };

  const skillsData = [
    { name: 'Python & Scripts', category: 'python', level: 88, badge: 'Ponto Forte', icon: '🐍', desc: 'Automação de tarefas, lógica estruturada e manipulação de dados.' },
    { name: 'HTML5 & CSS3 Moderno', category: 'web', level: 85, badge: 'Domínio Prático', icon: '🎨', desc: 'Layouts responsivos, animações fluidas, Flexbox, Grid e Glassmorphism.' },
    { name: 'Sistemas Corporativos (TI)', category: 'sistemas', level: 82, badge: 'Vivência Imbera', icon: '🏢', desc: 'Atuação direta na área de Sistemas, fluxos operacionais e suporte.' },
    { name: 'JavaScript & DOM Interativo', category: 'web', level: 76, badge: 'Prático', icon: '⚡', desc: 'Eventos dinâmicos, interatividade front-end e manipulação de elementos.' },
    { name: 'Automação de Processos', category: 'python', level: 85, badge: 'Diferencial', icon: '🤖', desc: 'Identificação de gargalos operacionais e criação de rotinas automáticas.' },
    { name: 'Gestão de T.I. & Processos', category: 'sistemas', level: 84, badge: 'Fatec Itu', icon: '📊', desc: 'Visão analítica conectando tecnologia às necessidades do negócio.' },
    { name: 'React & Tailwind CSS', category: 'web', level: 70, badge: 'Explorando', icon: '⚛️', desc: 'Componentização moderna, estados reativos e interfaces escaláveis.' },
    { name: 'Git & GitHub', category: 'sistemas', level: 78, badge: 'Versionamento', icon: '🐙', desc: 'Controle de versão, repositórios públicos e publicação via GitHub Pages.' },
  ];

  const visibleSkills =
    activeSkillTab === 'todos'
      ? skillsData
      : skillsData.filter((s) => s.category === activeSkillTab);

  return (
    <div className="min-h-screen relative bg-[#05070e] bg-grid-mesh text-slate-100 pb-32">
      <StarfieldCanvas particleRGB={theme.particleColor} />

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-4 pt-10 space-y-24">
        <section className="grid lg:grid-cols-12 gap-8 items-stretch pt-2">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06]">
                Código criativo,{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary}, ${theme.tertiary})`,
                  }}
                >
                  Sistemas & Automação.
                </span>
              </h1>
              <div className="h-8 flex items-center gap-2 font-mono text-sm sm:text-base text-slate-300">
                <span style={{ color: theme.primary }}>&gt;</span>
                <span>{typedRole}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <InteractiveCard className="w-full flex flex-col justify-between overflow-hidden border border-white/15">
              <div className="p-4 font-mono text-xs space-y-2.5 h-64 overflow-y-auto bg-slate-950/40">
                {terminalHistory.map((item, i) => (
                  <div key={i}>{item.text}</div>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  executeCommand(terminalInput);
                }}
                className="px-4 py-3 bg-slate-950 border-t border-white/10 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  className="w-full bg-transparent text-xs font-mono text-white focus:outline-none"
                />
              </form>
            </InteractiveCard>
          </div>
        </section>
      </main>
    </div>
  );
}
