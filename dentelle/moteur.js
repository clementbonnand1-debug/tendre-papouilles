// Petit moteur du site : affiche les pages, garde les animations en cours, gère la navigation.
const SITE={},PAGES={},TITRES={"accueil": "Tendre Papouilles", "reserver": "Réserver une séance, Tendre Papouilles", "carte-cadeau": "Offrir une carte cadeau, Tendre Papouilles", "mentions-legales": "Mentions légales, Tendre Papouilles", "cgv": "CGV cartes cadeaux, Tendre Papouilles"};
class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(o){this.state={...this.state,...(typeof o==='function'?o(this.state):o)};this.dessine&&this.dessine()}}
const lit=(p,s)=>p.trim().split('.').reduce((o,k)=>o==null?o:o[k],s);
const trou=(t,s)=>{const m=t.match(/^\{\{([^}]+)\}\}$/);return m?lit(m[1],s):t.replace(/\{\{([^}]+)\}\}/g,(_,p)=>lit(p,s)??'')};
function arbre(n,s){
  if(n.nodeType===3)return{x:String(trou(n.textContent,s)??'')};
  if(n.nodeType!==1)return null;
  const g=n.localName,enf=(z)=>[...n.childNodes].map(c=>arbre(c,z)).filter(Boolean);
  if(g==='sc-for')return{t:'x-f',a:{style:'display:contents'},e:{},c:(trou(n.getAttribute('list'),s)||[]).map((v,i)=>({t:'x-f',a:{style:'display:contents'},e:{},c:enf({...s,[n.getAttribute('as')]:v,$index:i})}))};
  if(g==='sc-if')return trou(n.getAttribute('value'),s)?{t:'x-f',a:{style:'display:contents'},e:{},c:enf(s)}:{vide:1};
  const a={},e={};
  for(const q of n.attributes){const v=trou(q.value,s);if(q.name.startsWith('on'))e[q.name==='onchange'?'input':q.name.slice(2)]=v;else a[q.name]=v}
  return{t:g,ns:n.namespaceURI,a,e,c:enf(s)};
}
const genre=(v)=>v.vide?'#vide':v.x!==undefined?'#texte':v.t;
function cree(v){
  if(v.vide){const d=document.createComment('');d.g='#vide';return d}
  if(v.x!==undefined){const d=document.createTextNode(v.x);d.g='#texte';return d}
  const d=document.createElementNS(v.ns||'http://www.w3.org/1999/xhtml',v.t);d.g=v.t;d.ev={};d.at={};pose(d,v);return d;
}
function pose(d,v){
  for(const k in v.e){if(!(k in d.ev))d.addEventListener(k,(x)=>d.ev[k](x));d.ev[k]=v.e[k]}
  for(const k in v.a){const w=v.a[k];
    if(k==='value'&&d.localName!=='button'){if(d.value!==String(w))d.value=w;if(d.at[k]===undefined&&d.localName==='input')d.setAttribute('value',w);d.at[k]=w;continue}
    if(k==='checked'){d.checked=!!w;continue}
    if(d.at[k]===w)continue;d.at[k]=w;
    if(k==='disabled'){d.disabled=w===true||w==='';continue}
    d.setAttribute(k,w)}
  enfants(d,v.c);
  if('value'in v.a&&d.localName==='input'&&d.value!==String(v.a.value))d.value=v.a.value;
}
function enfants(d,c){
  c.forEach((v,i)=>{const o=d.childNodes[i];
    if(!o)d.append(cree(v));else if(o.g!==genre(v))o.replaceWith(cree(v));
    else if(v.x!==undefined){if(o.data!==v.x)o.data=v.x}else if(!v.vide)pose(o,v)});
  while(d.childNodes.length>c.length)d.lastChild.remove();
}
const etats=()=>Object.fromEntries(Object.entries(PAGES).filter(([,p])=>p.i).map(([n,p])=>[n,p.i.state]));
function monte(nom,avant){
  if(PAGES[nom])return PAGES[nom];
  const t=document.getElementById('page-'+nom).content,d=document.createElement('div');d.hidden=true;document.getElementById('site').append(d);
  const p=PAGES[nom]={d};
  if(SITE[nom]){const i=p.i=new SITE[nom]({});if(avant)i.state={...i.state,...avant,err:'',coeurs:i.state.coeurs,rapide:false};i.dessine=()=>enfants(d,[...t.childNodes].map(n=>arbre(n,i.renderVals_)).filter(Boolean));const brut=i.dessine;i.dessine=()=>{i.renderVals_=i.renderVals();brut();guette()};i.dessine()}
  else enfants(d,[...t.childNodes].map(n=>arbre(n,{})).filter(Boolean));
  guette();return p;
}
// Les choix faits sur l'accueil sont repris dans la réservation.
const DEPART={dur:1,nb:1,com:0,voix:0,son:1,lum:0},VILLES=['Fréjus','Saint-Raphaël','Puget-sur-Argens','Saint-Aygulf','Draguignan','Sainte-Maxime','Bagnols-en-Forêt','Les Issambres'];
let repris='';
function reprend(){
  const a=PAGES.accueil&&PAGES.accueil.i.state,r=PAGES.reserver;if(!a||!r||r.i.state.fini)return;
  const sig=Object.keys(DEPART).map(k=>a[k]).join();if(sig===repris)return;repris=sig;
  const o={};for(const k in DEPART)if(a[k]!==DEPART[k]){if(k==='com')o.v={...r.i.state.v,commune:VILLES[a.com]};else o[k]=a[k]}
  if(a.dur!==DEPART.dur||a.nb!==1||a.com)o.dur=a.dur;
  if(Object.keys(o).length)r.i.setState(o);
}
let ici='',memo={};
function va(){
  const h=decodeURIComponent(location.hash.slice(1))||'accueil',nom=TITRES[h]?h:'accueil';
  const p=monte(nom,memo[nom]);if(nom==='reserver')reprend();
  if(ici!==nom){for(const n in PAGES)PAGES[n].d.hidden=n!==nom;document.title=TITRES[nom]}
  const cible=nom===h?null:p.d.querySelector('#'+CSS.escape(h));
  if(cible){const y=cible.getBoundingClientRect().top+scrollY-(document.querySelector('header')?.offsetHeight||0);scrollTo({top:y,behavior:ici===nom?'smooth':'instant'})}
  else scrollTo({top:0,behavior:ici===nom?'smooth':'instant'});
  if(ici&&ici!==nom)p.d.animate?.([{opacity:0},{opacity:1}],{duration:260});
  ici=nom;
}
addEventListener('hashchange',va);
document.addEventListener('click',(e)=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===(location.hash||'#accueil')){e.preventDefault();va()}});
// Ce qui apparaît au défilement, le fil cousu sous le menu, le menu mobile.
const oeil=new IntersectionObserver((l)=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');oeil.unobserve(e.target)}}),{threshold:.18});
function guette(){document.querySelectorAll('[data-vu]:not([data-g])').forEach(e=>{e.dataset.g=1;oeil.observe(e)})}
const tete=document.querySelector('header'),bm=tete.querySelector('.burger');
const menu=(o)=>{tete.classList.toggle('ouvert',o);bm.textContent=o?'Fermer':'Menu';bm.setAttribute('aria-expanded',o)};
bm.addEventListener('click',()=>menu(!tete.classList.contains('ouvert')));
tete.addEventListener('click',(e)=>{if(e.target.closest('a'))menu(false)});
addEventListener('scroll',()=>{const h=document.documentElement;tete.style.setProperty('--p',h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))},{passive:true});
function demarre(d){memo=(d&&d.etats)||{};va()}
