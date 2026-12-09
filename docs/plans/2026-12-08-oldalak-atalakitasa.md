# Oldalak átalakítása — megvalósítási terv

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A folyamatos egyoldalas oldalból hat külön oldal lesz (Opening, About, Releases + 6 aloldal, Videos, Audiovisual, Dates), Balázs visszajelzése és a Drive-anyagok alapján.

**Architecture:** Statikus Astro oldalak a `src/pages` alatt, minden tartalom kézi JSON a `src/content` alatt, típusokkal a `src/lib/types.ts`-ben és validálva a `content.test.ts`-ben. A szinkron marad, két rétegben: a gép írja, ami a forrásból jön (`releases.json`, `videos.json`), kézi fájl adja, ami csak nálunk van (`release-extras.json`: típus, leírás, sajtó, mockupok; `video-groups.json`: csoportosítás). Bandcamp-forrás Zságer saját oldala (`zsagerbalazs.bandcamp.com`); amíg nincs hivatalos API-kulcs, a botszűrő miatt kézzel frissül, ahogy most. YouTube: a `zagarmusic` csatorna (Zságer sajátja) egésze és a Free Sequence csatorna „Zságer” című videói, összefésülve (a régi tételek megmaradnak). Mockupok és AV-képek a Drive-eredetikből, webméretre kicsinyítve.

**Tech Stack:** Astro 7, Tailwind 4 tokenek (`src/styles/theme.css`), TypeScript, Vitest, macOS `sips` a képekhez, Chrome (Claude in Chrome) a Drive- és Bandcamp-adatok kézi kiolvasásához.

**Spec:** `docs/specs/2026-12-08-oldalak-atalakitasa.md`, döntések: `docs/dontesnaplo.md` (2026-12-08).

## Global Constraints

- Térköz és fix méret csak: 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px, és csak a `theme.css` tokenjein keresztül. Komponensben nincs nyers px, szín vagy `text-[…]`.
- Új méret, szín, elrendezési szabály előbb a `DESIGN.md`-be. Ha nincs rá szabály: kérdezd meg a felhasználót, ne találj ki értéket.
- Elválasztó vonal sehol nincs.
- Az Opening és az About képe kifutó, datamosh-sal, ahogy most. Minden más kép a margón belül, legfeljebb egy hasáb széles, datamosh nélkül.
- Videó-előnézet éles: `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`, `data-mosh` nélkül.
- Menü: About · Releases · Videos · Audiovisual · Dates. A név a `/`-ra visz. Nincs Contact.
- Lábléc linkjei ebben a sorrendben: Instagram, Facebook, TikTok, Bandcamp, Spotify, YouTube; mellettük `zsagerbalazs@gmail.com`. A YouTube-link a `zagarmusic` csatorna (`UC8JYXPOqu8j6JAYMg_3z_Gg`), nem a Free Sequence-é.
- A Bandcamp API kulcsa (client ID, secret) csak GitHub Actions secretbe kerül, repóba, e-mailbe, chatbe soha.
- Felületi szöveg angol, a `src/content/site.json`-ból vagy a tartalom-JSON-okból.
- Hálózati parancs és fájlletöltés előtt szólj. Letölteni csak külön engedéllyel (az Audiovisual.docx képeihez is). Push csak jóváhagyással.
- Minden érintett oldal képernyőképe 1440, 1024, 768 és 390 px-en.

## Review Focus

- YouTube-videó, aminek nincs `maxresdefault` képe (a YouTube ilyenkor 120×90-es szürke helyőrzőt ad 200-as kóddal): az előnézet ne legyen szürke doboz. (Task 5: `onerror` nem segít, ezért a build előtt ellenőrző script tesztje.)
- Kiadvány fizikai kiadás, sajtóidézet vagy közreműködők nélkül (Sacral Design, Exuvia, Kráter Session): az aloldalon az üres szakasz címe sem jelenik meg. (Task 4 teszt)
- A YouTube RSS csak a legutóbbi 15 videót adja: a 2020-as Studio Session és a 2022–23-as klipek ne essenek ki a következő szinkronnál. (Task 2 teszt: összefésülés)
- Ismeretlen slug (`/releases/nincs`): 404, nem üres oldal. (Task 4: `getStaticPaths` csak a JSON slugjait adja; build után ellenőrizve.)
- Hosszú, ékezetes cím 390 px-en („Transcendent Waves at Inota”, „Esik Eső feat. Дeva”): tör, nem lóg ki. (Task 9 képernyőkép)

---

### Task 1: Adatok begyűjtése és a tartalom-JSON-ok

A Drive-dokumentumok szövegét a munkamenet már egyszer kiolvasta, de nem mentette el. Most a JSON-okba kerül.

**Files:**
- Modify: `src/content/releases.json` (a Free Sequence-lista helyett Zságer 6 kiadványa, a meglévő `Release` formában, kézzel a Bandcamp-oldalról)
- Create: `src/content/release-extras.json`, `src/content/video-groups.json`, `src/content/audiovisual.json`, `src/content/discography.json` (a `discography-extra.json` helyett)
- Modify: `src/content/events.json`, `src/content/filmography.json`, `src/content/site.json`
- Modify: `src/lib/types.ts`, `src/lib/events.ts` (`city` opcionális), `src/content/content.test.ts`
- Create: `src/lib/release.ts` + `release.test.ts` (`mergeRelease`), `src/lib/videos.ts` + `videos.test.ts` (`groupVideos`)
- Delete: `src/content/discography-extra.json`

**Interfaces:**
- Produces (`src/lib/types.ts`):

```ts
// Release, Physical, Video: a meglévő, szinkron által írt alak marad
export type ReleaseType = 'LP' | 'EP' | 'Single' | 'Live'
export interface Credit { role: string; name: string }
export interface Press { quote: string; source: string; url?: string }
export interface ReleaseExtra { type: ReleaseType; description?: string[]; credits: Credit[]; press: Press[]; mockups: { physical: string; image: string }[]; copies?: Record<string, number> }
export type ReleaseExtras = Record<string, ReleaseExtra>   // kulcs: Release.slug
export interface VideoGroups { live: string[]; audiovisual: string[]; hidden: string[] }  // ami egyikben sincs: Music
export interface AvWork { title: string; year: number; venue: string; with?: string; image?: string; video?: string }
export interface DiscographyRow { year: number; artist: string; title: string; label: string; format: string; role: string }
```

  `mockups[].physical` a `Physical.name`-re mutat. `description` csak ha a Releases.docx szövege eltér a Bandcampétől (akkor az nyer). `image` gyökérrelatív út (`/images/...`), a `withBase` teszi elé az alapot.
- Produces (`src/lib/release.ts`): `mergeRelease(r: Release, extra?: ReleaseExtra): ReleaseView` — `ReleaseView = Release & ReleaseExtra & { description: string[] }`; hiányzó extra esetén `type: 'LP'`, üres listák.
- Produces (`src/lib/videos.ts`): `groupVideos(videos: Video[], groups: VideoGroups): { music: Video[]; live: Video[]; audiovisual: Video[] }` — dátum szerint csökkenő, a `hidden` kimarad, minden más a Music-ba.
- Produces (`site.json`): `email: "zsagerbalazs@gmail.com"`; `nav` az öt menüponttal (`/about`, `/releases`, `/videos`, `/audiovisual`, `/dates`); `links` a hat linkkel a Global Constraints sorrendjében (URL-ek a spec „Összegyűjtött adatok” részéből); `bio` a Bio 2026 három bekezdése, az első mondat a mostani kétsoros cím; `tagline: "explorer of inner landscapes"`; `copy` új kulcsai: `releases`, `listen`, `credits`, `released`, `tracklist`, `editions`, `press`, `musicVideos`, `liveVideos`, `audiovisual`, `dates`, `past`. A `label` és a `livePhotos` kulcs törlődik.

- [ ] **Step 1: Írd át a `content.test.ts`-t az új szerkezetre (ez a hibás teszt)**

```ts
it('has the six own releases from Zságer's Bandcamp', () => {
  expect(releases.map((r) => r.title).sort()).toEqual(['Aqua Obscura', 'Eternal Beta Mode', 'Exuvia', 'Kráter Session', 'Sacral Design', 'Transcendent Waves at Inota'])
  releases.forEach((r) => expect(r.url).toMatch(/^https:\/\/zsagerbalazs\.bandcamp\.com\//))
})
it('has an extra for every release and none for unknown slugs', () => {
  expect(Object.keys(extras).sort()).toEqual(releases.map((r) => r.slug).sort())
})
it.each(Object.entries(extras))('extra %s is complete', (slug, x) => {
  expect(['LP', 'EP', 'Single', 'Live']).toContain(x.type)
  x.press.forEach((p) => expect(text(p.quote) && text(p.source)).toBe(true))
  const names = releases.find((r) => r.slug === slug)!.physical.map((p) => p.name)
  x.mockups.forEach((m) => expect(names).toContain(m.physical))
})
it('groups only ids that exist in videos.json', () => {
  const ids = videos.map((v) => v.id)
  ;[...groups.live, ...groups.audiovisual, ...groups.hidden].forEach((id) => expect(ids).toContain(id))
})
it('has six audiovisual works', () => { expect(av).toHaveLength(6) })
it('has 16 films', () => { expect(filmography).toHaveLength(16) })
it('lists the footer links in order', () => {
  expect(site.links.map((l) => l.label)).toEqual(['Instagram', 'Facebook', 'TikTok', 'Bandcamp', 'Spotify', 'YouTube'])
})
it('uses the decided email', () => { expect(site.email).toBe('zsagerbalazs@gmail.com') })
```

  `release.test.ts`: `mergeRelease(r)` extra nélkül → `type: 'LP'`, `press: []`; extra `description`-nel → az extra leírása nyer. `videos.test.ts`: `groupVideos` a `hidden` id-t kihagyja, a csoportba nem sorolt id a `music`-ba kerül, dátum szerint csökkenő.

  Az `events.json` tesztjéből kikerül a kötelező `city`. A `site.label` teszt törlődik.

- [ ] **Step 2: Futtasd: `npx vitest run src/content`** — Expected: FAIL (régi adat, hiányzó fájlok).

- [ ] **Step 3: Olvasd ki az adatokat Chrome-ban, kézzel** (Bandcamp botszűrőt nem kerülünk meg; a Drive-fájlt `drive.google.com/file/d/<ID>/view` + `get_page_text` adja ki szövegként)
  - Bio 2026, Discography.docx, Filmography.docx, Releases.docx, Audiovisual.docx (szöveg), Koncertek táblázat „Események” lapja (az „Ellenőrizendő” lap nem).
  - `zsagerbalazs.bandcamp.com` hat kiadványoldala a `releases.json`-ba (a `parseAlbum` alakjában: borító-URL, számlista, fizikai kiadások árral és készlettel). Az Aqua Obscura kazettája `cassette`, nem CD (a Bandcampen tévesen CD).
  - A spec 11 videója közül a 2020–2023-asok (`ckIEIB9EG0w`, `-PZRxB7GIms`, `OrrwtmcxdRI`) nincsenek a mostani `videos.json`-ban: kerüljenek bele kézzel, `published` dátummal, a YouTube-oldalról.
  - `video-groups.json`: `live` = a spec 5 élő videója; `audiovisual` = `E4NzM4kJsNQ`, `FLsB2WV3qgI`; `hidden` = ami a specben nem szerepel (`hSufcVnEBMs`, `p6ETxLhR8oc`, `f9w04gJhvaQ`).

- [ ] **Step 4: Írd meg a JSON-okat és a típusokat** az Interfaces szerint. Diszkográfia: a Discography.docx teljes listája, az EBM egyszer. Filmográfia: 16 tétel, a rendező a `by` mezőben. Események: `{ date, title, venue }`, város csak ha a táblázatban van.

- [ ] **Step 5: Futtasd: `npm test`** — Expected: PASS mind (a régi `discography.test.ts` az `ownReleases`/`buildDiscography` törlése után a Task 8-ban módosul; ha itt piros, Task 8-ig a `discography.ts` régi függvényei maradnak).

- [ ] **Step 6: Commit** — `git add src/content src/lib/types.ts src/lib/events.ts` → `feat: kézi tartalom az új oldalakhoz`

---

### Task 2: Szinkron: Zságer Bandcampje, összefésülő YouTube

**Files:**
- Modify: `scripts/sync/config.json` (`bandcampUrl`: `https://zsagerbalazs.bandcamp.com/music`; YouTube-csatornák maradnak, `max` ki)
- Modify: `scripts/sync/run.ts`, `scripts/sync/run.test.ts`
- Modify: `docs/atadas.md` (Bandcamp API: kitől, hova kerül, mire kell)

**Interfaces:**
- Produces: `mergeVideos(old: Video[], fresh: Video[]): Video[]` a `run.ts`-ben — azonosító szerint egyesít, a friss cím és kép nyer, semmi nem esik ki, dátum szerint csökkenő.

- [ ] **Step 1: Hibás teszt** (`run.test.ts`): a régi `videos.json`-ban lévő, a feedből már hiányzó videó a szinkron után is megvan; a feedben megváltozott cím frissül; a 16. videó sem esik le (nincs `max`).
- [ ] **Step 2: `npx vitest run scripts/sync`** — Expected: FAIL a megmaradó régi videón.
- [ ] **Step 3: Implementáld** a `mergeVideos`-t, a `fetchVideos` a meglévő fájllal fésül. A Bandcamp-ág változatlan: botszűrőnél a régi `releases.json` marad (ez a mostani viselkedés, a teszt már védi).
- [ ] **Step 4: `npm test`, majd `npm run sync`** (hálózati: szólj előtte) — Expected: PASS; `videos: written` vagy `unchanged`, a 3 kézzel felvett régi videó megvan; `releases: kept`, ha a Bandcamp tilt.
- [ ] **Step 5: Bandcamp API, ha megjön.** A hivatalos API (`bandcamp.com/developer`) kiadóknak szól, OAuth client credentials: a fizikai kiadások készletét és árát adja (`merchorders/1/get_merch_details`), számlistát és leírást nem. Ha Balázs megkapja: `BANDCAMP_CLIENT_ID` és `BANDCAMP_CLIENT_SECRET` GitHub secret (ő állítja be vagy diktálás nélkül, a GitHub felületén), és külön feladat a `Physical.inStock` frissítése belőle. Addig ez a lépés kimarad.
- [ ] **Step 6: Commit** — `feat: szinkron Zságer Bandcampjéről, videók összefésülése`

---

### Task 3: Mockupok és AV-képek webméretben

**Files:**
- Create: `public/images/mockups/<slug>-<n>.jpg` (AO 4, EBM 2), `public/images/av/<n>.jpg` (amennyi a docx-ből kijön)
- Borítók: a meglévő `scripts/covers.ts` tölti le a `releases.json` borító-URL-jeiből a `public/covers` alá (build előtt fut). A régi Free Sequence-borítók onnan törlődnek.

- [ ] **Step 1: Kicsinyítés** a Drive-eredetikből (`~/Documents/Code/zsager-drive/PICS`), a forrás nem változik:

```bash
sips -Z 1600 -s format jpeg -s formatOptions 80 "<forrás>" --out public/images/mockups/<slug>-<n>.jpg
```

  Leghosszabb él 1600 px (a legnagyobb megjelenés 1440-en egy hasáb, 2× sűrűséggel).

- [ ] **Step 2: AV-képek.** Az Audiovisual.docx letöltéséhez kérj engedélyt (fájlnév, forrás, méret). Igen után `ditto -x -k` a scratchpadba, a `word/media/*` képeit a fenti paranccsal a `public/images/av/` alá; az `audiovisual.json` `image` mezője rájuk mutat. Ha nincs engedély, az `image` üres marad, és a Task 6 kép nélkül rendez.

- [ ] **Step 3: Ellenőrzés:** `du -sh public/images` — Expected: 10 MB alatt; új teszt a `content.test.ts`-ben: minden `mockups[].image` és `audiovisual[].image` létezik (`existsSync('public' + path)`), zöld.

- [ ] **Step 4: Commit** — `feat: webre méretezett mockupok és AV-képek`

---

### Task 4: Releases rács és kiadvány-aloldal

**Files:**
- Create: `src/pages/releases/index.astro`, `src/pages/releases/[slug].astro`
- Modify: `src/lib/release.ts`, `src/lib/release.test.ts`
- Modify: `src/components/ReleaseCard.astro` (cél a `/releases/<slug>`, borító a `withBase(r.cover)`)
- Modify: `DESIGN.md`, `src/styles/theme.css` (lásd Step 1)

**Interfaces:**
- Consumes: `mergeRelease`, `ReleaseView` (Task 1).
- Produces: `releaseSections(r: ReleaseView): ('credits' | 'tracklist' | 'editions' | 'press')[]` — csak a nem üres szakaszok, ebben a sorrendben (`editions` = `physical` nem üres).

- [ ] **Step 1: Elrendezési szabály a `DESIGN.md`-be — kérdezd meg a felhasználót.** Nincs még szabály a „margón belüli, legfeljebb egy hasáb” képre és a háromhasábos aloldalra. Javaslat képernyőképpel, 2 változatban: (a) 12 hasábos rács, cím 3 · tartalom 5 · borító 4; (b) 3 egyenlő hasáb. A választott szabály token lesz (`--media-max`, hasábszám), a `theme.css`-be.

- [ ] **Step 2: Hibás teszt** (`src/lib/release.test.ts`):

```ts
it('omits empty sections', () => {
  expect(releaseSections({ ...base, credits: [], editions: [], press: [] })).toEqual(['tracklist'])
})
it('keeps the order credits, tracklist, editions, press', () => {
  expect(releaseSections(full)).toEqual(['credits', 'tracklist', 'editions', 'press'])
})
```

- [ ] **Step 3: `npx vitest run src/lib/release.test.ts`** — Expected: FAIL, „releaseSections is not a function”.

- [ ] **Step 4: Implementáld** a `releaseSections`-t, majd az oldalakat. Aloldal: balra cím + típus, középen leírás, dátum, `releaseSections` szerinti szakaszok, Listen gomb (a meglévő `Button`, egyetlen kitöltött gomb), fizikai kiadásonként mockup (ha van) + név + példányszám + ár + vásárlás link (`inStock: false` esetén letiltva, „Sold out”); jobbra a borító. Mobilon: cím, borító, tartalom. Vonal nincs. `getStaticPaths` a `releases.json` slugjaiból; a rács dátum szerint csökkenő.

- [ ] **Step 5: `npm test && npm run build`** — Expected: PASS; `dist/releases/<slug>/index.html` 6 db, `dist/releases/nincs` nincs.

- [ ] **Step 6: Commit** — `feat: Releases rács és kiadvány-aloldalak`

---

### Task 5: Videos oldal, éles előnézettel

**Files:**
- Create: `src/pages/videos.astro`, `scripts/check-thumbs.ts`, `scripts/check-thumbs.test.ts`
- Modify: `src/components/VideoCard.astro` (előnézet `maxresdefault`, `data-mosh` ki, a kattintásra beágyazó script marad)
- Modify: `package.json` (`"thumbs": "tsx scripts/check-thumbs.ts"`)

**Interfaces:**
- Consumes: `groupVideos` (Task 1); a Music és Live csoport ide, az `audiovisual` az Audiovisual oldalra.
- Produces: `thumbUrl(id: string, size: 'maxresdefault' | 'hqdefault'): string` a `src/lib/link.ts`-ben. A `video-groups.json` kap egy `lowres: string[]` listát a maxres nélküli id-kra.

- [ ] **Step 1: Hibás teszt:** `thumbUrl('-PZRxB7GIms', 'maxresdefault')` → `https://i.ytimg.com/vi/-PZRxB7GIms/maxresdefault.jpg`; és a `check-thumbs` tisztafüggvénye, `isPlaceholder(width: number): boolean`, a 120 px széles képre `true`.
- [ ] **Step 2: Futtasd** — Expected: FAIL.
- [ ] **Step 3: Implementáld.** A `check-thumbs` (hálózati: szólj előtte) a 11 id maxres képét letölti a memóriába, és kiírja, melyik helyőrző; ezek a `video-groups.json` `lowres` listájába kerülnek (a `videos.json` generált, kézzel nem írjuk).
- [ ] **Step 4: `npm test && npm run thumbs`** — Expected: PASS; a lista a hiányzó maxres képekről (lehet üres).
- [ ] **Step 5: Commit** — `feat: Videos oldal éles előnézettel`

---

### Task 6: Audiovisual oldal

**Files:**
- Create: `src/pages/audiovisual.astro`

- [ ] **Step 1:** A 6 munka a `audiovisual.json` sorrendjében (év szerint csökkenő): kép (ha van), cím, társalkotó, helyszín, év; ha van `video`, a `VideoCard` (a videó adata a `videos.json`-ból, id alapján). Képméret a Task 4 Step 1 szabálya szerint.
- [ ] **Step 2: `npm run build`** — Expected: siker, `dist/audiovisual/index.html` 6 címmel (`grep -c`).
- [ ] **Step 3: Commit** — `feat: Audiovisual oldal`

---

### Task 7: Dates oldal

**Files:**
- Create: `src/pages/dates.astro`
- Modify: `src/components/EventsTable.astro` (város opcionális)

- [ ] **Step 1:** A `groupEvents(events, today)` eredménye: felül „Upcoming”, alatta évenként a múltbeliek; a `today` a build napja (mint most).
- [ ] **Step 2: `npm test && npm run build`** — Expected: PASS; a `groupEvents` tesztjei (ma esedékes = upcoming) zöldek.
- [ ] **Step 3: Commit** — `feat: Dates oldal`

---

### Task 8: Opening, About, fejléc, lábléc, takarítás

**Files:**
- Modify: `src/pages/index.astro` (csak `Header overlay` + `Hero` + `Footer`), `src/pages/about.astro` (új bio, diszkográfia a `discography.json`-ból, filmográfia, fotórács ki), `src/components/Header.astro` (aktív menüpont `aria-current="page"`), `src/components/Footer.astro` (az `id="contact"` ki)
- Modify: `src/lib/discography.ts` + teszt (`ownReleases`, `buildDiscography` ki; a táblázat közvetlenül a `discography.json`-t rendezi év szerint)
- Delete: `src/components/LabelSection.astro`, `public/images/free-sequence.jpg`, `public/images/live/`
- Modify: `CLAUDE.md` és `AGENTS.md` („Semmi nincs beégetve”: a `release-extras.json` és a `video-groups.json` kézi, a `releases.json` Zságer Bandcampjéről; `label` és `livePhotos` nélkül), `DESIGN.md` (megszűnt szakaszok ki)

- [ ] **Step 1: Hibás teszt** a `discography.test.ts`-ben: `sortDiscography(rows)` év szerint csökkenő, azonos éven belül a JSON sorrendje marad.
- [ ] **Step 2: Futtasd** — Expected: FAIL.
- [ ] **Step 3: Implementáld**, majd a fenti oldal- és törlési módosításokat.
- [ ] **Step 4: `npm test && npm run build && grep -rn "livePhotos\|LabelSection\|freesequence\|freeseq" src scripts`** — Expected: PASS, build siker, a grep üres.
- [ ] **Step 5: Commit** — `feat: külön oldalak menüje, Opening csak nyitórész, takarítás`

---

### Task 9: Ellenőrzés böngészőben

- [ ] **Step 1:** `npm run dev`, minden oldal (`/`, `/about`, `/releases`, 6 aloldal, `/videos`, `/audiovisual`, `/dates`) 1440, 1024, 768, 390 px-en képernyőképpel. Nézd: lógó szöveg, eltérő méretű azonos elemek, egymásba ágyazott sugarak, üres szakasz.
- [ ] **Step 2:** Billentyűzet: Tab sorrend a menün és a Listen/vásárlás gombokon, fókuszgyűrű azonnal. Axe-vizsgálat minden oldalon (ha az `axe-core` nincs telepítve, a telepítés hálózati parancs: szólj előtte). Expected: 0 hiba.
- [ ] **Step 3:** A görgetős animáció és a nyitó animáció valódi Chrome-ban (a beépített böngésző lassítja a `requestAnimationFrame`-et).
- [ ] **Step 4:** `docs/dontesnaplo.md`: a Task 4 elrendezési döntése, a szinkron két rétege és a YouTube-link javítása. Commit — `docs: döntések az oldalak átalakításáról`. Push csak jóváhagyással.
