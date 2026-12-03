# AURUMFLIX

Student project for BIWD1110/DIWD1110 Principles of Web Design (Limkokwing University of Creative Technology, Lesotho).
A demonstration video streaming front end built with HTML5, CSS3, Bootstrap 5.3 and vanilla JavaScript.

## Structure

```
index.html        Home / Discover
browse.html       Catalogue with search + filters
mylist.html       My List (localStorage)
signin.html       Demo Sign In / Sign Up
about.html        About, FAQ, demo contact form
css/style.css     All custom styling
js/app.js         All behaviour (fetch, render, filters, modal, My List, forms)
js/titles-fallback.js   Offline copy of the data used if fetch() fails
data/titles.json  Catalogue (array of 19 objects)
assets/           Logos, posters and banners
videos/           Local trailers and films (MP4)
```

## Run locally

Opening `index.html` directly works (the fallback data is used). For the full fetch() behaviour, serve the folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000

## Publish

GitHub Pages: upload this folder's contents to a public repository, then Settings > Pages > Deploy from branch (main, root).
Netlify: drag the folder onto https://app.netlify.com/drop

## Attribution

- Poster/banner artwork: original SVG artwork made for this project.
- Big Buck Bunny, Sintel and Tears of Steel: (c) Blender Foundation, CC BY 3.0.
- Bootstrap 5.3 (MIT), Montserrat (SIL OFL).

This is a demonstration site. No real accounts, passwords or payments are handled.
