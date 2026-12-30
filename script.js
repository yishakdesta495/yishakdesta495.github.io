(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('primary-nav');
  const links = navigation ? Array.from(navigation.querySelectorAll('a[href^="#"]')) : [];
  if (menu && navigation) {
    root.classList.add('js');
    function closeMenu({ restoreFocus = false } = {}) {
      navigation.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      if (restoreFocus) menu.focus();
    }
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu();
      else {
        navigation.classList.add('open');
        menu.setAttribute('aria-expanded', 'true');
      }
    });
    links.forEach(link => link.addEventListener('click', () => closeMenu()));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        closeMenu({ restoreFocus: true });
      }
    });
    document.addEventListener('click', event => {
      if (!navigation.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
    const desktop = window.matchMedia('(min-width: 851px)');
    if (desktop.addEventListener) desktop.addEventListener('change', () => closeMenu());
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Indicate the section being read without hiding content or moving focus.
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const header = document.querySelector('.site-header');
  let ticking = false;
  function updateLocation() {
    const threshold = (header?.getBoundingClientRect().height || 0) + 90;
    let current = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) current = section.id;
    }
    if (window.scrollY > 0 && Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight - 2) {
      current = sections.at(-1)?.id || current;
    }
    links.forEach(link => {
      if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  }
  const schedule = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateLocation);
    }
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  updateLocation();
})();
