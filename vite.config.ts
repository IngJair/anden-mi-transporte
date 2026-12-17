import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react(),{
    name: 'pilot-offline',
    enforce: 'post',
    generateBundle(_, bundle) {
      const files = ['index.html', ...Object.keys(bundle).filter(f => f.startsWith('assets/'))];
      const cache = 'olivos-pilot-' + Object.keys(bundle).find(f => f.endsWith('.js'));
      this.emitFile({type:'asset',fileName:'pilot-sw.js',source:
        `const key=${JSON.stringify(cache)};
        self.addEventListener('install', e=>e.waitUntil(caches.open(key).then(c=>c.addAll(${JSON.stringify(files)})).then(()=>self.skipWaiting())));
        self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('olivos-pilot-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
        self.addEventListener('fetch', e => {
          const url = new URL(e.request.url);
          const scope = self.registration.scope;
          if (e.request.method !== 'GET' || !url.href.startsWith(scope)) return;
          const navigation = e.request.mode === 'navigate';
          if (!navigation && !url.href.startsWith(scope + 'assets/')) return;
          const target = navigation ? scope + 'index.html' : url.href;
          e.respondWith(caches.open(key).then(async cache =>
            (await cache.match(target, {ignoreVary:true})) || fetch(e.request)));
        });
        `});
    }
  }],
});
