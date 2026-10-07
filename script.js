const cursor=document.getElementById('cursor'),ring=document.getElementById('cursorRing'),cursorLabel=document.getElementById('cursorLabel');
const finePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;

if(finePointer&&cursor&&ring){
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
document.addEventListener('mousemove',e=>{
mx=e.clientX;my=e.clientY;
cursor.style.left=mx-6+'px';cursor.style.top=my-6+'px';
});
function animateCursor(){
rx+=(mx-rx)*.12;ry+=(my-ry)*.12;
ring.style.left=rx-18+'px';ring.style.top=ry-18+'px';
requestAnimationFrame(animateCursor);
}
animateCursor();
const targets=[
['.trek-card','EXPLORE'],
['.trek-btn','VIEW'],
['.gallery-item','VIEW'],
['.whatsapp-float','↗'],
['.modal-close','×'],
['.theme-toggle','THEME'],
['.nav-cta,.btn-primary,.modal-book','→']
];
document.addEventListener('mouseover',e=>{
const hit=targets.find(x=>e.target.closest(x[0]));
if(cursorLabel)cursorLabel.textContent=hit?hit[1]:'';
cursor.classList.toggle('has-context',!!hit);
ring.style.transform=hit?'scale(1.45)':'scale(1)';
ring.style.borderColor=hit?'var(--gold)':'var(--pine)';
});
}

const mainNav=document.getElementById('mainNav'),progress=document.getElementById('scrollProgressBar');
const navLinks=[...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);

function updateScroll(){
const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
mainNav?.classList.toggle('scrolled',y>60);
if(progress)progress.style.width=(max?Math.min(y/max*100,100):0)+'%';
let active=null;
sections.forEach(section=>{
const r=section.getBoundingClientRect();
if(r.top<=innerHeight*.35&&r.bottom>innerHeight*.35)active=section;
});
navLinks.forEach(a=>{
const on=active&&a.getAttribute('href')==='#'+active.id;
a.classList.toggle('active',!!on);
a.setAttribute('aria-current',on?'page':'false');
});
}

addEventListener('scroll',updateScroll,{passive:true});
updateScroll();

navLinks.forEach(a=>a.addEventListener('click',e=>{
const target=document.querySelector(a.getAttribute('href'));
if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'})}
}));

document.getElementById('navCta')?.addEventListener('click',()=>document.getElementById('planner')?.scrollIntoView({behavior:'smooth'}));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
}),{threshold:.15});

document.querySelectorAll('.fade-up').forEach(e=>observer.observe(e));

const filterButtons=[...document.querySelectorAll('.filter-btn')],trekCards=[...document.querySelectorAll('.trek-card')],search=document.getElementById('trekSearch'),empty=document.getElementById('trekSearchEmpty');
let difficulty='all';

function filterTreks(){
const q=search?.value.trim().toLowerCase()||'';
let count=0;
trekCards.forEach(card=>{
const matchDifficulty=difficulty==='all'||card.dataset.difficulty===difficulty;
const matchSearch=!q||card.textContent.toLowerCase().includes(q);
const show=matchDifficulty&&matchSearch;
card.classList.toggle('is-search-hidden',!show);
if(show)count++;
});
if(empty)empty.hidden=count!==0;
}

filterButtons.forEach(button=>button.addEventListener('click',()=>{
difficulty=button.dataset.filter||'all';
filterButtons.forEach(item=>item.classList.remove('active'));
button.classList.add('active');
filterTreks();
}));

search?.addEventListener('input',filterTreks);
filterTreks();

const trekData={
'Kedarkantha Peak':{
meta:'📍 Uttarkashi  |  ⬆ 3,800m  |  5 Days  |  ₹7,999 / person  |  👥 Max 12',
desc:'One of the most beautiful winter treks in India. Kedarkantha offers stunning views of Swargarohini, Bandarpoonch, and Black Peak. Best done in winter when the trail is covered in snow. Suitable for beginners with basic fitness. Includes camping, all meals, and guide support.'
},
'Chopta Tungnath':{
meta:'📍 Rudraprayag  |  ⬆ 3,680m  |  3 Days  |  ₹4,499 / person',
desc:'Known as the mini Switzerland of India. Home to Tungnath — the highest Shiva temple in the world — and Chandrashila peak offering 360° Himalayan views. A perfect short trek for weekenders and first-timers. Stunning meadows and rhododendron forests along the way.'
},
'Nag Tibba':{
meta:'📍 Mussoorie  |  ⬆ 3,022m  |  2 Days  |  ₹2,499 / person',
desc:'The perfect beginner trek near Dehradun. Nag Tibba offers panoramic views of Bandarpoonch, Kedarnath, and Gangotri ranges. Great for first-time trekkers and weekend adventurers. Easy trail with beautiful forest cover and camping under the stars.'
},
'Roopkund Lake':{
meta:'📍 Chamoli  |  ⬆ 5,029m  |  6 Days  |  ₹10,999 / person',
desc:"The mysterious skeleton lake trek. Roopkund is one of India's most iconic high-altitude treks passing through dense forests, meadows, and glacial terrain. The lake reveals ancient human skeletons visible through the ice. Only for experienced trekkers with good fitness."
}
};

const overlay=document.getElementById('modalOverlay'),box=document.getElementById('modalBox'),close=document.getElementById('modalClose'),title=document.getElementById('modalTitle'),meta=document.getElementById('modalMeta'),desc=document.getElementById('modalDesc'),book=document.getElementById('modalBook');

function openModal(name){
const data=trekData[name];
if(!data||!overlay)return;
title.textContent=name;
meta.textContent=data.meta;
desc.textContent=data.desc;
book.href='https://wa.me/918923934655?text='+encodeURIComponent(`Hi Aman! I'm interested in booking the ${name}. Please share the available dates and details.`);
overlay.style.display='flex';
document.body.style.overflow='hidden';
close?.focus();
}

function closeModal(){
if(!overlay)return;
overlay.style.display='none';
document.body.style.overflow='';
}

document.querySelectorAll('.trek-btn[data-trek]').forEach(button=>button.addEventListener('click',()=>openModal(button.dataset.trek)));
close?.addEventListener('click',closeModal);
overlay?.addEventListener('click',e=>{if(e.target===overlay)closeModal()});
box?.addEventListener('click',e=>e.stopPropagation());

document.addEventListener('keydown',e=>{
if(e.key==='Escape'&&overlay?.style.display==='flex')closeModal();
});

const themeButton=document.getElementById('themeToggle'),themeIcon=document.getElementById('themeIcon'),root=document.documentElement;
const savedTheme=localStorage.getItem('trek-theme')||'light';

function setTheme(theme){
root.dataset.theme=theme;
localStorage.setItem('trek-theme',theme);
if(themeIcon)themeIcon.textContent=theme==='dark'?'☀':'☾';
if(themeButton)themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
}

setTheme(savedTheme);

themeButton?.addEventListener('click',()=>{
setTheme(root.dataset.theme==='dark'?'light':'dark');
});