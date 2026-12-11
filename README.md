# Who Is Lying

A 3D detective game in the browser. Ten minutes, six suspects, one murder at Reed Manor.

**Play:** `https://<your-username>.github.io/<repo-name>/` (after you enable GitHub Pages, see below)

## Credits

- Lilia Jdaa
- Renata Abaroa
- Anika Niemann
- Angie Levy
- Jimena Berecochea
- Julieta Vaca Diez
- Federica Yanes
- Valentina Cacho

Characters and events are fictional. The portraits and the study image are AI-generated.

## Project layout

```
index.html        page shell
css/style.css     all styles
js/game.js        game logic and 3D scenes
assets/           portraits (PNG) and the study image (JPG)
.nojekyll         tells GitHub Pages to serve the files as they are
```

The game loads [three.js r128](https://cdnjs.com/libraries/three.js/r128) and two Google Fonts from CDNs, so players need an internet connection.

## Run locally

Browsers can block some features when opening `index.html` directly, so use a small local server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder (keep `index.html` at the top level).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then **Save**.
4. Wait a minute or two. The site address appears at the top of the Pages settings.
