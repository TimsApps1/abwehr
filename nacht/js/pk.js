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
  saft:    {name:'Saft',            T0:0, S0:1, kmg:2.2},
  tablette:{name:'Tablette',        T0:1, kd:1.4, kmg:2.0},
  brause:  {name:'Brausetablette',  T0:0, S0:1, kmg:3.6},
  huelle:  {name:'Tablette mit Schutzhülle', T0:1, coated:true, kmgT:1.1, kdG:1.8},
  zerkaut: {name:'Schutzhülle zerkaut', T0:0, S0:1, kmg:2.0, acid:1.6},
  zaepf:   {name:'Zäpfchen',        Z0:1, kz:0.9},
  spritze: {name:'Spritze in die Vene', B0:1}
};

/* Standard-Wirkstoff (wie der Fiebersaft der Reihe) */
A.DRUG = {ka:1.6, E:0.25, kl:7, ke:0.35, fm:0.85, kr:1.1};

/* Eine Gabe simulieren. opt: {form, drug, milk, grape, amount}  Ergebnis: Funktion t -> Zustand */
A.simDose = (opt={}) => {
  const f = A.FORMS[opt.form||'saft'];
  const d = Object.assign({}, A.DRUG, opt.drug||{});
  let ke = d.ke, E = d.E, kbind = 0;
  if(opt.grape){ ke *= 0.45; E *= 0.35; }
  if(opt.milk){ kbind = 1.3; }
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
    fl.ZB = (f.kz||0)*x.Z*0.55; fl.ZL=(f.kz||0)*x.Z*0.45; // Zäpfchen: Teil umgeht die Leber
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
    this.pl=44; this.pr=12; this.pt=10; this.pb=30;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    let g='';
    const xl=this.pl, xr=W-this.pr;
    if(o.zones){
      const yl=this.y(o.low), yh=this.y(o.high), yt=this.y(o.ymax), yb=this.y(0);
      g+=`<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#ffe1df"/><line x1="0" y1="0" x2="0" y2="8" stroke="#f2a7a2" stroke-width="3"/></pattern></defs>`;
      g+=`<rect x="${xl}" y="${yt}" width="${xr-xl}" height="${yh-yt}" fill="url(#hatch)"/>`;
      g+=`<rect x="${xl}" y="${yh}" width="${xr-xl}" height="${yl-yh}" fill="#cfeee0"/>`;
      g+=`<rect x="${xl}" y="${yl}" width="${xr-xl}" height="${yb-yl}" fill="#eef0f4"/>`;
      g+=`<text x="${xr-6}" y="${yt+16}" text-anchor="end" font-size="13" font-weight="700" paint-order="stroke" stroke="#f7f4ec" stroke-width="4" stroke-linejoin="round" fill="#b81d22">zu viel</text>`;
      g+=`<text x="${xr-6}" y="${(yh+yl)/2+5}" text-anchor="end" font-size="13" font-weight="700" paint-order="stroke" stroke="#f7f4ec" stroke-width="4" stroke-linejoin="round" fill="#1f8a5d">wirkt</text>`;
      g+=`<text x="${xr-6}" y="${yb-6}" text-anchor="end" font-size="13" font-weight="700" paint-order="stroke" stroke="#f7f4ec" stroke-width="4" stroke-linejoin="round" fill="#5a6275">wirkt nicht</text>`;
    }
    // Achsen
    const step = o.tmax<=8?1:o.tmax<=16?2:4;
    for(let t=0;t<=o.tmax+1e-9;t+=step){ const X=this.x(t); g+=`<line x1="${X}" x2="${X}" y1="${this.pt}" y2="${H-this.pb}" stroke="#000" stroke-opacity=".06"/>`;
      const lab = o.start!=null ? A.clockStr(o.start+t) : `${t} h`;
      g+=`<text x="${X}" y="${H-10}" text-anchor="middle" font-size="12" fill="#5a6275">${lab}</text>`; }
    g+=`<line x1="${xl}" x2="${xr}" y1="${H-this.pb}" y2="${H-this.pb}" stroke="#5a6275"/>`;
    g+=`<text x="14" y="${(H-this.pb+this.pt)/2}" transform="rotate(-90 14 ${(H-this.pb+this.pt)/2})" text-anchor="middle" font-size="12" fill="#5a6275">${o.yLabel}</text>`;
    // Vermutung
    if(this.guess){ const X=this.x(this.guess.t), Y=this.y(this.guess.v); g+=`<g><line x1="${X}" x2="${X}" y1="${Y}" y2="${H-this.pb}" stroke="#1b2130" stroke-dasharray="3 4"/><circle cx="${X}" cy="${Y}" r="9" fill="none" stroke="#1b2130" stroke-width="3"/><text x="${X+12}" y="${Y-8}" font-size="12" font-weight="700" fill="#1b2130">deine Vermutung</text></g>`; }
    // Kurven
    for(const s of this.series){
      const tEnd = Math.min(o.tmax, s.until ?? o.tmax);
      let d=''; const n=160;
      for(let k=0;k<=n;k++){ const t=tEnd*k/n; const v=Math.min(o.ymax*1.02, s.fn(t)); d+=(k?'L':'M')+this.x(t).toFixed(1)+','+this.y(v).toFixed(1); }
      g+=`<path d="${d}" fill="none" stroke="${s.color||'#1b2130'}" stroke-width="${s.w||3.5}" ${s.dash?`stroke-dasharray="${s.dash}"`:''} stroke-linejoin="round" stroke-linecap="round"/>`;
      if(s.label){ const t=tEnd*0.98, v=Math.min(o.ymax,s.fn(t)); }
    }
    // Labels der Kurven an der Spitze
    for(const s of this.series){ if(!s.label) continue; let m=0,tm=0; const tEnd=Math.min(o.tmax, s.until??o.tmax); for(let k=0;k<=80;k++){const t=tEnd*k/80,v=s.fn(t); if(v>m){m=v;tm=t;}}
      const X=A.clamp(this.x(tm),xl+30,xr-60), Y=Math.max(this.pt+12,this.y(Math.min(m,o.ymax))-8);
      g+=`<text x="${X}" y="${Y}" text-anchor="middle" font-size="13" font-weight="700" fill="${s.color||'#1b2130'}" paint-order="stroke" stroke="#fff" stroke-width="4">${A.esc(s.label)}</text>`; }
    for(const mk of this.marks){ const X=this.x(mk.t); g+=`<line x1="${X}" x2="${X}" y1="${this.pt}" y2="${H-this.pb}" stroke="${mk.color||'#e3262b'}" stroke-width="2" stroke-dasharray="5 4"/><text x="${X+4}" y="${this.pt+12}" font-size="12" font-weight="700" fill="${mk.color||'#e3262b'}">${A.esc(mk.label||'')}</text>`; }
    if(this.now!=null){ const X=this.x(this.now); g+=`<line x1="${X}" x2="${X}" y1="${this.pt}" y2="${H-this.pb}" stroke="#1b2130" stroke-width="2"/>`; }
    svg.innerHTML = g;
  }
  destroy(){ this.ro.disconnect(); }
};

A.clockStr = h => { const m = Math.round(((h%24)+24)%24*60); return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); };
})();
