# kshitijpoudel.com.np

Personal site and CV of Kshitij Poudel. Plain HTML, CSS and a little JavaScript.
No build step, no framework, no dependencies: upload the folder and it works.

```
index.html        Home
about.html        About (the longer story)
work.html         Work (RAIN, LIS Nepal, Smart Data Solutions, capabilities)
cv.html           CV, designed to print to two A4 pages
cv.pdf            The same CV as a PDF (linked from every page)
404.html          Not-found page
assets/css/style.css
assets/js/main.js Kathmandu clock, mobile menu, scroll reveal (optional)
assets/img/       favicon.svg, apple-touch-icon.png, og.png (link preview)
CNAME             Custom domain for GitHub Pages (harmless elsewhere)
.nojekyll         Tells GitHub Pages to serve the files as they are
.gitignore        Keeps local tool settings out of the repository
robots.txt, sitemap.xml
```

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Hosting

The site is hosted on GitHub Pages. The `CNAME` file sets the custom domain,
`kshitijpoudel.com.np`, and `.nojekyll` tells GitHub to serve the files as they are,
with no Jekyll build.

DNS for the domain is managed at GoDaddy (nameservers `ns25.domaincontrol.com` and
`ns26.domaincontrol.com`). GitHub Pages needs these records:

| Type  | Name  | Value |
| ----- | ----- | ----- |
| A     | `@`   | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `<your-github-username>.github.io` |

The `A` records are already in place. The `www` record points at the bare domain
instead of GitHub, so GitHub's certificate doesn't cover it and
`https://www.kshitijpoudel.com.np` shows a certificate warning. Changing that record to
`<your-github-username>.github.io` fixes it: GitHub then adds `www` to the certificate
and redirects it to the bare domain.

To publish a change, commit it and push it to the branch GitHub Pages deploys from.
The live site updates within a minute or two.

Any other static host (Netlify, Cloudflare Pages) also works. There is no build
command, and the publish directory is the root.

## Common edits

- **Job title or copy.** Edit the HTML directly. The current title appears in
  `index.html` (hero eyebrow and JSON-LD), `about.html`, `work.html` and `cv.html`.
- **Portrait.** Save a photo as `assets/img/portrait.jpg` (about 1000 × 1250 px) and
  uncomment the `<img>` line in `about.html`.
- **Education.** The CV's Education section sits between Technical and Languages in
  `cv.html`. To add another degree, copy its `<article class="job">` block.
- **Regenerate the PDF after editing the CV.** Either open `cv.html` in Chrome, choose
  Print › Save as PDF (A4, margins Default, headers and footers off) and save over
  `cv.pdf`, or run this with the local preview running:

  ```bash
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="$PWD/cv.pdf" http://127.0.0.1:4173/cv.html
  ```

## Design notes

क्षितिज (kshitij) means "horizon". The sun-on-the-horizon mark, the dawn gradient and
the thin rules all come from that. Type is the system sans (San Francisco on Apple
devices) with Newsreader for editorial headings and Noto Serif Devanagari for Nepali.
The layout borrows Apple's restraint (big type, gray tiles, spec-sheet CV) and an
author-site rhythm: a short ribbon above the nav, editorial "chapters" on the home
page, and long-form serif text on the About page.
