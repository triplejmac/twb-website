document.getElementById('year').textContent = new Date().getFullYear();

const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

const carousel = document.getElementById('merch-grid');
if (carousel) {
  const step = () => (carousel.querySelector('.merch-item')?.offsetWidth || 300) + 24;
  document.querySelector('.carousel-arrow-left')?.addEventListener('click', () => {
    carousel.scrollBy({ left: -step(), behavior: 'smooth' });
  });
  document.querySelector('.carousel-arrow-right')?.addEventListener('click', () => {
    carousel.scrollBy({ left: step(), behavior: 'smooth' });
  });
}
