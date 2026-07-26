(function () {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-links');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const nav = document.querySelector('.site-nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps = Array.from(document.querySelectorAll('[data-flow-step]'));
  if (steps.length && !reduceMotion) {
    let index = 0;
    const activate = () => {
      steps.forEach((step, i) => step.classList.toggle('is-active', i === index));
      index = (index + 1) % steps.length;
    };
    activate();
    window.setInterval(activate, 1700);
  } else if (steps.length) {
    steps[0].classList.add('is-active');
  }
})();
