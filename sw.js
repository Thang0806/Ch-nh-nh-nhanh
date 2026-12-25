const key='anh-nhanh-thang0806-v1'
const files=['./','./index.html','./icon.png','./manifest.webmanifest'].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files))))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return
 e.respondWith((async()=>{
 const cache=await caches.open(key)
 try{const res=await fetch(e.request);if(res.ok)await cache.put(e.request,res.clone());return res}
 catch{return (await cache.match(e.request))||Response.error()}
 })())
})
