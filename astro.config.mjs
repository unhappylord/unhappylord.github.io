import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://blog.unhappylord.cn',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
  vite: { server: { watch: { ignored: ['**/.qa/**'] } } },
});
