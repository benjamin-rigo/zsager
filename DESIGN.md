# Design System: zsagerbalazs

A konkrét kinézet forrása kizárólag a Squarespace-vázlat; más projektből (pl. Csányi) csak az általános szabályok jönnek (tokenek, skála, mérés). Az oldal most kinézet-központú: az akadálymentesség nem elsődleges, a vázlat értékei nem írhatók felül olvashatósági okból. A forrás a Squarespace-vázlat (aqua-piccolo-aybe.squarespace.com, 2026-12-04-én mérve, 1728 px széles képernyőn). A vázlat a betűket a képernyőhöz skálázza; itt fix lépcsők vannak, a vázlat arányait tartva. Új érték előbb ide kerül, mérve, utána a `src/styles/theme.css`-be. Komponensben és oldalon egyedi érték nincs.

## Hangulat

Fekete-fehér, csendes, galériaszerű. A borítók és a fotók adják a színt, a felület visszahúzódik. Egyetlen fehér sáv van (a nyitórész), minden más fekete.

## Színek

Monokróm márka: a semleges szürke itt szándékos, mert a márkának nincs saját színárnyalata (a „ne legyen semleges szürke” házszabály kivétele, döntés 2026-12-04). Átlátszó szín nincs, minden token tömör, mért érték.

| Token | Sötét felület | Kontraszt | Világos felület | Kontraszt | Használat |
|---|---|---|---|---|---|
| `background` | #000000 | | #ffffff | | felület |
| `foreground` | #fafafa | 20,12:1 | #000000 | 21:1 | szöveg, ikon, gombkeret |
| `muted-foreground` | #afafaf | 9,57:1 | #595959 | 7,00:1 | kiadó neve, dátum, meta |
| `border` | #646464 | 3,55:1 | #8c8c8c | 3,36:1 | táblázatsor-elválasztó (nyitott, lásd lent) |
| `ring` | #fafafa | 20,12:1 | #000000 | 21:1 | fókuszgyűrű |

A felületet a szakasz `data-surface="light|dark"` attribútuma választja; a tokenek ugyanazok a nevek mindkettőn.

## Betűk

Saját tárhelyről (Fontsource), Google-kérés nincs.

- **Space Grotesk 500:** logó, menü, címek, gomb. Betűköz -0,05 em (a vázlatból: -1,43 / 28,59 px), a gombon +0,04 em.
- **Raleway 500:** szövegtörzs, meta. Betűköz +0,01 em, sortáv 150%.

| Szerep | Méret | Sortáv | Betű | Vázlat (1728 px) | Használat |
|---|---|---|---|---|---|
| `title` | 28 px | 1,15 | Space Grotesk | 28,6 | szakaszcím (Latest Releases, Videos, Events) |
| `heading` | 18 px | 1,25 | Space Grotesk | 18,2 | kártyacím, logó |
| `nav` | 14 px | 1,25 | Space Grotesk | 14,1 | menü |
| `body` | 14 px | 1,5 | Raleway | 14,1 | szöveg, eseménysor |
| `meta` | 13 px | 1,5 | Raleway | 13 | kiadó, dátum |
| `label` | 10 px, 700, nagybetűs | 1 | Space Grotesk | 9,9 | gombfelirat |

A méretek a vázlat értékei egész pixelre kerekítve (döntés 2026-12-04: az oldal most kinézet-központú, az akadálymentesség nem elsődleges). Nagybetűs, ritkított címke cím fölött nincs; a nagybetű csak a gombfeliraté (a vázlatból).

## Térköz

Skála: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Oldalon szerepek:

| Szerep | Érték | Használat |
|---|---|---|
| `snug` | 4 | kártyacím és a leírása |
| `tight` | 8 | ikon és szöveg, egy soron belül |
| `row` | 12 | sorok között (táblázatsor, meta-sor) |
| `related` | 16 / md 24 | kártyák egymás közt |
| `group` | 32 / md 48 | szakaszcím és tartalma |
| `section` | 64 / md 96 / lg 128 | szakaszok között |
| `page` | 16 / md 24 / lg 64 | az oldal bal és jobb széle (vázlat: ~60 px) |

## Formák

- **Gomb (a vázlatból mérve):** szögletes, 2 px keret (`foreground`), 40 px magas (vázlat: 41), 16 px vízszintes belső tér, Space Grotesk 700, nagybetű, +0,04 em. Felirat 10 px, mint a vázlatban.
- **Kép:** szögletes (a borító és a fotó tartalom, nem doboz).
- **Konténer:** nincs keretes doboz; a csoportokat a térköz választja el.

## Fókusz és állapotok

- Fókusz: 3 px `ring` körvonal, 2 px távolsággal, azonnal (nincs animáció).
- Rámutatás a gombon: kitöltés `foreground`, felirat `background`.
- Letiltott (pl. elfogyott lemez): látszik, áthúzott keret helyett halvány (`muted-foreground`) felirat és keret, mellette rövid ok („Sold out”).

## Nyitott kérdések

- **Táblázatsor-elválasztó:** a gaborlazar-mintában 1 px-es vonal van a sorok között. Ez szerkezeti elválasztó, a házszabály szerint előbb jóváhagyás kell. Az eseménytáblázat bemutatásakor döntjük el.
