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

// Trek Filter
function filterTreks(difficulty, btn) {
  const cards = document.querySelectorAll('.trek-card');
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  cards.forEach(card => {
    if (difficulty === 'all' || card.dataset.difficulty === difficulty) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Trek Modal Data
const trekData = {
  'Kedarkantha Peak': {
    meta: '📍 Uttarkashi  |  ⬆ 3,800m  |  5 Days  |  ₹8,999 / person  |  👥 Max 12',
    desc: 'One of the most beautiful winter treks in India. Kedarkantha offers stunning views of Swargarohini, Bandarpoonch, and Black Peak. Best done in winter when the trail is covered in snow. Suitable for beginners with basic fitness. Includes camping, all meals, and guide support.'
  },
  'Chopta Tungnath': {
    meta: '📍 Rudraprayag  |  ⬆ 3,680m  |  3 Days  |  ₹5,499 / person',
    desc: 'Known as the mini Switzerland of India. Home to Tungnath — the highest Shiva temple in the world — and Chandrashila peak offering 360° Himalayan views. A perfect short trek for weekenders and first-timers. Stunning meadows and rhododendron forests along the way.'
  },
  'Nag Tibba': {
    meta: '📍 Mussoorie  |  ⬆ 3,022m  |  2 Days  |  ₹2,999 / person',
    desc: 'The perfect beginner trek near Dehradun. Nag Tibba offers panoramic views of Bandarpoonch, Kedarnath, and Gangotri ranges. Great for first-time trekkers and weekend adventurers. Easy trail with beautiful forest cover and camping under the stars.'
  },
  'Roopkund Lake': {
    meta: '📍 Chamoli  |  ⬆ 5,029m  |  6 Days  |  ₹12,999 / person',
    desc: 'The mysterious skeleton lake trek. Roopkund is one of India\'s most iconic high-altitude treks passing through dense forests, meadows, and glacial terrain. The lake reveals ancient human skeletons visible through the ice. Only for experienced trekkers with good fitness.'
  }
};

function openModal(trekName) {
  const data = trekData[trekName];
  if (!data) return;
  document.getElementById('modalTitle').textContent = trekName;
  document.getElementById('modalMeta').textContent = data.meta;
  document.getElementById('modalDesc').textContent = data.desc;
  document.getElementById('modalOverlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal on ESC key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});