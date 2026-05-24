const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx-6+'px';cursor.style.top=my-6+'px';
});
function animRing(){
  rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;
  ring.style.left=rx-18+'px';ring.style.top=ry-18+'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('button,a,.trek-card,.gallery-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='scale(2)';ring.style.transform='scale(1.5)'});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='scale(1)';ring.style.transform='scale(1)'});
});

// Nav scroll
window.addEventListener('scroll',()=>{
  document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>60);
});

// Fade up on scroll
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:0.15});
document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));

// Plan button
document.querySelector('.plan-btn').addEventListener('click',()=>{
  const dest=document.querySelectorAll('.planner-form select')[0].value;
  const diff=document.querySelectorAll('.planner-form select')[1].value;
  const month=document.querySelectorAll('.planner-form select')[2].value;
  alert(`🏔 Trek Plan Ready!\n\nDestination: ${dest}\nDifficulty: ${diff}\nMonth: ${month}\n\nAman will contact you within 24 hours to confirm dates and details.\n\n📞 +91 89239 34655`);
});