// UI text is pt-BR; code is English. Recipe data lives in recipes.js (generated from the manual).

const app = document.getElementById("app");
const title = document.getElementById("title");
const backButton = document.getElementById("back");
const filters = document.getElementById("filters");
const themeButton = document.getElementById("theme-toggle");

const APP_TITLE = "Receitas de Pão";
const CATEGORY_ORDER = [
  "Pães tradicionais",
  "Pães rápidos",
  "Pães especiais",
  "Pães integrais e light",
  "Pães sem glúten",
  "Pães doces",
  "Bolos",
  "Massas",
  "Pudins e geléias",
];

// Total time per program for the 900 g / 1200 g option (manual, page 6-7).
// Total time in minutes, from the manual's "Tabela dos ciclos".
// I = loaves of 450 g / 600 g, II = loaves of 900 g / 1200 g.
const PROGRAM_TOTALS = {
  1: { I: 173, II: 180 }, 2: { I: 220, II: 230 }, 3: { I: 212, II: 220 }, 4: 100,
  5: { I: 170, II: 175 }, 6: 58, 7: 58, 8: 90, 9: 80, 10: 170,
  11: { I: 175, II: 180 }, 12: 60,
};

// ---------- Saved settings (localStorage) ----------

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode); the app still works without saving.
  }
}

const ALL = "Todas";
const FAVORITES = "Favoritas";

let favorites = new Set(load("favorites", []));
let listCategory = load("category", ALL);
if (![ALL, FAVORITES, ...CATEGORY_ORDER].includes(listCategory)) listCategory = ALL;
let listScroll = 0;
let listQuery = "";

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  save("favorites", [...favorites]);
}

// ---------- Theme (light / dark) ----------

const THEME_COLORS = { light: "#8a4b1f", dark: "#5e3315" }; // header color, for the iOS status bar
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
let theme = load("theme", null); // "light", "dark", or null to follow the iPhone
if (theme !== "light" && theme !== "dark") theme = null;

function effectiveTheme() {
  return theme || (systemDark.matches ? "dark" : "light");
}

function applyTheme() {
  const current = effectiveTheme();
  if (theme) {
    document.documentElement.dataset.theme = theme;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.removeAttribute("media");
      meta.content = THEME_COLORS[current];
    }
  } else {
    delete document.documentElement.dataset.theme;
  }
  // The icon shows what a tap will switch to. "\uFE0E" keeps it a plain glyph instead of an emoji.
  themeButton.textContent = current === "dark" ? "\u2600\uFE0E" : "\u263E\uFE0E";
  themeButton.setAttribute("aria-label", current === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro");
}

themeButton.addEventListener("click", () => {
  theme = effectiveTheme() === "dark" ? "light" : "dark";
  save("theme", theme);
  applyTheme();
});
systemDark.addEventListener("change", applyTheme);
applyTheme();

// ---------- Keep screen awake ----------

const wakeSupported = "wakeLock" in navigator;
let wakeLock = null;
let wakeActive = false; // true while a recipe is open and "tela ligada" is on
let onWakeChange = () => {};

async function acquireWake() {
  if (!wakeSupported || wakeLock) return;
  try {
    const lock = await navigator.wakeLock.request("screen");
    wakeLock = lock;
    lock.addEventListener("release", () => {
      // Ignore the event of an old lock if a newer one has already replaced it.
      if (wakeLock === lock) {
        wakeLock = null;
        onWakeChange();
      }
    });
  } catch {
    wakeLock = null;
  }
  onWakeChange();
}

function releaseWake() {
  wakeActive = false;
  onWakeChange = () => {};
  if (wakeLock) {
    wakeLock.release();
    wakeLock = null;
  }
}

// iOS drops the lock when the page is hidden; ask again when it comes back.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && wakeActive) acquireWake();
});

// ---------- Ingredient conversion (copo / colher -> ml or g) ----------

const FRACTIONS = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
const UNIT_RE = /^(?:de\s+)?(?:(copos?)|colher(?:es)?\s*(?:de\s+)?\(?\s*(sopa|chá|cha)\s*\)?)\s*(?:de\s+)?(.*)$/i;

// Approximate grams per ml for dry ingredients. Order matters (first match wins).
const DENSITIES = [
  [/leite em po/, 0.45],
  [/amido|maisena/, 0.55],
  [/fermento (em po|quimico)/, 0.8],
  [/fermento/, 0.6],
  [/farinha|fuba|centeio|polvilho/, 0.5],
  [/acucar/, 0.8],
  [/\bsal\b/, 1.2],
  [/margarina|manteiga/, 0.95],
  [/aveia/, 0.33],
  [/\bmel\b/, 1.4],
];
const LIQUID_RE = /agua|leite|suco|iogurte|azeite|oleo|refrigerante|polpa|cerveja|creme de leite|nata/;

function parseAmount(text) {
  let m;
  if ((m = text.match(/^(\d+)\s+(\d+)\/(\d+)\s*/))) return { value: +m[1] + m[2] / m[3], rest: text.slice(m[0].length) };
  if ((m = text.match(/^(\d+)\s*([½¼¾⅓⅔])\s*/))) return { value: +m[1] + FRACTIONS[m[2]], rest: text.slice(m[0].length) };
  if ((m = text.match(/^(\d+)\/(\d+)\s*/))) return { value: m[1] / m[2], rest: text.slice(m[0].length) };
  if ((m = text.match(/^([½¼¾⅓⅔])\s*/))) return { value: FRACTIONS[m[1]], rest: text.slice(m[0].length) };
  if ((m = text.match(/^(\d+(?:[.,]\d+)?)\s*/))) return { value: parseFloat(m[1].replace(",", ".")), rest: text.slice(m[0].length) };
  return null;
}

function formatNumber(value) {
  return value.toLocaleString("pt-BR");
}

// Returns e.g. "≈ 480 g" or "≈ 320 ml", or null when there is nothing useful to add.
function convertIngredient(text) {
  const amount = parseAmount(text);
  if (!amount || !(amount.value > 0)) return null;
  const unit = amount.rest.match(UNIT_RE);
  if (!unit) return null;

  // "2 copos + 1 colher (sopa) de farinha": a sum of two units, which we don't convert.
  if (unit[3].trim().startsWith("+")) return null;

  const isCup = Boolean(unit[1]);
  const name = normalize(unit[3]);
  const ml = amount.value * (isCup ? 240 : normalize(unit[2] || "") === "sopa" ? 15 : 5);

  const density = DENSITIES.find(([pattern]) => pattern.test(name));
  if (density) {
    const grams = ml * density[1];
    const rounded = grams < 100 ? Math.round(grams) : Math.round(grams / 5) * 5;
    return `≈ ${formatNumber(rounded)} g`;
  }
  if (isCup && LIQUID_RE.test(name)) return `≈ ${formatNumber(Math.round(ml / 5) * 5)} ml`;
  return null;
}

// ---------- Helpers ----------

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function programLabel(numbers) {
  return numbers.map((n) => `${n} ${PROGRAM_NAMES[n]}`).join(" ou ");
}

function sizeLabel(variant) {
  return variant.title || variant.size || "Receita";
}

function sizeSummary(recipe) {
  const sizes = recipe.variants.map((v) => v.size).filter(Boolean);
  return sizes.length ? sizes.join(" · ") : "";
}

// 450 g and 600 g use "Opção I"; 900 g and 1200 g use "Opção II".
function sizeOption(size) {
  const grams = parseInt(size, 10);
  if (!grams) return null;
  return grams <= 600 ? "I (450 g ou 600 g)" : "II (900 g ou 1200 g)";
}

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, "0")}`;
}

function programMinutes(program, option) {
  const total = PROGRAM_TOTALS[program];
  if (typeof total === "number") return total;
  return total[option];
}

function recipeOption(recipe, variant) {
  if (recipe.sizeOption) return recipe.sizeOption;
  const grams = parseInt(variant.size, 10);
  return grams && grams <= 600 ? "I" : "II";
}

// One entry per program the recipe can use: { program, minutes }.
function cycleTimes(recipe, variant) {
  const option = recipeOption(recipe, variant);
  return recipe.programs.map((program) => ({ program, minutes: programMinutes(program, option) }));
}

// Short text for the recipe list, e.g. "3h00" or "2h53–3h00".
function timeSummary(recipe) {
  const all = recipe.variants.flatMap((variant) => cycleTimes(recipe, variant).map((t) => t.minutes));
  const min = Math.min(...all);
  const max = Math.max(...all);
  return min === max ? formatDuration(min) : `${formatDuration(min)}–${formatDuration(max)}`;
}

let refreshCards = null; // set while the list screen is showing

// The type chips live in the header, so they are available on every screen.
function renderFilters(recenter) {
  const scrollLeft = filters.scrollLeft;
  filters.replaceChildren();
  const options = [ALL, FAVORITES, ...CATEGORY_ORDER];
  for (const option of options) {
    let count;
    if (option === ALL) count = RECIPES.length;
    else if (option === FAVORITES) count = RECIPES.filter((r) => favorites.has(r.id)).length;
    else count = RECIPES.filter((r) => r.category === option).length;
    const active = option === listCategory;
    const chip = el("button", active ? "filter-chip active" : "filter-chip", option === FAVORITES ? "★ Favoritas" : option);
    chip.append(el("span", "count", String(count)));
    chip.setAttribute("aria-pressed", active ? "true" : "false");
    // Tapping the selected type again clears it and shows everything.
    chip.addEventListener("click", () => setCategory(active && option !== ALL ? ALL : option));
    filters.append(chip);
  }
  filters.hidden = false;
  if (recenter) {
    const active = filters.querySelector(".active");
    if (active) active.scrollIntoView({ inline: "center", block: "nearest" });
  } else {
    filters.scrollLeft = scrollLeft;
  }
}

function setCategory(option) {
  listCategory = option;
  save("category", option);
  if (refreshCards) {
    renderFilters(true);
    refreshCards();
    window.scrollTo(0, 0);
  } else {
    // On a recipe or guide screen: go to the list, which shows the chosen type.
    listScroll = 0;
    location.hash = "";
  }
}

function setScreen(heading, showBack) {
  releaseWake();
  refreshCards = null;
  title.textContent = heading;
  backButton.hidden = !showBack;
  app.replaceChildren();
  renderFilters(true);
}

// ---------- Search (name + ingredients + steps) ----------

function searchData(recipe) {
  if (!recipe._items) {
    const ingredients = new Set();
    for (const variant of recipe.variants) for (const group of variant.groups) for (const item of group.items) ingredients.add(item);
    // Ingredients that only appear in the instructions (e.g. "add the chocolate after the beep") count too.
    const extras = [...(recipe.before || []), ...recipe.steps, ...recipe.notes];
    recipe._items = [
      ...[...ingredients].map((text) => ({ text, norm: normalize(text), kind: "ingredient" })),
      ...extras.map((text) => ({ text, norm: normalize(text), kind: "step" })),
    ];
    recipe._name = normalize(recipe.name);
    recipe._haystack = `${recipe._name} ${recipe._items.map((i) => i.norm).join(" ")}`;
  }
  return recipe;
}

// Lowercase, no accents, and plurals reduced so "ovos" finds "ovo" and "nozes" finds "noz".
function queryTokens(query) {
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => {
      const stem = token.replace(/e?s$/, "");
      return stem.length >= 3 ? stem : token;
    });
}

function matchesTokens(recipe, tokens) {
  const data = searchData(recipe);
  return tokens.every((t) => data._haystack.includes(t));
}

// When a recipe matched through something other than its name, say what.
function matchHint(recipe, tokens) {
  if (tokens.length === 0) return null;
  const data = searchData(recipe);
  if (tokens.every((t) => data._name.includes(t))) return null;
  const find = (kind) => data._items.find((i) => i.kind === kind && tokens.some((t) => i.norm.includes(t)));
  const ingredient = find("ingredient");
  if (ingredient) return `Ingrediente: ${ingredient.text}`;
  const step = find("step");
  if (step) return `Na receita: ${step.text.length > 90 ? step.text.slice(0, 87) + "…" : step.text}`;
  return null;
}

// ---------- List ----------

function renderList() {
  setScreen(APP_TITLE, false);

  const search = el("input", "search");
  search.type = "search";
  search.placeholder = "Buscar receita ou ingrediente…";
  search.setAttribute("aria-label", "Buscar receita ou ingrediente");
  search.enterKeyHint = "search";
  search.value = listQuery;

  const guide = el("button", "card guide-card");
  guide.append(el("div", "name", "Guia rápido da panificadora"));
  guide.append(el("div", "meta", "Programas, tempos e dicas do manual"));
  guide.addEventListener("click", () => {
    location.hash = "#/guia";
  });

  const list = el("div");

  function renderCards() {
    listQuery = search.value;
    const tokens = queryTokens(search.value);
    list.replaceChildren();
    const matches = RECIPES.filter((r) => {
      if (listCategory === FAVORITES && !favorites.has(r.id)) return false;
      if (listCategory !== ALL && listCategory !== FAVORITES && r.category !== listCategory) return false;
      return matchesTokens(r, tokens);
    });

    if (matches.length === 0) {
      const noFavorites = listCategory === FAVORITES && tokens.length === 0;
      list.append(
        el("p", "empty", noFavorites ? "Você ainda não tem favoritas. Toque na estrela ☆ de uma receita para guardar aqui." : "Nenhuma receita encontrada.")
      );
      const clear = el("button", "clear-filters", noFavorites ? "Ver todas as receitas" : "Limpar busca e filtro");
      clear.addEventListener("click", () => {
        search.value = "";
        setCategory(ALL);
      });
      list.append(clear);
      return;
    }

    const showHeadings = listCategory === ALL;
    for (const category of CATEGORY_ORDER) {
      const inCategory = matches.filter((r) => r.category === category);
      if (inCategory.length === 0) continue;
      if (showHeadings) list.append(el("h2", null, category));
      for (const recipe of inCategory) {
        const row = el("div", "card-row");

        const card = el("button", "card");
        card.append(el("div", "name", recipe.name));
        const size = sizeSummary(recipe);
        card.append(el("div", "meta", `Programa ${programLabel(recipe.programs)}${size ? " · " + size : ""} · ${timeSummary(recipe)}`));
        const hint = matchHint(recipe, tokens);
        if (hint) card.append(el("div", "hint", hint));
        card.addEventListener("click", () => {
          listScroll = window.scrollY;
          location.hash = `#/${recipe.id}`;
        });

        const star = el("button", favorites.has(recipe.id) ? "star on" : "star", favorites.has(recipe.id) ? "★" : "☆");
        star.setAttribute("aria-pressed", favorites.has(recipe.id) ? "true" : "false");
        star.setAttribute("aria-label", favorites.has(recipe.id) ? `Remover ${recipe.name} das favoritas` : `Favoritar ${recipe.name}`);
        star.addEventListener("click", () => {
          toggleFavorite(recipe.id);
          renderFilters(false);
          renderCards();
        });

        row.append(card, star);
        list.append(row);
      }
    }
  }

  search.addEventListener("input", renderCards);
  app.append(search, guide, list);
  refreshCards = renderCards;
  renderCards();
  window.scrollTo(0, listScroll);
}

// ---------- Recipe ----------

function renderIngredients(variant, showConversions) {
  const wrapper = el("div");
  let anyConversion = false;
  for (const group of variant.groups) {
    if (group.title) wrapper.append(el("h3", group.later ? "later-title" : null, group.later ? `⏱ ${group.title}` : group.title));
    const ul = el("ul", group.later ? "ingredients later" : "ingredients");
    for (const item of group.items) {
      const li = el("li");
      const box = el("div");
      box.append(el("span", null, item));
      const conversion = showConversions ? convertIngredient(item) : null;
      if (conversion) {
        box.append(el("span", "conv", conversion));
        anyConversion = true;
      }
      li.append(box);
      ul.append(li);
    }
    wrapper.append(ul);
  }
  if (anyConversion) {
    wrapper.append(
      el("p", "small-note", "Valores aproximados. Copo = 240 ml. As gramas variam com a marca e com o jeito de medir; para o pão, a medida do manual é a que vale.")
    );
  }
  return wrapper;
}

// Programs that make a yeast dough: the yeast goes in last, in a hole in the flour.
const YEAST_PROGRAMS = [1, 2, 3, 5, 6, 7, 11];

function setupSteps(recipe, variant) {
  const hasLater = variant.groups.some((g) => g.later);
  let load = recipe.loadStep;
  if (!load) {
    const yeast = recipe.programs.some((p) => YEAST_PROGRAMS.includes(p));
    load = hasLater
      ? "Coloque na forma, fora da máquina, os ingredientes da lista que não estão destacados, na ordem da lista"
      : "Coloque os ingredientes na forma, fora da máquina, na ordem da lista";
    load += yeast ? ": líquidos, secos e o fermento por último (num buraco na farinha, longe do sal e da água)." : ".";
    if (hasLater) load += " Deixe de fora os blocos destacados com ⏱: eles só entram depois (veja “Depois de ligar a máquina”).";
  }
  const steps = [load, `Encaixe a forma, aperte OPÇÕES até aparecer o programa ${programLabel(recipe.programs)}.`];
  const option = recipe.usesSize ? (recipe.sizeOption ? { I: "I (450 g ou 600 g)", II: "II (900 g ou 1200 g)" }[recipe.sizeOption] : sizeOption(variant.size)) : null;
  if (option) steps.push(`Aperte QUANTIDADE DE MASSA e escolha a opção ${option}.`);
  if (recipe.usesColor) {
    const sandwich = recipe.programs.includes(11) ? " (no programa Sanduíche não dá para escolher a cor)" : "";
    steps.push(`Aperte COR e escolha Clara, Média ou Escura${sandwich}.`);
  }
  steps.push("Feche a tampa e aperte INICIAR/PARAR.");
  return steps;
}

function renderTime(recipe, variant) {
  const times = cycleTimes(recipe, variant);
  const panel = el("div", "time-panel");
  panel.append(el("h2", null, "Quanto tempo leva"));

  const distinct = [...new Set(times.map((t) => t.minutes))];
  const main = Math.max(...distinct);
  if (distinct.length === 1) {
    panel.append(el("p", "time-main", `Tempo total: ${formatDuration(main)}`));
  } else {
    for (const t of times) panel.append(el("p", "time-main", `Programa ${t.program} ${PROGRAM_NAMES[t.program]}: ${formatDuration(t.minutes)}`));
  }
  if (recipe.programs.includes(8)) {
    panel.append(el("p", "muted", "É só o ciclo da máquina. Depois ainda é preciso modelar, deixar crescer e assar, como nos passos abaixo."));
  }
  if (recipe.programs.includes(12)) {
    panel.append(el("p", "muted", "O ciclo Assar leva 1 hora. O tempo de preparar a mistura antes disso não está incluído."));
  }
  if (recipe.before && recipe.before.length) {
    panel.append(el("p", "muted", "O tempo do preparo em “Antes de começar” não está incluído."));
  }
  return panel;
}

function renderRecipe(recipe) {
  setScreen(recipe.name, true);

  const badges = el("div", "badges");
  badges.append(el("span", "badge", `Programa ${programLabel(recipe.programs)}`));

  const favButton = el("button", "toggle-btn");
  function updateFavButton() {
    const on = favorites.has(recipe.id);
    favButton.textContent = on ? "★ Favorita" : "☆ Favoritar";
    favButton.className = on ? "toggle-btn on" : "toggle-btn";
    favButton.setAttribute("aria-pressed", on ? "true" : "false");
  }
  favButton.addEventListener("click", () => {
    toggleFavorite(recipe.id);
    updateFavButton();
    renderFilters(false);
  });
  updateFavButton();
  badges.append(favButton);

  if (wakeSupported) {
    const wakeButton = el("button", "toggle-btn");
    let wanted = load("keepAwake", false) === true;
    function updateWakeButton() {
      const on = wanted && wakeLock !== null;
      wakeButton.textContent = on ? "☀\uFE0E Tela ligada" : "☀\uFE0E Manter tela ligada";
      wakeButton.className = on ? "toggle-btn on" : "toggle-btn";
      wakeButton.setAttribute("aria-pressed", on ? "true" : "false");
    }
    onWakeChange = updateWakeButton;
    wakeButton.addEventListener("click", () => {
      wanted = !wanted;
      save("keepAwake", wanted);
      wakeActive = wanted;
      if (wanted) acquireWake();
      else if (wakeLock) wakeLock.release();
      updateWakeButton();
    });
    wakeActive = wanted;
    if (wanted) acquireWake();
    updateWakeButton();
    badges.append(wakeButton);
  }
  app.append(badges);

  if (recipe.programNote) app.append(el("div", "note", recipe.programNote));

  const body = el("div");
  app.append(body);

  let selected = recipe.variants.findIndex((v) => v.size && v.size.startsWith("900"));
  if (selected < 0) selected = 0;

  function renderBody() {
    body.replaceChildren();
    const variant = recipe.variants[selected];

    if (recipe.variants.length > 1) {
      body.append(el("h2", null, "Tamanho do pão"));
      const chips = el("div", "chips");
      recipe.variants.forEach((v, index) => {
        const chip = el("button", index === selected ? "chip active" : "chip", sizeLabel(v));
        chip.addEventListener("click", () => {
          selected = index;
          renderBody();
        });
        chips.append(chip);
      });
      body.append(chips);
    } else if (variant.size) {
      body.append(el("p", "muted", `Receita para pão de ${variant.size}`));
    }

    body.append(renderTime(recipe, variant));

    const showConversions = load("convert", true) === true;
    const head = el("div", "section-head");
    head.append(el("h2", null, "Ingredientes"));
    const convertButton = el("button", showConversions ? "toggle-btn on" : "toggle-btn", showConversions ? "g/ml ligado" : "g/ml desligado");
    convertButton.setAttribute("aria-pressed", showConversions ? "true" : "false");
    convertButton.addEventListener("click", () => {
      save("convert", !showConversions);
      renderBody();
    });
    head.append(convertButton);
    body.append(head);
    body.append(renderIngredients(variant, showConversions));

    if (recipe.before && recipe.before.length) {
      body.append(el("h2", null, "Antes de começar"));
      const before = el("ol", "steps");
      for (const step of recipe.before) before.append(el("li", null, step));
      body.append(before);
    }

    body.append(el("h2", null, "Como programar"));
    const setup = el("ol", "steps");
    for (const step of setupSteps(recipe, variant)) setup.append(el("li", null, step));
    body.append(setup);

    if (recipe.steps.length) {
      body.append(el("h2", null, "Depois de ligar a máquina"));
      const steps = el("ol", "steps");
      for (const step of recipe.steps) steps.append(el("li", null, step));
      body.append(steps);
    }

    for (const note of recipe.notes) body.append(el("div", "note", note));
  }

  renderBody();
  window.scrollTo(0, 0);
}

// ---------- Guide ----------

function renderGuide() {
  setScreen("Guia rápido", true);

  app.append(el("h2", null, "Programas"));
  const programs = el("ul", "ingredients");
  for (let n = 1; n <= 12; n++) {
    const li = el("li");
    const total = PROGRAM_TOTALS[n];
    const text = typeof total === "number" ? formatDuration(total) : `${formatDuration(total.I)} · ${formatDuration(total.II)}`;
    li.append(el("span", null, `${n} · ${PROGRAM_NAMES[n]}`), el("span", "qty", text));
    programs.append(li);
  }
  app.append(programs);
  app.append(el("p", "muted", "Tempo total do ciclo. Quando há dois tempos, o primeiro é para pães de 450 g e 600 g (opção I) e o segundo para pães de 900 g e 1200 g (opção II)."));

  const tips = [
    "Medidas: use o copo e a colher medidora que vêm na caixa. Para farinha, o copo cheio tem 240 ml. Não pegue a farinha direto com o copo: encha com uma colher e nivele com uma espátula.",
    "Ordem: primeiro os líquidos, depois os secos e por último o fermento, num buraco na farinha. O fermento não pode encostar na água nem no sal.",
    "Temperatura: use ingredientes a cerca de 23 °C (nem quentes, nem gelados) e deixe o aparelho em ambiente entre 20 °C e 27 °C.",
    "Ponto da massa: depois de 5 ou 6 minutos, abra a tampa. A massa deve formar uma bola lisa. Se grudar na forma, acrescente 1 colher (sopa) de farinha. Se estiver disforme e dura, acrescente 1 colher (chá) de água.",
    "Timer: dá para adiar o preparo em até 13 horas. Use as setas para marcar quantas horas faltam até o pão ficar pronto e aperte INICIAR/PARAR. Não use receitas com leite ou ovos no timer em dias quentes. Em dias muito quentes, reduza a água em 1 ou 2 colheres (sopa).",
    "Ingredientes que entram depois (⏱): em várias receitas (frutas, nozes, chocolate, fermento em pó etc.) esses itens ficam de fora no início. Ligue a máquina, espere o bip e siga o passo a passo de “Depois de ligar a máquina”. Em algumas receitas, o manual manda esperar cerca de 5 minutos depois do bip antes de abrir a tampa.",
    "Programa 6 e 7 (Ultra Rápido): nos primeiros 6 minutos, abra a tampa e confira o ponto da massa.",
    "Depois de pronto: tire o pão logo após o bip. A máquina mantém o pão quente por 1 hora. Deixe descansar 15 minutos antes de cortar.",
    "Outra fornada: deixe a tampa aberta e espere 20 minutos para a máquina esfriar.",
    "Falta de energia: se a massa estava sendo amassada, reinicie. Se já estava crescendo, espere crescer e use o programa 12 (Assar). Se a luz faltar por mais de 20 minutos, descarte a massa.",
    "Se o pão ficou muito escuro: use a cor Clara e reduza 1 colher (chá) de açúcar. Se a casca ficou dura: use o programa 11 (Sanduíche). Se a massa ficou crua: espere cerca de 20 minutos e use o programa 12 (Assar).",
  ];
  app.append(el("h2", null, "Dicas do manual"));
  const list = el("ul", "tips");
  for (const tip of tips) list.append(el("li", null, tip));
  app.append(list);

  app.append(el("h2", null, "O básico das massas"));
  app.append(el("p", "muted", "Para as receitas com o programa 8 (Massa), quando a massa vai ao forno depois."));
  const dough = [
    "Escolha o programa Massa e aperte INICIAR/PARAR. Quando a massa estiver pronta, soa um bip e o display mostra 0:00.",
    "Cubra uma superfície lisa com farinha e, com uma espátula de borracha, tire a massa da forma e coloque sobre ela.",
    "Amasse com a mão para tirar todo o ar.",
    "Modele a massa como preferir: bolinhos, rosquinhas etc.",
    "Coloque a massa modelada numa forma de assar comum untada, cubra e deixe crescer por aproximadamente 1 hora.",
    "Asse conforme indicado na receita. Tire do forno e deixe descansar ou sirva quente.",
    "Massa salgada cresce mais rápido assim: aqueça o forno do fogão por 5 minutos e desligue. Modele a massa, ponha na forma, cubra com um pano limpo e deixe no forno desligado até dobrar de tamanho. Isso economiza cerca de meia hora.",
  ];
  const doughList = el("ol", "steps");
  for (const step of dough) doughList.append(el("li", null, step));
  app.append(doughList);

  app.append(
    el(
      "div",
      "note",
      "Na tabela do manual, o programa 10 aparece tanto como Bolo quanto como Sanduíche para pães de 450 g e 600 g. Se algo no display parecer diferente do que está aqui, confie no display e no manual."
    )
  );
  window.scrollTo(0, 0);
}

// ---------- Routing ----------

function route() {
  const id = decodeURIComponent(location.hash.replace(/^#\//, ""));
  if (id === "guia") return renderGuide();
  const recipe = RECIPES.find((r) => r.id === id);
  if (recipe) renderRecipe(recipe);
  else renderList();
}

backButton.addEventListener("click", () => {
  location.hash = "";
});
window.addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
