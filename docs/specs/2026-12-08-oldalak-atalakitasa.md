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
- **Lábléc:** linkek ebben a sorrendben: Instagram, Facebook, TikTok, Bandcamp, Spotify, YouTube. Mellettük az e-mail cím.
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

## Ami hiányzik Balázstól

- Facebook-, TikTok- és Spotify-link.
- A videók YouTube-linkjei, ha a csatornáról cím alapján nem egyértelmű a párosítás.
- Kiadványonként a fizikai kiadások adatai (formátum, vásárlási link), ha van ilyen.

## Megközelítések

- **A: menüpontonként külön oldal (ezt választottuk).** Ezt kérte Balázs. Minden oldal rövid és csendes, a kiadványok saját oldalt kapnak.
- **B: egy oldal, menüvel ugró szakaszokkal.** Ez a mostani irány. Balázs kifejezetten nem kéri.
- **C: külön oldalak, a kiadványok aloldal nélkül.** Egyszerűbb lenne, de így a fizikai kiadásoknak és a sajtóidézeteknek nincs helye.

## A megvalósítóra hagyva

- A rácsok oszlopszáma és a pontos térközök a `DESIGN.md` meglévő tokenjeiből. Ahol nincs szabály, ott előbb a `DESIGN.md`-be kell felvenni.
- A kiadványok és a videók adatszerkezete (`src/lib/types.ts`), tesztekkel.
- A mostani oldal megszűnő részei (Latest Releases, videórács a főoldalon, Free Sequence-szakasz, fotórács) kódostul kikerülnek.
