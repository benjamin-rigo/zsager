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
| Bemutatkozó szöveg | `src/content/site.json` → `bio` | szöveglista; az első elem a nagy betűs alcím, a többi egy-egy bekezdés; link: `<a href="…">…</a>` (félkövéren jelenik meg); dőlt betű nincs |
| Főoldali rövid szöveg | `src/content/site.json` → `intro` | egy mondat vagy kettő |
| E-mail, közösségi linkek | `src/content/site.json` → `email`, `links` | `{ "label": "Instagram", "href": "https://…" }`; a sorrend a láblécé |
| Görgetéses képhatás (datamosh) | `src/content/site.json` → `datamosh` | `true` = bekapcsolva, `false` = kikapcsolva |
| Diszkográfia | `src/content/discography.json` | `{ "year": 2013, "artist": "Žagar", "title": "…", "label": "Zagarmusic", "format": "LP", "role": "" }` |
| Film, színház, tévé | `src/content/filmography.json` | `{ "title": "…", "years": [2024], "type": "Feature film", "role": "Score", "by": "dir. …" }` |
| Kiadvány aloldalának szövege | `src/content/release-extras.json` → a kiadvány slugja | `type` (LP, EP, Single, Live), `description` (bekezdések), `credits`, `press` (`quote`, `source`), `mockups` (`physical` = a Bandcamp-kiadás neve, `image`, `alt`), `copies` |
| Új kiadvány | `src/content/releases.json` és `src/content/release-extras.json` | lásd lent: „Új Bandcamp-kiadvány” |
| Oldal leírása a keresőknek | `src/content/site.json` → `seo.pages` | útvonal szerint (`/about`), 50–160 karakter, angolul |
| Videó csoportja, címe | `src/content/video-groups.json` | `music`, `live`, `audiovisual`: videóazonosítók; ami egyikben sincs, nem jelenik meg (az új feltöltés is csak akkor, ha valaki besorolja). `titles`: a kiírt cím azonosító szerint |
| Audiovizuális munka | `src/content/audiovisual.json` | `{ "title": "…", "year": 2026, "venue": "…", "with": "…", "video": "YouTube-azonosító" }` |

## Új Bandcamp-kiadvány

1. A kiadvány Bandcamp-oldala: ha a Free Sequence-en is kint van, a `freesequence.bandcamp.com` címet használd, különben a `zsagerbalazs.bandcamp.com`-ot. Ha nem tudod megnyitni az oldalt (a Bandcamp néha letiltja a gépi olvasást), ne találj ki adatot: kérd meg Balázst, hogy másolja be a címet, a dátumot, a leírást és a számlistát.
2. Új elem a `releases.json` tömbbe (a sorrend mindegy, az oldal dátum szerint rendez):

```json
{
  "slug": "eternal-beta-mode",
  "url": "https://freesequence.bandcamp.com/album/zs-ger-bal-zs-eternal-beta-mode",
  "title": "Eternal Beta Mode",
  "artist": "Zságer Balázs",
  "date": "2026-05-08",
  "cover": "https://f4.bcbits.com/img/a0737047905_10.jpg",
  "description": "A Bandcamp „about” szövege; bekezdések között üres sor (\n\n).",
  "tracks": ["Első szám", "Második szám"],
  "physical": [
    { "format": "vinyl", "name": "Limited Edition Vinyl", "price": 25, "currency": "EUR", "inStock": true, "buyUrl": "https://freesequence.bandcamp.com/album/…#p1234567890-buy" }
  ]
}
```

   - `slug`: a Bandcamp-cím utolsó része, a `zs-ger-bal-zs-` előtag nélkül, csupa kisbetű és kötőjel. Ebből lesz az aloldal címe (`/releases/eternal-beta-mode/`).
   - `date`: a megjelenés napja, `ÉÉÉÉ-HH-NN`.
   - `cover`: a borítókép címe a Bandcamp-oldalról (`https://f4.bcbits.com/img/a…_10.jpg`).
   - `physical`: a fizikai kiadások (bakelit: `vinyl`, kazetta: `cassette`, CD: `cd`, más: `other`); ha nincs, `[]`. A `buyUrl` a kiadvány címe, a végén a csomag azonosítójával (`#p…-buy`).
3. Ugyanazzal a `slug`-gal egy bejegyzés a `release-extras.json`-ba: `{ "type": "LP", "credits": [], "press": [], "mockups": [] }`. A `type` LP, EP, Single vagy Live; a Bandcamp-oldalon általában ott a megjelölés.

## Események


- `date` mindig `ÉÉÉÉ-HH-NN` (pl. `2027-01-15`).
- `venue` kötelező; `city` és `note` elhagyható.
- A sorrend mindegy, az oldal maga rendezi (közelgő, majd évenként). Múltbeli eseményt nem kell törölni.

## Amihez ne nyúlj

- `src/content/videos.json`: generált, a heti szinkron írja (a régi videók megmaradnak). Csoportot és címet a `video-groups.json`-ban adj.
- `src/components/`, `src/pages/`, `src/styles/`, `DESIGN.md`: a kinézet. Ha Balázs kinézetet kér, írd le a PR-ban, mit szeretne, és ne változtass.
- `.github/`, `package.json`, `astro.config.mjs`.
- Ne adj hozzá új csomagot, és ne írj át meglévő szöveget, amit nem kértek.
