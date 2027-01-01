self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith('http'))return;
e.respondWith(caches.open('k2').then(async k=>{const hit=await k.match(q);const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok||r.type==='opaque')k.put(q,r.clone());return r});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
