import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://unhappylord.github.io',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
  vite: { server: { watch: { ignored: ['**/.qa/**'] } } },
});
