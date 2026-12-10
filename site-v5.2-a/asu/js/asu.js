/* 合同会社アス v4.0（複数ページ版）のスクリプト */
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
    if (window.scrollY < 200) page.querySelectorAll('.header-link[aria-current="location"]').forEach(link => link.removeAttribute('aria-current'));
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

  // いま見ているセクションのメニューに印をつけます。
  // （ページ内リンク #○○ のメニューだけが対象です。別ページへのメニューは対象外）
  const links = [...page.querySelectorAll('.header-link')].filter(link => link.getAttribute('href').startsWith('#'));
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

  // お問い合わせフォーム（確認用）：入力内容をメールソフトに渡します。
  const form = page.querySelector('[data-asu-form]');
  if (form) {
    const error = form.querySelector('.form-error');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const missing = [...form.querySelectorAll('[required]')].filter(field => field.type === 'checkbox' ? !field.checked : !field.value.trim());
      form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
      if (missing.length) {
        missing.forEach(field => field.setAttribute('aria-invalid', 'true'));
        error.hidden = false;
        error.textContent = '入力されていない項目があります。必須の項目と「同意する」のチェックを確認してください。';
        missing[0].focus();
        return;
      }
      error.hidden = true;
      const value = name => (form.elements[name] ? form.elements[name].value.trim() : '');
      const subject = value('subject') || 'お問い合わせ（合同会社アス）';
      const body = [
        'お名前：' + value('name'),
        'メールアドレス：' + value('email'),
        '電話番号：' + value('tel'),
        '',
        value('message')
      ].join('\n');
      location.href = 'mailto:' + form.dataset.mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
