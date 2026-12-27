# MultiPane Recipes

A simple mobile-first Progressive Web App for the Britânia MultiPane bread maker. Source code and file names are in English; all app text is in Brazilian Portuguese.

## Use on iPhone

1. Publish this folder to an HTTPS host.
2. Open the app URL in Safari on the iPhone.
3. Tap Share, then **Add to Home Screen**.
4. Open the new Home Screen icon. The app runs full screen and its files are cached for offline use after the first visit.

The first installation step uses Safari because iOS adds web apps to the Home Screen from the browser. After installation, open the app from its Home Screen icon.

## Local preview

Run a static server from this folder:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` to preview. Service workers and installation need HTTPS when hosted (localhost is supported for local preview).

## Files

- `index.html`: Portuguese app shell.
- `styles.css`: mobile layout and styling.
- `app.js`: recipe data and app interactions.
- `manifest.webmanifest`: Home Screen app settings.
- `service-worker.js`: offline cache.

## Recipe source

The initial recipe selection is based on the [Britânia MultiPane manual](https://suporte.britania.com.br/sfsites/c/sfc/servlet.shepherd/document/download/0692T00000HbOyAQAV). Confirm the recipe pages against the exact MultiPane 12P manual before considering the catalog complete.
