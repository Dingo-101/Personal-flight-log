// Hjelpefunksjoner for å vise datoer, tid og høyde på norsk
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fmtDate=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('nb-NO',{day:'numeric',month:'short',year:'numeric'})};
const fmtDur=min=>{const h=Math.floor(min/60),m=min%60;return h?(h+' t '+(m?m+' min':'')).trim():m+' min'};
const fmtM=n=>n.toLocaleString('nb-NO')+' m';
