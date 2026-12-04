# zsagerbalazs: az oldal terve

## Miért

Balázs (Zságer Balázs, producer, a Free Sequence alapítója) saját oldalt kér, ami a Squarespace-vázlat kinézetét hozza, de nincs havidíja, és szinte magától frissül. Kézzel csak az eseményeket kell majd felvinni, azt is később eldöntendő módon (valószínűleg AI-val). Az oldalt átadjuk: Balázs saját GitHubján fog futni, egyedi domainnel.

## Célok

- A Squarespace-vázlat kinézete és felépítése, kódban.
- A megjelenések és a vinylek a Bandcampről, a videók a YouTube-ról, automatikusan.
- A diszkográfia és az események a gaborlazar.com mintájára: sűrű táblázat, évvel az elején.
- Gyors, statikus, ingyenes tárhely; adatbázis nincs.

## Nem cél

- Saját webshop (a vinyl a Bandcampre visz).
- Szerkesztőfelület most (az események szerkesztése később dől el).
- A Free Sequence és a sabw oldal (külön repó, külön terv).

## Anti-cél

- Ha Balázsnak egy új lemezhez vagy videóhoz bármit kézzel kell felvinnie, a megoldás elbukott.
- Ha az oldal kinézete elválik a Squarespace-vázlattól, amit Benjamin jóváhagyott.

## Megközelítések

1. **Astro statikus oldal, tartalom fájlokban, napi szinkron (választott).** Tartalomoldalhoz való, a HTML kész oldalként megy ki, jó a keresőknek, React komponens szükség esetén beépíthető.
2. React + Vite egyoldalas alkalmazás (a Csányi stackje). Működne, de egy tartalomoldalnak felesleges a kliensoldali router, és rosszabb a keresőknek.
3. A Squarespace megtartása. Havidíjas, a Bandcamp-szinkron nem oldható meg, és nem adható át GitHubon.

## Kinézet (a Squarespace-vázlat alapján)

Mért értékek a vázlatból (1728 px széles képernyőn), amiket a rendszer a saját skálájára kerekít:

- **Betűk:** címek, logó, menü: Space Grotesk 500, szűk betűköz (-0,05 em). Szöveg: Raleway 500, 150% sortáv. Saját tárhelyről (Fontsource), nem a Google-ről.
- **Színek:** a nyitórész fehér alapon fekete; minden más fekete alapon közel fehér (#fafafa) szöveg; halvány szöveg (kiadó neve, meta) szürke helyett a fehér áttetszőbb változata, mért kontraszttal.
- **Szakaszcímek:** egy méret (a vázlatban ~29 px), nem nagybetűs.
- **Gomb:** a vázlatban 2 px fekete keretes, nagybetűs, ~10 px-es felirat. Eltérés: a felirat legalább 14 px, a gomb pill, a házszabály szerint (ezt meg kell mutatni, mielőtt végleges).

## Oldalak és szakaszok

**Főoldal (`/`)**
1. Fejléc: balra `zsagerbalazs`, jobbra About, Contact (a láblécre ugrik).
2. Nyitórész (fehér): rövid bio és „Learn more” gomb balra, portré jobbra.
3. Latest Releases (fekete): a legutóbbi 8 Free Sequence kiadvány 4 oszlopban: borító, cím, leírás, kiadó. „See all” a teljes listára. Ha egy kiadványnak van vinyl vagy kazetta változata, alatta: formátum, ár, „Buy on Bandcamp” (elfogyottnál letiltva, „Sold out”).
4. Videos: 3 oszlop, a YouTube lejátszási listából (vagy névszűrésből, nyitott). Kattintásra a videó helyben indul (előtte csak a kép töltődik be).
5. Events: évenként csoportosítva, gaborlazar-táblázatként: `dátum | város | helyszín | esemény | megjegyzés`. A jövőbeli események felül, kiemelve.
6. Lábléc: e-mail (zsager@freeseq.com), Instagram, YouTube, Bandcamp.

**Releases:** saját oldal nincs; a „See all” a Free Sequence Bandcamp-oldalára visz (döntés 2026-12-04).

**About (`/about`):** hosszú bio, alatta a diszkográfia gaborlazar-táblázatként: `év | előadó/projekt | cím | kiadó | formátum`. A Free Sequence-es Zságer-kiadványok a Bandcampről jönnek, a régiek (Žagar, Yonderboi) egy kézi fájlból, egyszer felvive.

**Nyelv:** angol, mint a vázlat.

## Adatok

- `src/content/releases.json`: generált (Bandcamp, minden albumoldal adatblokkjából: cím, előadó, dátum, borító, leírás, tracklista, fizikai változatok árral és készlettel, vásárlási link).
- `src/content/videos.json`: generált (YouTube RSS).
- `src/content/events.json`: kézi, mezőkre bontva (`date` ÉÉÉÉ-HH-NN, `city`, `venue`, `title`, `note`).
- `src/content/discography-extra.json`: kézi, a Bandcampen nem szereplő régi kiadványok.
- `src/content/site.json`: bio, linkek, e-mail.
- A szinkronscript naponta fut GitHub Actionben, és csak akkor ír, ha változott valami; utána újraépül az oldal.

## Technika

- Astro, Tailwind 4, a színek és méretek shadcn-féle tokenekként (`background`, `foreground`, `muted-foreground`…). Interaktív elem alig van; ha kell (mobilmenü), shadcn komponens React-szigetként.
- GitHub Pages, egyedi domain (később), először Benjamin GitHubján.
- `DESIGN.md` a Csányi mintájára: előbb a szabály és a mért érték, utána a kód.
- Ellenőrzés: 1440, 1024, 768, 390 px képernyőkép, axe, billentyűzet.
- Átadás: `docs/atadas.md` (fiókok, domain, mit kell átállítani).

## Sorrend

1. Váz, betűk, tokenek, `DESIGN.md`.
2. Bandcamp- és YouTube-szinkron script, valódi adattal.
3. Komponensek egyenként localhoston: fejléc, nyitórész, kiadvány-kártya, videó-kártya, eseménytáblázat, diszkográfia-táblázat, lábléc. Mindegyik után átnézés.
4. Oldalak összerakása, mérés, akadálymentesség.
5. GitHub repó, Pages, napi szinkron.

## A builderre hagyva

- A mobilos elrendezés részletei (a vázlat csak asztali nézetben készült), a komponensek bemutatásakor jóváhagyva.
- A szinkronscript hibakezelése (ha a Bandcamp nem válaszol, a régi adat marad).
