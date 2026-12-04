# Döntésnapló

Csak jóváhagyott döntések. Ha a terv és a napló eltér, a napló az érvényes.

## 2026-12-04

- **Megjelenések:** automatikusan a Bandcampről (freesequence.bandcamp.com), napi szinkronnal. Kézi felvitel nincs.
- **Vinyl-értékesítés:** Bandcamp merch. Az oldal a fizikai változatokat (formátum, ár, készlet) a Bandcampről veszi át, a gomb a Bandcamp vásárlási részére visz. Elfogyott termék: látszik, de nem kattintható.
- **Videók:** YouTube RSS-feedből, API-kulcs nélkül. Javaslat: Balázs „Website” lejátszási listája a forrás.
- **Események:** az egyetlen kézzel frissített tartalom, mezőkre bontott fájlban (dátum, város, helyszín, cím, megjegyzés). A szerkesztés módja később dől el, valószínűleg AI-val; űrlap egyelőre nincs.
- **Repók:** a három oldal (zsager, Free Sequence, sabw) külön repóban, mert más a tulajdonosuk, és a kinézetük is eltérhet. Közös legfeljebb a Bandcamp- és YouTube-szinkron script, azt másoljuk.
- **Kinézet:** a Squarespace-vázlat (aqua-piccolo-aybe.squarespace.com), nincs több vizuális irány.
- **Stack:** Astro statikus oldal.
- **Adatbázis:** nincs (Supabase nem kell), a tartalom fájlokban van a repóban.
- **Tárhely:** GitHub Pages, egyedi domainnel, előbb Benjamin GitHubján, később Balázs saját fiókján.

## Nyitott

- Az események szerkesztésének módja (AI).
- A lejátszási lista vagy a névszűrés a videókhoz.
