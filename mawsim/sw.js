// يحفظ اللوح على الجهاز ليعمل بلا إنترنت، ويحدّثه عند توفر نسخة جديدة. بيانات المواسم في localStorage ولا تمسّها التحديثات
const V='mawsim-c79a409005',FILES=['./','manifest.webmanifest','icon-192.png','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mawsim-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
