# Zságer Balázs oldala: útmutató AI-ügynököknek

Statikus Astro oldal, GitHub Pages. A `main` ágra került változás kb. 2 perc múlva élesben van. Balázs magyarul vagy angolul kér, rövid mondatokkal; az oldal szövegei angolul vannak.

## A munka menete

1. Csak a kért tartalmat változtasd meg, a `src/content/` mappában.
2. Futtasd: `npm ci`, `npm test`, `npm run build`. Mindhárom legyen zöld.
3. Nyiss pull requestet rövid magyar leírással: mi változott, egy mondatban.
4. Ha valami nem egyértelmű (hiányzó dátum, ismeretlen helyszín), ne találgass: kérdezz vissza a PR leírásában, és hagyd ki az adott tételt.

## Mit hol találsz

| Mit kér | Fájl | Formátum |
|---|---|---|
| Új vagy módosított esemény | `src/content/events.json` | `{ "date": "2027-01-15", "city": "Budapest", "venue": "Turbina", "title": "Transcendent Waves", "note": "live" }` |
| Bemutatkozó szöveg | `src/content/site.json` → `bio` | szöveglista; az első elem a nagy betűs bevezető mondat, a többi egy-egy bekezdés; dőlt cím: `<em>…</em>` |
| Főoldali rövid szöveg | `src/content/site.json` → `intro` | egy mondat vagy kettő |
| E-mail, közösségi linkek | `src/content/site.json` → `email`, `links` | `{ "label": "Instagram", "href": "https://…" }`; üres `href` = nem jelenik meg |
| Free Sequence szakasz (főoldal) | `src/content/site.json` → `label` | `title`, `text` (bekezdések listája), `image` (`src` a `public/` alatt, `alt`), `href` (a „Check releases” gomb célja) |
| Görgetéses képhatás (datamosh) | `src/content/site.json` → `datamosh` | `true` = bekapcsolva, `false` = kikapcsolva |
| Régi lemez a diszkográfiába | `src/content/discography-extra.json` | `{ "year": 2013, "artist": "Žagar", "title": "…", "label": "", "format": "Album" }` |
| Film, színház, tévé | `src/content/filmography.json` | `{ "title": "…", "years": [2024], "type": "Feature film", "role": "Original score" }` |
| Új kiadvány | `src/content/releases.json` | a `Release` típus, `src/lib/types.ts`; a legújabb legyen elöl |
| Fellépésfotók | `public/images/live/` + `site.json` → `livePhotos` | 6 kép, négyzetes, `alt` szöveggel |

Események:
- `date` mindig `ÉÉÉÉ-HH-NN` (pl. `2027-01-15`).
- `venue` lehet üres (`""`), ha nem ismert; `note` elhagyható.
- A sorrend mindegy, az oldal maga rendezi (közelgő, majd évenként). Múltbeli eseményt nem kell törölni.

## Amihez ne nyúlj

- `src/content/videos.json`: generált, a napi frissítés írja felül.
- `src/components/`, `src/pages/`, `src/styles/`, `DESIGN.md`: a kinézet. Ha Balázs kinézetet kér, írd le a PR-ban, mit szeretne, és ne változtass.
- `.github/`, `package.json`, `astro.config.mjs`.
- Ne adj hozzá új csomagot, és ne írj át meglévő szöveget, amit nem kértek.
