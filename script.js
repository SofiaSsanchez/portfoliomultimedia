(function(){
  var dot=document.getElementById('dot'),st=document.querySelector('.staff'),ys=[0,.25,.5,.75,1],h=120;
  function move(x,y){
    var r=st.getBoundingClientRect(),py=y-r.top,best=0,d=1e9;
    ys.forEach(function(v,i){var dd=Math.abs(py-v*h);if(dd<d){d=dd;best=v*h}});
    dot.style.transform='translate('+Math.max(0,Math.min(r.width,x))+'px,'+best+'px)';
  }
  window.addEventListener('pointermove',function(e){move(e.clientX,e.clientY)});
  window.__dot=function(){move(window.innerWidth*.72,st.getBoundingClientRect().top+h*.5)};
})();

(function(){
var T={"home": "Sofia — Diseño multimedial", "solari": "Solari — Sofia", "voz": "Voz y aplausos — Sofia", "vhs": "Recomendaster Video — Sofia", "radio": "Comunidad RED 92 — Sofia"};
function show(){
  var id=location.hash.slice(1),v=document.getElementById('v-'+id),anchor=null;
  if(!v){anchor=id&&document.getElementById(id);id='home';v=document.getElementById('v-home')}
  document.querySelectorAll('.view').forEach(function(e){e.classList.toggle('on',e===v)});
  document.title=T[id];
  if(id==='home'&&window.__dot)window.__dot();
  if(anchor)anchor.scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',show);show();
})();

(function(){
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var c=document.getElementById('clk');function t(){c.textContent=new Date().toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Argentina/Buenos_Aires'})}t();setInterval(t,20000);
if(!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.row,.work h2,.about p,.about small,.meta,.paper h2,.paper p,.flow,.btns,figure').forEach(function(el){el.classList.add('rv');io.observe(el)})}
var ac,N=[783.99,659.25,587.33,440,329.63];
var cov=document.querySelector('.cover');
cov.addEventListener('pointerdown',function(e){
if(e.target.closest('a'))return;
var st=document.querySelector('.staff').getBoundingClientRect();
var i=Math.round(Math.max(0,Math.min(1,(e.clientY-st.top)/st.height))*4);
var d=document.getElementById('dot');d.classList.remove('ping');void d.offsetWidth;d.classList.add('ping');
try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();var n=ac.currentTime,g=ac.createGain();
g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.16,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+1.3);g.connect(ac.destination);
[['sine',1],['triangle',2]].forEach(function(p,k){var o=ac.createOscillator();o.type=p[0];o.frequency.value=N[i]*p[1];
var gg=ac.createGain();gg.gain.value=k?.25:1;o.connect(gg);gg.connect(g);o.start(n);o.stop(n+1.4)})}catch(_){}
});
})();

(function(){
var b=document.getElementById('fab'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function upd(){
var home=document.getElementById('v-home').classList.contains('on');
if(home){b.textContent='↑ Arriba';b.dataset.mode='top';b.classList.toggle('show',window.scrollY>500)}
else{b.textContent='← Inicio';b.dataset.mode='home';b.classList.add('show')}}
b.addEventListener('click',function(){
if(b.dataset.mode==='home'){location.hash='home'}
else{window.scrollTo({top:0,behavior:rm?'auto':'smooth'})}});
addEventListener('scroll',upd,{passive:true});addEventListener('hashchange',upd);upd();
})();