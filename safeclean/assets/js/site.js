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

  // Download count. The app is downloaded from GitHub Releases, and GitHub counts
  // every download of a release file. Add up the SafeClean DMGs across all releases.
  const SHOW_FROM = 1; // Raise this (for example to 100) to hide small numbers.
  const countEls = document.querySelectorAll('[data-downloads]');
  if (countEls.length) {
    fetch('https://api.github.com/repos/BuddhikaSandaruwan/BuddhikaSandaruwan.github.io/releases?per_page=100', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((releases) => {
        const total = releases
          .flatMap((release) => release.assets || [])
          .filter((asset) => /^SafeClean.*\.dmg$/i.test(asset.name))
          .reduce((sum, asset) => sum + asset.download_count, 0);
        if (total < SHOW_FROM) return;
        const text = `${new Intl.NumberFormat('en-US').format(total)} download${total === 1 ? '' : 's'}`;
        countEls.forEach((el) => { el.textContent = text; });
        document.querySelectorAll('[data-downloads-wrap]').forEach((el) => { el.hidden = false; });
      })
      .catch(() => { /* No count is shown if GitHub can't be reached. */ });
  }

  // SafeClean runs on a Mac: point people on other devices to that.
  const ua = navigator.userAgent;
  const isMac = /Macintosh|Mac OS X/.test(ua) && navigator.maxTouchPoints < 2;
  if (!isMac) document.documentElement.classList.add('not-mac');
}
