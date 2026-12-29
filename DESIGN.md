# Design System: zsagerbalazs

A konkrét kinézet forrása kizárólag a Squarespace-vázlat; más projektből (pl. Csányi) csak az általános szabályok jönnek (tokenek, skála, mérés). Az oldal most kinézet-központú: az akadálymentesség nem elsődleges, a vázlat értékei nem írhatók felül olvashatósági okból. A forrás a Squarespace-vázlat (aqua-piccolo-aybe.squarespace.com, 2026-12-04-én mérve, 1728 px széles képernyőn). A vázlat a betűket a képernyőhöz skálázza; itt fix lépcsők vannak, a vázlat arányait tartva. Új érték előbb ide kerül, mérve, utána a `src/styles/theme.css`-be. Komponensben és oldalon egyedi érték nincs.

## Hangulat

Fekete-fehér, csendes, galériaszerű. A borítók és a fotók adják a színt, a felület visszahúzódik. Oldalanként egyetlen fehér sáv van a fejléc alatt (főoldalon a nyitórész, az About oldalon a bemutatkozás), minden más fekete.

## Színek

Monokróm márka: a semleges szürke itt szándékos, mert a márkának nincs saját színárnyalata (a „ne legyen semleges szürke” házszabály kivétele, döntés 2026-12-04). Átlátszó szín nincs, minden token tömör, mért érték.

| Token | Sötét felület | Kontraszt | Világos felület | Kontraszt | Használat |
|---|---|---|---|---|---|
| `background` | #000000 | | #ffffff | | felület |
| `foreground` | #d4d4d4 | 14,17:1 | #000000 | 21:1 | szöveg, ikon, gombkeret |
| `muted-foreground` | #afafaf | 9,57:1 | #595959 | 7,00:1 | kiadó neve, dátum, meta |
| `border` | #646464 | 3,55:1 | #8c8c8c | 3,36:1 | táblázatsor-elválasztó |
| `ring` | #fafafa | 20,12:1 | #000000 | 21:1 | fókuszgyűrű (sötéten a szövegnél világosabb, hogy kitűnjön) |

Sötét felületen a szöveg nem tiszta fehér, mert az bántotta a szemet (döntés 2026-12-04: #fafafa → #d4d4d4).

A felületet a szakasz `data-surface="light|dark"` attribútuma választja; a tokenek ugyanazok a nevek mindkettőn.

## Skála

Minden méret (betű, sortáv, térköz, fix méret) egy sorból jön: **2, 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128 px** (döntés 2026-12-04). A vázlat értékei ennek a sornak a legközelebbi lépcsőjére kerülnek; a vázlat ott, ahol nem következetes, nem minta.

## Betűk

Saját tárhelyről (Fontsource), Google-kérés nincs. Space Grotesk 500 (címek, logó), 700 (gombfelirat); Raleway 500 (szöveg), 700 (link a folyó szövegben).

| Szerep | Méret / sortáv | Betű | Vázlat | Használat |
|---|---|---|---|---|
| `title` | 32 / 32 | Space Grotesk 500, -0,05 em | 28,6 | szakaszcím |
| `heading` | 20 / 24 | Space Grotesk 500, -0,05 em | 18,2–20 | logó, kártyacím, évszám |
| `body` | 12 / 20, lg-től 14 / 24 | Raleway 500, +0,01 em | 14 / 13 | szöveg, menü, eseménysor, év, formátum, kiadó |
| folyó szöveg | 12 / 24, lg-től 14 / 28 | a `body` betűje, `leading-running` | – | a bekezdések (About, Collaborations, Transcendent Waves; `Prose`), döntés 2026-12-20: a `body` sortávja ott kevés volt, a három változatból a legtágabb |
| `lead` | 14 / 24, lg-től 16 / 24 | Raleway 500, +0,01 em | – | csak a főoldal nyitórészének szövege (döntés 2026-12-05: ott a `body` kicsi volt; az About-on a `body` marad). A kiadványleírás folyószöveg: `body`, `running-leading` sormagassággal (döntés 2026-12-20) |
| `label` | 12 / 12 | Space Grotesk 700, nagybetű, +0,04 em | 9,9 | gombfelirat |

Egy szerep, egy sortáv; a folyó szöveg ugyanaz a betű tágabb sortávval, mert hosszú bekezdést olvasunk, nem egysoros elemeket (a menü, a táblázat, a kártya a `body` sortávján marad, a fejléc magassága is erre épül). A vázlat szövege (14) és metája (13) egy szerepbe vonva, 12 px (döntés 2026-12-04: a szöveg kisebb), lg-től 14 / 24 (döntés 2026-12-04: desktopon a 12 kicsi). A meta a helyével különül el, nem mérettel. A cím 32 marad (a szöveg 2,7×-e, erősebb a vázlat 2×-ösénél; döntés 2026-12-04). A vázlat eltérései, amiket ez egységesít: a logó, a kártyacím és a lábléc e-mail három közeli mérete (18,2 / 20 / 18,2, ez utóbbi Raleway-jel); a szöveg kétféle sortávja (1,6 és 1,4).

## Tördelés

Egy szabály mindenhol (döntés 2026-12-20), a `theme.css` alaprétegében, elemtípus szerint, nem elemenként:

- **Címek** (`h1`–`h3`, idézet, képaláírás, `title` és `heading` szerepű szöveg): kiegyensúlyozott sorok (`balance`), hogy ne maradjon egy szó egyedül, például „(2025)” vagy „Festival”.
- **Folyó szöveg** (bekezdés, listaelem, táblázatcella): az utolsó sorban nem marad egyetlen szó (`pretty`).
- **Táblázat keskeny oszlopa** (diszkográfia, filmográfia, események): kiegyensúlyozott cella, így „Saved Records UK” nem „UK”-val törik új sorba (`tableRow`).
- **Egységek nem törnek ketté**: dátum, gomb, menüpont, a folyó szövegben linkelt név („Eternal Beta Mode”, „Transcendent Waves”). Háromnál több szavas link már nem név, hanem mondatrész: az a szöveggel együtt törik (`data-long`, a `linkHtml` adja; döntés 2026-12-29). 360 px-en mérve sehol nem lóg ki.
- **Nincs elválasztás és kézi sortörés**, egy kivétel: a főoldal bemutatkozása `wide`-tól mondatonként.

A felülíráshoz elég egy osztály: az alapszabály `:where()`-rel nulla súlyú. Csak a `text-wrap-style` állítható (`wrap-balance` segédosztály), mert a Tailwind `text-balance` osztálya a tördelés tiltását is felülírná. Ellenőrzés: e2e teszt a szabályra, és arra, hogy egy dátum 360 és 1024 px között soha nem törik két sorba.

## Szín

Felületenként egy szövegszín (`foreground`); a vázlat #ececec link-színe beolvad. A `muted-foreground` csak letiltott elemen van. Hierarchiát méret és betű ad, nem szín. Folyó szövegben a link ugyanilyen színű, ezért félkövér (Raleway 700) jelöli, aláhúzás nélkül (`text-links`; WCAG 1.4.1: nem a szín jelöli, döntés 2026-12-20, előtte aláhúzott). Rámutatásra egyik link sem kap aláhúzást, sem a szövegben, sem a menüben, sem a láblécben (döntés 2026-12-20). Aláhúzás csak a menü aktuális pontján van (`link-underline`: 2 px, `link-offset` 4 px távolsággal), az jelzi, melyik oldalon vagy.

## Zajos háttér

A vázlat generatív hátteréből (Squarespace, Events szakasz: fekete és sötétszürke, zaj, torzítás, elmosás). Egymás utáni fekete szakaszokat választ el; most csak az About oldal Filmography szakaszán van (`Section noise`).

- Nagy, puha foltokból álló, nagyon lassan hullámzó zaj (3 oktáv, döntés 2026-12-04: kevésbé részletes; időlépték 0,01/s) `noise-dark` (#000000) és `noise-light` (#161616; a vázlat darkAccent színénél, #1d1d1d, sötétebb, döntés 2026-12-04: épp hogy nem fekete, egy kis szürkével) között, WebGL-lel.
- A vászon a szakasz méretében rajzol (a szemcse pixelenként éles); a foltok puhaságát a nagy léptékű, 3 oktávos zaj adja.
- Filmszemcse a shaderben: 2×2 px-es szemcsénként véletlen fényerő-eltérés (`grain-amount` 0,015), 24 képkocka/s-mal újrasorsolva, mint a film. A keverés `smoothstep(0.45, 0.75)`: a felület nagy része fekete, a foltok külön látszanak; mérve 3–14/255 között mozog, épp hogy nem fekete (döntés 2026-12-04).
- Legfeljebb 24 képkocka/s, és csak akkor fut, amikor a szakasz látszik. Csökkentett mozgásnál egy álló kép. WebGL nélkül fekete marad.
- Rétegek egy rácscellában (nem abszolút pozícióval): vászon, tartalom.

## Rács

- 12 hasáb, hasábköz (`gutter`) 16 / md 24 / lg 32.
- Oldalszél (`page`) 16 / md 24 / lg 64 (vázlat: 69 = a képernyő 4%-a).
- Kiadványok és videók: 1 / md-től 2 / lg-től 3 oszlop, `gutter` / `group` hézag (döntés 2026-12-08: Balázs kisebb képeket és több üres felületet kért). A Releases oldal lg-től 4 oszlop (döntés 2026-12-14).
- Az Opening és az About képe kifutó; minden más kép a margón belül, legfeljebb egy rácshasáb széles (döntés 2026-12-08).
- Elválasztó vonal sehol nincs, a táblázatok sorai között sem: a sorokat a `row` tér választja el (döntés 2026-12-08).

## Szakasz

Minden szakasz ugyanúgy épül (`Section`): fent egy sorban a cím és, ha van, a gomb (jobbra, a címmel függőlegesen középre igazítva); alatta a tartalom. Az Events is ezt kapja (a vázlatban balra a cím, jobbra a lista: ez egységesítve).

## Függőleges ritmus

| Szerep | Érték | Használat |
|---|---|---|
| `tight` | 8 | kártyacím és leírása; egy soron belül |
| `row` | 12 | leírás és meta; táblázatsorok |
| `related` | 16 | kép és kártyacím |
| `gutter` | 16 / md 24 / lg 32 | kártyák között vízszintesen (hasábköz) |
| `group` (sorok) | 32 / md 48 / lg 64 | kártyasorok között függőlegesen: nagyobb, mint a kártyán belüli 16, hogy látszódjon, hol ér véget egy kártya |
| `group` | 32 / md 48 / lg 64 | szakaszcím és tartalma (vázlat: ~80) |
| `section` | 64 / md 96 / lg 128 | szakasz teteje és alja (vázlat: ~137) |
| `page` | 16 / md 24 / lg 64 | oldalszél |

Nyitórész (döntés 2026-12-05): felépítése az About bemutatkozásáé. md-től két egyenlő fél, köztük `group`; balra a szöveg és a gomb függőlegesen középen (`px-page`, felül `header-offset`, alul `section`), jobbra a portré a kijelző jobb széléig, a lap tetejéig (a fejléc alá, a fejléc átlátszó, sötét szöveggel a világos képen) és a szakasz aljáig, a nyitórész kitölti a fejléc és a lábléc közti teljes magasságot, a portré is ennyi magas (döntés 2026-12-13: a lábléc alá nem kerülhet üres sáv). A bemutatkozás kiegyensúlyozott sorokban törik (`wrap-balance`), `wide`-tól (90rem, 1440 px) mondatonként új sorban (`site.json`, `<br class="max-wide:hidden">`; ott az első mondat egy sorba fér; döntés 2026-12-18). Mobilon (md alatt) felül a portré teljes szélességben a fejléc mögött, a saját arányában, vágás nélkül; alatta `group` távolságra a szöveg, alul `section`. Mobilon külön kép (`portrait.mobileSrc`): az eredeti fotó felső szélét tükrözve 200 képponttal megtoldottuk (1600×2190), hogy a kétsoros menü teljes egészében a világos háttéren álljon (döntés 2026-12-18).

## Képek

Borító 1:1, videó 16:9, fekvő kép 5:4 (`landscape`), portré 4:5 (a vázlat ~10:9 portréja helyett szabályos arány). A nyitóportré az eredeti fotó teljes képkivágása (AO-6, 4:5, döntés 2026-12-13); a keretbe `portrait-focus` (35% vízszintesen, felül) igazítja: felülről nem vág, így a fej fölött a fotó fejtere marad, és a menü a világos háttéren áll; vízszintesen az alak felé tolva, hogy a keskeny, magas md-keretben (768 px) se vágja le az arcot. Kép szögletes, `object-fit: cover`.

## Kártya (kiadvány)

Borító, alatta `related` távolságra a cím (`heading`) és a meta sor (év · típus). Az egész kártya a kiadvány aloldalára visz; leírás, Bandcamp-link és gomb a kártyán nincs (azok az aloldalon vannak). Rámutatásra a borító `thumb-hover`-rel nagyobb, mint a videókártyán.

## Kártya (videó)

Felépítése a kiadványkártyáé: kép 16:9, alatta `related` távolságra a cím, `body` méretben (döntés 2026-12-05). Szöveg és sötétítés nincs a képen, hogy a görgetéses hatást ne zavarja. A link neve a videó címe. Ugyanúgy jelenik meg, mint a kiadványkártya. Nincs „Play” felirat (döntés 2026-12-04: fölösleges). A Videos oldalon a cím mögött zárójelben az év: a YouTube-feltöltésé, vagy ha a felvétel más évből való, a `video-groups.json` `years` listájából a felvételé (döntés 2026-12-18 és 2026-12-29, Balázs kérése); a kattinthatóságot a rámutatáskori nagyítás jelzi. Kattintásra a kép helyén elindul a videó (youtube-nocookie, illetve Vimeón `dnt=1`, sütik nélkül, automatikus lejátszással; a Vimeo-munkák az Audiovisual oldalon saját képpel, döntés 2026-12-18); előtte csak a kép töltődik be. Szkript nélkül a kártya a YouTube-oldalra visz. A kártya a Videos oldalon, a kiadványok aloldalán és a projektoldalak videósorában van; a főoldal csak a nyitórész, videó ott nincs.

## Diszkográfia-táblázat és About

Ugyanaz a sorstílus, mint az eseménytáblázaté (`src/lib/table.ts`: `row` tér, vonal nélkül). md-től 12 hasáb: év 1, előadó 2, cím 3, szerep 2, kiadó 2, formátum 2. Forrás: Balázs Discography.docx-e (`discography.json`); a szerep csak ott, ahol a lista megadja. Formátum: LP, EP, VA (válogatás), Single, Live, 7" (döntés 2026-12-29: Balázs listája szerint, a lemezméretek helyett). Mobilon négy sor: a cím elöl, utána év és előadó; szerep; kiadó és formátum (döntés 2026-12-20: a cím legyen elöl; a Filmography ugyanígy) (üres szerep vagy kiadó nem hagy rést). Csoportosítás nincs, az év oszlop.

A bevezetős oldalak (About, Collaborations, Transcendent Waves) teljes szövege kint van, gomb nélkül (`Prose`; döntés 2026-12-20, előtte „Read more” mögött). A cím és a szöveg mindhárom oldalon egy sorhosszban fut: legfeljebb `max-w-prose` (65 karakter), mint a főoldal bemutatkozása, így a kép előtt mindig marad levegő (döntés 2026-12-20: előtte az About a cím szélességéhez igazodott és keskeny volt, a projektoldalak a képig értek; e2e teszt 1440, 1024 és 768 px-en). md-től a bevezető legalább `intro-height` magas (100svh − `intro-peek`, ahol `intro-peek` = `section` + a cím sormagassága + `group`; a fejléc alatti oldalakon `intro-height-under-header`), és a szöveggel nő; a kép ennyi magas, a szöveg függőlegesen középen (döntés 2026-12-18: a csak szövegmagasságú kép széles kijelzőn csíkká lapult). A korábbi szabály, hogy a következő szakasz címe az első képernyőn látszódjon, a teljes szöveggel megszűnt. Mobilon a projektoldalak képe a fotó saját arányában (3:2) látszik.

About oldal (döntés 2026-12-05): md-től két egyenlő fél, köztük `group` (48 / 64). Balra fehér alapon nagyban (`title`) a bio alcíme, „⁓ explorer of inner landscapes ⁓” (a 2026-os bióból, döntés 2026-12-18), alatta a bekezdések teljes terjedelmükben (`body`, `row` köz; „Read more” nincs, döntés 2026-12-20); felül `header-offset` (fejléc + `group`), alul `section`. Jobbra a fotó kifut a kijelző jobb széléig, a lap tetejéig (a fejléc alá) és a szekció aljáig. A fejléc ezen az oldalon minden szélességen átlátszó, a kép a lap tetejéig ér (döntés 2026-12-05: mobilon is); a név és a menü sötét szöveggel ül a képen, sötétítés nélkül (döntés 2026-12-05). Kontraszt a menüpontok mögött a legsötétebb 5% pixelen (2026-12-14, új kép): md-től minden menüpont 5,5:1 fölött; mobilon a név 4,4:1 és az „Audiovisual” 4,0:1, ez kicsit a 4,5:1-es AA-szint alatt van (tudott, elfogadott eltérés). Mobilon felül a fotó teljes szélességben, margó nélkül, a fejléc mögött a lap tetejéig, alatta `group` távolságra a cím és a bekezdések (döntés 2026-12-05). A kép a Drive-ról kapott eredetiből (`240307 ADM PHO ZAGAR30796.jpg`, 4128×2752; döntés 2026-12-14), négyzetesre vágva, az alak középen, 1600 px, szürkeárnyalatos, `public/images/about.jpg`. Dőlt betű nincs, a műcímek is állók; a linket a félkövér betű jelöli (döntés 2026-12-20). Alatta a sötét „Discography”, „Filmography” és „Prizes” szakasz; ahol találkoznak, a köz egy `section`, fele-fele a két oldalon (`Section` `joined`; döntés 2026-12-29, előtte kettő volt). A bio „soundtracks” linkje a Filmographyra visz. A zajos háttér az utolsó szakaszon van. A fotórács kikerült (döntés 2026-12-08).

Filmográfia: ugyanaz a sorstílus; md-től év 1, cím 4, típus 2, szerep 2, rendező/cég 3. Mobilon: év és típus; cím; szerep és rendező. Több év egy cellában, vesszővel, egy sorban. Forrás: `src/content/filmography.json` (kézi).

Díjak (döntés 2026-12-29, Balázs kérése): ugyanaz a sorstílus; md-től év 1, díj vagy díjazó 4, eredmény 4, mű 3 hasáb, így az első három oszlop a filmográfiáéval egy vonalban indul. Mobilon a díj elöl. Legújabb elöl. Forrás: `src/content/prizes.json` (kézi, Balázs Prizes.docx-éből).

## Fejléc

Balra a név (`heading`, a nyitóoldalra visz), jobbra a menü: About · Releases · Videos · Audiovisual · Photography · Collaborations · Transcendent Waves · Dates (`body`, Space Grotesk), az aktuális oldal aláhúzva (`aria-current="page"`). lg alatt a menü a név alá kerül, `row` távolságra; a nyolc pont 372 px alatt három, 660 px alatt két sorba törik, sorköz `row` (mérve, döntés 2026-12-18; két sor a Menu gomb helyett, hogy minden menüpont mindig látszódjon). lg-től egy sorban a név mellett; a menüpontok köze lg-n `related`, xl-től `gutter`, hogy 1024 px-en is kiférjen. A `header-height` ezt követi (3 / 2 / 1 menüsor a név alatt, lg-től egy sor). Egy teszt 360 és 1440 px között tíz szélességen összeveti a tokent a valódi fejléccel.

## Oldalak (döntés 2026-12-08)

- **Felület:** ahol a fehér fejléc nem fotón ül (Releases, kiadvány-aloldal, Videos, Audiovisual), ott az egész oldal világos (`light`), hogy a fejléc és az oldal között ne legyen éles váltás. A nyitóoldal és az About marad: ott a fejléc a fotón ül. A lábléc mindenhol sötét (döntés 2026-12-13). A Dates oldal kivétel: egészen sötét, a fejléc is (`Header surface="dark"`, inverz menüsor; döntés 2026-12-18).
- **Collaborations, Transcendent Waves (döntés 2026-12-18):** az About nyitásának mintája (balra a szöveg, jobbra a fotó, mobilon a fotó felül), de a fejléc nem a fotón ül, mert ezek a fotók sötétek, és rajtuk a menü eltűnne. A szöveg kitölti a hasábot (a rövid TW-bevezetőnél a `w-fit` túl keskeny volt). Nyitás (`PageIntro`, a Photography oldalon is; döntés 2026-12-29): az oldal címe `heading` méretben, TW-nél alatta `tight` távolságra a „Contemporary ambient ritual” `body` méretben, majd `group` távolságra a mottó `title` méretben. A mottó a nagy, mint az About alcíme; a cím csak megnevezi az oldalt. Alatta a sötét „Videos” szakasz videókártyákkal. Tartalom: `src/content/projects.json`.
- **Opening (`/`):** csak a nyitórész, alatta a lábléc.
- **Releases:** szakaszcím, alatta a 6 borító a kiadványrácsban; kártya: borító, cím (`heading`), alatta `tight` távolságra „év · típus”. A kártya az aloldalra visz. A borítón görgetéses képhatás (datamosh) van (döntés 2026-12-13, a terv szerint: a nagy képeken marad). Alatta a sötét „Discography” szakasz, ugyanaz a táblázat, mint az About oldalon (döntés 2026-12-18, Balázs kérése).
- **Kiadvány-aloldal (döntés 2026-12-13, B változat):** felül a borító (md 6, lg 5 hasáb, datamosh-sal) és mellette a cím, alatta halványan „típus · dátum”, a leírás és a Listen gombok (Bandcamp, és ha ott is kint van, Spotify; döntés 2026-12-29) (md 6, lg a 7. hasábtól), felülre igazítva, így a cím a borító tetejével egy vonalban indul. lg-től a fizikai kiadások is itt vannak, a Listen gomb alatt `group` távolságra, két oszlopban (döntés 2026-12-13). lg-től a számlista és a közreműködők a borító alatt vannak `group` távolságra (döntés 2026-12-13); lg alatt a borító–leírás blokk után, `section` távolságra. Egymás mellett (sm-től) a tartalmukhoz igazodó oszlopokban állnak, köztük `group` köz, hogy a rövid számcímek után ne maradjon fél hasábnyi rés (döntés 2026-12-13). Ha a kiadványnak van videója, „Video” cím alatt egy videókártya, ugyanott, ahol a fizikai kiadások: lg-től a Listen gomb (vagy a kiadások) alatt, lg alatt a közreműködők után (döntés 2026-12-18). Alul teljes szélességben a sajtóidézetek „Reviews” címmel (döntés 2026-12-18: „Press” helyett; lg 3 oszlop). lg alatt a fizikai kiadások a közreműködők után következnek, sm-től két oszlopban. Mobilon minden egymás alatt, a borító elöl. Ami üres, nem jelenik meg; az egyszámos kiadványnál a számlista sem, mert csak a címet ismételné. A tartalom `z-20`, a datamosh csíkjai a szöveg alatt futnak.
- **Videos:** két szakasz (Music Videos, Live Videos) a videórácsban. Az előnézet a YouTube `maxresdefault` képe (1280×720), datamosh nélkül; ahol nincs ilyen, a `video-groups.json` `lowres` listája a kisebbet kéri (`npm run thumbs` ellenőrzi). A kiírt cím a `video-groups.json` `titles` listájából. Csak a `music` és `live` listán szereplő videó jelenik meg; az új feltöltést be kell sorolni (döntés 2026-12-09).
- **Audiovisual:** szakaszcím, alatta a 6 munka a videórácsban: kép 16:9 (Balázs Audiovisual.docx-éből), cím, alatta `tight` távolságra halványan „with társalkotó · helyszín · év”. Ahol van videó, a kártya videókártya: a kép kattintásra helyben elindítja (döntés 2026-12-09).
- **Lábléc:** © `site.copyrightYear`, e-mail, press kit (`site.press`, Drive-mappa), ikonok (sorrend: döntés 2026-12-29).
- **Photography:** nyitás a `PageIntro`-val (cím, mottó), alatta `section` távolságra sorozatonként egy cím („Dead Woods (2026)”; `photography.json`: cím, év, fotók), alatta `related` távolságra a videókéval azonos rács (md 2, lg 3 oszlop, `gutter` / `group`). A kép 4:3 (`landscape`), vágás nélkül, mert a fotó itt maga a mű (döntés 2026-12-29; előtte 5:4), hoverre `thumb-hover` nagyítás. Kattintásra teljes képernyős, sötét nézet (`<dialog>`, Close gomb, Esc; bezárás után a fókusz visszakerül). Letöltés ellen csak súrlódás: nem húzható, a jobb gombos menü tiltva; képernyőkép ellen nincs védelem. A fájl 2000 px, metaadat (helyadat) nélkül. Amíg nincs fotó: „Photos are coming soon.” (döntés 2026-12-18).
- **Dates:** az eseménytáblázat; a város a helyszín mögé kerül (a koncerttáblázatnak nincs várososzlopa), md-től: dátum 1, esemény 5, helyszín 4. Felül, a fejléc alatt egy fotó a teljes ablakszélességben (`site.datesImage`, „Zságer by Nemerov”; döntés 2026-12-29, előtte az Upcoming és az archívum között): md-től 3:1 (`band`), mobilon a fotó saját 3:2-je. Az Upcoming a legközelebbi dátummal kezd (döntés 2026-12-29), az archívum évei a legkésőbbivel; ami elmúlt, a heti újraépítéssel az archívumba kerül.

## Lábléc

Sötét felület, a fejléc párja: balra a „© év név” sor, az e-mail (levélküldő link) és a press kit, jobbra a linkek; mind Space Grotesk, `body` méret, mint a fejléc menüje (döntés 2026-12-04: az e-mail kisebb); mobilon egymás alatt, `related` távolsággal. Felül és alul `group` (32 / 48 / 64 px) (döntés 2026-12-05: alacsonyabb lábléc; előtte `section`); a lábléc előtti levegőt az utolsó szakasz alsó tere (`section`) adja. Üres linkek (pl. a még hiányzó Instagram) nem jelennek meg. A közösségi linkek ikonok (döntés 2026-12-13): körvonalas márkajelek (Tabler Icons, MIT; döntés 2026-12-13: nem kitöltöttek), `icon` (24 px) méretben, `icon-stroke` (1,5 px) vonallal, `control` (40 px) négyzetes célterületen, a nevük képernyőolvasónak `aria-label`; alapból 70% átlátszóság (#949494 a feketén, 7:1), rámutatásra teljes. A sor `tight`-tal kilóg, hogy az ikonok széle az oldalszéllel egy vonalban legyen. Az e-mail szöveg marad.

## Formák

- **Ikon:** `icon` 24 px, a lábléc márkajelei.
- **Gomb (a vázlatból mérve):** szögletes, 2 px keret (`foreground`), 40 px magas (vázlat: 41), 16 px vízszintes belső tér, `label` szerep.
- **Kép:** szögletes (a borító és a fotó tartalom, nem doboz).
- **Konténer:** nincs keretes doboz; a csoportokat a térköz választja el.

## Mozgás

Visszafogott és lassú (döntés 2026-12-04: az első változat túl gyors volt); a sorrendet mutatja (mi jön előbb), nem magát. Csak CSS és egy kis IntersectionObserver, könyvtár nincs. Ha a látogató csökkentett mozgást kér, minden animáció kimarad.

| Token | Érték | Használat |
|---|---|---|
| `duration-reveal` | 800 ms | megjelenés görgetésre |
| `duration-slow` | 4000 ms | a nyitórész portréja, szövege és gombja (döntés 2026-12-13: sokkal lassabb) |
| `duration-scroll` | 2000 ms | oldalon belüli ugrás lassú, lágyan induló és megálló görgetéssel |
| `duration-page-out` | 400 ms | oldalváltás: a régi oldal ennyi alatt halványul el az új fölött; az új oldal alatta azonnal ott van, de az első szakasz tartalma még rejtve, és csak a régi oldal eltűnése után (`duration-page-out` késleltetéssel) úszik be `duration-reveal` alatt, így nincs szellemkép (két tartalom egymáson). A fejléc nem külön réteg: ahol a két oldal fejléce egyforma, ott magától állónak látszik, az About oldal átlátszó fejléce pedig nem ragad be fehérként (döntés 2026-12-05) |
| `duration-hover` | 700 ms | borító nagyítása rámutatáskor |
| `stagger` | 120 ms | az egyszerre megjelenő sorok közti késés (egy sor elemei együtt jelennek meg) |
| `stagger-max` | 360 ms | a lépcső felső határa (három lépés): ami betöltéskor a képernyőn van, 1,2 s alatt teljesen megjelenik, akárhány sorban is (döntés 2026-12-20, amikor a kiadványoldal részei külön címet és tartalmat kaptak); a nyitórész lassú belépésére nem vonatkozik |
| `reveal-start`, `reveal-range` | 0, 20vh | az első szakasz utáni elemek a görgetéshez kötve, lineárisan jelennek meg: amint a képernyő aljára érnek, elkezdenek megjelenni, és `reveal-range` görgetés alatt érnek a helyükre (döntés 2026-12-13: a 25vh/50vh túl későn hozta be őket) (CSS `animation-timeline: view()`; ahol nincs ilyen, ott az első görgetés után a régi módon). Ami egyszer teljesen megjelent, visszagörgetéskor sem halványul vissza; a lap alján a félig látszó elemek `duration-reveal` alatt teljesen megjelennek, mert oda nem lehet elég mélyre görgetni |
| `stagger-hero` | 300 ms | (döntés 2026-12-14: 1,6 s, majd 1 s után is későn jött a szöveg; az animáció csak a betöltés végén, kb. 1,3 s-nál indulhat) a nyitórész betöltéskor jelenik meg; előbb a portré, aztán a szöveg, végül a gomb negyed lépéssel később (`data-reveal-order` 0, 1, 1,25), mind `duration-slow`; ez a teljes belépés minden érkezéskor lefut, oldalváltással visszatérve is. Más oldalakon oldalváltáskor az első szakasz tartalma egyszerre úszik be |
| `stagger-row` | 40 ms | a dátumsorok lépcsője: sok sor ér egyszerre a képernyőre, a 120 ms-os lépcsővel a 12. sor 2 s-ig várna (döntés 2026-12-13) |
| `thumb-crop` | 1,03 | a videóbélyegkép alapnagyítása a saját keretén belül: levágja a YouTube-képek szélén futó vékony fekete csíkot; filmes képarányú videónál a `video-groups.json` `crop` mezője adja (pl. 1,125 = 2:1 kép) |
| `thumb-hover` | 1,02 | a bélyegkép rámutatáskori nagyítása az alapnagyításhoz képest |
| `reveal-distance` | 24 px | a megjelenéskor megtett út felfelé; `data-reveal-from="right"` esetén md-től jobbról balra (a nyitó- és az About-kép; mobilon felfelé, mert ott a kép teljes szélességű, és oldalról hibának hat; döntés 2026-12-14), `none` esetén csak áttűnés, mozgás nélkül (a hézag nélküli fotórács, különben rés látszik felette; döntés 2026-12-05) |
| `ease-reveal` | cubic-bezier(0.16, 1, 0.3, 1) | lassuló mozgás |

- **Betöltéskor csak a képernyőn lévő elemek úsznak be időzítve; ami alatta van (egy hosszú első blokk, pl. a dátumlista vége is), görgetésre jelenik meg (döntés 2026-12-13).**
- **Megjelenés (`data-reveal`):** átlátszóból teljes, közben 24 px-t felfelé, egyszer. Az egyszerre képernyőre érő elemek sorban követik egymást (`stagger`). Ezt kapja: a szakaszcím sora, a kártyák, a dátumok soronként (az évcím a saját sorával együtt, `stagger-row` lépcsővel), a nyitórész szövege, gombja és portréja (ez utóbbi `slow`).
- **Rámutatás a borítón:** 2%-os nagyítás a saját keretén belül.
- **Görgetés horgonyra:** oldalon belüli horgony sima görgetéssel (`scroll-behavior: smooth`).
- **Oldalváltás:** a böngésző beépített áttűnése (`@view-transition`), szkript nélkül, `duration-reveal` hosszan.
- **Nincs:** parallax, folyamatos mozgás, betűnkénti animáció.

## Görgetéses képhatás (datamosh)

Görgetés közben a képek finoman szétcsúsznak a görgetés irányába, mint egy sérült videókocka, és a csík kifolyik a képkeretből; megállva lassan kitisztulnak (döntés 2026-12-05). Ki- és bekapcsolás: `src/content/site.json` → `datamosh` (`true`/`false`). Csökkentett mozgásnál nem fut.

- **Felépítés:** egyetlen WebGL-vászon, az oldalhoz rögzítve (nem a képernyőhöz, különben egy képkockával lemarad a képek mögött, és átlátszik a háttér), negyed képernyőnyi ráhagyással felül-alul. `z-0`: a szakaszok háttere fölött, a `z-20`-as szakasztartalom (címek, szöveg) alatt. Görgetés közben a `data-mosh` képek elrejtőznek (`.moshing`), helyettük a vászon látszik; ami a képen ül, és nincs a `z-20`-as rétegben, annak a szülője kap `z-5`-öt. Ahol a kép közvetlenül más felülettel érintkezik (az About-kép alatt mobilon a szöveg, asztalon a Discography), az a felület saját háttérrel `z-5`-öt kap (`Section` `aboveEffect`), így a csík a kép keretén belül marad (döntés 2026-12-14). Képre nem kerül szöveg vagy sötétítés (döntés 2026-12-05): a sötétítés a csík elé vagy mögé kerülve mindig zavarta a hatást.
- **Képek:** minden `img[data-mosh]`: a főoldal nyitóképe, az About, a két projektoldal, a kiadványborítók és a Dates fotó (döntés 2026-12-20). A YouTube-képek CORS-szal jönnek; a Bandcamp-borítóknak nincs CORS-a, ezért a build előtt az `npm run covers` letölti őket a `public/covers/` mappába (gitben nincs), a vászon a `data-mosh-src` címről olvas.

| Token | Érték | Használat |
|---|---|---|
| `mosh-block` | 1 | pixelenként más csúszási sebesség (görgetésenként egyszer sorsolva) |
| `mosh-range` | 40 | ekkora sebességnél (px/képkocka) teljes az erő |
| `mosh-floor` | 0.5 | ennyi erő már a legkisebb mozgásnál is |
| `mosh-shift` | 1 | elcsúszás képkockánként a sebességhez képest |
| `mosh-decay` | 0.97 | a sebesség lecsengése (lassú visszaállás) |
| `mosh-ease` | 0.04 | az erő ilyen lassan fut fel és le, nincs hirtelen ugrás; egy képkockában legfeljebb 24 px mozgás számít |
| `mosh-opacity` | 0.7 | a megjelenített hatás erőssége; a csík hossza ettől nem változik |
| `HOLD` (shaderben) | 0.95 | a csík hossza: kb. 1/(1−HOLD) képkocka |

A vászon a kijelző saját felbontásán rajzol, legfeljebb 2x-en (`devicePixelRatio`). A felnagyított 1x-es vászon elmosta a kép széleit, és a félig fedett szélső képpontokon át a lap fehér háttere halvány csíkként látszott (2026-12-20, e2e teszt 2x-es kijelzőn). A kereten túlfutó csík, az effekt lényege, ettől nem változik.

## Fókusz és állapotok

- Fókusz: 3 px `ring` körvonal, 2 px távolsággal, azonnal (nincs animáció).
- Rámutatás a gombon: kitöltés `foreground`, felirat `background`.
- Letiltott (pl. elfogyott lemez): látszik, áthúzott keret helyett halvány (`muted-foreground`) felirat és keret, mellette rövid ok („Sold out”).

## Eseménytáblázat

Csoportok: „Upcoming” (ha van, növekvő sorrendben), utána évenként, csökkenő sorrendben; csoportok között `group`. lg-től balra a csoport címe (`heading`, 2 hasáb), jobbra a sorok; alatta a cím a sorok fölött, `gutter` távolságra (döntés 2026-12-04: tableten a `related` kevés volt). A sorok md-től 10 hasábosak: dátum 1, esemény 5 (alatta a megjegyzés), helyszín és város 4 (döntés 2026-12-08: a koncerttáblázatban nincs külön város). Mobilon 4 hasáb: balra a dátum (1), jobbra egymás alatt az esemény, a megjegyzés, majd a helyszín (3) (döntés 2026-12-05: a négy egymás alatti sor értelmezhetetlen volt). Dátum: „18 Jul” (az évet a csoport adja). Ha nincs közelgő esemény, nincs „Upcoming” csoport és magyarázó szöveg sem (döntés 2026-12-04).

A sorok között 1 px-es `border` vonal, fölötte és alatta `row` (12); csoporton belül az első sor fölött nincs vonal. Ez a „nincs vékony szürke keret” házszabály jóváhagyott kivétele (döntés 2026-12-04, a vonal nélküli változattal összevetve: mobilon a több soros események vonal nélkül összefolynak).

## Keresők és megosztás (SEO)

Döntés 2026-12-20. Minden a `Base` fejében, adat a `site.json`-ban:

- **Leírás:** oldalanként saját (`site.seo.pages`, útvonal szerint), 50–160 karakter; kiadványoldalon a kiadvány címéből, típusából, évéből és első bekezdéséből, szóhatáron vágva (`clip`).
- **Kanonikus URL és megosztási előnézet** (Open Graph, `summary_large_image`): a kép alapból a portré (`site.seo.image`), az Aboutnál az About képe, a projektoldalakon a saját fotójuk, kiadványnál a borító.
- **Strukturált adat** (schema.org, JSON-LD): főoldal `Person` (a közösségi linkekkel), kiadványoldal `MusicAlbum`, Dates oldal a közelgő események `MusicEvent`-ként. Az elmúlt események kimaradnak, mert a Google csak a jövőbelieket mutatja.
- **`sitemap.xml` és `robots.txt`:** a menüből és a kiadványokból generálva; a `/dev` oldalak nincsenek benne.
- **404-oldal:** saját, a menüvel, a főoldalra vivő gombbal, `noindex`.
- **Képek védelme** (döntés 2026-12-22, Balázs kérése): képen nincs jobb gombos menü, nem húzható ki, nem jelölhető ki, és telefonon a hosszú nyomás sem kínál mentést. A szöveg és a linkek menüje megmarad. Ez csak nehezít: képernyőképpel és fejlesztői eszközzel a kép továbbra is elvihető.
- **Favicon:** a logó Z betűje (Space Grotesk 500) fehéren, fekete körben, átlátszó sarkokkal; a Z magassága a kör átmérőjének fele, pontosan középen (döntés 2026-12-22; előtte négyzet, 70%-os Z-vel). Az `apple-touch-icon` négyzetes marad, mert az iPhone maga kerekíti le, és az átlátszó sarkokat feketével töltené ki. `favicon.png` (96 px), `apple-touch-icon.png` (180 px), `icon-512.png`; a betűtípusból renderelve.

