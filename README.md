# Thamilis Chaves — Portfólio Editorial & Observatório WebGL

Portfólio pessoal desenvolvido com **Astro**, **React Islands**, **TypeScript**, **Three.js (WebGL + shaders GLSL)** e **CSS autoral** — unindo estética de observatório astronômico a três atmosferas sutis inspiradas em Eras.

## Arquitetura & Stack
- **Framework:** Astro 5 + React 18 Islands + TypeScript (`strict`)
- **Gráficos 3D / Espaço:** Three.js com shader GLSL de nebulosa FBM, campo estelar 3D com paralaxe e anel orbital reativo ao scroll e cursor
- **Design System:** CSS autoral (`src/styles/observatory.css`) com *design tokens* por tema e tipografia editorial (*Cormorant Garamond* + *Plus Jakarta Sans* + *JetBrains Mono*)
- **Atmosferas / Eras:**
  1. **I. Red** *(padrão)* — Supernova escura (carmim profundo e âmbar estelar)
  2. **II. TTPD** — The Manuscript claro (papel arquivístico e tinta sépia)
  3. **III. Midnights** — Deep Cosmos escuro (índigo astronômico e prata estelar)

## Executar localmente
```bash
npm install
npm run dev
```

## Build & Verificação
```bash
npm run build
npm run preview
```

## Deploy (GitHub Pages)
O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) realiza o build e publicação automática no GitHub Pages a cada push na branch `main`.
*(No repositório GitHub, basta configurar `Settings → Pages → Source: GitHub Actions`.)*
