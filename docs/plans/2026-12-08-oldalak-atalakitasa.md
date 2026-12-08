# Oldalak átalakítása — megvalósítási terv

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A folyamatos egyoldalas oldalból hat külön oldal lesz (Opening, About, Releases + 6 aloldal, Videos, Audiovisual, Dates), Balázs visszajelzése és a Drive-anyagok alapján.

**Architecture:** Statikus Astro oldalak a `src/pages` alatt, minden tartalom kézi JSON a `src/content` alatt, típusokkal a `src/lib/types.ts`-ben és validálva a `content.test.ts`-ben. A Bandcamp- és YouTube-szinkron megszűnik: a 6 kiadvány és a 11 videó válogatott, kézi lista. Képek a repón kívüli Drive-eredetikből, webméretre kicsinyítve a `public/images` alá.

**Tech Stack:** Astro 7, Tailwind 4 tokenek (`src/styles/theme.css`), TypeScript, Vitest, macOS `sips` a képekhez, Chrome (Claude in Chrome) a Drive- és Bandcamp-adatok kézi kiolvasásához.

**Spec:** `docs/specs/2026-12-08-oldalak-atalakitasa.md`, döntések: `docs/dontesnaplo.md` (2026-12-08).

## Global Constraints

- Térköz és fix méret csak: 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px, és csak a `theme.css` tokenjein keresztül. Komponensben nincs nyers px, szín vagy `text-[…]`.
- Új méret, szín, elrendezési szabály előbb a `DESIGN.md`-be. Ha nincs rá szabály: kérdezd meg a felhasználót, ne találj ki értéket.
- Elválasztó vonal sehol nincs.
- Az Opening és az About képe kifutó, datamosh-sal, ahogy most. Minden más kép a margón belül, legfeljebb egy hasáb széles, datamosh nélkül.
- Videó-előnézet éles: `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`, `data-mosh` nélkül.
- Menü: About · Releases · Videos · Audiovisual · Dates. A név a `/`-ra visz. Nincs Contact.
- Lábléc linkjei ebben a sorrendben: Instagram, Facebook, TikTok, Bandcamp, Spotify, YouTube; mellettük `zsagerbalazs@gmail.com`.
- Felületi szöveg angol, a `src/content/site.json`-ból vagy a tartalom-JSON-okból.
- Hálózati parancs és fájlletöltés előtt szólj. Letölteni csak külön engedéllyel (az Audiovisual.docx képeihez is). Push csak jóváhagyással.
- Minden érintett oldal képernyőképe 1440, 1024, 768 és 390 px-en.

## Review Focus

- YouTube-videó, aminek nincs `maxresdefault` képe (a YouTube ilyenkor 120×90-es szürke helyőrzőt ad 200-as kóddal): az előnézet ne legyen szürke doboz. (Task 4: `onerror` nem segít, ezért a build előtt ellenőrző script tesztje.)
- Kiadvány fizikai kiadás, sajtóidézet vagy közreműködők nélkül (Sacral Design, Exuvia, Kráter Session): az aloldalon az üres szakasz címe sem jelenik meg. (Task 3 teszt)
- Ismeretlen slug (`/releases/nincs`): 404, nem üres oldal. (Task 3: `getStaticPaths` csak a JSON slugjait adja; build után ellenőrizve.)
- Ma esedékes fellépés a Dates oldalon: a közelgők közé kerül. (Task 6: a meglévő `groupEvents` teszt marad zöld.)
- Hosszú, ékezetes cím 390 px-en („Transcendent Waves at Inota”, „Esik Eső feat. Дeva”): tör, nem lóg ki. (Task 8 képernyőkép)

---

### Task 1: Adatok begyűjtése és a tartalom-JSON-ok

A Drive-dokumentumok szövegét a munkamenet már egyszer kiolvasta, de nem mentette el. Most a JSON-okba kerül.

**Files:**
- Create: `src/content/releases.json` (felülírja a Free Sequence-listát), `src/content/videos.json` (felülírja a generáltat), `src/content/audiovisual.json`, `src/content/discography.json` (a `discography-extra.json` helyett)
- Modify: `src/content/events.json`, `src/content/filmography.json`, `src/content/site.json`
- Modify: `src/lib/types.ts`, `src/lib/events.ts` (`city` opcionális), `src/content/content.test.ts`
- Delete: `src/content/discography-extra.json`

**Interfaces:**
- Produces (`src/lib/types.ts`):

```ts
export type ReleaseType = 'LP' | 'EP' | 'Single' | 'Live'
export interface Edition { format: PhysicalFormat; name: string; copies?: number; price: number; currency: 'EUR'; buyUrl: string; image?: string; soldOut: boolean }
export interface Credit { role: string; name: string }
export interface Press { quote: string; source: string; url?: string }
export interface Release { slug: string; title: string; type: ReleaseType; date: string; cover: string; bandcamp: string; description: string[]; credits: Credit[]; tracks: string[]; editions: Edition[]; press: Press[] }
export interface Video { id: string; title: string; year: number }
export interface VideoGroups { music: Video[]; live: Video[] }
export interface AvWork { title: string; year: number; venue: string; with?: string; image?: string; video?: string }
export interface DiscographyRow { year: number; artist: string; title: string; label: string; format: string; role: string }
```

  `cover` és `image` gyökérrelatív út (`/images/...`), a `withBase` teszi elé az alapot.
- Produces (`site.json`): `email: "zsagerbalazs@gmail.com"`; `nav` az öt menüponttal (`/about`, `/releases`, `/videos`, `/audiovisual`, `/dates`); `links` a hat linkkel a Global Constraints sorrendjében (URL-ek a spec „Összegyűjtött adatok” részéből); `bio` a Bio 2026 három bekezdése, az első mondat a mostani kétsoros cím; `tagline: "explorer of inner landscapes"`; `copy` új kulcsai: `releases`, `listen`, `credits`, `released`, `tracklist`, `editions`, `press`, `musicVideos`, `liveVideos`, `audiovisual`, `dates`, `past`. A `label` és a `livePhotos` kulcs törlődik.

- [ ] **Step 1: Írd át a `content.test.ts`-t az új szerkezetre (ez a hibás teszt)**

```ts
it('lists the six own releases in spec order', () => {
  expect(releases.map((r) => r.title)).toEqual(['Aqua Obscura', 'Kráter Session', 'Sacral Design', 'Exuvia', 'Transcendent Waves at Inota', 'Eternal Beta Mode'])
})
it.each(releases.map((r) => [r.slug, r] as const))('release %s is complete', (_, r) => {
  expect(['LP', 'EP', 'Single', 'Live']).toContain(r.type)
  expect(isDay(r.date)).toBe(true)
  expect(r.cover).toMatch(/^\/images\/covers\/.+\.jpg$/)
  expect(r.bandcamp).toMatch(/^https:\/\/zsagerbalazs\.bandcamp\.com\//)
  expect(r.description.length > 0 && r.description.every(text)).toBe(true)
  r.editions.forEach((e) => { expect(e.price).toBeGreaterThan(0); expect(e.buyUrl).toMatch(/^https:\/\//) })
  r.press.forEach((p) => expect(text(p.quote) && text(p.source)).toBe(true))
})
it('has 6 music and 5 live videos with 11-character ids', () => {
  expect(videos.music).toHaveLength(6); expect(videos.live).toHaveLength(5)
  ;[...videos.music, ...videos.live].forEach((v) => { expect(v.id).toMatch(/^[\w-]{11}$/); expect(year(v.year)).toBe(true) })
})
it('has six audiovisual works', () => { expect(av).toHaveLength(6) })
it('has 16 films', () => { expect(filmography).toHaveLength(16) })
it('lists the footer links in order', () => {
  expect(site.links.map((l) => l.label)).toEqual(['Instagram', 'Facebook', 'TikTok', 'Bandcamp', 'Spotify', 'YouTube'])
})
it('uses the decided email', () => { expect(site.email).toBe('zsagerbalazs@gmail.com') })
```

  A slug a Bandcamp-URL utolsó része (`/album/<slug>`). Az `events.json` tesztjéből kikerül a kötelező `city`. A `site.label` teszt törlődik.

- [ ] **Step 2: Futtasd: `npx vitest run src/content`** — Expected: FAIL (régi adat, hiányzó fájlok).

- [ ] **Step 3: Olvasd ki az adatokat Chrome-ban, kézzel** (Bandcamp botszűrőt nem kerülünk meg; a Drive-fájlt `drive.google.com/file/d/<ID>/view` + `get_page_text` adja ki szövegként)
  - Bio 2026, Discography.docx, Filmography.docx, Releases.docx, Audiovisual.docx (szöveg), Koncertek táblázat „Események” lapja (az „Ellenőrizendő” lap nem).
  - `zsagerbalazs.bandcamp.com` hat kiadványoldala: slug, dátum, számlista, közreműködők.
  - A fizikai kiadások adatai és a webshop-linkek a specből. Az Aqua Obscura kazettája kazetta (`cassette`), nem CD.

- [ ] **Step 4: Írd meg a JSON-okat és a típusokat** az Interfaces szerint. Diszkográfia: a Discography.docx teljes listája, az EBM egyszer. Filmográfia: 16 tétel, a rendező a `by` mezőben. Események: `{ date, title, venue }`, város csak ha a táblázatban van.

- [ ] **Step 5: Futtasd: `npm test`** — Expected: PASS mind (a régi `discography.test.ts` az `ownReleases`/`buildDiscography` törlése után a Task 7-ben módosul; ha itt piros, Task 7-ig a `discography.ts` régi függvényei maradnak).

- [ ] **Step 6: Commit** — `git add src/content src/lib/types.ts src/lib/events.ts` → `feat: kézi tartalom az új oldalakhoz`

---

### Task 2: Képek webméretben

**Files:**
- Create: `public/images/covers/<slug>.jpg` (6), `public/images/mockups/<slug>-<n>.jpg` (AO 4, EBM 2), `public/images/av/<n>.jpg` (amennyi a docx-ből kijön)
- Delete: `public/covers/*` (a Free Sequence borítói), `scripts/covers.ts`, a `covers` és `prebuild` script a `package.json`-ból

- [ ] **Step 1: Kicsinyítés** a Drive-eredetikből (`~/Documents/Code/zsager-drive/PICS`), a forrás nem változik:

```bash
sips -Z 1600 -s format jpeg -s formatOptions 80 "<forrás>" --out public/images/covers/<slug>.jpg
```

  Borító és mockup leghosszabb éle 1600 px (a legnagyobb megjelenés 1440-en egy hasáb, 2× sűrűséggel). A `Kráter Session.jpg` 1200 px, azt ne nagyítsd.

- [ ] **Step 2: AV-képek.** Az Audiovisual.docx letöltéséhez kérj engedélyt (fájlnév, forrás, méret). Igen után `ditto -x -k` a scratchpadba, a `word/media/*` képeit a fenti paranccsal a `public/images/av/` alá; az `audiovisual.json` `image` mezője rájuk mutat. Ha nincs engedély, az `image` üres marad, és a Task 6 kép nélkül rendez.

- [ ] **Step 3: Ellenőrzés:** `du -sh public/images` — Expected: 10 MB alatt; minden JSON-beli kép út létezik (`content.test.ts`-be: `existsSync('public' + r.cover)`).

- [ ] **Step 4: Commit** — `feat: webre méretezett borítók, mockupok, AV-képek`

---

### Task 3: Releases rács és kiadvány-aloldal

**Files:**
- Create: `src/pages/releases/index.astro`, `src/pages/releases/[slug].astro`, `src/lib/release.ts`, `src/lib/release.test.ts`
- Modify: `src/components/ReleaseCard.astro` (cél a `/releases/<slug>`, borító a `withBase(r.cover)`)
- Modify: `DESIGN.md`, `src/styles/theme.css` (lásd Step 1)

**Interfaces:**
- Consumes: `Release`, `Edition`, `Press`, `Credit` (Task 1).
- Produces: `releaseSections(r: Release): ('credits' | 'tracklist' | 'editions' | 'press')[]` — csak a nem üres szakaszok, ebben a sorrendben.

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

- [ ] **Step 4: Implementáld** a `releaseSections`-t, majd az oldalakat. Aloldal: balra cím + típus, középen leírás, dátum, `releaseSections` szerinti szakaszok, Listen gomb (a meglévő `Button`, egyetlen kitöltött gomb), fizikai kiadásonként mockup + név + példányszám + ár + vásárlás link (elfogyottnál letiltva, „Sold out”); jobbra a borító. Mobilon: cím, borító, tartalom. Vonal nincs. `getStaticPaths` a `releases.json` slugjaiból.

- [ ] **Step 5: `npm test && npm run build`** — Expected: PASS; `dist/releases/<slug>/index.html` 6 db, `dist/releases/nincs` nincs.

- [ ] **Step 6: Commit** — `feat: Releases rács és kiadvány-aloldalak`

---

### Task 4: Videos oldal, éles előnézettel

**Files:**
- Create: `src/pages/videos.astro`, `scripts/check-thumbs.ts`, `scripts/check-thumbs.test.ts`
- Modify: `src/components/VideoCard.astro` (előnézet `maxresdefault`, `data-mosh` ki, a kattintásra beágyazó script marad)
- Modify: `package.json` (`"thumbs": "tsx scripts/check-thumbs.ts"`)

**Interfaces:**
- Consumes: `VideoGroups` (Task 1).
- Produces: `thumbUrl(id: string, size: 'maxresdefault' | 'hqdefault'): string` a `src/lib/link.ts`-ben; `Video` kaphat `thumb?: 'hqdefault'` mezőt, ha a maxres hiányzik.

- [ ] **Step 1: Hibás teszt:** `thumbUrl('-PZRxB7GIms', 'maxresdefault')` → `https://i.ytimg.com/vi/-PZRxB7GIms/maxresdefault.jpg`; és a `check-thumbs` tisztafüggvénye, `isPlaceholder(width: number): boolean`, a 120 px széles képre `true`.
- [ ] **Step 2: Futtasd** — Expected: FAIL.
- [ ] **Step 3: Implementáld.** A `check-thumbs` (hálózati: szólj előtte) a 11 id maxres képét letölti a memóriába, és kiírja, melyik helyőrző; azokhoz a `videos.json`-ba `"thumb": "hqdefault"`.
- [ ] **Step 4: `npm test && npm run thumbs`** — Expected: PASS; a lista a hiányzó maxres képekről (lehet üres).
- [ ] **Step 5: Commit** — `feat: Videos oldal éles előnézettel`

---

### Task 5: Audiovisual oldal

**Files:**
- Create: `src/pages/audiovisual.astro`

- [ ] **Step 1:** A 6 munka a `audiovisual.json` sorrendjében (év szerint csökkenő): kép (ha van), cím, társalkotó, helyszín, év; ha van `video`, a `VideoCard`. Képméret a Task 3 Step 1 szabálya szerint.
- [ ] **Step 2: `npm run build`** — Expected: siker, `dist/audiovisual/index.html` 6 címmel (`grep -c`).
- [ ] **Step 3: Commit** — `feat: Audiovisual oldal`

---

### Task 6: Dates oldal

**Files:**
- Create: `src/pages/dates.astro`
- Modify: `src/components/EventsTable.astro` (város opcionális)

- [ ] **Step 1:** A `groupEvents(events, today)` eredménye: felül „Upcoming”, alatta évenként a múltbeliek; a `today` a build napja (mint most).
- [ ] **Step 2: `npm test && npm run build`** — Expected: PASS; a `groupEvents` tesztjei (ma esedékes = upcoming) zöldek.
- [ ] **Step 3: Commit** — `feat: Dates oldal`

---

### Task 7: Opening, About, fejléc, lábléc, takarítás

**Files:**
- Modify: `src/pages/index.astro` (csak `Header overlay` + `Hero` + `Footer`), `src/pages/about.astro` (új bio, diszkográfia a `discography.json`-ból, filmográfia, fotórács ki), `src/components/Header.astro` (aktív menüpont `aria-current="page"`), `src/components/Footer.astro` (az `id="contact"` ki)
- Modify: `src/lib/discography.ts` + teszt (`ownReleases`, `buildDiscography` ki; a táblázat közvetlenül a `discography.json`-t rendezi év szerint)
- Delete: `src/components/LabelSection.astro`, `public/images/free-sequence.jpg`, `public/images/live/`, `scripts/sync/`, a `sync` script és a `deploy.yml` `npm run sync` lépése
- Modify: `CLAUDE.md` („Semmi nincs beégetve” szakasz: videók és kiadványok kézi JSON), `AGENTS.md` (új tartalomfájlok, `label` és `livePhotos` nélkül), `DESIGN.md` (megszűnt szakaszok ki)

- [ ] **Step 1: Hibás teszt** a `discography.test.ts`-ben: `sortDiscography(rows)` év szerint csökkenő, azonos éven belül a JSON sorrendje marad.
- [ ] **Step 2: Futtasd** — Expected: FAIL.
- [ ] **Step 3: Implementáld**, majd a fenti oldal- és törlési módosításokat.
- [ ] **Step 4: `npm test && npm run build && grep -rn "label\|livePhotos\|sync\|freeseq" src scripts .github`** — Expected: PASS, build siker, a grep üres (a `label` mező a diszkográfia-sorokban kivétel).
- [ ] **Step 5: Commit** — `feat: külön oldalak menüje, Opening csak nyitórész, takarítás`

---

### Task 8: Ellenőrzés böngészőben

- [ ] **Step 1:** `npm run dev`, minden oldal (`/`, `/about`, `/releases`, 6 aloldal, `/videos`, `/audiovisual`, `/dates`) 1440, 1024, 768, 390 px-en képernyőképpel. Nézd: lógó szöveg, eltérő méretű azonos elemek, egymásba ágyazott sugarak, üres szakasz.
- [ ] **Step 2:** Billentyűzet: Tab sorrend a menün és a Listen/vásárlás gombokon, fókuszgyűrű azonnal. Axe-vizsgálat minden oldalon (ha az `axe-core` nincs telepítve, a telepítés hálózati parancs: szólj előtte). Expected: 0 hiba.
- [ ] **Step 3:** A görgetős animáció és a nyitó animáció valódi Chrome-ban (a beépített böngésző lassítja a `requestAnimationFrame`-et).
- [ ] **Step 4:** `docs/dontesnaplo.md`: a Task 3 elrendezési döntése és a szinkron megszüntetése. Commit — `docs: döntések az oldalak átalakításáról`. Push csak jóváhagyással.
