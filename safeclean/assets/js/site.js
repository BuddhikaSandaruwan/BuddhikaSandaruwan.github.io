{
  // Mobile menu.
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu');
  const setOpen = (open) => {
    nav?.classList.toggle('open', open);
    menu?.setAttribute('aria-expanded', String(open));
  };
  menu?.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  // Footer year.
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  // Copy buttons (checksum, commands).
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const source = document.getElementById(button.dataset.copy);
      if (!source) return;
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        button.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Press ⌘C';
      }
      setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    });
  });

  // SafeClean runs on a Mac: point people on other devices to that.
  const ua = navigator.userAgent;
  const isMac = /Macintosh|Mac OS X/.test(ua) && navigator.maxTouchPoints < 2;
  if (!isMac) document.documentElement.classList.add('not-mac');
}
