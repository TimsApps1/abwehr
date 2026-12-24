/* Nachtdienst – Rechenmodell: Weg eines Wirkstoffs durch den Körper
   Ein bewusst einfaches Fächermodell. Alle Mengen sind Anteile einer Gabe (1 = eine ganze Gabe).
   Fächer: T Tablette/Flasche (noch nicht gelöst), S Magen, G Darm, Z Enddarm (Zäpfchen),
           L Leber (erster Durchgang), B Blut, R Reste (abgebaut, im Blut), U Blase/Urin,
           F weg (zerstört oder im Darm festgehalten, geht mit dem Stuhl)
   Zeit in Stunden. */
(function(){
'use strict';
const A = window.ND;

A.FORMS = {
  saft:    {name:'Saft',            T0:0, S0:1, kmg:3.3},
  tablette:{name:'Tablette',        T0:1, kd:1.4, kmg:2.0},
  brause:  {name:'Brausetablette',  T0:0, S0:1, kmg:3.6},
  huelle:  {name:'Tablette mit Schutzhülle', T0:1, coated:true, kmgT:1.1, kdG:1.8},
  zerkaut: {name:'Schutzhülle zerkaut', T0:0, S0:1, kmg:2.0, acid:1.6},
  zaepf:   {name:'Zäpfchen',        Z0:1, kz:0.5},   /* langsamer als eine geschluckte Loesung */
  spritze: {name:'Spritze in die Vene', B0:1}
};

/* Standard-Wirkstoff (wie der Fiebersaft der Reihe) */
A.DRUG = {ka:1.6, E:0.25, kl:7, ke:0.35, fm:0.85, kr:1.1};

/* Eine Gabe simulieren. opt: {form, drug, milk, grape, amount}  Ergebnis: Funktion t -> Zustand */
A.simDose = (opt={}) => {
  const f = A.FORMS[opt.form||'saft'];
  const d = Object.assign({}, A.DRUG, opt.drug||{});
  let ke = d.ke, E = d.E, kbind = 0;
  /* Grapefruit hemmt vor allem das Enzym in der Darmwand und in der Leber,
     das den Wirkstoff beim ersten Durchgang abbaut. Deshalb wirkt es hier auf
     E (den Anteil, der beim ersten Durchgang verlorengeht) und nur schwach auf
     den spaeteren Abbau. Vorher war es umgekehrt - aus dem Grund, dass die
     Kurve weit genug steigen sollte. Das war die Grafik, die den Fachinhalt
     bestimmt. */
  if(opt.grape){ E *= 0.05; ke *= 0.75; }
  /* Milch bindet so viel, dass die Kurve den Wirkbereich nicht erreicht. */
  if(opt.milk){ kbind = 3.0; }
  const amt = opt.amount ?? 1;
  let x = {T:(f.T0||0), S:(f.S0||0), G:0, Z:(f.Z0||0), L:0, B:(f.B0||0), R:0, U:0, F:0};
  const coated = !!f.coated; let Tg = 0; // Tablette mit Hülle im Darm, noch nicht gelöst
  const dt = 0.01, N = Math.round(24/dt);
  const out = new Array(N+1);
  const snap = () => ({T:(x.T+Tg)*amt, S:x.S*amt, G:x.G*amt, Z:x.Z*amt, L:x.L*amt, B:x.B*amt, R:x.R*amt, U:x.U*amt, F:x.F*amt});
  out[0] = snap();
  for(let i=1;i<=N;i++){
    const fl = {};
    // Tablette: zerfällt im Magen; mit Hülle: rutscht ganz in den Darm, löst sich dort
    if(coated){ fl.TT = (f.kmgT)*x.T; fl.TgG = f.kdG*Tg; }
    else fl.TS = (f.kd||0)*x.T;
    fl.SG = (f.kmg||0)*x.S;
    fl.SF = (f.acid||0)*x.S;                // Magensäure zerstört ungeschützten Wirkstoff
    fl.GL = d.ka*x.G; fl.GF = kbind*x.G;     // Aufnahme im Dünndarm; Milch hält fest
    /* Zäpfchen: ein Teil des Blutes aus dem Enddarm geht an der Leber vorbei.
       0,55 ist der in der Literatur ueblich genannte Wert, etwa die Haelfte.
       Er schwankt von Mensch zu Mensch stark - genau das ist der Fachinhalt
       der Aufgabe r10. (Kurz stand hier 0,80, damit der Abstand der Kurven
       groesser aussieht. Das war die Grafik, die den Fachinhalt bestimmt.) */
    fl.ZB = (f.kz||0)*x.Z*0.55; fl.ZL=(f.kz||0)*x.Z*0.45;
    fl.LB = d.kl*x.L*(1-E); fl.LR = d.kl*x.L*E;
    fl.BR = ke*x.B*d.fm; fl.BU = ke*x.B*(1-d.fm);
    fl.RU = d.kr*x.R;
    x.T -= (coated?fl.TT:fl.TS)*dt;
    if(coated) Tg += (fl.TT - fl.TgG)*dt;
    x.S += ((coated?0:fl.TS) - fl.SG - fl.SF)*dt;
    x.G += (fl.SG + (coated?fl.TgG:0) - fl.GL - fl.GF)*dt;
    x.Z -= (fl.ZB+fl.ZL)*dt;
    x.L += (fl.GL + fl.ZL - fl.LB - fl.LR)*dt;
    x.B += (fl.LB + fl.ZB - fl.BR - fl.BU)*dt;
    x.R += (fl.LR + fl.BR - fl.RU)*dt;
    x.U += (fl.BU + fl.RU)*dt;
    x.F += (fl.SF + fl.GF)*dt;
    out[i] = snap();
  }
  const zero = {T:0,S:0,G:0,Z:0,L:0,B:0,R:0,U:0,F:0};
  const at = t => { if(t<0) return {...zero, T:amt}; const k = Math.min(N, Math.round(t/dt)); return out[k]; };
  at.peak = () => { let m=0, tm=0; for(let k=0;k<=N;k++){ if(out[k].B>m){m=out[k].B; tm=k*dt;} } return {B:m, t:tm}; };
  return at;
};

/* Bezugsgröße: Spitze einer richtigen Gabe Saft. Daraus die Zonen. */
A.REF = A.simDose({form:'saft'}).peak().B;
A.ZONE = {low: 0.42*A.REF, high: 1.45*A.REF, top: 2.6*A.REF};

/* Mehrere Gaben addieren: doses = [{t0, amount, form, milk, grape}] */
A.plan = (doses) => {
  const sims = doses.map(d => ({t0:d.t0, f:A.simDose(d)}));
  const at = t => { const s={T:0,S:0,G:0,Z:0,L:0,B:0,R:0,U:0,F:0};
    sims.forEach(o => { if(t>=o.t0){ const v=o.f(t-o.t0); for(const k in s) s[k]+=v[k]; } }); return s; };
  at.parts = sims;
  return at;
};

/* Fieber-Modell: Temperatur folgt der Wirkung mit Verzögerung */
A.fever = (planAt, t, base=39.4) => {
  let T = base; const dt=0.05;
  for(let s=0; s<=t; s+=dt){
    const B = planAt(s).B;
    const eff = A.clamp((B - A.ZONE.low*0.55)/(A.REF*0.9), 0, 1);
    const target = base - 1.9*eff;
    T += (target - T)*dt*1.1;
  }
  return T;
};

/* ---------- Wirkkurve (SVG) ----------
   series: [{fn:t=>wert, color, w, dash, label}]  opts: {tmax, ymax, start (Uhrzeit in h), zones} */
A.Curve = class{
  constructor(svg, opts={}){
    this.svg = svg; this.o = Object.assign({tmax:8, ymax:A.ZONE.top, start:null, zones:true, low:A.ZONE.low, high:A.ZONE.high, yLabel:'Wirkstoff im Blut'}, opts);
    this.series = []; this.now = null; this.marks = []; this.guess = null;
    this.ro = new ResizeObserver(()=>this.draw()); this.ro.observe(svg);
  }
  set(series){ this.series = series; this.draw(); }
  x(t){ return this.pl + (t/this.o.tmax)*(this.W-this.pl-this.pr); }
  y(v){ return this.pt + (1 - v/this.o.ymax)*(this.H-this.pt-this.pb); }
  tOf(px){ return A.clamp((px-this.pl)/(this.W-this.pl-this.pr),0,1)*this.o.tmax; }
  vOf(py){ return A.clamp(1-(py-this.pt)/(this.H-this.pt-this.pb),0,1)*this.o.ymax; }
  draw(){
    const svg=this.svg, o=this.o; const W=this.W=svg.clientWidth||600, H=this.H=svg.clientHeight||200;
    this.pl=46; this.pr=(o.zones!==false?78:22); this.pt=12; this.pb=30;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const xl=this.pl, xr=W-this.pr, yb0=H-this.pb;
    const HALO='#141c2e';
    let g='<defs>';
    g+=`<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="9" height="9" fill="rgba(227,38,43,.07)"/><line x1="0" y1="0" x2="0" y2="9" stroke="rgba(255,90,70,.16)" stroke-width="3"/></pattern>`;
    g+=`<filter id="cglow" x="-20%" y="-30%" width="140%" height="170%">
        <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    this.series.forEach((s2,i)=>{
      const c=s2.color||'#ffcf3f';
      g+=`<linearGradient id="cfill${i}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
    });
    g+='</defs>';
    if(o.zones){
      const yl=this.y(o.low), yh=this.y(o.high), yt=this.y(o.ymax), yb=this.y(0);
      g+=`<rect x="${xl}" y="${yt}" width="${xr-xl}" height="${yh-yt}" fill="url(#hatch)"/>`;
      g+=`<rect x="${xl}" y="${yh}" width="${xr-xl}" height="${yl-yh}" fill="rgba(54,209,149,.15)"/>`;
      g+=`<line x1="${xl}" x2="${xr}" y1="${yh}" y2="${yh}" stroke="rgba(54,209,149,.5)" stroke-dasharray="6 5"/>`;
      g+=`<line x1="${xl}" x2="${xr}" y1="${yl}" y2="${yl}" stroke="rgba(54,209,149,.5)" stroke-dasharray="6 5"/>`;
      // Beschriftung rechts neben der Fläche, damit sie nie auf einer Kurve liegt
      const lab=(y,fill,txt)=>`<text x="${W-5}" y="${y}" text-anchor="end" font-size="11" font-weight="700" letter-spacing=".06em" fill="${fill}">${txt}</text>`;
      g+=lab((yt+yh)/2+4,'#ff7a6b','ZU VIEL');
      g+=lab((yh+yl)/2+4,'#36d195','WIRKT');
      g+=lab((yl+yb)/2+4,'#8d9ab8','ZU WENIG');
    }
    const look = o.look || 'fill';
    const step = o.tmax<=8?1:o.tmax<=16?2:4;
    for(let t=0;t<=o.tmax+1e-9;t+=step){ const X=this.x(t);
      if(look==='dots'){ for(let yy=this.pt+8; yy<yb0; yy+=14)
          g+=`<circle cx="${X}" cy="${yy}" r="1.1" fill="#fff" fill-opacity=".13"/>`; }
      else g+=`<line x1="${X}" x2="${X}" y1="${this.pt}" y2="${yb0}" stroke="#fff" stroke-opacity=".07"/>`;
      const lab = o.start!=null ? A.clockStr(o.start+t) : `${t} h`;
      g+=`<text x="${X}" y="${H-9}" text-anchor="middle" font-size="12" fill="#8d9ab8">${lab}</text>`; }
    g+=`<line x1="${xl}" x2="${xr}" y1="${yb0}" y2="${yb0}" stroke="#2c3952" stroke-width="2"/>`;
    g+=`<text x="15" y="${(yb0+this.pt)/2}" transform="rotate(-90 15 ${(yb0+this.pt)/2})" text-anchor="middle" font-size="11" letter-spacing=".1em" fill="#8d9ab8">${A.esc(o.yLabel)}</text>`;
    if(this.guess){ const X=this.x(this.guess.t), Y=this.y(this.guess.v);
      g+=`<g><line x1="${X}" x2="${X}" y1="${Y}" y2="${yb0}" stroke="#e9eefb" stroke-dasharray="3 4"/><circle cx="${X}" cy="${Y}" r="9" fill="none" stroke="#e9eefb" stroke-width="3"/><text x="${X+12}" y="${Y-8}" font-size="12" font-weight="700" fill="#e9eefb" paint-order="stroke" stroke="${HALO}" stroke-width="4">deine Vermutung</text></g>`; }
    this.series.forEach((s2,i)=>{
      const tEnd = Math.min(o.tmax, s2.until ?? o.tmax);
      let d=''; const n=180;
      for(let k=0;k<=n;k++){ const t=tEnd*k/n; const v=Math.min(o.ymax*1.02, s2.fn(t)); d+=(k?'L':'M')+this.x(t).toFixed(1)+','+this.y(v).toFixed(1); }
      const farbe = s2.color||'#ffcf3f';
      if(look==='bars' && !s2.dash){
        /* Stundenbalken unter der Kurve: dieselben Werte, nur anders abgelesen */
        const bs = o.tmax/12, bw = Math.max(5, (this.x(bs)-this.x(0))*.72);
        for(let t=bs/2; t<=tEnd; t+=bs){
          const v=Math.min(o.ymax, s2.fn(t)), Y=this.y(v);
          g+=`<rect x="${(this.x(t)-bw/2).toFixed(1)}" y="${Y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0,yb0-Y).toFixed(1)}" rx="${Math.min(2.5,bw/2).toFixed(1)}" fill="${farbe}" fill-opacity="${i?.2:.3}"/>`;
        }
      } else if(!s2.dash && this.series.length<=2 && look!=='band' && look!=='dots'){
        g+=`<path d="${d}L${this.x(tEnd).toFixed(1)},${yb0}L${xl},${yb0}Z" fill="url(#cfill${i})" stroke="none"/>`;
      }
      if(look==='band' && !s2.dash)
        g+=`<path d="${d}" fill="none" stroke="${farbe}" stroke-opacity=".22" stroke-width="${(s2.w||3.5)+11}" stroke-linejoin="round" stroke-linecap="round"/>`;
      g+=`<path d="${d}" fill="none" stroke="${farbe}" stroke-width="${s2.w||3.5}" ${s2.dash?`stroke-dasharray="${s2.dash}"`:''} stroke-linejoin="round" stroke-linecap="round" filter="url(#cglow)"/>`;
      if(look==='dots' && !s2.dash){
        /* Messpunkte: so, wie man es im Labor wirklich bekommt */
        for(let t=0; t<=tEnd+1e-9; t+=step){
          const v=Math.min(o.ymax, s2.fn(t));
          g+=`<circle cx="${this.x(t).toFixed(1)}" cy="${this.y(v).toFixed(1)}" r="4.6" fill="#141c2e" stroke="${farbe}" stroke-width="2.6"/>`;
        }
      }
    });
    /* Zwei Kurven mit aehnlicher Spitze schoben ihre Beschriftungen
       uebereinander. Darum jede weitere Beschriftung etwas versetzen. */
    let lbl = 0;
    for(const s2 of this.series){ if(!s2.label) continue; let m=0,tm=0; const tEnd=Math.min(o.tmax, s2.until??o.tmax);
      for(let k=0;k<=90;k++){const t=tEnd*k/90,v=s2.fn(t); if(v>m){m=v;tm=t;}}
      const vers = lbl++ ? 20 : 0;
      const X=A.clamp(this.x(tm)+ (vers?46:0),xl+34,xr-66), Y=Math.max(this.pt+13,this.y(Math.min(m,o.ymax))-10-vers);
      g+=`<text x="${X}" y="${Y}" text-anchor="middle" font-size="13" font-weight="700" fill="${s2.color||'#ffcf3f'}" paint-order="stroke" stroke="${HALO}" stroke-width="5" stroke-linejoin="round">${A.esc(s2.label)}</text>`; }
    for(const mk of this.marks){ const X=this.x(mk.t);
      g+=`<line x1="${X}" x2="${X}" y1="${this.pt}" y2="${yb0}" stroke="${mk.color||'#ffcf3f'}" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="${X+5}" y="${this.pt+13}" font-size="12" font-weight="700" fill="${mk.color||'#ffcf3f'}" paint-order="stroke" stroke="${HALO}" stroke-width="4">${A.esc(mk.label||'')}</text>`; }
    if(this.now!=null){ const X=this.x(this.now);
      g+=`<line x1="${X}" x2="${X}" y1="${this.pt}" y2="${yb0}" stroke="#e9eefb" stroke-width="2"/>`; }
    svg.innerHTML = g;
  }
  destroy(){ this.ro.disconnect(); }
};

A.clockStr = h => { const m = Math.round(((h%24)+24)%24*60); return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); };
})();
