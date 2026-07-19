# imandcards.lovable.app static mirror

This folder is a static mirror of the deployed website at:

https://imandcards.lovable.app/

Important note: this is the compiled/deployed website bundle downloaded from the public site, not the original Lovable source project with editable React components, package metadata, or build history. If you own the Lovable project, export/download the source from Lovable for the cleanest GitHub repository.

## Contents

- `index.html` — deployed HTML shell
- `assets/` — downloaded compiled JavaScript/CSS assets discovered from the site, including lazy-loaded Vite chunks
- `lovable-uploads/` — downloaded public uploaded image assets
- route folders like `patient-form/index.html` — SPA fallback copies so common routes open when served statically
- `404.html` — GitHub Pages SPA fallback copy of `index.html`
- `mirror_site.py` — script used to mirror same-origin public files

## Preview locally

From this directory:

```bash
python -m http.server 8080
```

Then open: http://localhost:8080

## Make a GitHub repo

From this directory:

```bash
git init
git add .
git commit -m "Initial static mirror of imandcards site"
gh repo create imandcards-site --public --source=. --remote=origin --push
```

If you do not use GitHub CLI, create an empty repo on GitHub, then run the `git remote add ...` and `git push ...` commands GitHub shows you.

## Mirror summary

Downloaded 42 public same-origin files from the deployed app. Added local route fallback files and `404.html` for static hosting.

## Hostinger deployment note

This repository is currently configured for root-domain hosting, e.g. `https://yellow-capybara-127011.hostingersite.com/`, with assets served from `/assets/` and uploads from `/lovable-uploads/`. Upload the contents of this folder/repository to Hostinger's public web root, not inside an `imandcard` subfolder.
