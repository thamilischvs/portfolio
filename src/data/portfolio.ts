export type EraId = 'red' | 'ttpd' | 'midnights';

export interface EraTheme {
  id: EraId;
  roman: string;
  name: string;
  celestialLabel: string;
  mode: 'dark' | 'light';
  swatch: [string, string];
  coordinates: string;
  colophon: string;
  description: string;
  webgl: {
    bg: string;
    nebulaA: string;
    nebulaB: string;
    nebulaC: string;
    starCore: string;
    starAccent: string;
    ringColor: string;
    nebulaIntensity: number;
    isLight: boolean;
  };
}

export interface ProjectArchitectureItem {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortName: string;
  category: 'sistemas' | 'games' | 'web';
  categoryLabel: string;
  stackSummary: string;
  role: string;
  date: string;
  description: string;
  context: string;
  challenge: string;
  architecture: ProjectArchitectureItem[];
  highlights: string[];
  learnings: string[];
  tech: string[];
  repoUrl: string;
  liveUrl: string;
  liveDomain: string;
  previewBg: string;
}

export interface TrajectoryItem {
  id: string;
  roman: string;
  kind: 'Experiência' | 'Formação';
  status: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  points: string[];
  tags: string[];
}

export interface SkillProofLink {
  label: string;
  href: string; // relative path like 'projetos/impulsefit/' or '#trajetoria'
}

export interface SkillItem {
  name: string;
  category: 'python' | 'web' | 'sistemas';
  categoryLabel: string;
  focus: string;
  description: string;
  appliedIn: SkillProofLink[];
}

export const ERAS: EraTheme[] = [
  {
    id: 'red',
    roman: 'I',
    name: 'Red',
    celestialLabel: 'Supernova · Escuro',
    mode: 'dark',
    swatch: ['#c81e3a', '#d89b5b'],
    coordinates: '13°10′N · RED GIANT',
    colophon: 'State of Grace — engenharia construída nos detalhes.',
    description: 'Carmim profundo, poeira estelar âmbar e atmosfera de supernova.',
    webgl: {
      bg: '#090406',
      nebulaA: '#8b142c',
      nebulaB: '#c95c48',
      nebulaC: '#2b0912',
      starCore: '#fff3eb',
      starAccent: '#e69d63',
      ringColor: '#d95367',
      nebulaIntensity: 0.56,
      isLight: false,
    },
  },
  {
    id: 'ttpd',
    roman: 'II',
    name: 'TTPD',
    celestialLabel: 'Manuscript · Claro',
    mode: 'light',
    swatch: ['#ece6db', '#6e4c41'],
    coordinates: '13°04′E · LUNAR ECLIPSE',
    colophon: 'The Manuscript — clareza estrutural e código limpo.',
    description: 'Papel arquivístico claro, tinta sépia e gravura astronômica.',
    webgl: {
      bg: '#f3eee6',
      nebulaA: '#dfd5c6',
      nebulaB: '#cbbda9',
      nebulaC: '#e8e0d4',
      starCore: '#2c2520',
      starAccent: '#7d5243',
      ringColor: '#6f5c50',
      nebulaIntensity: 0.42,
      isLight: true,
    },
  },
  {
    id: 'midnights',
    roman: 'III',
    name: 'Midnights',
    celestialLabel: 'Deep Cosmos · Escuro',
    mode: 'dark',
    swatch: ['#1e2a5a', '#9ea9f8'],
    coordinates: '00°13′S · DEEP FIELD',
    colophon: 'Meet me at midnight — sistemas sob céu aberto.',
    description: 'Índigo astronômico, prata estelar e nebulosa de meia-noite.',
    webgl: {
      bg: '#060914',
      nebulaA: '#1d2d6b',
      nebulaB: '#6a5fa8',
      nebulaC: '#0e1633',
      starCore: '#eef3ff',
      starAccent: '#a5b4fc',
      ringColor: '#8191e6',
      nebulaIntensity: 0.52,
      isLight: false,
    },
  },
];

export const DEFAULT_ERA: EraId = 'red';

export const PROFILE = {
  name: 'Thamilis Chaves',
  shortRole: 'Sistemas · Desenvolvimento Web · Python',
  location: 'Itu, SP — Brasil',
  coordinates: '23°15′S 47°17′W',
  avatar: 'https://avatars.githubusercontent.com/u/263915671?v=4',
  email: 'thamilischvs@gmail.com',
  githubUrl: 'https://github.com/thamilischvs',
  githubReposUrl: 'https://github.com/thamilischvs?tab=repositories',
  githubHandle: '@thamilischvs',
  company: 'Imbera Refrigerações',
  companyRole: 'Aprendiz de TI — Área de Sistemas',
  college: 'Fatec Itu',
  degree: 'Gestão da Tecnologia da Informação',
  heroEyebrow: '23°15′S 47°17′W · ITU, SP · SISTEMAS & ENGENHARIA WEB',
  heroLead:
    'Estudante de Gestão de T.I. na Fatec Itu e Aprendiz de TI na área de Sistemas da Imbera Refrigerações. Desenvolvo interfaces web, bancos relacionais e soluções práticas com Python, TypeScript, React e SQL.',
  aboutStatement:
    'Uno a visão de processos de sistemas corporativos com desenvolvimento web moderno e automação em Python — transformando requisitos reais em software legível, rápido e bem estruturado.',
  availability:
    'Disponível para oportunidades em TI, desenvolvimento web, sistemas e novos projetos',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'impulsefit',
    slug: 'impulsefit',
    index: '01',
    title: 'ImpulseFit — Gestão de Academia',
    shortName: 'ImpulseFit',
    category: 'sistemas',
    categoryLabel: 'Sistemas & Dados',
    stackSummary: 'Full-Stack · Supabase SQL',
    role: 'Desenvolvimento Full-Stack & Modelagem SQL',
    date: 'Nov 2026',
    description:
      'Sistema administrativo para gestão de academias com autenticação JWT e banco PostgreSQL no Supabase. Controla alunos, planos, treinos e matrículas relacionais com indicadores operacionais e financeiros em tempo real.',
    context:
      'Criado para estruturar a operação diária de uma academia em um painel administrativo unificado, substituindo controles manuais dispersos por um banco relacional consistente e métricas claras.',
    challenge:
      'Garantir integridade entre entidades conectadas (alunos, planos, matrículas e fichas de treino) enquanto protege os dados com autenticação segura e políticas de acesso por linha diretamente no banco.',
    architecture: [
      {
        title: 'Modelagem Relacional em PostgreSQL',
        detail:
          'Estrutura de 4 tabelas interligadas com chaves estrangeiras e consultas otimizadas para consolidação rápida de matrículas ativas e receita.',
      },
      {
        title: 'Autenticação JWT & Row Level Security',
        detail:
          'Controle de sessão via Supabase Auth com políticas RLS para restringir leitura e escrita apenas a usuários autenticados.',
      },
      {
        title: 'Módulos ES6+ & Painel de KPIs',
        detail:
          'Front-end organizado em módulos JavaScript desacoplados que atualizam indicadores operacionais e financeiros em tempo real.',
      },
    ],
    highlights: [
      'Modelagem SQL com 4 tabelas relacionais e políticas de segurança RLS',
      'Dashboard com KPIs operacionais e financeiros em tempo real',
      'Arquitetura modular em JavaScript ES6+ orientada a fluxos administrativos',
    ],
    learnings: [
      'Desenho de schemas relacionais pensando desde o início em regras de negócio e segurança no banco (RLS).',
      'Separação de responsabilidades no front-end mesmo sem framework pesado, mantendo manutenção simples.',
    ],
    tech: ['JavaScript ES6+', 'Supabase', 'PostgreSQL', 'Auth JWT', 'RLS'],
    repoUrl: 'https://github.com/thamilischvs/impulsefit',
    liveUrl: 'https://thamilischvs.github.io/impulsefit/',
    liveDomain: 'thamilischvs.github.io/impulsefit',
    previewBg: '#020617',
  },
  {
    id: 'tetris',
    slug: 'tetris',
    index: '02',
    title: 'Tetris Arcade — 8-Bit Edition',
    shortName: 'Tetris 8-Bit',
    category: 'games',
    categoryLabel: 'React & TypeScript',
    stackSummary: 'React 18 · TypeScript · Web Audio',
    role: 'Engenharia Front-end & Game Loop',
    date: 'Out 2026',
    description:
      'Recriação retrô do Tetris em React, TypeScript e Vite com estética pixel art e filtro CRT. Implementa game loop determinístico em Custom Hooks, sintetizador chiptune via Web Audio API e controles responsivos.',
    context:
      'Projeto construído para aprofundar tipagem estrita com TypeScript, controle de estado complexo em React e síntese sonora nativa no navegador, mantendo fidelidade às regras clássicas de Tetris moderno.',
    challenge:
      'Sincronizar colisões, rotações junto às bordas (Wall Kicks), queda acelerada e feedback sonoro sem causar travamentos ou re-renderizações desnecessárias dentro do ciclo de vida do React.',
    architecture: [
      {
        title: 'Game Loop em Custom Hooks',
        detail:
          'Separação clara entre matriz do tabuleiro, peça ativa, Ghost Piece e Hold Piece usando hooks tipados em TypeScript.',
      },
      {
        title: 'Mecânicas Oficiais & 7-Bag Randomizer',
        detail:
          'Sorteio balanceado de tetrominós (7-Bag), prévia de encaixe (Ghost Piece) e ajustes automáticos de rotação (Wall Kicks).',
      },
      {
        title: 'Sintetizador Chiptune via Web Audio API',
        detail:
          'Efeitos sonoros 8-bit gerados dinamicamente por osciladores nativos do navegador, sem depender de arquivos MP3 externos.',
      },
    ],
    highlights: [
      'Mecânicas fiéis: 7-Bag Randomizer, Ghost Piece, Hold Piece e Wall Kicks',
      'Áudio 8-bit gerado nativamente via Web Audio API sem assets externos',
      'Persistência de High Score em LocalStorage e deploy contínuo via GitHub Actions',
    ],
    learnings: [
      'Modelagem de estados determinísticos com TypeScript reduz drasticamente bugs em interações rápidas.',
      'Automação de build e publicação contínua usando pipelines do GitHub Actions para o GitHub Pages.',
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Web Audio API', 'GitHub Actions'],
    repoUrl: 'https://github.com/thamilischvs/tetris',
    liveUrl: 'https://thamilischvs.github.io/tetris/',
    liveDomain: 'thamilischvs.github.io/tetris',
    previewBg: '#0b0c15',
  },
  {
    id: '13',
    slug: 'simulador-13',
    index: '03',
    title: 'Simulador de 13º Salário',
    shortName: 'Simulador 13º',
    category: 'web',
    categoryLabel: 'Aplicação Web',
    stackSummary: 'Regra Fiscal · Lei 15.270',
    role: 'Lógica de Negócio & Interface Web',
    date: 'Nov 2026',
    description:
      'Calculadora trabalhista de 13º salário com identidade visual inspirada na Taylor Swift. Calcula avos proporcionais, médias variáveis, faixas progressivas de INSS e IRRF (incluindo redução da Lei 15.270) e parcelas.',
    context:
      'Ferramenta prática voltada a tornar transparente o cálculo do 13º salário brasileiro, traduzindo faixas tributárias progressivas e deduções legais em um resultado visual imediato.',
    challenge:
      'Implementar com precisão as faixas progressivas de INSS e IRRF, a regra de redução da Lei 15.270 e deduções combinadas (dependentes, pensão e PGBL) com atualização instantânea a cada alteração do usuário.',
    architecture: [
      {
        title: 'Motor de Cálculo Trabalhista',
        detail:
          'Funções puras e verificáveis para cálculo de avos proporcionais, médias variáveis, alíquotas progressivas de INSS/IRRF e divisão entre 1ª e 2ª parcelas.',
      },
      {
        title: 'Visualização Dinâmica em CSS',
        detail:
          'Gráfico proporcional construído em CSS puro que reage instantaneamente aos valores informados, sem bibliotecas pesadas de gráficos.',
      },
      {
        title: 'Persistência & Exportação Rápida',
        detail:
          'Salvamento automático dos dados em LocalStorage e ação de cópia formatada do resumo para compartilhamento.',
      },
    ],
    highlights: [
      'Motor de cálculo para INSS, IRRF, dependentes, pensão alimentícia e PGBL',
      'Visualização gráfica dinâmica em CSS atualizada em tempo real',
      'Persistência automática em LocalStorage e exportação rápida do resumo',
    ],
    learnings: [
      'Tradução de legislação tributária real para código limpo, modular e fácil de atualizar quando tabelas mudam.',
      'Combinação de identidade visual temática com alta legibilidade para uma ferramenta financeira prática.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Regras INSS & IRRF', 'LocalStorage'],
    repoUrl: 'https://github.com/thamilischvs/13',
    liveUrl: 'https://thamilischvs.github.io/13/',
    liveDomain: 'thamilischvs.github.io/13',
    previewBg: '#f7f4ff',
  },
  {
    id: 'hello-kitty',
    slug: 'hello-kitty',
    index: '04',
    title: 'Hello Kitty — Experiência Web',
    shortName: 'Hello Kitty',
    category: 'web',
    categoryLabel: 'Aplicação Web',
    stackSummary: 'DOM Interativo · SVG Autoral',
    role: 'Front-end Criativo & Ilustração SVG',
    date: 'Out 2026',
    description:
      'Aplicação front-end interativa construída com manipulação de DOM em JavaScript puro, ilustrações vetoriais SVG customizadas, animações CSS keyframes e física reativa ao cursor em desktop e dispositivos touch.',
    context:
      'Experimento de front-end criativo criado para explorar vetores SVG autorais, micro-interações responsivas e manipulação direta do DOM sem frameworks externos.',
    challenge:
      'Manter animações suaves e resposta física imediata tanto para eventos de mouse no desktop quanto para toques em telas móveis, mantendo o carregamento extremamente leve.',
    architecture: [
      {
        title: 'Ilustrações Vetoriais SVG Customizadas',
        detail:
          'Elementos gráficos desenhados em SVG escalável, garantindo nitidez em qualquer resolução com peso mínimo.',
      },
      {
        title: 'Física Reativa de Mouse & Touch',
        detail:
          'Listeners otimizados em JavaScript puro para detecção de proximidade, colisão e resposta dinâmica de elementos na tela.',
      },
      {
        title: 'Coreografia em CSS Keyframes',
        detail:
          'Animações compostas com transform e opacity aceleradas por GPU para manter fluidez constante.',
      },
    ],
    highlights: [
      'Ilustrações vetoriais SVG próprias com animações fluidas em CSS Keyframes',
      'Interatividade reativa para mouse e touch em JavaScript puro',
      'Entrega leve e responsiva publicada diretamente no GitHub Pages',
    ],
    learnings: [
      'Domínio prático de fundamentos da web (DOM, eventos de ponteiro/touch e SVG) sem depender de abstrações.',
      'Atenção a detalhes de fluidez e responsividade em interações criativas.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SVG Vetorial', 'GitHub Pages'],
    repoUrl: 'https://github.com/thamilischvs/hello-kitty',
    liveUrl: 'https://thamilischvs.github.io/hello-kitty/',
    liveDomain: 'thamilischvs.github.io/hello-kitty',
    previewBg: '#ffeef4',
  },
];

export const TRAJECTORY: TrajectoryItem[] = [
  {
    id: 'imbera',
    roman: 'A',
    kind: 'Experiência',
    status: 'Em atuação',
    role: 'Aprendiz de TI — Área de Sistemas',
    organization: 'Imbera Refrigerações',
    location: 'Ambiente Industrial Corporativo',
    summary:
      'Atuação direta na equipe de Tecnologia da Informação com foco em sistemas corporativos, sustentando fluxos operacionais, análise de demandas internas e oportunidades de otimização.',
    points: [
      'Acompanhamento de rotinas e fluxos em sistemas corporativos de ambiente industrial.',
      'Suporte técnico a demandas sistêmicas e interface entre regras de negócio e TI.',
      'Identificação de gargalos operacionais com potencial de automação e melhoria contínua.',
    ],
    tags: ['Sistemas Corporativos', 'Processos de TI', 'Análise de Fluxos', 'Automação'],
  },
  {
    id: 'fatec',
    roman: 'B',
    kind: 'Formação',
    status: 'Graduação em andamento',
    role: 'Gestão da Tecnologia da Informação',
    organization: 'Fatec Itu — Dom Amaury Castanho',
    location: 'Itu, São Paulo',
    summary:
      'Formação superior tecnológica que integra desenvolvimento de software, modelagem de bancos de dados, engenharia de sistemas e governança estratégica de TI.',
    points: [
      'Projetos práticos em Python, desenvolvimento web moderno e SQL relacional.',
      'Fundamentos sólidos de análise de sistemas, modelagem de dados e arquitetura.',
      'Alinhamento entre tecnologia, métricas de negócio e gestão de processos.',
    ],
    tags: ['Gestão de TI', 'Engenharia de Sistemas', 'Python', 'Banco de Dados'],
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python & Scripts',
    category: 'python',
    categoryLabel: 'Python',
    focus: 'Automação & Dados',
    description: 'Lógica estruturada, tratamento de dados e scripts para eliminar rotinas repetitivas.',
    appliedIn: [{ label: 'Fatec Itu & Rotinas de TI', href: '#trajetoria' }],
  },
  {
    name: 'Automação de Processos',
    category: 'python',
    categoryLabel: 'Python',
    focus: 'Eficiência',
    description: 'Mapeamento de gargalos e construção de fluxos confiáveis para sistemas internos.',
    appliedIn: [{ label: 'Imbera Refrigerações', href: '#trajetoria' }],
  },
  {
    name: 'React, TypeScript & Astro',
    category: 'web',
    categoryLabel: 'Web',
    focus: 'Arquitetura UI',
    description: 'Componentização tipada, Custom Hooks, ilhas interativas e roteamento estático.',
    appliedIn: [
      { label: 'Tetris 8-Bit', href: 'projetos/tetris/' },
      { label: 'Este Portfólio', href: '#top' },
    ],
  },
  {
    name: 'JavaScript ES6+ & Web APIs',
    category: 'web',
    categoryLabel: 'Web',
    focus: 'Front-end',
    description: 'Módulos ES6+, manipulação de DOM, Web Audio API, LocalStorage e regras de negócio.',
    appliedIn: [
      { label: 'ImpulseFit', href: 'projetos/impulsefit/' },
      { label: 'Simulador 13º', href: 'projetos/simulador-13/' },
      { label: 'Hello Kitty', href: 'projetos/hello-kitty/' },
    ],
  },
  {
    name: 'CSS Autoral & SVG',
    category: 'web',
    categoryLabel: 'Web',
    focus: 'Design Systems',
    description: 'Grid editorial, design tokens, temas dinâmicos, animações keyframes e vetores SVG.',
    appliedIn: [
      { label: 'Hello Kitty', href: 'projetos/hello-kitty/' },
      { label: 'Simulador 13º', href: 'projetos/simulador-13/' },
    ],
  },
  {
    name: 'SQL & Supabase (PostgreSQL)',
    category: 'sistemas',
    categoryLabel: 'Sistemas',
    focus: 'Banco Relacional',
    description: 'Modelagem relacional, consultas SQL, autenticação JWT e políticas de segurança RLS.',
    appliedIn: [{ label: 'ImpulseFit', href: 'projetos/impulsefit/' }],
  },
  {
    name: 'Sistemas Corporativos',
    category: 'sistemas',
    categoryLabel: 'Sistemas',
    focus: 'Operação de TI',
    description: 'Sustentação de rotinas, entendimento de regras de negócio e fluxos corporativos.',
    appliedIn: [{ label: 'Imbera Refrigerações', href: '#trajetoria' }],
  },
  {
    name: 'Gestão de TI, Git & CI/CD',
    category: 'sistemas',
    categoryLabel: 'Sistemas',
    focus: 'Governança & Deploy',
    description: 'Governança de TI, versionamento Git e pipelines automatizados no GitHub Actions.',
    appliedIn: [
      { label: 'Fatec Itu', href: '#trajetoria' },
      { label: 'Tetris 8-Bit', href: 'projetos/tetris/' },
    ],
  },
];
