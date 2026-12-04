# zsagerbalazs: alap, szinkron, komponensek — megvalósítási terv

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Astro váz a Squarespace-vázlat tokenjeivel, Bandcamp- és YouTube-szinkron valódi adattal, és minden komponens egy localhost bemutatóoldalon.

**Architecture:** Statikus Astro oldal. A tartalom `src/content/*.json` fájlokban; a `releases.json` és `videos.json` egy Node-script (`scripts/sync`) kimenete, a többi kézi. A komponensek `.astro` fájlok, a kinézet csak tokenekből (`src/styles/theme.css`). A `/design-system` oldal (csak dev) minden komponenst valódi adattal mutat.

**Tech Stack:** Astro 5, Tailwind 4 (`@tailwindcss/vite`), TypeScript, `@fontsource/space-grotesk`, `@fontsource/raleway`, Vitest (parser- és logikatesztek), Playwright + `@axe-core/playwright` (elrendezés, akadálymentesség), Node 24, npm.

**Spec:** `docs/specs/2026-12-04-zsager-oldal-terv.md`, döntések: `docs/dontesnaplo.md`.

## Global Constraints

- Térköz és fix méret csak: 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (Tailwind 0.5, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32). A 12 sorok közé.
- Komponensben és oldalon nincs nyers px, szín vagy `text-[…]`: minden a `theme.css` tokenjeiből.
- Betűk saját tárhelyről (Fontsource), Google-kérés nincs.
- Címek: Space Grotesk 500, betűköz -0.05em. Szöveg: Raleway 500, sortáv 1.5. Gombfelirat legalább 14 px. Nincs nagybetűs, ritkított címke a cím fölött.
- Színek: nyitórész `light` felület (#ffffff alap, #000000 szöveg), minden más `dark` (#000000 alap, #fafafa szöveg). Halvány szöveg a szöveg áttetsző változata, legalább 4,5:1 mérve.
- Vezérlő pill, 2 px keret; fókuszgyűrű azonnal látszik.
- Elrendezés flex/grid `gap`-pel, abszolút pozíció nincs.
- Felületi szöveg angol, a `src/content/site.json`-ból.
- Hálózati parancs (npm install, Bandcamp/YouTube lekérés) előtt egy mondat a felhasználónak, mit és miért.

## Review Focus

- Bandcamp-kiadvány leírás nélkül vagy csak digitális változattal: a kártya leírás és vásárlás gomb nélkül is rendezett. (Task 2 teszt)
- Elfogyott fizikai változat (`SoldOut`): „Sold out”, letiltott gomb, rövid okkal. (Task 2, Task 5)
- A Bandcamp vagy a YouTube nem válaszol, vagy üres listát ad: a régi JSON marad, a script nem ír üres fájlt. (Task 3)
- Ma esedékes esemény: a „upcoming” csoportba tartozik, nem a múltba. (Task 4)
- Hosszú, ékezetes cím („Réti Virág - A gyógyulás fázisai”) 390 px-en: tör, nem lóg ki. (Task 6 layout teszt)

---

### Task 1: Váz, tokenek, betűk, DESIGN.md

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `.nvmrc` (24)
- Create: `src/styles/theme.css` (tokenek), `src/layouts/Base.astro` (html, betűk, `lang="en"`, `data-surface`)
- Create: `src/content/site.json` (bio, hosszú bio, e-mail, linkek, a Squarespace szövegei szó szerint)
- Create: `DESIGN.md`, `CLAUDE.md` (a Csányi mintájára, rövidebben: napló előbb, tokenek, mérés)
- Create: `src/pages/index.astro` (egyelőre üres keret)

**Interfaces:**
- Produces: tokenek `--background`, `--foreground`, `--muted-foreground`, `--border`, `--ring` két felülettel (`[data-surface="light"]`, `[data-surface="dark"]`); betűszerepek `text-display`, `text-title`, `text-body`, `text-meta`, `text-label`; `Base.astro` props `{ title: string; surface?: 'light' | 'dark' }`.

- [ ] **Step 1:** `git init`, Astro minimal sablon, Tailwind 4, Fontsource csomagok, Vitest, Playwright telepítése.
- [ ] **Step 2:** `DESIGN.md`: a spec „Kinézet” részének értékei a skálára kerekítve, minden színnél mért kontraszt.
- [ ] **Step 3:** `theme.css` a `DESIGN.md`-ből; `Base.astro`.
- [ ] **Step 4:** `npm run build` hiba nélkül; `npm run dev`, a főoldal üres keretén a két betű betöltődik (Network: nincs `fonts.googleapis.com`).
- [ ] **Step 5:** Commit: `chore: scaffold astro site with theme tokens and fonts`

### Task 2: Bandcamp és YouTube parser

**Files:**
- Create: `src/lib/types.ts`, `scripts/sync/bandcamp.ts`, `scripts/sync/youtube.ts`
- Test: `scripts/sync/bandcamp.test.ts`, `scripts/sync/youtube.test.ts`, fixture-ök: `scripts/sync/fixtures/music.html`, `album-aqua-obscura.html`, `album-planctophob-tern.html`, `feed-zagarmusic.xml`

**Interfaces:**
- Produces (`src/lib/types.ts`):
  - `type PhysicalFormat = 'vinyl' | 'cassette' | 'cd' | 'other'`
  - `interface Physical { format: PhysicalFormat; name: string; price: number; currency: string; inStock: boolean; buyUrl: string }`
  - `interface Release { slug: string; url: string; title: string; artist: string; date: string /* YYYY-MM-DD */; cover: string; description: string; tracks: string[]; physical: Physical[] }`
  - `interface Video { id: string; title: string; published: string /* YYYY-MM-DD */; thumb: string }`
- Produces: `parseCatalog(html: string): string[]` (abszolút album URL-ek, ismétlés nélkül), `parseAlbum(html: string, url: string): Release`, `parseFeed(xml: string): Video[]`.

- [ ] **Step 1: Failing tesztek**

```ts
test('catalog lists every album once', () => {
  const urls = parseCatalog(fixture('music.html'))
  expect(new Set(urls).size).toBe(urls.length)
  expect(urls).toContain('https://freesequence.bandcamp.com/album/zs-ger-bal-zs-aqua-obscura')
})
test('album with vinyl and cassette', () => {
  const r = parseAlbum(fixture('album-aqua-obscura.html'), AQUA_URL)
  expect(r.artist).toBe('Zságer Balázs')
  expect(r.physical).toEqual(expect.arrayContaining([
    expect.objectContaining({ format: 'vinyl', price: 25, currency: 'EUR', inStock: true }),
    expect.objectContaining({ format: 'cassette', price: 8, inStock: true }),
  ]))
  expect(r.physical.every(p => p.buyUrl.startsWith(AQUA_URL + '#p'))).toBe(true)
})
test('digital-only album has no physical items', () => {
  const r = parseAlbum(fixture('album-planctophob-tern.html'), TERN_URL)
  expect(r.physical).toEqual([])
  expect(r.date).toBe('2026-11-06')
  expect(r.tracks).toHaveLength(4)
})
test('SoldOut maps to inStock false', () => { /* fixture másolat, availability SoldOut-ra írva */ })
test('feed gives id, title, date, thumbnail', () => {
  const v = parseFeed(fixture('feed-zagarmusic.xml'))
  expect(v[0]).toMatchObject({ id: expect.any(String), published: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/) })
  expect(v.map(x => x.title)).toContain('Zságer Balázs - Alaktalan')
})
```

- [ ] **Step 2:** `npx vitest run scripts/sync` → FAIL (nincs modul).
- [ ] **Step 3:** Implementáció. Katalógus: a `/music` oldal rácsának `href="/album/…"` linkjei és a `data-client-items` JSON `page_url`-jei együtt. Album: a `<script type="application/ld+json">` blokk; formátum a `musicReleaseFormat` (`VinylFormat`, `CassetteFormat`, `CDFormat`), `DigitalFormat` kimarad; `inStock = availability === 'InStock'`; `slug` az URL utolsó része. Feed: `fast-xml-parser`.
- [ ] **Step 4:** `npx vitest run scripts/sync` → PASS.
- [ ] **Step 5:** Commit: `feat: parse bandcamp releases and youtube feeds`

### Task 3: Szinkron futtatás

**Files:**
- Create: `scripts/sync/run.ts`, `scripts/sync/config.json` (`bandcampUrl`, `youtube: { playlistId?: string; channelIds: string[]; titleFilter?: string }`, `maxReleases`)
- Create (generált): `src/content/releases.json`, `src/content/videos.json`
- Test: `scripts/sync/run.test.ts`
- Modify: `package.json` (`"sync": "tsx scripts/sync/run.ts"`)

**Interfaces:**
- Consumes: Task 2 parserei.
- Produces: `sync(fetcher: (url: string) => Promise<string>, outDir: string): Promise<{ releases: 'written' | 'unchanged' | 'kept'; videos: 'written' | 'unchanged' | 'kept' }>`. `releases.json`: `Release[]` dátum szerint csökkenő; `videos.json`: `Video[]`.

- [ ] **Step 1: Failing tesztek:** hibát dobó `fetcher` → `kept`, a meglévő fájl tartalma változatlan; üres katalógus → `kept`; azonos adat → `unchanged` (fájl módosítási ideje nem változik); `titleFilter: 'Zságer'` → csak illeszkedő videók a nem-saját csatornáról.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3:** Implementáció; albumonként 500 ms szünet a Bandcamp kímélésére; videók: playlist, ha van `playlistId`, különben a csatornák feedje szűrve, dátum szerint, max 12.
- [ ] **Step 4:** PASS, majd `npm run sync` valódi hálózattal (előtte szólni) → a két JSON létrejön, ~40 kiadvány, az Aqua Obscuránál vinyl és kazetta.
- [ ] **Step 5:** Commit: `feat: daily-ready sync for releases and videos` (a generált JSON-okkal együtt).

### Task 4: Események és diszkográfia logika

**Files:**
- Create: `src/lib/events.ts`, `src/lib/discography.ts`, `src/content/events.json` (a Squarespace összes eseménye mezőkre bontva), `src/content/discography-extra.json` (az About oldal régi tételei: Žagar, Yonderboi; ahol `[year]` állt, `year: null` és megjegyzés a naplóba)
- Test: `src/lib/events.test.ts`, `src/lib/discography.test.ts`

**Interfaces:**
- `interface Event { date: string /* YYYY-MM-DD */; city: string; venue: string; title: string; note?: string }`
- `groupEvents(events: Event[], today: string): { upcoming: Event[]; past: { year: number; events: Event[] }[] }` — upcoming növekvő, past év és dátum szerint csökkenő; `date >= today` upcoming.
- `interface DiscographyRow { year: number | null; artist: string; title: string; label: string; format: string; url?: string }`
- `buildDiscography(releases: Release[], extra: DiscographyRow[], artistMatch: RegExp): DiscographyRow[]` — év szerint csökkenő, `null` év a végén; a Bandcamp-sor formátuma a fizikai változatokból („LP, Cassette, Digital”).

- [ ] **Step 1: Failing tesztek:** ma esedékes esemény upcoming; 2024-es és 2026-os múltbeli esemény két év-csoportban, 2026 elöl; `artistMatch: /Zs[aá]ger/i` kiszűri a nem Zságer-kiadványokat; az „Aqua Obscura” sor `year: 2024`, `label: 'Free Sequence'`.
- [ ] **Step 2:** FAIL. **Step 3:** implementáció. **Step 4:** PASS.
- [ ] **Step 5:** Commit: `feat: events grouping and discography rows`

### Task 5: Komponensek és bemutatóoldal

Egy komponens egyszerre, mindegyik után képernyőkép a felhasználónak és jóváhagyás a következő előtt.

**Files:**
- Create: `src/components/Button.astro` (`variant: 'outline' | 'ghost'`, `href`, `disabled?: string` = a letiltás rövid oka), `Header.astro`, `Hero.astro`, `ReleaseCard.astro`, `ReleaseGrid.astro`, `VideoCard.astro` (kattintásra cserélődik `iframe`-re, `youtube-nocookie.com`), `EventsTable.astro`, `DiscographyTable.astro`, `Footer.astro`, `Section.astro` (szakaszcím + tartalom, `surface`)
- Create: `src/pages/design-system.astro` (csak `import.meta.env.DEV` alatt épül; minden komponens valódi JSON-adattal, állapotokkal: elfogyott, leírás nélküli kiadvány, üres eseménylista)

**Interfaces:**
- `ReleaseCard` props `{ release: Release }`; `VideoCard` `{ video: Video }`; `EventsTable` `{ groups: ReturnType<typeof groupEvents> }`; `DiscographyTable` `{ rows: DiscographyRow[] }`.

- [ ] **Step 1:** Komponensek egyenként, a sorrend: Button, Header, Hero, Section, ReleaseCard + Grid, VideoCard, EventsTable, DiscographyTable, Footer. Mindegyiknél képernyőkép 1440 és 390 px-en, átnézés.
- [ ] **Step 2:** Commit komponensenként: `feat: <component> component`.

### Task 6: Oldalak, mérés, akadálymentesség

**Files:**
- Modify: `src/pages/index.astro`; Create: `src/pages/releases.astro`, `src/pages/about.astro`
- Test: `e2e/layout.spec.ts`, `e2e/a11y.spec.ts`, `playwright.config.ts`

- [ ] **Step 1: Failing tesztek:** mindhárom oldal 1440, 1024, 768, 390 px-en: nincs vízszintes görgetés, nincs egymásra csúszó vagy kilógó elem (a Réti Virág-kártya 390 px-en is a saját oszlopában); axe: 0 sértés; Tab-sorrend: fejléc linkjei, „Learn more”, első kiadvány gombja.
- [ ] **Step 2:** FAIL. **Step 3:** oldalak összerakása a spec sorrendjében. **Step 4:** PASS, képernyőképek a felhasználónak.
- [ ] **Step 5:** Commit: `feat: home, releases and about pages`

(A GitHub-repó, Pages és a napi Action külön terv, a komponensek jóváhagyása után.)
