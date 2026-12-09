# WhereTac project page

Static academic project page for **WhereTac: Predictive Spatial Tactile Conditioning of 3-D Point-Cloud Policies for Contact-Rich Manipulation**. The current page is a local review draft based on the supplied manuscript and media.

## Preview

Run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`. No build step is required.

## Update the page

- Edit `index.html` for title, abstract, and section copy.
- The opening video is `static/videos/main_pre.mp4`.
- The selected figures are converted from the supplied manuscript PDFs into `static/images/paper/`. Task photos are cropped from the introductory figure.
- Edit `static/css/index.css` for layout and `static/js/page.js` for the result-figure rail.
- Replace each `.resource-pill` placeholder with an `<a>` only after its Paper, arXiv, Code, Data, or Models URL is public and verified.
- Replace the author and affiliation asterisks only after their details are confirmed.

The source manuscript's stage scoring labels still require audit. The website currently shows only the manuscript's reported overall task success rates, without presenting stage scoring rules as settled. Review all public quantitative figures before publication.

## GitHub Pages

GitHub Pages is configured for the repository. This review draft should be committed and pushed only after approval. `.nojekyll` allows direct static serving.

## Attribution

The layout is adapted from the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template), with visual direction from the [ImplicitRDP project page](https://implicit-rdp.github.io/). The upstream template credits [Nerfies](https://nerfies.github.io/) and licenses its website under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
