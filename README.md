# my-bread-recipes

A small offline app with the recipes from my Britânia Multipane bread maker (12 programs). It is a static web app (PWA) meant to be installed on an iPhone. The UI is in Brazilian Portuguese; the code is in English.

## Features

- 100 recipes taken from the Multipane manual, grouped by type (traditional, quick, special, whole wheat, gluten-free, sweet, cakes, doughs, puddings and jams).
- Type filter in the header (horizontal chips) that works from any screen.
- Search by recipe name, ingredient, or text in the instructions. Accents and plurals are ignored ("ovos" finds "ovo").
- Loaf size selector (450, 600 or 900 g), with ingredients for each size.
- "Como programar" panel: which program number, loaf size option and crust color to pick on the machine.
- Total time of the cycle (from the manual's cycle table, by program and loaf size) on each recipe and in the list
- Approximate g/ml conversion next to each ingredient (1 copo = 240 ml), which can be turned off.
- Favorites (star on each card and recipe).
- Keep the screen awake while cooking (where the browser supports it).
- Quick guide with the 12 programs, their times, and the manual's tips.
- Light/dark switch in the header. It follows the iPhone until you tap it.
- Text size follows the iPhone setting (Dynamic Type).
- Works offline after the first visit.

Favorites and settings are stored on the device (`localStorage`). Nothing is sent anywhere.

## Run locally

No build step and no dependencies. From the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. To test on the phone, use the Mac's IP on the same Wi-Fi (`ipconfig getifaddr en0`) and open `http://<ip>:8000` in Safari.

The service worker caches files, so after editing use a hard reload (Cmd+Shift+R), or tick "Update on reload" under Application > Service Workers in Chrome DevTools.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes the whole repository to GitHub Pages. The site should be available at <https://augustoaccorsi.github.io/my-bread-recipes/>.

On the iPhone: open that address in Safari, tap Share, then **Adicionar à Tela de Início**.

Note that GitHub Pages sites are public, and the workflow publishes everything in the repository, including `docs/`.

## Updating the app

**Always bump `CACHE_VERSION` in `service-worker.js` when any file changes**, otherwise the phone keeps showing the cached version. After deploying, close and reopen the installed app once or twice to pick up the update.

## Project layout

| File | What it is |
| --- | --- |
| `index.html` | Page shell: header, filter chips, content area |
| `styles.css` | All styles, including the dark palette and Dynamic Type setup |
| `app.js` | All app logic: list, search, filters, recipe page, guide, favorites, theme, wake lock, conversions |
| `recipes.js` | The recipe data (`RECIPES`) and program names (`PROGRAM_NAMES`) |
| `service-worker.js` | Offline cache (network first, falls back to cache) |
| `manifest.webmanifest` | Install metadata (name, icons, colors) |
| `icon-*.png` | App icons (180 px is the iPhone home screen icon) |
| `docs/` | The manual and the product data sheet (PDFs, without extension) |

## Recipe data

`recipes.js` was generated from the manual in `docs/manual` and then fixed by hand where the manual's layout was messy. There is no generator script in the repository, so edit `recipes.js` directly. Each recipe looks like this:

```js
{
  id: "pao-branco-tradicional",   // used in the URL (#/pao-branco-tradicional)
  name: "Pão Branco Tradicional",
  category: "Pães tradicionais",  // must be one of CATEGORY_ORDER in app.js
  programs: [1, 11],              // program numbers shown on the machine's display
  programNote: null,              // optional warning shown at the top
  usesColor: true,                // show the crust color step
  usesSize: true,                 // show the loaf size step
  variants: [                     // one per loaf size
    { size: "900 g", groups: [
      { title: null, items: ["1 1/3 copo de água", "..."] },
      { title: "Só depois de ligar a máquina", later: true, items: ["1 copo de goiabada"] },
    ] },
  ],
  before: [],                     // steps before loading the pan, shown under "Antes de começar"
  loadStep: null,                 // replaces the generic "put the ingredients in the pan" step
  sizeOption: null,               // "I" or "II" when the manual's option differs from the loaf size
  steps: [],                      // steps after pressing start, shown under "Depois de ligar a máquina"
  notes: [],                      // extra notes
}
```

Groups with `later: true` are add-ins (fruit, nuts, chocolate, baking powder, fillings, toppings...) that must **not** go in the pan at the start. They are highlighted with ⏱ in the ingredient list, and the matching step in `steps` says when to add them (usually after the beep).

Ingredients are plain strings in the order they go into the pan. The g/ml conversion reads strings like `1 ½ colher (sopa) de margarina`, so keep that format for it to work.

### Known quirks in the manual

- **Pão Rápido** is called "Ciclo Rápido" but the manual says to select program 10 (Bolo). **Pão Italiano Temperado** is called "Ciclo Francês" but the manual says program 1 (Normal). The app shows what the manual says, with a note.
- The manual's program table lists program 10 as both Bolo and Sanduíche (for 450 and 600 g loaves).
- The manual only has recipes up to 900 g (plus two at 1200 g), although the machine makes 1200 g loaves.
- Gaps in the manual (the app marks each one in the ingredient list or in a note): Torta Salgada never says when to add the filling; Bolo de Coco gives no sugar amount for the batter; Pudim de Leite and Pudim de Pão give no caramel sugar amount, and in Pudim de Leite the caramel instruction comes after INICIAR (copied as the manual has it); Cuca com Doce de Leite gives no doce de leite amount; Pão de Arroz does not say where the oregano goes; Pão de Alho is a 600 g recipe but the manual says to choose size option II.
- The "bip" is not used the same way everywhere: some recipes say to open the lid right after the beep, others to wait about 5 minutes after it. The app repeats what each recipe says.
- In the Trança Recheada com Cocada recipe, the manual mentions cheese that is not in the recipe; that step was removed.
