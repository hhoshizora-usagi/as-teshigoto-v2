/* 合同会社アス v3.0 のページ用スクリプト */
(() => {
  'use strict';

  const page = document.querySelector('.asu');
  if (!page) return;

  const header = page.querySelector('[data-asu-header]');
  const nav = page.querySelector('[data-asu-nav]');
  const toggle = page.querySelector('[data-asu-toggle]');
  const pageTop = page.querySelector('[data-asu-pagetop]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // スクロールしたら、ヘッダーに影をつけて「先頭へ」ボタンを出します。
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
    if (pageTop) pageTop.classList.toggle('is-visible', window.scrollY > 600);
    // いちばん上に戻ったら、メニューの印を消します。
    if (window.scrollY < 200) page.querySelectorAll('.header-link[aria-current]').forEach(link => link.removeAttribute('aria-current'));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // スマホのメニューを開け閉めします。
  const setMenu = open => {
    if (!toggle || !nav) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const label = toggle.querySelector('.header-toggle-label');
    if (label) label.textContent = open ? label.dataset.close : label.dataset.open;
  };
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // ページ内リンクはなめらかに移動し、メニューも閉じます。
  page.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = link.hash === '#top' ? page.querySelector('#top') : page.querySelector(link.hash);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    const dialog = link.closest('dialog');
    if (dialog) dialog.close();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth' });
  });

  // サービスの「くわしく見る」をポップアップで開きます。
  page.querySelectorAll('[data-asu-open]').forEach(button => {
    const dialog = document.getElementById(button.dataset.asuOpen);
    if (!dialog || typeof dialog.showModal !== 'function') return;
    button.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('click', event => {
      // 外側（暗いところ）をクリックしたら閉じます。
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelectorAll('button[data-asu-close]').forEach(close => close.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('close', () => button.focus());
  });

  // いま見ているセクションのメニューに印をつけます。
  const links = [...page.querySelectorAll('.header-link')];
  const sections = links.map(link => page.querySelector(link.hash)).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const position = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        // いちばん上（ヒーロー）では、どのメニューにも印をつけません。
        const current = window.scrollY < 200 ? '' : '#' + entry.target.id;
        links.forEach(link => {
          if (link.hash === current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => position.observe(section));

    // スクロールで、ふわっと出します。
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    page.querySelectorAll('[data-reveal]').forEach(el => reveal.observe(el));
    page.classList.add('has-reveal');
  }
})();
