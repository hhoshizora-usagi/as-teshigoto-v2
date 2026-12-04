(() => {
  'use strict';

  const page = document.querySelector('.asu');
  if (!page) return;

  const header = page.querySelector('.header');
  const headerLinks = [...header.querySelectorAll('[data-asu-menu] a')];
  const sections = headerLinks.map(link => page.querySelector(link.hash));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeSection = null;

  // メニューの丸は、キーボード、マウス、現在位置の順で選びます。
  const menus = [...page.querySelectorAll('[data-asu-menu]')].map(menu => {
    const isHeader = header.contains(menu);
    const links = [...menu.querySelectorAll('a')];
    let hovered = null;
    let focused = null;

    function update() {
      const current = isHeader && window.scrollY >= 200 ? activeSection : null;
      const currentLink = links.find(link => link.hash === '#' + current);
      const circled = focused || hovered || currentLink;
      links.forEach(link => {
        link.parentElement.classList.toggle('is-circled', link === circled);
        if (link === currentLink) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    links.forEach(link => {
      link.parentElement.addEventListener('pointerenter', event => {
        if (event.pointerType === 'touch') return;
        hovered = link;
        update();
      });
      link.parentElement.addEventListener('pointerleave', () => {
        hovered = null;
        update();
      });
      link.addEventListener('focus', () => {
        if (link.matches(':focus-visible')) focused = link;
        update();
      });
      link.addEventListener('blur', () => {
        focused = null;
        update();
      });
    });
    return update;
  });

  const intersecting = new Set();
  if ('IntersectionObserver' in window) {
    const position = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) intersecting.add(target);
        else intersecting.delete(target);
      });
      refresh();
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => position.observe(section));

    const reveal = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        reveal.unobserve(target);
      });
    }, { rootMargin: '-80px' });
    page.querySelectorAll('[data-reveal]').forEach(el => reveal.observe(el));
    page.classList.add('has-reveal');
  }

  function refresh() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    // 横長画面では監視範囲が狭くなるため、画面中央付近も調べます。
    const marker = window.innerHeight * .475;
    const visible = sections.find(section => intersecting.has(section)) || sections.find(section => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= marker && bounds.bottom >= marker;
    });
    activeSection = visible ? visible.id : null;
    menus.forEach(update => update());
  }

  let frame = 0;
  function queueRefresh() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      refresh();
    });
  }
  window.addEventListener('scroll', queueRefresh, { passive: true });
  window.addEventListener('resize', queueRefresh);
  window.addEventListener('pageshow', refresh);
  refresh();

  // ページ内リンクは履歴とキーボードの移動先も更新します。
  page.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = page.querySelector(link.hash);
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);

    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth' });
  });
})();
