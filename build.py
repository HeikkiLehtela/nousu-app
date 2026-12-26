# Tekee src/index.html:stä puhelimeen asennettavan version repositorion juureen: python3 build.py
import re,hashlib,pathlib
o=pathlib.Path(__file__).parent;s=(o/'src/index.html').read_text()
s=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',s)
s=s.replace('initial-scale=1">','''initial-scale=1,viewport-fit=cover">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png">
<meta name="theme-color" content="#000000"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="apple-mobile-web-app-title" content="Nousu">
<script>window.NOUSU_APP=true;{const w=navigator.serviceWorker;if(w){const had=w.controller;w.addEventListener('controllerchange',()=>had&&dispatchEvent(new Event('nousu-update')));w.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>document.hidden||r.update().catch(()=>{})))}}navigator.storage?.persist?.()</script>''',1)
s=s.replace('<style>\n','<style>\n@font-face{font-family:Archivo;src:url(archivo.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%;font-display:swap}\nbody{padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)}\n',1)
s=s.replace('<claude-share></claude-share>','')
assert 'fonts.googleapis' not in s and 'NOUSU_APP=true' in s
(o/'index.html').write_text(s)
(o/'manifest.webmanifest').write_text('{"name":"Nousu","short_name":"Nousu","lang":"fi","start_url":"./","scope":"./","display":"standalone","background_color":"#000000","theme_color":"#000000","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
v=hashlib.sha1(s.encode()).hexdigest()[:8]
(o/'sw.js').write_text('''const C='nousu-%s',F=['./','index.html','manifest.webmanifest','archivo.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nousu-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
'''%v)
