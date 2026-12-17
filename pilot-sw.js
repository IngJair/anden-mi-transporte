const key="olivos-pilot-assets/index-BWJzfThZ.js";
        self.addEventListener('install', e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["index.html","assets/index-knCGjaW7.css","assets/index-BWJzfThZ.js","assets/p-CRcc_AVn-B19R7NhV.js","assets/p-LIYB2NaM-Cc1TJK5F.js","assets/p-du4WR5yd-CQ2hV9iE.js","assets/p-DlwWvSZ--CcMnVOQu.js","assets/p-D6Ynv7Xh-B-lqytbf.js","assets/p-BXR3hJaT-BCgv_FfU.js","assets/p-DZmhtKIM-BFnMtU72.js"])).then(()=>self.skipWaiting())));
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
        