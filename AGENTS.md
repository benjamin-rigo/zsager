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
| Új vagy módosított esemény | `src/content/events.json` | `{ "date": "2027-01-15", "title": "Transcendent Waves", "venue": "Turbina", "city": "Budapest" }`; a `city` és a `note` elhagyható |
| Bemutatkozó szöveg | `src/content/site.json` → `bio` | szöveglista; az első elem a nagy betűs bevezető mondat, a többi egy-egy bekezdés; dőlt cím: `<em>…</em>` |
| Főoldali rövid szöveg | `src/content/site.json` → `intro` | egy mondat vagy kettő |
| E-mail, közösségi linkek | `src/content/site.json` → `email`, `links` | `{ "label": "Instagram", "href": "https://…" }`; a sorrend a láblécé |
| Görgetéses képhatás (datamosh) | `src/content/site.json` → `datamosh` | `true` = bekapcsolva, `false` = kikapcsolva |
| Diszkográfia | `src/content/discography.json` | `{ "year": 2013, "artist": "Žagar", "title": "…", "label": "Zagarmusic", "format": "LP", "role": "" }` |
| Film, színház, tévé | `src/content/filmography.json` | `{ "title": "…", "years": [2024], "type": "Feature film", "role": "Score", "by": "dir. …" }` |
| Kiadvány aloldalának szövege | `src/content/release-extras.json` → a kiadvány slugja | `type` (LP, EP, Single, Live), `description` (bekezdések), `credits`, `press` (`quote`, `source`), `mockups` (`physical` = a Bandcamp-kiadás neve, `image`, `alt`), `copies` |
| Új kiadvány | `src/content/releases.json` | a Bandcamp-szinkron írja; amíg a Bandcamp tilt, kézzel, a `Release` típus szerint (`src/lib/types.ts`). Mellé egy bejegyzés a `release-extras.json`-ba |
| Videó csoportja, címe | `src/content/video-groups.json` | `music`, `live`, `audiovisual`: videóazonosítók; ami egyikben sincs, nem jelenik meg (az új feltöltés is csak akkor, ha valaki besorolja). `titles`: a kiírt cím azonosító szerint |
| Audiovizuális munka | `src/content/audiovisual.json` | `{ "title": "…", "year": 2026, "venue": "…", "with": "…", "video": "YouTube-azonosító" }` |

Események:
- `date` mindig `ÉÉÉÉ-HH-NN` (pl. `2027-01-15`).
- `venue` kötelező; `city` és `note` elhagyható.
- A sorrend mindegy, az oldal maga rendezi (közelgő, majd évenként). Múltbeli eseményt nem kell törölni.

## Amihez ne nyúlj

- `src/content/videos.json`: generált, a napi szinkron írja (a régi videók megmaradnak). Csoportot és címet a `video-groups.json`-ban adj.
- `src/components/`, `src/pages/`, `src/styles/`, `DESIGN.md`: a kinézet. Ha Balázs kinézetet kér, írd le a PR-ban, mit szeretne, és ne változtass.
- `.github/`, `package.json`, `astro.config.mjs`.
- Ne adj hozzá új csomagot, és ne írj át meglévő szöveget, amit nem kértek.
