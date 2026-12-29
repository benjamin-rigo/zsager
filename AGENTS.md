# Zságer Balázs oldala: útmutató AI-ügynököknek

Statikus Astro oldal, GitHub Pages. A `main` ágra került változás kb. 2 perc múlva élesben van. Balázs magyarul vagy angolul kér, rövid mondatokkal; az oldal szövegei angolul vannak.

## Balázs üzenetei: gyűjtés, majd „update”

Balázs egy ChatGPT-projektben, rövid sorokban ír, és a végén azt írja: **update**. Például:

```
2027. március 6., Akvárium Klub, Budapest.
új bandcamp kiadvány
update
```

1. **Amíg nincs „update”:** minden sort jegyezz fel, és egy rövid sorban erősítsd meg, mit értettél belőle („Felírtam: esemény, 2027-03-06, Akvárium Klub, Budapest, Live act”). Még ne nyúlj a repóhoz. Ha egy sorból hiányzik valami, ami nélkül nem megy (például a dátum), kérdezz vissza egy mondatban.
2. **„update”-re:** minden feljegyzett kérést egyszerre végezz el, egy ágon, egy pull requestben (lásd lent).
3. **Esemény:** dátum, helyszín, város, ebben a sorrendben, vesszővel. Ha nincs cím, a cím `Live act`. A „Live w/ Aiwa”, „AV performance”, „DJ set”, „Transcendent Waves” szavakat címnek vedd.
4. **„új bandcamp kiadvány”:** ügynök módban, a böngészővel nyisd meg a https://freesequence.bandcamp.com/music és a https://zsagerbalazs.bandcamp.com/music oldalt. Keresd ki azokat a kiadványokat, amelyeknek az előadói között Zságer Balázs is szerepel, és amelyek URL-je még nincs a `releases.json`-ban. Mindet nyisd meg, és az „Új Bandcamp-kiadvány” rész szerint vedd fel. Link nem kell Balázstól. Ha nincs új kiadvány, ezt írd meg, és ne változtass semmit.
5. **A válaszod a végén** két-három sor: mi került fel, a PR linkje, és hogy kint van-e már az oldalon.

## A munka menete

1. Csak a kért tartalmat változtasd meg, a `src/content/` mappában. A JSON-fájlokba csak új elemet szúrj be. A meglévő elemeket betűre hagyd meg, akkor is, ha az egész fájlt újra kell írnod.
2. Új ágon dolgozz (`content/…`), a `main`-re közvetlenül ne írj.
3. Nyiss pull requestet rövid magyar leírással: mi változott, egy mondatban.
4. Várd meg a PR „Check” ellenőrzését (teszt és build, kb. 1 perc). Ha zöld, merge-öld (squash): Balázs „update”-je ezt is kéri, és kb. 2 perc múlva élesben van. Ha piros, ne merge-öld: olvasd el a hibát, javítsd ugyanazon az ágon, és várd meg újra.
5. Ha valami nem egyértelmű (hiányzó dátum, ismeretlen helyszín), ne találgass: azt a tételt hagyd ki, és kérdezz vissza a válaszodban.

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
| Díj | `src/content/prizes.json` | `{ "year": 2014, "title": "Fonogram Prize", "result": "Best Hungarian Electronic Album", "work": "" }`; a `result` és a `work` közül legalább az egyik kell |
| Fotósorozat | `src/content/photography.json` | `{ "title": "Dead Woods", "year": 2026, "photos": [{ "src": "/images/photography/….jpg", "alt": "angol leírás", "width": 2000, "height": 1500 }] }` |
| Kiadvány aloldalának szövege | `src/content/release-extras.json` → a kiadvány slugja | `type` (LP, EP, Single, Live), `spotify` (az album Spotify-linkje, elhagyható), `description` (bekezdések), `credits`, `press` (`quote`, `source`), `mockups` (`physical` = a Bandcamp-kiadás neve, `image`, `alt`), `copies` |
| Új kiadvány | `src/content/releases.json` és `src/content/release-extras.json` | lásd lent: „Új Bandcamp-kiadvány” |
| Oldal leírása a keresőknek | `src/content/site.json` → `seo.pages` | útvonal szerint (`/about`), 50–160 karakter, angolul |
| Videó csoportja, címe | `src/content/video-groups.json` | `music`, `live`, `audiovisual`: videóazonosítók; ami egyikben sincs, nem jelenik meg (az új feltöltés is csak akkor, ha valaki besorolja). `titles`: a kiírt cím azonosító szerint; `years`: a felvétel éve, ha más, mint a feltöltésé |
| Audiovizuális munka | `src/content/audiovisual.json` | `{ "title": "…", "year": 2026, "venue": "…", "with": "…", "video": "YouTube-azonosító" }` |

## Új Bandcamp-kiadvány

1. A kiadvány Bandcamp-oldala: ha a Free Sequence-en is kint van, a `freesequence.bandcamp.com` címet használd, különben a `zsagerbalazs.bandcamp.com`-ot. A Bandcamp letiltja a gépi letöltést, ezért az oldalt **ügynök módban, a böngészővel** nyisd meg, ahogy egy ember. Ha így sem nyílik meg, ne találj ki adatot: írd meg Balázsnak, hogy kapcsolja be az ügynök módot, vagy küldje el a kiadvány adatait.
   Az oldalon: a cím és az előadó a fejlécben; a dátum a „released …” sorban; a borító a nagy kép (a címe `https://f4.bcbits.com/img/a…_10.jpg`); a leírás a szöveg a számlista fölött; a számlista; a fizikai kiadások a „Buy” blokkban (bakelit, kazetta, CD, áruval és készlettel).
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
