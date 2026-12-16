import { defineConfig } from 'vite';
import { hub, sections } from './App';
import { landingPage, shortcut } from './index';

export default defineConfig({
  base: './',
  server: { port: 3000 },
  plugins: [{
    name: 'jray-static-pages',
    transformIndexHtml(html) {
      return landingPage(html, process.env.SITE_URL);
    },
    generateBundle() {
      const links = [{ path: 'lab', title: 'Lab home', url: hub }, ...sections];
      for (const { path, title, url } of links) {
        this.emitFile({ type: 'asset', fileName: path + '/index.html', source: shortcut(title, url) });
      }
    },
  }],
});
