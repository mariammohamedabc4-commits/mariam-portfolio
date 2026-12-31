# Portfolio — Mariam Shehata

A one-page portfolio: an opening gate that asks you to say something, then the reveal,
then selected work, profile, skills, education, certificates, achievements, and contact.

No build step, no server, no dependencies. It is plain HTML, CSS and JavaScript, so it
runs by opening `index.html` and works as-is on GitHub Pages.

## What is in this folder

```
index.html                        the page and all the text
styles.css                        colours, type, layout, motion
script.js                         the gate logic and the scroll reveals
assets/profile.jpg                the photo
assets/Mariam-Shehata-CV.pdf      the CV that downloads from the contact section
assets/certificates/              one image per certificate, opened when a row is clicked
assets/fonts/                     the two typefaces, shipped with the site
.nojekyll                         tells GitHub Pages to serve the files as they are
README.md                         this file
```

## Publishing it

1. On GitHub, create a new repository named `mariam-portfolio`, set it to Public.
2. Upload everything in this folder to the repository. `index.html` must sit at the top
   level of the repository, not inside another folder. (On the repository page:
   Add file → Upload files, then drag in the files and the `assets` folder, and commit.)
3. In the repository: Settings → Pages. Under "Build and deployment", set Source to
   "Deploy from a branch", Branch to `main`, Folder to `/ (root)`, then Save.
4. Wait a minute or two and reload the Pages settings screen. The site is live at
   `https://<your-github-username>.github.io/mariam-portfolio/`

Every time you push a change to `main`, the site updates by itself a minute later.

## Editing it later

- **Text** lives in `index.html`, section by section, in order.
- **Colours and type** are the variables at the top of `styles.css` under `:root`
  (`--bg`, `--fg`, `--accent`, `--paper`, `--sans`, `--mono`). Change one and the whole page
  follows. The warm paper sections are the ones with `class="sec paper"` in `index.html`;
  remove `paper` from a section to put it back on the dark ground, or add it to another one.
- **Motion** is the second block of variables in `:root`: `--mo-reveal` (how long a section
  takes to arrive), `--mo-rise` (how far it travels), `--mo-stagger` (the gap between rows
  arriving one after another), `--mo-roll` (how long the section numbers take to roll up) and
  `--mo-parallax` (how far the photo drifts). Everything animated on the page reads these.
- **The typefaces** are Space Grotesk for the name, headings and body, and JetBrains Mono for
  the small labels. Both are open-licence fonts stored in `assets/fonts/`, so nothing is
  fetched from another site. To use a different font, put its `.woff2` file in that folder
  and change the `@font-face` rule and the `--sans` or `--mono` variable at the top of
  `styles.css`.
- **The gate's answers** are the `INTENTS` list near the top of `script.js`: each entry
  has `keys` (words it listens for) and `say` (what it answers). The warm line it falls
  back to when it does not recognise anything is `FALLBACK`.
- **Replaying the opening** after you have seen it once: add `?intro` to the end of the
  address, for example `.../mariam-portfolio/?intro`. Visitors see it once; after that the
  page opens straight into the reveal.
- **Updating the CV**: replace `assets/Mariam-Shehata-CV.pdf` with a newer file that has
  the same name. The download link picks it up automatically.
- **The photo**: replace `assets/profile.jpg` with the same filename.
- **Adding a certificate**: in `index.html`, find the `id="certificates"` section. Each
  certificate is one `<a class="entry cert" href="assets/certificates/name.jpg" data-cert>`
  with a name in `<h3>`, the issuer and date in the `<p class="meta">` line, and the small
  "View" label on the right. Copy that block, change the text, and put the picture in
  `assets/certificates/` under the same filename you used in `href`. Clicking the row opens
  the picture over the page; Escape or the Close button puts it away. Keep the numbers in
  the `<span class="num">` tags running in order if you add a whole new section.
- **Certificate images**: keep them around 900 pixels on the long edge and under about
  100 KB each so the page stays quick to load.

## Notes

- The page respects a visitor's reduced-motion setting: the motion is skipped and the
  finished layout is shown instead.
- Everything is local. There are no fonts, scripts or images loaded from other sites.
