// Lagrer og henter flyturene fra nettleserens localStorage
const KEY='flylogg.v1';
const $=id=>document.getElementById(id);
let flights=[],canStore=true,lastSaved=null;

function load(){
  try{const raw=localStorage.getItem(KEY);flights=raw?JSON.parse(raw):[];if(!Array.isArray(flights))flights=[]}
  catch(e){canStore=false;flights=[]}
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(flights));lastSaved=new Date();canStore=true}
  catch(e){canStore=false}
}
