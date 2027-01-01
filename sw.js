/* Fibs: use the network when there is one, the saved copy when there isn't. */
const CACHE="fibs-4.6",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
// Other apps on the same github.io address keep their own caches, so only clear ours.
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("fibs-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),2500),n=await fetch(r.url,{signal:ctl.signal,cache:"no-cache"});clearTimeout(t);if(n.ok){c.put(r.url,n.clone());return n}return(await c.match(r,{ignoreSearch:true}))||n}catch(x){return(await c.match(r,{ignoreSearch:true}))||(r.mode==="navigate"?c.match("index.html"):Response.error())}}))});
