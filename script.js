// Navbar background on scroll
const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  if (open) navbar.classList.add('solid'); else onScroll();
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
}));

// Photo: show initials if images/photo.jpg is missing
const photo = document.getElementById('photo');
const box = document.getElementById('photoBox');
photo.addEventListener('error', () => box.classList.add('no-img'));
photo.addEventListener('load', () => box.classList.add('has-img'));

// Typing effect (edit the roles below)
const roles = ['Undergraduate Student', 'Digital Marketing Executive'];
const el = document.getElementById('typed');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  el.textContent = roles.join(' | ');
} else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 80);
  })();
}

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(n => io.observe(n));

// Highlight current section in the menu
const links = [...menu.querySelectorAll('a:not(.cta)')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => s && spy.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();
