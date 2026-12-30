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
  const step = () => (carousel.querySelector('.merch-slide')?.offsetWidth || 400) + 12;
  document.querySelector('.carousel-arrow-left')?.addEventListener('click', () => {
    carousel.scrollBy({ left: -step(), behavior: 'smooth' });
  });
  document.querySelector('.carousel-arrow-right')?.addEventListener('click', () => {
    carousel.scrollBy({ left: step(), behavior: 'smooth' });
  });
}

document.querySelectorAll('.merch-slide-share').forEach(btn => {
  btn.addEventListener('click', async () => {
    const url = btn.dataset.url;
    const title = btn.dataset.title;
    if (navigator.share) {
      try { await navigator.share({ title, url }); } catch (e) { /* user cancelled */ }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        const original = btn.textContent;
        btn.textContent = '✓';
        setTimeout(() => { btn.textContent = original; }, 1500);
      } catch (e) { /* clipboard unavailable */ }
    }
  });
});

const signupModal = document.getElementById('signup-modal');
if (signupModal) {
  const DISMISS_KEY = 'twb_signup_modal_dismissed';

  const closeModal = () => {
    signupModal.hidden = true;
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) { /* storage unavailable */ }
  };

  signupModal.querySelectorAll('[data-signup-close]').forEach(el => {
    el.addEventListener('click', closeModal);
  });
  signupModal.querySelector('form')?.addEventListener('submit', () => {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) { /* storage unavailable */ }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !signupModal.hidden) closeModal();
  });

  let alreadyDismissed = false;
  try { alreadyDismissed = localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { /* storage unavailable */ }

  if (!alreadyDismissed) {
    setTimeout(() => { signupModal.hidden = false; }, 6000);
  }
}
