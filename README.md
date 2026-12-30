# BuddhikaSandaruwan.github.io

My portfolio and the websites for my apps, hosted free on GitHub Pages. Plain HTML, CSS and JavaScript: no build step, no trackers, no cookies.

- Portfolio: https://buddhikasandaruwan.github.io/

- Syntaxt: https://buddhikasandaruwan.github.io/syntaxt/
- SafeClean for Mac: https://buddhikasandaruwan.github.io/safeclean/ (source code: https://github.com/BuddhikaSandaruwan/SafeClean)
- Buy Me a Coffee: https://buymeacoffee.com/safeclean (linked from the open-source section, download page, FAQs and every footer)

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | My portfolio, at the main address. |
| `portfolio/` | The portfolio's files. All of its text is in `content.js`. Fonts and three.js are in `vendor/`, so nothing loads from other sites. |
| `syntaxt/` | The Syntaxt website. Contact details are in `syntaxt/settings.js`. |
| `404.html` | "Page not found" for every missing address. Its `<base href="/safeclean/">` makes its links work from any depth. |
| `robots.txt` | Lets search engines read the whole site. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |
| `safeclean/index.html` | SafeClean home: hero, how it works, review, disk usage, what it cleans, safety, devices, requirements, FAQ |
| `safeclean/download/` | Download button, version facts, SHA-256 checksum, install steps |
| `safeclean/support/` | Questions and answers, Full Disk Access, uninstalling, contact |
| `safeclean/privacy/` | Privacy policy for the app and this site |
| `safeclean/release-notes/` | What's new in each version |
| `safeclean/assets/` | Styles (`css/site.css`), script (`js/site.js`), icons and the share image `img/og.jpg` |

Pages inside `safeclean/` use relative links, so the folder works wherever it's placed.

## Downloads and the download count

The app itself isn't in the website files. Each version is a file on a [GitHub release](https://github.com/BuddhikaSandaruwan/BuddhikaSandaruwan.github.io/releases), and the Download button on `safeclean/download/` links to it.

GitHub counts every download of a release file. `safeclean/assets/js/site.js` asks GitHub for those numbers, adds up every `SafeClean…dmg` across all releases, and shows the total on the home page and the download page. Nothing shows while the count is 0 or GitHub can't be reached. To hide small numbers, raise `SHOW_FROM` in that file, for example to 100.

## Support email

The support email appears in `safeclean/support/index.html` and `safeclean/privacy/index.html`. To change it, replace it in both files.

## Publishing a change

Edit the files, then from this folder:

```bash
git add -A
git commit -m "Describe the change"
git push
```

GitHub Pages updates the live site about a minute later.

## Branch and tag rules

- `main` is what GitHub Pages publishes. You can push to it directly, but GitHub blocks force-pushing
  and deleting it, so the live site's history can't be lost by mistake.
- Release tags (`v1.0`, `v1.1`, …) can't be moved or deleted, because the Download button links to
  the file on each release.

The app's code lives in [BuddhikaSandaruwan/SafeClean](https://github.com/BuddhikaSandaruwan/SafeClean),
where every change goes through a pull request. See its CONTRIBUTING.md.

## Releasing a new SafeClean version

1. Build and notarize the new DMG in the SafeClean project: `./scripts/make-dmg.sh`.
2. Get its checksum: `shasum -a 256 SafeClean-1.1.dmg`.
3. Publish it as a release (this also creates the tag):
   `gh release create v1.1 SafeClean-1.1.dmg -R BuddhikaSandaruwan/BuddhikaSandaruwan.github.io --title "SafeClean 1.1" --notes "What changed"`
4. In `safeclean/download/index.html`, point the Download button at `…/releases/download/v1.1/SafeClean-1.1.dmg` and update the version, size, date, file name and checksum. Update the version elsewhere too (search for `1.0`).
5. Add a new `<article class="release">` at the top of `safeclean/release-notes/index.html`.
6. Commit and push. The download count keeps counting older versions too. Release files can be up to 2 GB.

## Using your own domain later

1. In the repository on GitHub, open Settings, then Pages, and enter the domain under Custom domain. Follow GitHub's DNS steps.
2. The site then lives at `https://yourdomain.com/safeclean/`. Replace `https://buddhikasandaruwan.github.io` with your domain in the `og:image`, `og:url` and `canonical` lines at the top of each page in `safeclean/`, and in `index.html`.

## Adding more products

Make a new folder next to `safeclean/`, for example `myapp/`. Copy `safeclean/` as a starting point, or link to `../safeclean/assets/css/site.css` to share the same styles. Then add it to `projects` in `portfolio/content.js`.

## Preview on your Mac

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/safeclean/. If macOS blocks Terminal from reading the Documents folder, allow it in System Settings, Privacy & Security, Files and Folders.

## Design notes

- Colours come from the app icon: mint `#2ecc9e` to blue `#1770db`.
- Type is the Mac's own system font (SF Pro), so nothing is downloaded.
- Light and dark mode follow the visitor's system setting.
- The app windows on the home page are drawn in HTML and use sample data, which the page says once under the first window.
- No testimonials, ratings or download counts are shown, because there aren't any yet. Add real ones only.
