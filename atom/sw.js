/* Das Spiel liegt immer als Ganzes auf dem iPad, nie gemischt aus alt und neu. Deshalb startet es sofort, auch ohne Netz.
   Nach jedem Start sieht der Browser im Hintergrund nach, ob im Netz etwas geändert wurde. Dann legt er alles neu ab,
   und die Startseite lädt sich einmal selbst neu. Nach einer Änderung am Spiel muss hier nichts angepasst werden.
   Ausnahmen: Kommt eine Datei dazu, gehört sie in die Liste DATEIEN. In lib/ wird nie etwas geändert, neue Fassungen bekommen dort einen neuen Namen. */
var VOR='atomschmiede-',jetzt=null,laeuft=null;
var DATEIEN=['./','index.html','lehrer.html','config.js','net.js','tasks.js','bausteine.js','manifest.webmanifest','lib/schrift.css','lib/three.min.js','lib/leuchten.js','lib/qrcode.min.js','lib/fredoka-500.woff2','lib/fredoka-600.woff2','lib/fredoka-700.woff2','lib/atkinson-400.woff2','lib/atkinson-700.woff2','lib/symbol-180.png','lib/symbol-192.png']
  .concat(['teile','fotos','labor','wasser','alkali','gas','halogen','familien','ionen','gitter','neutral','mol','detektiv','formel','fit','worte','extra'].map(function(n){return 'reihe/'+n+'.js'}))
  .concat(/*F*/['becher_breit','becher_flach','becher_hoch','becher_quer','birne','birne_an','bord','brause','brenner','buerette','dreifuss','e1','e10','e11','e12','e13','e14','e15','e16','e17','e18','e19','e2','e20','e3','e4','e5','e6','e7','e8','e9','elektroden','fisch','flamme','flasche','g2_h','g2_v','g3_h','g3_v','g4_h','g4_v','hahn','hammer','haufen_ca','haufen_na','haufen_salz','kappe_b','kappe_g','kappe_r','koerner','kolben','labor','lampset','lampset_an','lflasche_b','lflasche_r','loeffel','lw_balken','lw_fuss','lw_schale','metall','na_tropfen','nadel','oben_leer','oben_rest','oelglas','pinnwand','pruefset','pruefset_an','reagenz','sack','schale','scherbe1','scherbe2','scherbe3','schraube','spiess','spritze','stopfen','trichter','tropfer_b','tropfer_g','uhrglas','waage','wanne','wanne_kaputt','zettel','zylinder','zylinder_s']/*F*/.map(function(n){return 'lib/fotos/'+n+'.webp'}));
function voll(u){return new URL(u,self.location).href}
// Der neueste vollständige Speicher. Vollständig ist er erst mit dem Eintrag „fertig“.
function neueste(){return caches.keys().then(function(k){k=k.filter(function(n){return n.indexOf(VOR)===0}).sort().reverse();
  return (function such(i){return i<k.length?caches.open(k[i]).then(function(c){return c.match(voll('fertig'))}).then(function(m){return m?k[i]:such(i+1)}):null})(0)})}
// Holt alle Dateien und vergleicht sie mit dem alten Speicher. Nur wenn etwas anders ist, entsteht ein neuer.
function ablegen(alt){
  var neu=VOR+('000000'+((alt?parseInt(alt.slice(VOR.length),10)||0:0)+1)).slice(-6);
  return (alt?caches.open(alt):Promise.resolve(null)).then(function(ac){return Promise.all(DATEIEN.map(function(u){
    return (ac?ac.match(voll(u)):Promise.resolve(null)).then(function(a){
      if(a&&/^lib\//.test(u))return {u:u,r:a,neu:false};
      return fetch(new Request(voll(u),{cache:'no-cache'})).then(function(r){if(!r.ok)throw new Error(u);if(!a)return {u:u,r:r,neu:true};
        return Promise.all([a.text(),r.clone().text()]).then(function(t){return {u:u,r:r,neu:t[0]!==t[1]}})})})}))
  }).then(function(l){if(!l.some(function(x){return x.neu}))return false;
    return caches.delete(neu).then(function(){return caches.open(neu)}).then(function(c){return Promise.all(l.map(function(x){return c.put(voll(x.u),x.r)})).then(function(){return c.put(voll('fertig'),new Response('1'))})}).then(function(){return true})})
}
function aufraeumen(){if(laeuft||!jetzt)return;return caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf(VOR)===0&&n!==jetzt}).map(function(n){return caches.delete(n)}))})}
function nachsehen(){if(!laeuft)laeuft=neueste().then(ablegen).catch(function(){}).then(function(){laeuft=null});return laeuft}
// Die Seite fragt nach dem Laden: Gibt es inzwischen etwas Neueres?
self.addEventListener('message',function(e){if(e.data!=='stand')return;e.waitUntil((laeuft||Promise.resolve()).then(neueste).then(function(n){if(n&&jetzt&&n!==jetzt&&e.source)e.source.postMessage('neu')}))});
self.addEventListener('install',function(e){e.waitUntil(neueste().then(ablegen).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
// Beim Öffnen einer Seite gilt der neueste Speicher. Alles, was sie nachlädt, kommt aus demselben.
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url),start=r.mode==='navigate';
  if(r.method!=='GET'||u.origin!==self.location.origin||u.pathname.indexOf(new URL('./',self.location).pathname)!==0)return;
  var da=(start||!jetzt?neueste():Promise.resolve(jetzt)).then(function(n){jetzt=n;return n?caches.open(n).then(function(c){return c.match(u.origin+u.pathname)}):null});
  e.respondWith(da.then(function(a){return a||fetch(r)}));
  if(start)e.waitUntil(da.then(aufraeumen).then(nachsehen))});
