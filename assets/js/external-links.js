document.querySelectorAll('a[href]').forEach(link => {
  const url = new URL(link.href, window.location.href);
  if (!/^https?:$/.test(url.protocol)) return;   // skip mailto:, tel:, etc.

  if (url.origin !== window.location.origin) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    link.removeAttribute('target');
  }
});