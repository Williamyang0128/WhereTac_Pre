# WhereTac project page

Static academic project page for **WhereTac: Predictive Spatial Tactile Conditioning of 3-D Point-Cloud Policies for Contact-Rich Manipulation**.

## Preview

Run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`. No build step is required.

## Update the page

- Edit `index.html` for title, abstract, and section copy.
- Replace the top `.video-slot` with the supplied project video. Add the file under `static/videos/` or embed a hosted video.
- Replace the method `.image-slot` with the final method figure and expand the nearby text.
- Replace each `.task-media` placeholder with an experiment image and its expanded task description.
- Replace the experiment `.video-slot` with demonstration footage.
- Page layout and media-slot styling are in `static/css/index.css`.
- Replace each `.resource-pill` placeholder with an `<a>` only after its Paper, arXiv, Code, Data, or Models URL is public and verified.
- Add author, paper, code, and BibTeX links only after they are confirmed.

The current comparison table has an unresolved scoring-label audit. Revisit public quantitative figures after that is resolved.

## GitHub Pages

After pushing to the intended repository, open **Settings → Pages**, choose **Deploy from a branch**, select the default branch and `/ (root)`, and save. `.nojekyll` allows direct static serving.

## Attribution

The layout is adapted from the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template), with visual direction from the [ImplicitRDP project page](https://implicit-rdp.github.io/). The upstream template credits [Nerfies](https://nerfies.github.io/) and licenses its website under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The upstream Bulma stylesheet is retained.
