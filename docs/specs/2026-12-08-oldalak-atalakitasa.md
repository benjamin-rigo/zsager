# Oldalak átalakítása Balázs visszajelzése alapján

2026-12-08. Forrás: Balázs kommentjei az utolsó változatról, egy minta-képernyőkép a kiadvány-aloldalhoz, és a „ZSÁGER WEB” Drive-mappa (dokumentumok, koncerttáblázat, képek).

## Miért

Balázs nem szeretne folytonos, végiggörgetős főoldalt. Minden menüpont mögött csak az adott tartalom legyen, sok üres felülettel és kisebb képekkel. A kiadványainak saját oldal kell, ahol a fizikai kiadások és a sajtóvisszhang is látszik.

## Célok

- Menüpontonként külön oldal: Opening, About, Releases, Videos, Audiovisual, Dates.
- A 6 saját kiadványnak aloldal a fizikai kiadásokkal és a sajtóidézetekkel.
- A Drive anyaga kerül az oldalra (bio, diszkográfia, filmográfia, kiadványleírások, videók, AV-munkák, koncertek, képek).
- Csendesebb, levegősebb kinézet.

## Nem célok

- Nincs képgaléria.
- Nincs Free Sequence-szakasz és kiadói oldal. A kiadóra legfeljebb a bióban mutat link.
- A régi Žagar- és a közreműködői kiadványok nem kapnak aloldalt.
- Az „Ellenőrizendő” koncertlista nem kerül ki.

## Amit nem szabad

- Elválasztó vonalak (a minta vonalai is kimaradnak).
- Végtelen görgetésű tartalomfolyam.
- Homályos videó-előnézet.

## Oldalak

1. **Opening (`/`):** a mostani nyitórész, változatlanul: kifutó portré, szöveg, „Learn more”. Alatta nincs több tartalom.
2. **About (`/about`):** a mostani bemutatkozás-elrendezés (kifutó kép, kétsoros cím), a szöveg a Bio 2026 alapján. Alatta a diszkográfia a Discography.docx alapján frissítve, majd a filmográfia a Filmography.docx 16 tételével, rendezőkkel. A fotórács kikerül.
3. **Releases (`/releases`):** a 6 borító rácsban:
   - Aqua Obscura
   - Kráter Session
   - Sacral Design
   - Exuvia
   - Transcendent Waves at Inota
   - Eternal Beta Mode

   Mindegyik a saját aloldalára visz.
4. **Kiadvány-aloldal (`/releases/<slug>`):** a minta elrendezése, vonalak nélkül.
   - Balra: cím, alatta a típus (LP, EP, single, live).
   - Középen: leírás, közreműködők, megjelenés dátuma, számlista, Listen gomb (Bandcamp), fizikai kiadások (mockupok), sajtóidézetek forrással.
   - Jobbra: a borító.
   - Mobilon egymás alatt: cím, borító, tartalom.
5. **Videos (`/videos`):** két csoport a Videos.docx szerint, éles, nagy felbontású előnézettel, a YouTube-ra linkelve.
   - Music Videos (6)
   - Live Videos (5)
6. **Audiovisual (`/audiovisual`):** a 6 AV-munka (cím, helyszín, társalkotó, év, kép) az Audiovisual.docx alapján.
7. **Dates (`/dates`):** felül a közelgő fellépések, alatta a korábbiak évenként csoportosítva, a koncerttáblázat „Események” lapjáról (kb. 100 tétel, 2020–2026).

## Közös elemek

- **Menü:** About · Releases · Videos · Audiovisual · Dates. A név (bal felső sarok) az Opening oldalra visz. A Contact menüpont kikerül.
- **Lábléc:** linkek ebben a sorrendben: Instagram, Facebook, TikTok, Bandcamp, Spotify, YouTube (címek: „Összegyűjtött adatok”). Mellettük az e-mail cím.
- **Képméret:** az Opening és az About képe marad kifutó. Minden más kép a margón belül, legfeljebb egy hasáb széles, körülötte sok üres felület.
- **Datamosh:** marad a nagy képeken. A videó-előnézeteken nincs.
- **Tartalom:** minden szöveg és link a `src/content` alatt, minden méret a `DESIGN.md` → `theme.css` tokenekből.

## Képek

Az eredetik a `~/Documents/Code/zsager-drive/PICS` mappában vannak (20 JPEG, 108 MB), a repón kívül. Az oldalra webre méretezett változatok kerülnek.

- **Borítók:** 6 db, a Releases-rácsba és az aloldalakra.
- **Mockupok:** 6 db, az Aqua Obscura és az Eternal Beta Mode aloldalára.
- **Fotók:** az AO-6 és az AO-3 már használatban van. A többi fotó egyelőre nincs beosztva.
- **Hiányzik:** az AV-munkák képei. Ezek az Audiovisual.docx-ben vannak, onnan kell kiszedni őket.
- **Fotós:** az AO-fotókat Földi Ádám készítette, a „Zságer by Nemerov” képet Nemerov. A fotós nevét a kép alatt kell feltüntetni.

## Összegyűjtött adatok (2026-12-08)

**Linkek a láblécbe** (a Facebook- és a TikTok-profil leírása egyezik a bióval: „explorer of inner landscapes”; a Linktree is ezeket sorolja fel):

- Instagram: https://www.instagram.com/zsagerbalazs/
- Facebook: https://www.facebook.com/zsgrpage
- TikTok: https://www.tiktok.com/@zsagerbalazs
- Bandcamp: https://zsagerbalazs.bandcamp.com (Zságer saját oldala, mind a 6 kiadvány fent van; a mostani link a Free Sequence oldalára mutat)
- Spotify: https://open.spotify.com/artist/2RvfJGJt3iaNfLQZssJkD1
- YouTube: a mostani csatornalink (a videók a zagarmusic csatornán vannak)

**Videók (YouTube-azonosító):**

| Csoport | Cím | Azonosító |
|---|---|---|
| Music | Endless White feat. Fanni Zahár (2022) | `-PZRxB7GIms` |
| Music | Solar Body (2023) | `OrrwtmcxdRI` |
| Music | Sötét Víz (2024) | `YJSlVBa7N6Y` |
| Music | Esik Eső feat. Дeva (2025) | `PYgud52iwPI` |
| Music | God is Granular (2025) | `JMrWNW7l_7E` |
| Music | Alaktalan (2026) | `GC8LXsPRLHY` |
| Live | Studio Session I. (2020) | `ckIEIB9EG0w` |
| Live | Kráter Session (2023) | `np4Mvksg70g` |
| Live | Aqua Obscura live feat. Дeva at Trafó (2024) | `YmUquAq-Ns0` |
| Live | Zságer Balázs live at Ozora (2025) | `CEicgibB8fU` |
| Live | Transcendent Waves at Inota (2025) | `cB60gkANNsE` |

Az Audiovisual oldalhoz is van videó: Zságer Balázs & Katona Kati at INOTA 2023 (`E4NzM4kJsNQ`), Vasarely Foundation (`FLsB2WV3qgI`).

**Fizikai kiadások (Bandcamp, Free Sequence oldal, 2026-12-08, egyik sincs elfogyva):**

- Aqua Obscura: limitált 12" vinyl, átlátszó márvány, 100 db, 25 €; limitált kazetta, négyoldalas színes füzettel, 50 db, 8 €. A Zagarmusic webshopban is: https://webshop.zagarmusic.com/product/zsger-balzs-aqua-obscura-marble-12 és https://webshop.zagarmusic.com/product/zsger-balzs-aqua-obscura-compact-cassette
- Eternal Beta Mode: limitált digipack CD, 10 €; limitált átlátszó füstszürke kazetta, 8 €.
- Transcendent Waves at Inota: limitált átlátszó fekete kazetta, két részben, 8 €.
- Sacral Design, Exuvia, Kráter Session: csak digitális.

Mockup csak az Aqua Obscurához és az Eternal Beta Mode-hoz van; a Transcendent Waves at Inota kazettájáról nincs kép.

**Eltérések, amiket Balázzsal tisztázni kell:**

- E-mail: eldöntve (2026-12-08): az oldalon a zsagerbalazs@gmail.com szerepel (a Facebook és a Linktree is ezt adja), a zsager@freeseq.com helyett.
- Zságer saját Bandcamp-oldalán az Aqua Obscura kazettája tévesen CD-ként szerepel.

## Megközelítések

- **A: menüpontonként külön oldal (ezt választottuk).** Ezt kérte Balázs. Minden oldal rövid és csendes, a kiadványok saját oldalt kapnak.
- **B: egy oldal, menüvel ugró szakaszokkal.** Ez a mostani irány. Balázs kifejezetten nem kéri.
- **C: külön oldalak, a kiadványok aloldal nélkül.** Egyszerűbb lenne, de így a fizikai kiadásoknak és a sajtóidézeteknek nincs helye.

## A megvalósítóra hagyva

- A rácsok oszlopszáma és a pontos térközök a `DESIGN.md` meglévő tokenjeiből. Ahol nincs szabály, ott előbb a `DESIGN.md`-be kell felvenni.
- A kiadványok és a videók adatszerkezete (`src/lib/types.ts`), tesztekkel.
- A mostani oldal megszűnő részei (Latest Releases, videórács a főoldalon, Free Sequence-szakasz, fotórács) kódostul kikerülnek.
