# Khoi Nguyen's resume

https://koh-ng.github.io/nguyendinhkhoi_resume/

The page opens with a route of five small 3D islands, one for each stop from school to Tiger Tribe. Scroll, use the arrow keys, press a stop on the line, or press play. After the last stop the CV slides up over the scene. A browser that cannot draw 3D shows a picture of the route and the same CV.

Plain HTML, CSS and JavaScript modules. There is no build step: what is on `main` is what GitHub Pages serves.

## Where things are

| To change | Edit |
| --- | --- |
| The CV on the page | `index.html`, from `<div id="cv">` down |
| The words and dates of the five stops | `journey/story.js` |
| The formal CV, for job applications | `nguyendinhkhoi_cv_formal.pdf` |
| The color CV, in the style of the page | `nguyendinhkhoi_cv.pdf` |
| Colors, type and layout | `style.css` |
| An island | `journey/scenes/`, one file per island |
| Khoi and the tiger | `journey/me.js` |
| How scrolling, keys and presses move the scene | `journey/app.js` |

The two PDFs are files of their own: when a fact changes, change it on the page and in both. The islands in the CV and the two small sheets beside the export buttons are still pictures, in `pictures/`. They do not change by themselves either.

## See it on your computer

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the disk shows the version without 3D, because browsers only load modules from a server.

## three.js

`journey/three.slim.js` is three.js 0.187.0 (MIT) cut down to the parts in `tools/three-entry.js`. To use another part, add its name there and run this in a folder outside the repo that has a copy of that file:

```
npm install three@0.187.0 esbuild
npx esbuild three-entry.js --bundle --minify --format=esm --legal-comments=inline --outfile=three.slim.js
```
