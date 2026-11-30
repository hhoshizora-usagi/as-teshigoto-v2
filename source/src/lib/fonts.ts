const FONT_URLS: Record<string, string> = {
  orig: 'family=Zen+Maru+Gothic:wght@400;500;700',
  a: 'family=Shippori+Mincho+B1:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500',
  b: 'family=Dela+Gothic+One&family=M+PLUS+1p:wght@400;500;700',
  c: 'family=IBM+Plex+Sans+JP:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500',
};

export function loadFonts(variant: keyof typeof FONT_URLS | string = 'orig') {
  if (document.querySelector('link[data-fonts]')) return;
  const pre = document.createElement('link');
  pre.rel = 'preconnect';
  pre.href = 'https://fonts.gstatic.com';
  pre.crossOrigin = '';
  document.head.appendChild(pre);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${FONT_URLS[variant] ?? FONT_URLS.orig}&display=swap`;
  link.setAttribute('data-fonts', '');
  document.head.appendChild(link);
}
