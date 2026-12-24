SITE['reserver']=(()=>{
const FONDS=['#E9EFFC','#FBE6E9','#E9EFFC','#FBE6E9','#E9EFFC','#FBE6E9','#E9EFFC'];
const DUR=[['30 min',35],['45 min',45],['1 h',55]];
const mail=(t)=>/^\S+@\S+\.\S+$/.test(t);
const enHaut=()=>{try{if(window.scrollY>160)window.scrollTo({top:0,behavior:'smooth'})}catch(_){}};
const VOIX=['Silence','Chuchotements','Bruits légers (ASMR, tuktuktuk…)'],SONS=['Sans','Bruit de pluie','Rivière','Feu de cheminée','Petits oiseaux','Orage','Bruit du train'],ZONES=['Dos','Bras','Mains','Oreilles','Crâne','Jambes','Nuque','Cheveux'],LUM=['Tamisée','Dans le noir','Pleine lumière'];
const COM=[['Fréjus',0],['Saint-Raphaël',0],['Puget-sur-Argens',0],['Saint-Aygulf',0],['Draguignan',5],['Sainte-Maxime',5],['Bagnols-en-Forêt',5],['Les Issambres',5]];
const HEURES=['10:00','11:30','14:00','15:30','17:00','18:30'];
const JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const plat=(t)=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,' ').replace(/^(st) /,'saint ').trim();
const VIDE={lieu:false,dur:0,nb:1,jour:null,heure:null,voix:0,son:0,zones:[],lum:0,v:{adresse:'',commune:'',acces:'',prenom:'',email:'',tel:'',code:''},femme:false,err:'',fini:false,rapide:false};
class Component extends DCLogic {
state={...VIDE,e:Math.min(7,Math.max(1,Number(this.props&&this.props.etape)||1))};
componentWillUnmount(){clearTimeout(this.t)}
renderVals(){
const s=this.state,set=(o)=>this.setState({err:'',...o});
const col=(a)=>({actif:a,fond:a?'#1B1714':'#FFFDF8',encre:a?'#FFFDF8':'#1B1714'});
const puce=(l,k)=>l.map((n,i)=>({nom:n,choisir:()=>set({[k]:i}),...col(s[k]===i)}));
const auj=new Date();auj.setHours(12,0,0,0);
const date=(i)=>{const d=new Date(auj);d.setDate(d.getDate()+i);return d};
const texte=(d)=>JOURS[d.getDay()]+' '+(d.getDate()===1?'1er':d.getDate())+' '+MOIS[d.getMonth()];
const maj=(t)=>t[0].toUpperCase()+t.slice(1);
const trou=(auj.getDay()+6)%7;
const pris=(i,h)=>(i*7+h*5)%4===0;
const jours=[];
for(let i=0;i<trou;i++)jours.push({n:'0',vis:'hidden',off:true,actif:false,long:'',choisir:()=>{},fond:'#FFFDF8',encre:'#1B1714'});
for(let i=1;i<=30;i++){const d=date(i-1),off=i===1||d.getDay()===0;jours.push({n:String(d.getDate()),vis:'visible',off,long:maj(texte(d)),choisir:()=>set({jour:i-1,heure:null}),...col(s.jour===i-1)})}
const f=date(29),mois=MOIS[auj.getMonth()]+(f.getMonth()!==auj.getMonth()?' et '+MOIS[f.getMonth()]:'');
const c=plat(s.v.commune),exact=COM.find(o=>plat(o[0])===c),prop=c.length>1&&!exact?COM.filter(o=>plat(o[0]).includes(c)):[];
const tr=exact?exact[1]:0,u=DUR[s.dur][1]-(s.nb>1?5:0),tot=u*s.nb+tr;
const trajet=exact?(tr?'Déplacement à '+exact[0]+' : + '+tr+' €':'Déplacement inclus à '+exact[0]+' !'):(c.length>3&&!prop.length?'Le tarif du déplacement te sera confirmé avec ton créneau.':'');
const va=(e)=>{clearTimeout(this.t);set({e,rapide:true});enHaut();this.t=setTimeout(()=>this.setState({rapide:false}),1200)};
const ctl=()=>{if(s.e===1&&!s.lieu)return'Choisis d’abord une ville ou une tournée.';if(s.e===3&&s.jour===null)return'Choisis un jour dans le calendrier.';if(s.e===3&&!s.heure)return'Choisis un créneau pour ce jour.';if(s.e===5&&(!s.v.adresse.trim()||!s.v.commune.trim()))return'Il manque l’adresse ou la commune.';if(s.e===6&&!s.v.prenom.trim())return'Il manque ton prénom.';if(s.e===6&&!mail(s.v.email))return'Vérifie ton e-mail : il doit ressembler à prenom@exemple.fr.';if(s.e===6&&!s.femme)return'Coche la case pour continuer.';return''};
const quand=s.jour===null?'':maj(texte(date(s.jour)))+(s.heure?' à '+s.heure:'');
const seance=DUR[s.dur][0]+', '+s.nb+(s.nb>1?' personnes':' personne');
const envies=[VOIX[s.voix],s.son?SONS[s.son]:'Sans ambiance sonore','Lumière : '+LUM[s.lum].toLowerCase(),s.zones.length?'À éviter : '+s.zones.map(i=>ZONES[i].toLowerCase()).join(', '):''].filter(Boolean).join('. ');
const ou=[s.v.adresse,exact?exact[0]:s.v.commune].filter(Boolean).join(', ');
const contact=[s.v.prenom,s.v.email,s.v.tel].filter(Boolean).join(', ');
const L=[['Où',s.lieu?'Fréjus et Saint-Raphaël':'',1],['Séance',s.e>1?seance:'',2],['Quand',quand,3],['Tes envies',s.e>3?envies:'',4],['Adresse',ou,5],['Toi',contact,6]].filter(l=>l[1]);
const v=s.v,c_={};Object.keys(v).forEach(k=>{c_[k]=(ev)=>set({v:{...s.v,[k]:ev.target.value}})});
return {
fond:s.fini?'#FBE6E9':FONDS[s.e-1],enCours:!s.fini,fini:s.fini,vitesse:s.rapide||s.fini?'vite':'',
e1:s.e===1,e2:s.e===2,e3:s.e===3,e4:s.e===4,e5:s.e===5,e6:s.e===6,e7:s.e===7,
marche:((s.e-1)/6*100)+'%',barre:(4+(s.e-1)/6*96)+'%',compteur:'Étape '+s.e+' sur 7',
lieu:()=>set({lieu:true}),lieuOk:s.lieu,lieuFond:s.lieu?'#1B1714':'#FFFDF8',lieuEncre:s.lieu?'#FFFDF8':'#1B1714',
durees:DUR.map((o,i)=>({nom:o[0],prix:o[1]+' €',choisir:()=>set({dur:i}),...col(s.dur===i)})),
nb:s.nb,moins:()=>set({nb:Math.max(1,s.nb-1)}),plus:()=>set({nb:Math.min(8,s.nb+1)}),
mois:maj(mois),semaine:['lun','mar','mer','jeu','ven','sam','dim'],jours,jourOk:s.jour!==null,jourTexte:s.jour===null?'':maj(texte(date(s.jour))),
creneaux:HEURES.map((h,i)=>({nom:h,off:s.jour!==null&&pris(s.jour,i),choisir:()=>set({heure:h}),...col(s.heure===h)})),
voix:puce(VOIX,'voix'),sons:puce(SONS,'son'),lumieres:puce(LUM,'lum'),
zones:ZONES.map((n,i)=>({nom:n,choisir:()=>set({zones:s.zones.includes(i)?s.zones.filter(z=>z!==i):[...s.zones,i]}),...col(s.zones.includes(i))})),
v,c:c_,propOk:prop.length>0,propositions:prop.map(o=>({nom:o[0],choisir:()=>set({v:{...s.v,commune:o[0]}}),...col(false)})),trajetTexte:trajet,
femme:s.femme,basculeFemme:()=>set({femme:!s.femme}),
lignes:(s.e===7?[]:L).map(l=>({k:l[0],v:l[1]})),relecture:L.map(l=>({k:l[0],v:l[1],aria:'Modifier : '+l[0],aller:()=>va(l[2])})),
total:tot+' €',mention:exact?(tr?'dont '+tr+' € de déplacement':'déplacement inclus'):'pour '+DUR[s.dur][0]+', hors déplacement éventuel',
erreur:s.err,peutRetour:s.e>1,retour:()=>va(s.e-1),suite:()=>{const m=ctl();if(m){this.setState({err:m});return}if(s.e===7){set({fini:true});enHaut()}else va(s.e+1)},suiteTexte:s.e===7?'Envoyer ma demande':'Continuer',
merci:(s.v.prenom?'Merci '+s.v.prenom+'. ':'')+'Tendre Papouilles regarde ton créneau et te le confirme par e-mail.',
refaire:()=>set({...VIDE,e:1})
};
}
}

return Component})();
