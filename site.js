const videos = [...document.querySelectorAll('video')];
videos.forEach(v => v.addEventListener('play', () => videos.forEach(o => o !== v && o.pause())));

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => {
  const v = document.getElementById('v' + b.dataset.v), t = +b.dataset.t;
  const go = () => { v.currentTime = t; v.play().catch(() => {}); };
  if (v.readyState >= 1) go();
  else { v.addEventListener('loadedmetadata', go, { once: true }); v.preload = 'auto'; v.load(); }
  const r = v.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) v.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
}));

const copy = document.getElementById('copy'), st = document.getElementById('st');
copy.addEventListener('click', () => navigator.clipboard.writeText(copy.parentElement.querySelector('b').textContent)
  .then(() => { st.textContent = copy.dataset.ok; setTimeout(() => st.textContent = '', 2500); }, () => {
    getSelection().selectAllChildren(copy.parentElement.querySelector('b'));
  }));
