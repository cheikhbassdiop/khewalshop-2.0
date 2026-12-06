var NUM="221772346512";
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1}):null;
function rv(){if(!io)return;document.querySelectorAll(".card,.feat div,.head,.loc .box").forEach(function(el){if(el.dataset.r)return;el.dataset.r=1;el.classList.add("rv");io.observe(el)})}
var bg=document.getElementById("bg"),lk=document.getElementById("lk");
bg.onclick=function(){var o=lk.classList.toggle("on");bg.classList.toggle("on",o);bg.setAttribute("aria-expanded",o)};
lk.addEventListener("click",function(e){if(e.target.tagName==="A"){lk.classList.remove("on");bg.classList.remove("on");bg.setAttribute("aria-expanded",false)}});
function wa(t){return "https://wa.me/"+NUM+"?text="+encodeURIComponent(t)}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa("Bonjour Khewal Shop 2.0, je souhaite avoir des informations sur vos articles.");a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-loc]").forEach(function(a){a.href=wa("Bonjour Khewal Shop 2.0, pouvez-vous m’indiquer l’emplacement exact de la boutique au marché Centenaire ?")});
var P=[
 {
  "n": "Robe asymétrique rose",
  "c": "Robes",
  "d": "Robe longue ajustée, épaule dénudée, très élégante.",
  "i": "images/01-robe-asymetrique-rose.jpg"
 },
 {
  "n": "Robe longue marron",
  "c": "Robes",
  "d": "Robe moulante à détail découpé, chic et confortable.",
  "i": "images/02-robe-longue-marron.jpg"
 },
 {
  "n": "Robes vichy dos nu",
  "c": "Robes",
  "d": "Robes longues à carreaux, coupe évasée, disponibles en plusieurs couleurs.",
  "i": "images/03-robes-vichy-dos-nu.jpg"
 },
 {
  "n": "Robes longues imprimées",
  "c": "Robes",
  "d": "Imprimés colorés, manches longues, plusieurs coloris.",
  "i": "images/04-robes-longues-imprimees.jpg"
 },
 {
  "n": "Boubou jaune brodé",
  "c": "Tenues africaines",
  "d": "Boubou fluide avec broderies vertes, parfait pour les cérémonies.",
  "i": "images/05-boubou-jaune-brode.jpg"
 },
 {
  "n": "Ensemble sweat marron",
  "c": "Ensembles",
  "d": "Sweat à capuche et pantalon large assorti.",
  "i": "images/06-ensemble-sweat-marron.jpg"
 },
 {
  "n": "Ensemble gris pantalon large",
  "c": "Ensembles",
  "d": "Haut court manches longues et pantalon fluide.",
  "i": "images/07-ensemble-gris-pantalon-large.jpg"
 },
 {
  "n": "Ensemble sport noir",
  "c": "Ensembles",
  "d": "Veste, top et legging pour un look sport chic.",
  "i": "images/08-ensemble-sport-noir.jpg"
 },
 {
  "n": "Chemise et pantalon large",
  "c": "Ensembles",
  "d": "Chemise orange et pantalon vert menthe, très tendance.",
  "i": "images/09-chemise-et-pantalon-large.jpg"
 },
 {
  "n": "Ensemble enfant bleu",
  "c": "Enfants",
  "d": "Sweat à capuche et jogging pour garçon.",
  "i": "images/10-ensemble-enfant-bleu.jpg"
 },
 {
  "n": "Robe courte ajustée rose",
  "c": "Robes",
  "d": "Robe moulante à col licou, élégante pour vos sorties.",
  "i": "images/11-robe-courte-ajustee-rose.jpg"
 },
 {
  "n": "Robe sirène verte",
  "c": "Robes",
  "d": "Épaule asymétrique et bas en dentelle, très chic.",
  "i": "images/12-robe-sirene-verte.jpg"
 },
 {
  "n": "Robe longue tie-dye",
  "c": "Robes",
  "d": "Robe moulante manches longues aux couleurs vives.",
  "i": "images/13-robe-longue-tie-dye.jpg"
 },
 {
  "n": "Robe orange à volants",
  "c": "Robes",
  "d": "Robe mi-longue avec col et poignets blancs.",
  "i": "images/14-robe-orange-a-volants.jpg"
 },
 {
  "n": "Robe longue à carreaux",
  "c": "Robes",
  "d": "Robe fluide bicolore, motif carreaux, coupe confortable.",
  "i": "images/15-robe-longue-a-carreaux.jpg"
 },
 {
  "n": "Ensemble marron veste et pantalon",
  "c": "Ensembles",
  "d": "Veste ceinturée et pantalon large, look professionnel.",
  "i": "images/16-ensemble-marron-veste-et-pantalon.jpg"
 },
 {
  "n": "Ensemble marron t-shirt et pantalon",
  "c": "Ensembles",
  "d": "Ensemble ajusté et confortable pour tous les jours.",
  "i": "images/17-ensemble-marron-t-shirt-et-pantalon.jpg"
 },
 {
  "n": "Ensemble bordeaux sport",
  "c": "Ensembles",
  "d": "Veste courte et pantalon cargo, style sport chic.",
  "i": "images/18-ensemble-bordeaux-sport.jpg"
 },
 {
  "n": "Chemise rose à carreaux",
  "c": "Chemises",
  "d": "Chemise à poches, manches courtes, coupe ample.",
  "i": "images/19-chemise-rose-a-carreaux.jpg"
 },
 {
  "n": "Chemises en 5 coloris",
  "c": "Chemises",
  "d": "Rose, marron, noir, gris et jaune : choisissez votre couleur.",
  "i": "images/20-chemises-en-5-coloris.jpg"
 },
 {
  "n": "Chemise rayée rose",
  "c": "Chemises",
  "d": "Chemise légère à rayures, parfaite avec un jean.",
  "i": "images/21-chemise-rayee-rose.jpg"
 },
 {
  "n": "Ensemble enfant corail",
  "c": "Enfants",
  "d": "T-shirt et pantalon large pour fille, confortable et stylé.",
  "i": "images/22-ensemble-enfant-corail.jpg"
 }
];
var SITE="https://khewalshop20.vercel.app/";
var cats=["Tous"].concat(P.map(function(p){return p.c}).filter(function(c,i,a){return a.indexOf(c)===i}));
var cur="Tous",F=document.getElementById("f"),G=document.getElementById("g");
function ref(n){return "KS-"+(n<10?"0":"")+n}
function orderMsg(p,n){
return "Bonjour Khewal Shop 2.0 👋\nJe souhaite commander cet article :\n\n🛍️ *"+p.n+"*\n🔖 Réf. : "+ref(n)+"\n📂 Catégorie : "+p.c+"\n🖼️ Photo : "+SITE+p.i+"\n🔗 Article sur le site : "+SITE+"#article-"+n+"\n\nPouvez-vous me donner le prix et les tailles disponibles ?"}
function render(){
F.innerHTML="";cats.forEach(function(c){var b=document.createElement("button");b.textContent=c;if(c===cur)b.className="on";b.onclick=function(){cur=c;render()};F.appendChild(b)});
G.innerHTML="";P.forEach(function(p,k){if(cur!=="Tous"&&p.c!==cur)return;var n=k+1;
var d=document.createElement("article");d.className="card";d.id="article-"+n;
d.innerHTML='<img src="'+p.i+'" alt="'+p.n+'" loading="lazy"><div class="b"><small>'+p.c+' · '+ref(n)+'</small><h3>'+p.n+'</h3><p>'+p.d+'</p><a class="btn wa" target="_blank" rel="noopener" href="'+wa(orderMsg(p,n))+'">Commander sur WhatsApp</a></div>';
d.querySelector("img").onclick=function(e){var l=document.getElementById("lb");l.querySelector("img").src=e.target.src;l.classList.add("on")};
G.appendChild(d)});rv()}
function openHash(){var m=location.hash.match(/^#article-(\d+)$/);if(!m)return;if(cur!=="Tous"){cur="Tous";render()}
var el=document.getElementById("article-"+m[1]);if(!el)return;el.classList.add("in","hl");setTimeout(function(){el.scrollIntoView({behavior:"smooth",block:"center"})},150)}
render();openHash();window.addEventListener("hashchange",openHash);
