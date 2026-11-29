const CORE='sabbih-core-v1',QC='sabbih-quran-v1';
const CORE_FILES=['./','index.html','manifest.json','adhan.mp3','hadith-data.js','hadith_ui.js','vsync.js','vtext.js','tafsir_boot.js','sabbih-kfgqpc-data-v3.js','ayahmark.js','libc.js','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CORE).then(c=>Promise.all(CORE_FILES.map(f=>c.add(new Request(f,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sabbih-core-')&&k!==CORE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const m=await caches.match(e.request,{ignoreSearch:true});
    if(m)return m;
    try{return await fetch(e.request)}catch(err){
      if(e.request.mode==='navigate'){const i=await caches.match('index.html');if(i)return i}
      return new Response('',{status:503});
    }
  })());
});
