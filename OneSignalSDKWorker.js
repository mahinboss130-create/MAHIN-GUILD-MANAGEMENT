importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||!["mahinboss130-create.github.io","www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com","api.github.com"].includes(u.hostname))return;
  e.respondWith(fetch(r).then(res=>{const c=res.clone();if(res.ok)e.waitUntil(caches.open("mg1").then(x=>x.put(r,c)));return res})
  .catch(()=>caches.match(r,{ignoreSearch:r.mode==="navigate"})));
});
