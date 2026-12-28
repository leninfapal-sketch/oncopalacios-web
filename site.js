(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const icon = toggle?.querySelector('use');
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (!toggle || !nav) return;
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    icon?.setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false); toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const updateNavigation = () => {
    const offset = document.querySelector('.site-header').offsetHeight + 55;
    const booking = document.querySelector('.hero-actions .button');
    if (booking) document.body.classList.toggle('mobile-cta-visible', booking.getBoundingClientRect().bottom < offset);
    const current = sections.filter(section => section.getBoundingClientRect().top <= offset).at(-1) || sections[0];
    links.forEach(link => {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  };
  let pending = false;
  addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { updateNavigation(); pending = false; });
  }, { passive:true });
  updateNavigation();
})();
