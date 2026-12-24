SITE['accueil']=(()=>{
const B='img/';
const im=(n)=>'img/p-'+n+'-blanc.svg';const P={pluie:im('pluie'),riviere:im('riviere'),feu:im('feu'),orage:im('orage'),train:im('train'),plume:im('plume'),lampe:im('tamisee'),lune:im('noir'),soleil:im('lumiere')};
const VOIX=[['Silence','en silence'],['Chuchotements','avec des chuchotements'],['Bruits légers (ASMR, tuktuktuk…)','avec des tuktuktuk']];
const SONS=[['Sans ambiance sonore','',null],['Bruit de pluie','sous la pluie','pluie'],['Rivière','au bord de la rivière','riviere'],['Feu de cheminée','au coin du feu','feu'],['Petits oiseaux','avec les petits oiseaux','plume'],['Orage','pendant l’orage','orage'],['Bruit du train','dans le train','train']];
const LUM=[['Tamisée','lumière tamisée','lampe','#F3C9A8','#F9E0C6','#1B1714'],['Dans le noir','dans le noir','lune','#23293F','#343C5C','#FFFDF8'],['Pleine lumière','en pleine lumière','soleil','#FBEBB8','#FFF8DF','#1B1714']];
const DUR=[['30 min',35,'#F9D9D6'],['45 min',45,'#D8E6CC'],['1 h',55,'#FBEBB8']];
const COM=[['Fréjus',0],['Saint-Raphaël',0],['Puget-sur-Argens',0],['Saint-Aygulf',0],['Draguignan',5],['Sainte-Maxime',5],['Bagnols-en-Forêt',5],['Les Issambres et alentours',5]];
const FAQ=[['C’est pour qui ?','Les séances sont réservées aux femmes.'],['Où se passe la séance ?','Chez toi. Tendre Papouilles est basée à Fréjus et se déplace dans le Var, les Alpes-Maritimes et à Marseille, par tournées.'],['Comment se passe une séance ?','Papouilles relaxantes, massage crânien, objets sensoriels. Tout est adapté à toi : silence ou chuchotements, ambiance sonore, zones à éviter, lumière. C’est toi qui décides.'],['On peut réserver à plusieurs ?','Oui : −5 € par personne pour toute séance à plusieurs au même domicile.'],['Est-ce un soin médical ?','Non. C’est un soin bien-être, sans visée thérapeutique.'],['Comment annuler ou déplacer une séance ?','Réponse à compléter ensemble avant la mise en ligne.'],['Comment se passe le paiement ?','Réponse à compléter ensemble avant la mise en ligne.'],['Combien de temps une carte cadeau est-elle valable ?','Réponse à compléter ensemble avant la mise en ligne.']];
class Component extends DCLogic {
state={menu:false,coeurs:[],n:0,voix:0,son:1,lum:0,dur:1,nb:1,com:0};
componentWillUnmount(){clearTimeout(this.t)}
renderVals(){
const s=this.state,set=(o)=>this.setState(o);
const puce=(liste,cle,sombre)=>liste.map((o,i)=>({nom:o[0],actif:s[cle]===i,choisir:()=>set({[cle]:i}),fond:s[cle]===i?(sombre?'#FBEBB8':'#1B1714'):'#FFFDF8',encre:s[cle]===i?(sombre?'#1B1714':'#FFFDF8'):'#1B1714'}));
const nuit=s.lum===1,L=LUM[s.lum],S=SONS[s.son],V=VOIX[s.voix];
const pos=[['34%','46%'],['52%','40%'],['43%','60%'],['24%','56%'],['64%','58%'],['56%','68%']];
const pluie=S[2]==='pluie';
const prix=DUR[s.dur][1],u=s.nb>1?prix-5:prix,tr=COM[s.com][1],tot=u*s.nb+tr;
const mots=['papouilles relaxantes','massage crânien','objets sensoriels','relaxation nerveuse'];
const let_=(t,d,alt)=>t.split('').map((c,i)=>({c,d:(d+i*0.055)+'s',v:alt.includes(i)?'"ss01"':'normal'}));
return {
menu:s.menu,menuTexte:s.menu?'fermer':'menu',basculeMenu:()=>set({menu:!s.menu}),
mot1:let_('tendre',0,[5]),mot2:let_('papouilles',0.25,[2,7]),
vitesse:s.coeurs.length?'vite':'',coeurs:s.coeurs,
papouille:()=>{const n=s.n+1;clearTimeout(this.t);set({n,coeurs:[0,1,2,3,4].map(i=>({x:(12+i*18+(n%3)*3)+'%'}))});this.t=setTimeout(()=>set({coeurs:[]}),1400)},
ruban:[...mots,...mots,...mots,...mots],
voix:puce(VOIX,'voix',nuit),sons:puce(SONS,'son',nuit),lumieres:puce(LUM,'lum',nuit),
scene:{classe:'l'+s.lum,vent:S[2]==='orage'?'agite':'',fond:L[3],carte:L[4],encre:L[5],astre:P[L[2]],filtre:nuit?'invert(1)':'none',phrase:(t=>t[0].toUpperCase()+t.slice(1))([V[1],S[1],L[1]].filter(Boolean).join(', ')),motifs:S[2]?pos.map((p,i)=>({x:p[0],y:pluie?'0':p[1],w:(i%2?64:84)+'px',d:(-i*0.43)+'s',img:P[S[2]],anim:pluie?'t-tombe':'t-flotte'})):[]},
durees:DUR.map((o,i)=>({nom:o[0],prix:o[1]+' €',actif:s.dur===i,choisir:()=>set({dur:i}),fond:s.dur===i?'#1B1714':o[2],encre:s.dur===i?'#FFFDF8':'#1B1714'})),
nb:s.nb,moins:()=>set({nb:Math.max(1,s.nb-1)}),plus:()=>set({nb:Math.min(8,s.nb+1)}),
communes:puce(COM,'com',false),
devis:{ligne:s.nb+(s.nb>1?' personnes':' personne')+', '+u+' € chacune'.replace(s.nb>1?'':' chacune',''),trajet:tr?'Déplacement : + '+tr+' €':'Déplacement inclus',total:tot+' €'},
faq:FAQ.map(f=>({q:f[0],r:f[1]}))
};
}
}

return Component})();
