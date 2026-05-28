// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// Smooth nav active
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute('id');
  });
  links.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--blue)' : '';
  });
  document.getElementById('navLinks').classList.remove('open');
});

function handleSend() {
  const btn = document.querySelector('.btn-send');
  btn.textContent = '✓ Pesan Terkirim!';
  btn.style.background = '#10B981';
  btn.style.color = 'white';
  setTimeout(() => {
    btn.textContent = 'Kirim Pesan';
    btn.style.background = '';
    btn.style.color = '';
  }, 3000);
}
