# zelalphas.org

Website of Alpha Phi Alpha Fraternity, Inc.®, Zeta Epsilon Lambda Chapter (chartered April 4, 1955), serving Monmouth and Ocean Counties, New Jersey.

## Structure (relaunch, December 2026)

```
index.html        Front page: hero, 2026 at a glance, doorways, give band, contact
history.html      Our history: who we are, the Seven Jewels, chapter history and milestones
programs.html     Programs: ALOT, EYBM, SAT prep, scholarships, voter education, Brother's Keeper
events.html       News and events: upcoming events, community work, GOTV, blood drive, MLK, Brotherhood, flyers
give.html         Give: Servants of All Foundation and the 2026 Scholarship Awards
brothers.html     Brothers: chapter home for financial Brothers, leadership, college Brothers
contact.html      Contact: info@zelalphas.org, 48-hour reply
alot/, volunteer/ Short links to the ALOT registration and volunteer forms (used by flyer QR codes)
css/site.css      Base styles (sections, galleries, history)
css/v2.css        Relaunch layer: Coming up strip, header, hero, stats, doorways, contrast fixes
img/color/        Color photographs used by the relaunch
img/share/        Link-preview images (1200x630)
sitemap.xml, robots.txt, google1a94e42829a73ad7.html   Search engines. Keep the Google file and the
                  google-site-verification and msvalidate.01 tags in index.html, or verification is lost.
```

Old homepage links such as zelalphas.org/#programs are forwarded to the new pages by a short script at the top of index.html.
Bump the `?v=` tag on css/js links whenever a stylesheet or script changes.

## Design rules

- Colors: Black #000000, Old Gold #B8860B, Cream #FAF0BE, White #FFFFFF. Nothing else.
- Type: Libre Caslon Display / Libre Caslon Text (headings, names), Montserrat (body).
- Look: "Black Tie". Black ground, gold accents, cream reading sections, gold band only for giving. Color photography; black and white for archival photos.
- Gold text only on black (gold on cream fails contrast).
- Fraternity name always precedes chapter name. ® after "Alpha Phi Alpha Fraternity, Inc." as a mark. Chapter name only in gold or black.
- Never crop people out of group photos.
- Program name: "Empowering Young Black Males" (never "Men").

## Editing

Edits are requested in plain language in the chapter's Claude project and pushed to this repository. GitHub Pages publishes from the `main` branch, root folder.

## Ownership

This repository belongs to the chapter account (zelalphas1906), not to any individual Brother. To hand off website duties, add the new webmaster as a collaborator here. Never transfer the repository to a personal account.

## Backup

Branch `baseline-2026-12-05` holds the single-page site exactly as it was before the relaunch.

## To do

- Replace `img/crest.png` with the official Coat of Arms file from the General Office.

## Cache busting
When you change `css/site.css` or `js/site.js`, bump the `?v=` value on the `<link>` and `<script>` tags in every HTML page (for example `?v=20261201a`) so visitors get the new file right away.
