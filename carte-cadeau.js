SITE['carte-cadeau']=(()=>{
const FONDS=['#DCE7EE','#F9D9D6','#FBEBB8','#F3C9A8','#D8E6CC','#F9D9D6','#DCE7EE'];
const DUR=[['30 min',35],['45 min',45],['1 h',55]];
const mail=(t)=>/^\S+@\S+\.\S+$/.test(t);
const enHaut=()=>{try{if(window.scrollY>160)window.scrollTo({top:0,behavior:'smooth'})}catch(_){}};
const COUL=[['Crème','#FFFDF8','#1B1714','#D8E6CC'],['Rouge','#C4321F','#FFFDF8','#FBEBB8'],['Beurre','#FBEBB8','#1B1714','#C4321F'],['Nuit','#23293F','#FFFDF8','#FFFDF8']];
const VIDE={type:0,dur:1,montant:50,coul:0,v:{elle:'',elleMail:'',de:'',mot:'',nom:'',mail:''},err:'',fini:false,rapide:false};
class Component extends DCLogic {
state={...VIDE,e:Math.min(4,Math.max(1,Number(this.props&&this.props.etape)||1))};
componentWillUnmount(){clearTimeout(this.t)}
renderVals(){
const s=this.state,set=(o)=>this.setState({err:'',...o}),v=s.v;
const vif=(o)=>{clearTimeout(this.t);set({...o,rapide:true});this.t=setTimeout(()=>this.setState({rapide:false}),900)};
const col=(a)=>({actif:a,fond:a?'#1B1714':'#FFFDF8',encre:a?'#FFFDF8':'#1B1714'});
const prix=s.type?s.montant:DUR[s.dur][1],C=COUL[s.coul];
const ctl=()=>{if(s.e===2&&!v.elle.trim())return'Il manque le prénom de la destinataire.';if(s.e===2&&!mail(v.elleMail))return'Vérifie son e-mail : il doit ressembler à prenom@exemple.fr.';if(s.e===2&&!v.de.trim())return'Dis-nous de la part de qui.';if(s.e===3&&!v.nom.trim())return'Il manque ton nom.';if(s.e===3&&!mail(v.mail))return'Vérifie ton e-mail : il doit ressembler à prenom@exemple.fr.';return''};
const c={};Object.keys(v).forEach(k=>{c[k]=(ev)=>set({v:{...s.v,[k]:ev.target.value}})});
const valeur=s.type?'un bon de '+s.montant+' €':'une séance de '+DUR[s.dur][0];
return {
fond:s.fini?'#D8E6CC':['#F9D9D6','#DCE7EE','#FBEBB8','#F9D9D6'][s.e-1],enCours:!s.fini,fini:s.fini,vitesse:s.rapide||s.fini?'vite':'',saut:s.rapide?'saute':'',
e1:s.e===1,e2:s.e===2,e3:s.e===3,e4:s.e===4,barre:(s.e/4*100)+'%',compteur:'Étape '+s.e+' sur 4',
types:['une prestation','un montant libre'].map((n,i)=>({nom:n,choisir:()=>vif({type:i}),...col(s.type===i)})),presta:!s.type,libre:!!s.type,
durees:DUR.map((o,i)=>({nom:o[0],prix:o[1]+' €',choisir:()=>vif({dur:i}),...col(s.dur===i)})),
montant:s.montant,changeMontant:(ev)=>set({montant:Number(ev.target.value)}),
couleurs:COUL.map((o,i)=>({nom:o[0],choisir:()=>vif({coul:i}),...col(s.coul===i)})),
carteFond:C[1],carteEncre:C[2],dessous:C[3],carteFiltre:'none',
valeur,pour:v.elle.trim()||'…',dePart:v.de.trim()||'…',v,c,compte:v.mot.length+' / 300',
lignes:[['Cadeau',valeur],['Pour',[v.elle,v.elleMail].filter(Boolean).join(', ')],['De la part de',v.de],['Reçu envoyé à',v.mail]].filter(l=>l[1]).map(l=>({k:l[0],v:l[1]})),
prix:prix+' €',erreur:s.err,peutRetour:s.e>1,retour:()=>{set({e:s.e-1});enHaut()},
suite:()=>{const m=ctl();if(m){this.setState({err:m});return}if(s.e===4)set({fini:true});else set({e:s.e+1});enHaut()},suiteTexte:s.e===4?'payer '+prix+' €':'continuer',
merci:(v.elle?v.elle+' reçoit':'Elle reçoit')+' sa carte par e-mail, avec ton message et un code pour réserver quand elle veut.',refaire:()=>set({...VIDE,e:1})
};
}
}

return Component})();
