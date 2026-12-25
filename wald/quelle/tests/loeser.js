()=>{ // beantwortet die gerade sichtbare Aufgabe über die Oberfläche; richtig=false antwortet falsch, wo das leicht geht
  const $$=(s,e)=>[...(e||document).querySelectorAll(s)], sl=ms=>new Promise(r=>setTimeout(r,ms));
  const T=(b)=>b&&b.click();
  window.loese=async(ok=true,tempo=1)=>{const c=WW.dran,a=c&&c.a;if(!a||c.zu)return 'nichts';const E=$$('.aufg').pop();if(!E)return 'nichts';
    const txt=e=>e.textContent.trim();
    if(a.t==='wahl'){T($$('.karte',E).find(b=>b._i===(ok?0:1)))}
    if(a.t==='warum'){const g=$$('.antw',E);T($$('.karte',g[0]).find(b=>b._i===0));await sl(60);T($$('.karte',g[1]).find(b=>b._i===(ok?0:1)))}
    if(a.t==='stimmt'){T($$('.karte',E).find(b=>b._v===(ok?a.r:!a.r)))}
    if(a.t==='sortieren'){for(let i=0;i<a.k.length;i++){const k=$$('.flug',E)[0];if(!k)break;const g=a.k.find(x=>x[0]===txt(k));const z=ok||i%2?g[1]:(g[1]+1)%a.toepfe.length;T($$('.topf',E)[z]);await sl(z===g[1]?360:1120)}}
    if(a.t==='reihe'){for(const k of a.k){if(!ok)T($$('.antw .karte',E).find(b=>txt(b)!==k));T($$('.antw .karte',E).find(b=>txt(b)===k));await sl(40)}}
    if(a.t==='kette'){for(const k of a.k){if(!ok)T($$('.speicher .chip:not(.weg)',E).find(b=>txt(b)!==WW.NAME[k]));T($$('.speicher .chip',E).find(b=>txt(b)===WW.NAME[k]));await sl(40)}}
    if(a.t==='luecke'){const w=a.satz.match(/\[(.*?)\]/g).map(x=>x.slice(1,-1));if(!ok)w.reverse();for(const x of w){T($$('.speicher .chip:not(.weg)',E).find(b=>txt(b)===x));await sl(30)}}
    if(a.t==='zahl'){for(const d of String(ok?a.r:a.r+1))T($$('.tasten .kn',E).find(b=>txt(b)===d));T($$('.zt .kn',E)[1])}
    if(a.t==='folgen'){a.k.forEach((x,i)=>T($$('.z',E)[i].children[(ok?x[1]:-x[1])>0?1:2]));T($$('.kn.mitte',E)[0])}
    if(a.t==='mehrere'){a.k.forEach(x=>{if(!!x[1]===ok)T($$('.karte',E).find(b=>txt(b)===x[0]))});T($$('.kn.mitte',E)[0])}
    if(a.t==='paare'){for(const[p,q]of a.k){const L=$$('.sp',E)[0],R=$$('.sp',E)[1];if(!ok){T($$('.karte',L).find(b=>txt(b)===p));T($$('.karte:not(.fest)',R).find(b=>txt(b)!==q))}T($$('.karte',L).find(b=>txt(b)===p));T($$('.karte',R).find(b=>txt(b)===q));await sl(30)}}
    await sl(120);return a.id+' '+a.t+' q='+c.q};
}
