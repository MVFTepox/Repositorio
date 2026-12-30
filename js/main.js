{
// Pega aquí la dirección de tu perfil y aparecerán los botones de GitHub.
const GITHUB="";
// Pega aquí el enlace del cortometraje (YouTube o Vimeo) y aparecerá el botón para verlo.
const CORTO="https://youtu.be/DTa6gag26Ug";
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if(GITHUB)$$('.gh').forEach(a=>{a.href=GITHUB;a.hidden=false});
// Ramas: la capa activa queda arriba y la anterior pasa al fondo
const sec=$('.capas'),pas=$$('.pasos li'),pl=$$('.pl'),N=pl.length;let act=-1;
const capas=()=>{const q=sec.getBoundingClientRect(),i=Math.min(N-1,Math.floor(Math.min(1,Math.max(0,-q.top/(q.height-innerHeight)))*N));
  if(i===act)return;const an=act;act=i;pas.forEach((e,k)=>{e.classList.toggle('on',k===i);e.firstChild.setAttribute('aria-expanded',k===i)});
  const g=innerWidth<=820?27:42;
  pl.forEach((e,k)=>{const d=(k-i+N)%N,o=(k-an+N)%N,z=((N-1)/2-d)*g+(d?0:g*.7),sal=an>=0&&Math.abs(d-o)>N/2;
    if(sal){e.style.transition='none';if(!quieto)e.animate([{opacity:0},{opacity:1}],450)}
    e.style.transform=`translateZ(${z}px)`;if(sal){e.offsetWidth;e.style.transition=''}})};
addEventListener('scroll',capas,{passive:true});addEventListener('resize',()=>{act=-1;capas()});capas();
pas.forEach((e,k)=>{e.firstChild.onclick=()=>scrollTo({top:sec.offsetTop+(sec.offsetHeight-innerHeight)*(k+.5)/N,behavior:quieto?'auto':'smooth'});
  const a=e.querySelector('a');a.onclick=()=>{if(a.dataset.fil)fil(a.dataset.fil);if(a.dataset.tab)abrir($('#'+a.dataset.tab))}});

// Filtros: al abrir solo se ven los destacados
const gr=$('#gr'),fb=$$('.fil button'),mas=$('#mas');
const fil=(f,mov)=>{fb.forEach(y=>y.setAttribute('aria-pressed',y.dataset.f===f));let n=0;
  $$('#gr article').forEach(a=>{a.hidden=f==='top'?!('t' in a.dataset):f!=='todo'&&a.dataset.c!==f;n+=!a.hidden});
  gr.classList.toggle('fl',!['top','todo'].includes(f));gr.classList.toggle('uno',n===1);mas.hidden=f==='todo';
  if(mov&&window.gsap&&!quieto)gsap.fromTo('#gr article:not([hidden])',{y:24,opacity:0},{y:0,opacity:1,duration:.45,stagger:.05,overwrite:true});if(mov)window.ScrollTrigger?.refresh()};
fb.forEach(x=>x.onclick=()=>fil(x.dataset.f,true));mas.onclick=()=>{fil('todo',true);fb.at(-1).focus({preventScroll:true})};fil('top');

// Pestañas de diseño
const tb=$$('[role=tab]');
const abrir=b=>{tb.forEach(x=>{const s=x===b;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!s});
  if(window.gsap&&!quieto)gsap.fromTo('#'+b.getAttribute('aria-controls'),{opacity:0},{opacity:1,duration:.4,overwrite:true});window.ScrollTrigger?.refresh()};
tb.forEach((b,i)=>{b.onclick=()=>abrir(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tb[(i+d+tb.length)%tb.length];abrir(n);n.focus()}}});

// Contacto
$('#cop').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('fraire.tepox.mario.valentin@gmail.com');b.textContent='Correo copiado'}catch{b.textContent='Selecciona el correo para copiarlo'}setTimeout(()=>b.textContent='Copiar correo',2200)};
$('#yo2').setAttribute('href',$('.yo image').getAttribute('href'));

// Avance del cortometraje: solo corre cuando se ve en pantalla
if(CORTO){$('#vco').href=CORTO;$('#vco').hidden=false}
const te=$('#tea'),pb=$('#pau');let par=matchMedia('(prefers-reduced-motion:reduce)').matches;
const eti=()=>pb.textContent=par?'Reproducir avance':'Pausar avance';eti();
new IntersectionObserver(e=>{e[0].isIntersecting&&!par?te.play().catch(()=>{par=true;eti()}):te.pause()},{threshold:.2}).observe(te);
pb.onclick=()=>{par=!par;par?te.pause():te.play().catch(()=>{});eti()};

// Ampliar piezas de diseño
const zo=$('#zo'),zs=zo.querySelector('.zs');$$('.pz button,.ph,.ft button,.zm').forEach(b=>b.onclick=()=>{const w=b.closest('.wire'),i=w&&b.querySelector('.wf')||b.querySelector('.fin')||b.querySelector('img'),z=zo.querySelector('img');z.src=i.src;z.alt=i.alt;zs.className='zs'+(b.matches('.ph')?' la':'')+(b.matches('.wb')?' an':'');zo.showModal();zs.scrollTop=0});$$('.tg2 button').forEach(x=>x.onclick=()=>{$$('.tg2 button').forEach(y=>y.setAttribute('aria-pressed',y===x));$('#crm').classList.toggle('wire',!!x.dataset.w)});zo.onclick=e=>{if(e.target===zo)zo.close()};

// Menú: siempre hay una sola sección marcada
const ls=$$('nav a'),ss=ls.map(a=>$(a.getAttribute('href')));
const menu=()=>{let k=-1;ss.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});if(scrollY>10&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=ls.length-1;ls.forEach((a,i)=>a.classList.toggle('on',i===k))};
addEventListener('scroll',menu,{passive:true});addEventListener('resize',menu);menu();

// Animaciones (si GSAP no carga, todo se ve igual, sin movimiento)
if(window.gsap&&!quieto){
  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline({defaults:{ease:'power4.out'}}).from('.hero h1 span',{yPercent:60,opacity:0,duration:.9,stagger:.09}).from('.hero .ld',{y:24,opacity:0,duration:.7,stagger:.08},.35).from('.yo',{yPercent:18,opacity:0,duration:1},.1).from('.v1,.v2',{scale:.4,opacity:0,duration:.9,stagger:.12},.4).from('.lg',{scale:0,duration:.7,stagger:.1,ease:'back.out(2)'},.7);
  if(matchMedia('(hover:hover)').matches){const q=$$('[data-p]').map(e=>[+e.dataset.p,gsap.quickTo(e,'x',{duration:.9,ease:'power3'}),gsap.quickTo(e,'y',{duration:.9,ease:'power3'})]);
    $('.hero').addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;q.forEach(([p,a,b])=>{a(x*p);b(y*p)})})}
  $$('.per h2,.per .en,.per .cu,.ing,.cg article').forEach(a=>gsap.from(a,{y:50,opacity:0,duration:.7,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:a,start:'top 94%'}}));
  $$('.gan').forEach(g=>gsap.from(g.querySelectorAll('.fi div'),{scaleX:0,duration:1,stagger:.2,delay:.25,ease:'power3.inOut',scrollTrigger:{trigger:g,start:'top 88%'}}));
  $$('.fa').forEach(f=>gsap.from(f.querySelectorAll('li'),{scale:.6,opacity:0,duration:.5,stagger:.04,ease:'back.out(1.7)',clearProps:'all',scrollTrigger:{trigger:f,start:'top 90%'}}));
}
}
