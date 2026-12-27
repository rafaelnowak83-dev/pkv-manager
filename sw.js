const CACHE='pkv-manager-v09-0-0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
 './ocr/tesseract.min.js','./ocr/worker.min.js',
 './ocr/core/tesseract-core.js','./ocr/core/tesseract-core.wasm.js','./ocr/core/tesseract-core.wasm',
 './ocr/core/tesseract-core-lstm.js','./ocr/core/tesseract-core-lstm.wasm.js','./ocr/core/tesseract-core-lstm.wasm',
 './ocr/core/tesseract-core-simd.js','./ocr/core/tesseract-core-simd.wasm.js','./ocr/core/tesseract-core-simd.wasm',
 './ocr/core/tesseract-core-simd-lstm.js','./ocr/core/tesseract-core-simd-lstm.wasm.js','./ocr/core/tesseract-core-simd-lstm.wasm',
 './ocr/lang/deu.traineddata'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('message',event=>{
 if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('pkv-manager-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate'||new URL(request.url).pathname.endsWith('/index.html')){
  event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));}
   return response;
  }).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
  return response;
 })));
});
