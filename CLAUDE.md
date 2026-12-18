# zsagerbalazs

Zságer Balázs oldala. Astro, statikus, GitHub Pages. Az oldalt átadjuk Balázsnak.

## Mielőtt bármit csinálsz

1. `docs/dontesnaplo.md`: jóváhagyott döntések, ez az érvényes.
2. `docs/specs/2026-12-04-zsager-oldal-terv.md`: a terv; `docs/plans/`: a megvalósítás lépései.
3. Ha valami nincs eldöntve, kérdezz.

## Munkaszabályok

- Rövid válaszok, magyarul. Egy téma egyszerre, a végén átnézés.
- Minden munkamenet végén új sor a `docs/munkanaplo.md`-be (8 000 Ft/óra, fél órára felfelé kerekítve, az időt a munkamenet időbélyegei adják).
- Hálózati parancs előtt mondd el, mit és miért. Push csak jóváhagyással.
- Közvetlenül a `main`-en dolgozunk: nincs külön ág és pull request (döntés 2026-12-13). Commit a main-re, push jóváhagyás után.
- Minden új fiók, kulcs, domain vagy külső szolgáltatás bekerül a `docs/atadas.md`-be.

## Semmi nincs beégetve

- Szövegek és linkek: `src/content/site.json`.
- Videók: `src/content/videos.json` (generált, `npm run sync`: a zagarmusic csatorna és a Free Sequence „Zságer” videói, összefésülve; kézzel ne írd). Csoport és kiírt cím: `src/content/video-groups.json` (kézi).
- Kiadványok: `src/content/releases.json`, Zságer Bandcampjéről (zsagerbalazs.bandcamp.com). A Bandcamp botszűrő miatt a szinkron nem éri el; amíg nincs hivatalos API, a böngészőből, kézzel frissítjük (a formátum a `Release` típus, `src/lib/types.ts`). A szinkron ilyenkor nem írja felül. Ami csak nálunk van (típus, leírás, sajtó, mockup): `src/content/release-extras.json`.
- Események: `src/content/events.json` (kézi). Diszkográfia: `src/content/discography.json`. AV-munkák: `src/content/audiovisual.json`. Collaborations és Transcendent Waves oldal: `src/content/projects.json`. Fotók: `src/content/photography.json`.
- Kinézet: `DESIGN.md` → `src/styles/theme.css`. Új szín, méret, térköz előbb a `DESIGN.md`-be, mérve. Komponensben nyers px, szín vagy `text-[…]` nincs.

## Ellenőrzés

- `npm test` (Vitest), `npm run test:e2e` (Playwright + axe), `npm run build`.
- Minden érintett képernyő 1440, 1024, 768 és 390 px-en, képernyőképpel.
