# Iconic Spark website

Source for https://www.iconicsparkstudio.com

- `docs/` is the published site (GitHub Pages serves this folder).
- `build.mjs` holds all content (games, worlds, videos, services, clients) and generates the pages.
- `legacy/` holds the privacy-policy pages saved from the previous site; their text is carried over as-is.

To change content: edit `build.mjs`, run `node build.mjs`, then commit the updated `docs/` folder.
Styles are in `docs/assets/css/style.css`, scripts in `docs/assets/js/main.js`.
