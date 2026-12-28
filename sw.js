const CACHE='pkv-manager-v12-1-0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./icon-1024.png','./ocr-assets.tar.gz'];
async function installOcrArchive(cache){
 const url=new URL('./ocr-assets.tar.gz',self.registration.scope).href;
 const response=await fetch(url,{cache:'no-store'});
 if(!response.ok)throw new Error('OCR archive download failed');
 const compressed=await response.arrayBuffer();
 if(!('DecompressionStream'in self))throw new Error('Gzip decompression is not supported');
 const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 let offset=0,files=0;
 while(offset+512<=bytes.length){
  const header=bytes.subarray(offset,offset+512);
  if(header.every(v=>v===0))break;
  const nameEnd=header.indexOf(0);
  let name=new TextDecoder().decode(header.subarray(0,nameEnd<0?100:nameEnd));
  const prefix=new TextDecoder().decode(header.subarray(345,500)).replace(/\0.*$/,'');
  if(prefix)name=prefix+'/'+name;
  const sizeText=new TextDecoder().decode(header.subarray(124,136)).replace(/\0.*$/,'').trim();
  const size=parseInt(sizeText||'0',8)||0;
  const type=header[156];
  const dataStart=offset+512, dataEnd=dataStart+size;
  if((type===0||type===48)&&(name.startsWith('ocr/')||name.startsWith('pdfjs/'))){
   const body=bytes.slice(dataStart,dataEnd);
   const mime=(name.endsWith('.js')||name.endsWith('.mjs'))?'text/javascript':name.endsWith('.wasm')?'application/wasm':'application/octet-stream';
   const fileUrl=new URL('./'+name,self.registration.scope).href;
   await cache.put(fileUrl,new Response(body,{headers:{'Content-Type':mime,'Cache-Control':'public, max-age=31536000'}}));
   files++;
  }
  offset=dataStart+Math.ceil(size/512)*512;
 }
 if(files<5)throw new Error('OCR archive incomplete');
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(SHELL);
  await installOcrArchive(cache);
  await self.skipWaiting();
 })());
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
