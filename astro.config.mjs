import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: 'https://thamilischvs.github.io',
  base: isGitHubActions ? '/portfolio' : '/',
  integrations: [react()],
  vite: {
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'three', 'lucide-react'],
    },
    ssr: {
      noExternal: ['three', 'lucide-react'],
    },
  },
});
