// Viser oversikten, stolpediagrammet og listen over alle flyturer
let undoItem=null,toastTimer=0;

function render(){
  const list=[...flights].sort((a,b)=>b.dato.localeCompare(a.dato)||b.lagret-a.lagret);
  const total=flights.reduce((s,f)=>s+f.min,0);
  const longest=flights.reduce((a,f)=>!a||f.min>a.min?f:a,null);
  const highest=flights.reduce((a,f)=>!a||f.hoyde>a.hoyde?f:a,null);

  // Nøkkeltall
  $('stats').innerHTML=[
    ['Flyturer',flights.length],
    ['Total flytid',flights.length?fmtDur(total):'–'],
    ['Lengste tur',longest?fmtDur(longest.min):'–'],
    ['Høyeste høyde',highest?fmtM(highest.hoyde):'–']
  ].map(([l,v])=>`<div class="stat"><b>${esc(v)}</b><span>${l}</span></div>`).join('');

  // Stolper for maks høyde de siste turene
  const recent=list.slice(0,8),maxH=Math.max(1,...recent.map(f=>f.hoyde));
  $('bars').innerHTML=recent.length?`<div class="hint">Maks høyde, siste ${recent.length} turer</div>`+recent.map(f=>`<div class="bar"><span class="d" title="${esc(f.sted)}">${esc(fmtDate(f.dato))}</span><i style="width:${Math.max(2,f.hoyde/maxH*100)}%;${f===highest?'background:var(--acc)':''}"></i><span class="n">${esc(fmtM(f.hoyde))}</span></div>`).join(''):'';

  // Tabell med alle turene
  $('list').innerHTML=list.length?`<table class="stack"><thead><tr><th>Dato</th><th>Sted</th><th class="num">Varighet</th><th class="num">Maks høyde</th><th></th></tr></thead><tbody>${
    list.map(f=>`<tr><td data-l="Dato">${esc(fmtDate(f.dato))}</td><td data-l="Sted">${esc(f.sted)}</td><td class="num" data-l="Varighet">${esc(fmtDur(f.min))}</td><td class="num" data-l="Maks høyde">${esc(fmtM(f.hoyde))}</td><td class="num"><button class="link" data-del="${esc(f.id)}" aria-label="Slett flytur ${esc(f.sted)} ${esc(fmtDate(f.dato))}">Slett</button></td></tr>`).join('')}</tbody></table>`
    :`<p class="empty">Ingen flyturer ennå. Fyll ut skjemaet for å registrere den første.</p><button type="button" id="demo">Legg inn tre eksempelturer</button>`;

  $('status').textContent=!canStore?'Lagring er ikke tilgjengelig i denne nettleseren – data forsvinner ved ny innlasting.':
    lastSaved?'Lagret i nettleseren kl. '+pad(lastSaved.getHours())+':'+pad(lastSaved.getMinutes()):flights.length?'Hentet fra nettleserens lagring':'';
  $('raw').textContent=JSON.stringify(flights,null,2)||'[]';
}

// Liten melding nederst på skjermen, med angre-knapp ved sletting
function toast(text,item){
  undoItem=item;$('tmsg').textContent=text;$('undo').hidden=!item;$('toast').hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').hidden=true;undoItem=null},5000);
}
