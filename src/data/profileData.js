export const profileData = {
  name: "Thamilis Chaves",
  age: 20,
  role: "Desenvolvedora em Formação & TI (Sistemas)",
  headline: "Transformando processos em soluções através de Python, Desenvolvimento Web e Sistemas.",
  subheadline:
    "Estudante de Gestão de T.I. na Fatec Itu e Aprendiz de TI na área de Sistemas da Imbera Refrigerações. Apaixonada por criar interfaces criativas, automatizar rotinas e explorar novas possibilidades na tecnologia.",
  location: "Itu / Região, SP - Brasil",
  company: "Imbera Refrigerações",
  college: "Fatec Itu",
  github: "https://github.com/thamilischvs",
  githubUsername: "thamilischvs",
  avatar: "https://avatars.githubusercontent.com/u/263915671?v=4",
  email: "thamilis.chaves@email.com", // Fácil de atualizar com seu e-mail real
  linkedin: "https://www.linkedin.com/in/", // Fácil de atualizar com seu link do LinkedIn
  statusBadge: "Aberta a conexões e aprendizado contínuo",

  // Temas sutis inspirados em Eras (profissionais para recrutadores, especiais nos detalhes)
  themes: {
    midnights: {
      id: "midnights",
      name: "Midnights",
      label: "Indigo & Lavender",
      accent: "#a78bfa",
      accentSecondary: "#ec4899",
      badgeText: "Mastermind Mode",
      quote: "Long story short, building the future with code.",
    },
    folklore: {
      id: "folklore",
      name: "Folklore",
      label: "Emerald & Warm Slate",
      accent: "#34d399",
      accentSecondary: "#fbbf24",
      badgeText: "Systems Storyteller",
      quote: "Every system has a story to tell — and a process to optimize.",
    },
    crimson: {
      id: "crimson",
      name: "Red Horizon",
      label: "Rose & Crimson",
      accent: "#fb7185",
      accentSecondary: "#c084fc",
      badgeText: "Bold & Driven",
      quote: "Passionate about technology, driven by curiosity.",
    },
  },

  about: {
    paragraphs: [
      "Olá! Sou a Thamilis Chaves, tenho 20 anos e atualmente curso Gestão da Tecnologia da Informação na Fatec Itu. Minha jornada na tecnologia une a visão estratégica de processos com a prática mão na massa em programação.",
      "Atualmente atuo como Aprendiz de TI na Imbera Refrigerações, dedicada à área de Sistemas. Essa vivência no ambiente corporativo me permite entender como sistemas sustentam a operação de uma grande empresa e onde a tecnologia pode gerar mais eficiência.",
      "Tenho facilidade com Python, Desenvolvimento Web e criação de automações. Estou em uma fase de exploração ativa na carreira — aberta a experimentar, aprender novas ferramentas e descobrir em qual vertente da tecnologia posso causar o maior impacto.",
    ],
    highlights: [
      {
        label: "Foco Atual",
        value: "Sistemas, Python & Web",
      },
      {
        label: "Formação",
        value: "Gestão de T.I. @ Fatec Itu",
      },
      {
        label: "Atuação",
        value: "Aprendiz de TI @ Imbera",
      },
      {
        label: "Mentalidade",
        value: "Curiosa, versátil e orientada a soluções",
      },
    ],
  },

  skills: [
    {
      category: "Desenvolvimento & Automação",
      icon: "Code2",
      items: [
        { name: "Python", level: "Intermediário / Ponto Forte", tag: "Core" },
        { name: "Automação de Processos & Scripts", level: "Prático", tag: "Core" },
        { name: "Lógica de Programação", level: "Sólida", tag: "Base" },
        { name: "Resolução de Problemas", level: "Prático", tag: "Base" },
      ],
    },
    {
      category: "Desenvolvimento Web",
      icon: "Globe",
      items: [
        { name: "HTML5 & Semântica", level: "Prático", tag: "Front-end" },
        { name: "CSS3 & Design Responsivo", level: "Prático", tag: "Front-end" },
        { name: "JavaScript (DOM & Eventos)", level: "Em evolução", tag: "Front-end" },
        { name: "React & Tailwind CSS", level: "Explorando", tag: "Modern Web" },
      ],
    },
    {
      category: "Sistemas & Gestão de T.I.",
      icon: "Database",
      items: [
        { name: "Sistemas Corporativos (ERP / TI)", level: "Vivência Prática", tag: "Sistemas" },
        { name: "Análise de Processos de TI", level: "Acadêmico & Prático", tag: "Gestão" },
        { name: "Git & GitHub", level: "Versionamento", tag: "Ferramentas" },
        { name: "Suporte a Sistemas & Usuários", level: "Vivência Prática", tag: "Operação" },
      ],
    },
  ],

  experiences: [
    {
      role: "Aprendiz de TI — Área de Sistemas",
      company: "Imbera Refrigerações",
      period: "Atual",
      type: "Experiência Profissional",
      description:
        "Atuação direta na equipe de Tecnologia da Informação com foco na área de Sistemas corporativos, apoiando fluxos operacionais, acompanhamento de demandas sistêmicas e melhoria contínua de processos internos.",
      achievements: [
        "Suporte e acompanhamento de rotinas na área de Sistemas corporativos.",
        "Identificação de oportunidades de melhoria e otimização de tarefas repetitivas.",
        "Interface entre necessidades das áreas de negócio e soluções tecnológicas.",
      ],
      tags: ["Sistemas Corporativos", "Processos de TI", "Automação", "Ambiente Industrial"],
    },
    {
      role: "Graduação em Gestão da Tecnologia da Informação",
      company: "Fatec Itu — Faculdade de Tecnologia Dom Amaury Castanho",
      period: "Em andamento",
      type: "Formação Acadêmica",
      description:
        "Formação tecnológica focada no alinhamento entre desenvolvimento de software, infraestrutura, engenharia de sistemas, governança de TI e gestão estratégica de negócios.",
      achievements: [
        "Desenvolvimento de projetos práticos envolvendo programação, web e análise de sistemas.",
        "Base sólida em lógica computacional, banco de dados, engenharia de software e gestão de projetos.",
      ],
      tags: ["Gestão de TI", "Engenharia de Sistemas", "Python", "Desenvolvimento Web"],
    },
  ],

  projects: [
    {
      id: "hello-kitty-interactive",
      title: "Interactive Web Experience — Hello Kitty",
      category: "Web",
      featured: true,
      status: "Publicado no GitHub",
      description:
        "Aplicação web interativa desenvolvida com HTML5, CSS3 avançado e JavaScript puro. Conta com ilustrações vetoriais (SVG) customizadas, efeitos de partículas flutuantes, estética glassmorphism e lógica dinâmica de eventos no DOM (detecção de colisão/fuga do cursor e suporte mobile touch).",
      tech: ["HTML5", "CSS3 Animations", "Vanilla JavaScript", "Custom SVG", "GitHub Pages"],
      githubUrl: "https://github.com/thamilischvs/hello-kitty",
      liveUrl: "https://thamilischvs.github.io/hello-kitty/",
      highlight: "Manipulação criativa de eventos DOM e animações CSS fluidas",
    },
    {
      id: "python-automations",
      title: "Scripts & Automações em Python",
      category: "Python",
      featured: true,
      status: "Prática Contínua",
      description:
        "Desenvolvimento de scripts voltados para automação de tarefas repetitivas, organização de arquivos, tratamento de dados e ganho de produtividade em rotinas de sistemas e estudos acadêmicos.",
      tech: ["Python 3", "Automação de Rotinas", "Manipulação de Dados", " Produtividade"],
      githubUrl: "https://github.com/thamilischvs",
      liveUrl: null,
      highlight: "Foco em reduzir trabalho manual e otimizar fluxos de informação",
    },
    {
      id: "dev-portfolio",
      title: "Portfólio & Currículo Interativo (v19.89)",
      category: "Web",
      featured: false,
      status: "Online",
      description:
        "Este próprio site currículo! Projetado com React e Tailwind CSS para apresentar minha trajetória na área de Sistemas e Desenvolvimento. Inclui seletor dinâmico de paletas de cores, filtro de competências e modo de impressão otimizado para currículo em PDF.",
      tech: ["React", "Tailwind CSS", "Responsive UI", "Print-to-PDF"],
      githubUrl: "https://github.com/thamilischvs",
      liveUrl: "#top",
      highlight: "Design autoral com temas dinâmicos e versão pronta para impressão",
    },
  ],

  exploringAreas: [
    {
      title: "Automação & Back-end com Python",
      description: "Criar ferramentas que integram sistemas, processam dados e eliminam tarefas manuais.",
      icon: "Terminal",
    },
    {
      title: "Desenvolvimento Web Front-end / Full Stack",
      description: "Construir interfaces modernas, acessíveis e interativas que encantam os usuários.",
      icon: "Sparkles",
    },
    {
      title: "Análise de Sistemas & Soluções Corporativas",
      description: "Unir a base de Gestão de TI da Fatec com a prática em sistemas para resolver problemas reais.",
      icon: "Layers",
    },
  ],
};
