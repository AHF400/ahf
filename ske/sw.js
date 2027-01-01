const NOME='ahfske-7a153a91';
const FILE=['./','icona-180.png','icona-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NOME).then(c=>c.addAll(FILE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ahfske-')&&x!==NOME).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(NOME).then(async c=>{const salvato=await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true});
    return salvato||fetch(r)}))});
