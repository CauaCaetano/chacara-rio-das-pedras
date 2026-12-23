// As pedras do riacho, uma de cada vez, e a água que desce junto com a página.
const a = document.querySelector('.r-agua');
if (a) { const ps = [...a.querySelectorAll('.r-pedras button')], t = [...a.querySelectorAll('.r-falas p')]; ps.forEach((x, i) => x.addEventListener('click', () => { ps.forEach(y => y.classList.toggle('on', y === x)); t.forEach((y, n) => y.classList.toggle('on', n === i + 1)); }));
  const r = document.querySelector('.r-rio'); if (r && !matchMedia('(prefers-reduced-motion:reduce)').matches) { let q = 0; const f = () => { q = 0; const b = r.getBoundingClientRect(); r.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .7 - b.top) / b.height)).toFixed(3)); }; addEventListener('scroll', () => q ||= requestAnimationFrame(f), { passive: true }); f(); } }
