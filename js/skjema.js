// Skjemaet for nye flyturer, sletting, angre og oppstart
$('f').addEventListener('submit',e=>{
  e.preventDefault();
  const dato=$('dato').value,sted=$('sted').value.trim(),t=+$('t').value||0,m=+$('m').value||0,h=$('h').value;
  const min=t*60+m;let msg='';
  if(!dato)msg='Velg en dato.';
  else if(!sted)msg='Skriv inn et sted.';
  else if(min<=0)msg='Varigheten må være mer enn 0 minutter.';
  else if(m>59||t<0||m<0)msg='Minutter må være mellom 0 og 59.';
  else if(h===''||+h<0)msg='Skriv inn maks høyde i meter.';
  $('err').textContent=msg;if(msg)return;
  flights.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),dato,sted,min,hoyde:Math.round(+h),lagret:Date.now()});
  save();render();
  $('sted').value='';$('t').value=0;$('m').value='';$('h').value='';$('sted').focus();
  toast('Flytur lagret',null);
});

document.addEventListener('click',e=>{
  // Slett en flytur
  const del=e.target.closest('[data-del]');
  if(del){const i=flights.findIndex(f=>f.id===del.dataset.del);if(i>-1){const [it]=flights.splice(i,1);save();render();toast('Flytur slettet',it)}}
  // Legg inn eksempelturer
  if(e.target.id==='demo'){
    const d=n=>{const x=new Date();x.setDate(x.getDate()-n);return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate())};
    [[21,'Voss, Hangursnuten',75,1180],[9,'Gjøvik, Lunnerkollen',42,860],[2,'Sauda, Svandalsfjellet',118,1620]].forEach(([n,s,min,h],k)=>flights.push({id:'eks'+Date.now().toString(36)+k,dato:d(n),sted:s,min,hoyde:h,lagret:Date.now()+k}));
    save();render();toast('Tre eksempelturer lagt inn – slett dem når du vil',null);
  }
});

$('undo').addEventListener('click',()=>{if(undoItem){flights.push(undoItem);undoItem=null;save();render()}$('toast').hidden=true});
$('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(JSON.stringify(flights,null,2));e.target.textContent='Kopiert!'}catch(_){e.target.textContent='Kunne ikke kopiere'}setTimeout(()=>e.target.textContent='Kopier data (JSON)',1800)});
addEventListener('storage',e=>{if(e.key===KEY){load();render()}});

// Start
$('dato').value=today();$('dato').max=today();
load();render();
