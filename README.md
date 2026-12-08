# amzadams.github.io

Personal academic website. Plain HTML and CSS, no build step.

## Deploy
Upload every file in this folder to the root of the repo, then delete these old files from the repo:
talks.html, misc.html, main.js

## Draft notes (visible only to you)
Anything with class="draft" is hidden from visitors.
To see your notes, open any page with ?drafts at the end, for example
https://amzadams.github.io/?drafts
Turn it off with ?nodrafts.

This hides notes from the page, but the repo is public, so anyone reading the
HTML source can still see them. Never put private information in this repo.

## Updating
- New paper: add an <li> to publications.html
- New news item: add a line at the top of news.html (and index.html sidebar)
- New figure: put the image in an images/ folder and add
  <div class="figure"><img src="images/name.png" alt="..."><div class="figure-caption">Fig. 1. ...</div></div>
- New CV: replace Adams_CV.pdf (keep the same file name)
