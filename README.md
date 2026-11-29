# zelalphas.org

Website of Alpha Phi Alpha Fraternity, Inc.®, Zeta Epsilon Lambda Chapter (chartered April 4, 1955), serving Monmouth and Ocean Counties, New Jersey.

## Structure

```
index.html            Home page (all styles and script inline)
img/brothers.jpg      Hero photo, brothers across generations (B&W)
img/charter-1957.jpg  Charter members, 1957 (B&W)
img/crest.png         Fraternity Coat of Arms (replace with official General Office file)
img/seal.webp         Zeta Epsilon Lambda Chapter seal
img/work/             Our work gallery photos (B&W)
img/flyers/           Event flyers
img/soaf.jpg          Servants of All Foundation logo
img/favicon.png       Browser tab icon (chapter seal)
img/officers/         Officer portraits, 600x750, black and white
```

## Design rules

- Colors: Black #000000, Old Gold #B8860B, Cream #FAF0BE, White #FFFFFF. Nothing else.
- Type: Libre Caslon Display / Libre Caslon Text (headings, names), Montserrat (body).
- Look: printed program of a formal banquet. Thin gold rules, black-and-white photography, no illustrations.
- Sections alternate black and cream; gold band only for scholarship giving.
- Fraternity name always precedes chapter name. ® after "Alpha Phi Alpha Fraternity, Inc." as a mark.
- Officer portraits: crop 4:5, 600x750, grayscale.

## Editing

Edits are requested in plain language in the chapter's Claude project and pushed to this repository. GitHub Pages publishes from the `main` branch, root folder.

## Ownership

This repository belongs to the chapter account (zelalphas1906), not to any individual Brother. To hand off website duties, add the new webmaster as a collaborator here. Never transfer the repository to a personal account.

## Before launch

- Replace `img/crest.png` with the official Coat of Arms file from the General Office.
- Point zelalphas.org at GitHub Pages in Squarespace DNS. Change only the website records; leave the MX (email) records alone.

## Cache busting
When you change `css/site.css` or `js/site.js`, bump the `?v=` value on the `<link>` and `<script>` tags in every HTML page (for example `?v=20261201a`) so visitors get the new file right away.
