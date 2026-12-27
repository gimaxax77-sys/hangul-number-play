// 놀이터 저장 장치 202612270256 — 처음 한 번 받아 두면 인터넷 없이도 열린다. 새 판을 올리면 이름이 바뀌어 옛 저장을 지운다.
const CACHE='tdl-202612270256',VC='tdl-voice';
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"],VOICE=["voice/F1-659a8722.mp3","voice/F2-60d4525d.mp3","voice/F3-a9a51bc7.mp3","voice/F4-6ab89396.mp3","voice/F5-f5d8986c.mp3","voice/hello-1a59a5b6.mp3","voice/index-f14de7e5.json","voice/M1-e02b39c9.mp3","voice/M2-8a0a2d08.mp3","voice/M3-828eb4a8.mp3","voice/M4-72a10e82.mp3","voice/M5-0ec62926.mp3"],FIRST=VOICE.filter(f=>/index-|hello-/.test(f));
const full=f=>new URL(f,self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil(Promise.all([caches.open(CACHE).then(c=>c.addAll(FILES)),caches.open(VC).then(c=>c.addAll(FIRST))]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{const now=VOICE.map(full);e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==VC).map(k=>caches.delete(k)))).then(()=>caches.open(VC)).then(c=>c.keys().then(ks=>Promise.all(ks.filter(k=>!now.includes(k.url)).map(k=>c.delete(k))))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.url.startsWith(full('voice/'))){e.respondWith(caches.open(VC).then(c=>c.match(r.url).then(hit=>hit||fetch(r).then(res=>{if(res.status===200)e.waitUntil(c.put(r.url,res.clone()));return res}))));return}
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))});
