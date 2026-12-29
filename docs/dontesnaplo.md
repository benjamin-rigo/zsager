# Döntésnapló

Csak jóváhagyott döntések. Ha a terv és a napló eltér, a napló az érvényes.

## 2026-12-04

- **Megjelenések:** a Bandcamp a programból jövő lekérést botszűrővel megállítja, ezt nem kerüljük meg. Balázs hivatalos API-hozzáférést kér (Account és Merch Orders API). Addig a `releases.json` kézzel, böngészőből frissül; a mostani minta a 12 legutóbbi kiadvány és a Zságer-lemezek (14 db). Ha jön API, a szinkron tölti, a kinézet nem változik.
- **Vinyl-értékesítés:** Bandcamp merch. Az oldal a fizikai változatokat (formátum, ár, készlet) a Bandcampről veszi át, a gomb a Bandcamp vásárlási részére visz. Elfogyott termék: látszik, de nem kattintható.
- **Videók:** YouTube RSS-feedből, API-kulcs nélkül. Javaslat: Balázs „Website” lejátszási listája a forrás.
- **Események:** az egyetlen kézzel frissített tartalom, mezőkre bontott fájlban (dátum, város, helyszín, cím, megjegyzés). A szerkesztés módja később dől el, valószínűleg AI-val; űrlap egyelőre nincs.
- **Repók:** a három oldal (zsager, Free Sequence, sabw) külön repóban, mert más a tulajdonosuk, és a kinézetük is eltérhet. Közös legfeljebb a Bandcamp- és YouTube-szinkron script, azt másoljuk.
- **Kinézet:** a Squarespace-vázlat (aqua-piccolo-aybe.squarespace.com), nincs több vizuális irány.
- **Stack:** Astro statikus oldal.
- **Adatbázis:** nincs (Supabase nem kell), a tartalom fájlokban van a repóban.
- **Tárhely:** GitHub Pages, egyedi domainnel, előbb Benjamin GitHubján, később Balázs saját fiókján.
- **Főoldali mozgás:** visszafogott megjelenés görgetésre, lassabb nyitórész, oldalváltáskor áttűnés; részletek a `DESIGN.md` „Mozgás” részében.
- **Videókártya:** csak kép és cím, „Play” felirat és évszám nélkül.
- **Eseménytáblázat:** a sorok között 1 px-es vonal (a vonal nélküli változattal összevetve).
- **Oldalszerkezet:** `/` (nyitórész, Latest Releases, Videos, Events) és `/about` (bemutatkozás, Discography, Filmography). Menü: About · Contact. Saját kiadványlista-oldal nincs: a Latest Releases „See all” gombja a Free Sequence Bandcamp-oldalára, a Videos „See all” a YouTube-csatornára visz (ott mindig teljes és friss). A diszkográfia egy táblázat (nem a vázlat Solo/Žagar/Soundtracks csoportjai); a projektet az előadó oszlop mutatja.

## 2026-12-05

- **Tartalomfrissítés:** Balázs a ChatGPT Codexszel frissít (van előfizetése): a Codex a repóban módosít és pull requestet nyit, Balázs merge-öl. A Codex az `AGENTS.md`-t követi (csak `src/content/`). Minden pull requestnél lefut a tartalomellenőrzés (`src/content/content.test.ts`), a teszt és a build (`.github/workflows/check.yml`).
- **Görgetéses képhatás (datamosh):** görgetéskor a képek finoman, a görgetés irányába szétcsúsznak és kifolynak a keretből, megállva lassan kitisztulnak (2026-12-05). Kapcsoló: `site.json` → `datamosh`. Részletek: `DESIGN.md`.
- **Videókártya:** olyan, mint a kiadványkártya: kép, alatta a cím `body` méretben; ugyanaz a rács és hézag. Képen nincs szöveg és sötétítés, mert zavarja a görgetéses hatást (2026-12-05).
- **Latest Releases:** a főoldalon csak Zságer kiadványai (ahol az előadó mezőben szerepel a neve, a közös kiadványokkal együtt), ugyanazzal a szabállyal, mint a diszkográfia (`OWN_ARTIST`), a 4 legújabb 2×2-es rácsban (2026-12-05).
- **Free Sequence szakasz:** a főoldalon az Events után: pár mondat a kiadóról, kép, „Check releases” gomb a kiadó Bandcamp-oldalára (2026-12-05). A kép teljes szélességű, fekete-fehér, sötétítés nélkül (a sötétítés zavarta a görgetéses hatást); a cím és a szöveg balra, a gomb jobbra a kép aljára kerül, a kép sötét alja adja a kontrasztot. A szöveg a bio tényeiből készült; a kép a Free Sequence label night YouTube-felvételének kockája.

## 2026-12-08

Balázs visszajelzése alapján. Terv: `docs/specs/2026-12-08-oldalak-atalakitasa.md`.

- **Oldalszerkezet:** a folytonos főoldal helyett menüpontonként külön oldal: Opening, About, Releases, Videos, Audiovisual, Dates. Menü: About · Releases · Videos · Audiovisual · Dates; a név az Opening oldalra visz; a Contact menüpont kikerül, az e-mail a láblécbe kerül. Ez felülírja a 2026-12-04-i oldalszerkezetet.
- **Opening:** a mostani nyitórész, alatta nincs több tartalom.
- **Képméret:** az Opening és az About képe kifutó marad; minden más kép kisebb, a margón belül, sok üres felülettel.
- **Kiadvány-aloldalak:** csak a 6 saját kiadvány kap aloldalt (Aqua Obscura, Kráter Session, Sacral Design, Exuvia, Transcendent Waves at Inota, Eternal Beta Mode), Balázs mintájának elrendezésével: leírás, számlista, Listen gomb, fizikai kiadások, sajtóidézetek, mellette a borító.
- **Elválasztó vonalak:** nincsenek, a minta vonalai sem.
- **Kikerül:** a képgaléria (About-fotórács), a Free Sequence-szakasz (a kiadóra legfeljebb a bióban mutat link), a főoldali Latest Releases és videórács.
- **Videók:** két csoport (Music Videos, Live Videos), éles előnézettel; a datamosh hatás az előnézeteken nincs.
- **Dates:** a közelgő fellépések felül, a korábbiak évenként, a koncerttáblázat „Események” lapjáról; az „Ellenőrizendő” lap nem kerül ki.
- **Lábléc:** Instagram, Facebook, TikTok, Bandcamp, Spotify, YouTube, ebben a sorrendben.
- **E-mail:** zsagerbalazs@gmail.com (a zsager@freeseq.com helyett).
- **Bandcamp-link:** ~~Zságer saját oldala~~ → 2026-12-18 óta (Balázs kérése) a Free Sequence Bandcampje (freesequence.bandcamp.com), ahol a kiadvány ott is fent van (Aqua Obscura, Sacral Design, Exuvia, Transcendent Waves at Inota, Eternal Beta Mode); a Kráter Session a saját oldalára mutat. A vásárlási linkek, mockupok és példányszámok a Free Sequence csomagazonosítóihoz kötve. Ha a Bandcamp-szinkron egyszer újra működik, a saját oldal adataival felülírná ezeket: akkor a szinkront ehhez kell igazítani.

## 2026-12-09

A 2026-12-08-as terv megvalósítása közben.

- **Kiadvány-aloldal:** cím 3 · tartalom 5 · borító 4 hasáb (A változat), a felhasználó választása.
- **Audiovisual:** a 6 munka kártyarácsban, Balázs Audiovisual.docx-ének képeivel; ahol van videó, a kép helyben elindítja.
- **Szinkron két rétegben:** a generált fájlokat (`releases.json`, `videos.json`) a szinkron írja, a kézi réteget (`release-extras.json`, `video-groups.json`) soha. A YouTube-hírcsatorna csak az utolsó 15 videót adja, ezért a régieket megtartjuk.
- **Videók csak besorolva:** csak a `music` és `live` listán szereplő videó jelenik meg; az új feltöltést kézzel kell besorolni. Ezzel a nem odaillő videók (például a Žagar-előzetes) nem kerülnek ki maguktól.
- **Mockup és példányszám:** a Bandcamp-csomagazonosítóhoz kötve (a vásárlási link `#p…` része), nem a kiadás nevéhez, mert a név Bandcampen átírható.
- **Deploy:** a heti szinkron után lefutnak a tesztek; ha a szinkron hibás adatot hoz, a deploy leáll, és a korábbi oldal marad kint.
- **YouTube-link a láblécben:** a zagarmusic csatorna (Zságer sajátja), nem a Free Sequence-é.
- **Táblázatok:** a sorok között sincs vonal.
- **Fejléc mobilon:** az öt menüpont a név alatt, mert egy sorban 390 px-en nem fér el.
- **Filmográfia:** 15 film, ahogy a Filmography.docx-ben.
- **Címsorok:** minden oldalnak egy `h1` a címe; ahol nincs látható cím (nyitóoldal, About, Videos), ott csak képernyőolvasónak.
- **Lábléc alatt nincs sáv (2026-12-13):** a képhatás vászna az oldal dobozába vágva, a tartalom kitölti a képernyőt, így az oldal mindig a lábléccel ér véget.
- **Görgetéses megjelenés (2026-12-13):** a képernyő aljától indul, 20vh alatt, 0,8 s, 120 ms lépcső; a nyitóoldali hero lassú belépése marad.
- **Fehér oldalak (2026-12-13):** ahol a fejléc fehér, az oldal is fehér (Releases, kiadvány-aloldal, Videos, Audiovisual, Dates), így nincs éles váltás.
- **Kiadvány-aloldal (2026-12-13):** B változat, felül borító és leírás, alatta teljes szélességű sorok; a cím a borító tetejével egy vonalban. Egyszámos kiadványnál nincs számlista.
- **Képhatás a borítókon (2026-12-13):** a borítók helyi másolatok, így a datamosh rajtuk is működik.
- **Fotók (2026-12-13):** a nyitóoldali és az About-kép a Drive PICS mappájának eredetijeiből (AO-6, AO-3, fotó: Földi Ádám), ugyanazzal a kivágással.
- **Lábléc-ikonok (2026-12-13):** a közösségi linkek körvonalas márkajelek (Tabler Icons; a kitöltött Simple Icons helyett), 40 px-es célterülettel; az e-mail szöveg marad.
- **Nyitóportré (2026-12-13):** az eredeti fotó teljes kivágása (4:5), felülre és az alak felé igazítva, hogy a menü a világos háttéren álljon, és 768 px-en se vágja le az arcot.
- **Fizikai kiadások az aloldalon (2026-12-13):** asztali nézetben (lg) a leírás és a Listen gomb alatt, a borító mellett; kisebb kijelzőn a közreműködők után, mint eddig.
- **Videóbélyegképek (2026-12-13):** a YouTube-képek szélén lévő fekete csík és filmes sáv nem látszik: a kártya kissé nagyítva vágja ki a képet, filmes képarányú videónál erősebben (`video-groups.json` → `crop`).
- **Dátumok (2026-12-13):** soronként jelennek meg, nem évenként egy blokkban.
- **Nyitórész mozgása (2026-12-13):** sokkal lassabb (4 s, 1,6 s lépcső), és visszatéréskor is a teljes belépés fut le.
- **Számlista és közreműködők (2026-12-13):** asztali nézetben a borító alatt; egymás mellett a tartalmukhoz igazodva, kis közzel, nem fél-fél hasábban.
- **Dátumok betöltése (2026-12-13):** a sorok 40 ms-os lépcsővel jelennek meg (1 s alatt mind); a képernyő alatti sorok görgetésre, azonnal, nem sorban várakozva.
- **Nyitórész szövege (2026-12-14):** szinte együtt jön a portréval, 0,3 s-mal utána (előbb 1,6 s, majd 1 s volt, mindkettő késő); a lassú, 4 s-os beúszás marad.
- **Releases (2026-12-14):** asztali nézetben 4 borító egy sorban.
- **Világosítás a fotók tetején (2026-12-14):** kipróbáltuk (fehér, 40%, a menü mögött), de görgetéskor eltűnt, ezért levettük. A nyitó- és az About-kép a menü mögött nincs világosítva.
- **About-kép (2026-12-14):** új fotó (`240307 ADM PHO ZAGAR30796.jpg`, Drive), bokeh-s fények mögött; négyzetes kivágás, az alak középen. A menü fátyol nélkül is jobban olvasható rajta, mint a régin.
- **About-kép mobilon (2026-12-14):** alulról úszik be, nem jobbról. A képhatás a kép keretén belül marad, nem folyik bele a szövegbe és a Discographyba. A nyitórész magassága marad.
- **Név (2026-12-18, Balázs kérése):** mindenhol „Zságer Balázs”, magyar sorrendben, a fejlécben is (a „zsagerbalazs” helyett). Új intro: „…producer, live performer and label founder. His work moves between electronica, ambient and soundtrack.” Az Inota-lemez 2024-es (a leírásban 2025 állt).
- **About-linkek (2026-12-18, Balázs kérése):** a bióban Žagar és Yonderboi (Spotify), soundtracks (IMDb), a három szólólemez (saját kiadványoldal), Zagarmusic (zagarmusic.com), Move Gently és Free Sequence (Bandcamp). A Transcendent Waves link a saját oldal elkészülte után kerül be.
- **Releases (2026-12-18, Balázs kérése):** „Press” helyett „Reviews”; a Kráter Session oldalán a videó; az Inota-lemezhez kazetta-mockup és credit (Artwork: Szandra Mészáros; Recorded: 2024 at Inota Festival); a Releases oldal alján újra a teljes diszkográfia.
- **Videók éve (2026-12-18, Balázs kérése):** a Videos oldalon a cím mögött zárójelben az év. Forrás a YouTube-feltöltés éve; ahol ez eltér a felvételétől (pl. Inota: felvétel 2024, feltöltés 2026), Balázs jelezheti.
- **Vimeo (2026-12-18, Balázs jelezte, hogy nem indulnak):** a négy, csak Vimeón lévő AV-munka (Fulldome MZH, Patchlab, Live Cinema Festival, Mass Syndrome) a Zagarmusic Vimeo-fiókjáról, ugyanabban a kattintásra induló lejátszóban, mint a YouTube-videók.
- **Dátumok (2026-12-18, Balázs kérése):** a helyszín mellett külön mezőben a város (`city`), rövidítések kiírva („TW @ MZH” → „Transcendent Waves AV Edition”, Magyar Zene Háza, Budapest). Csak a biztos városok kerültek be; a bizonytalanokat Balázs adja meg (lista a 2026-12-18-i munkamenetben). Három új dátum 2027 elejére.
- **Új oldalak (2026-12-18, Balázs kérése):** Collaborations és Transcendent Waves a menüben a Dates előtt; szöveg a Drive-on kapott dokumentumokból, fotó a Drive-ról. A „Transcendent Waves Live Playlist” lejátszási lista nem létezik egyik csatornán sem, helyette a TW-videók kártyákon. Az About szövegében a „Transcendent Waves” az új oldalra visz.
- **Menü mobilon (2026-12-18):** két sorban, nem Menu gomb mögött (a böngészőben összevetve, a felhasználó választása).
- **Bemutatkozás tördelése (2026-12-18):** kiegyensúlyozott sorok; 1440 px-től mondatonként új sor (a böngészőben összevetve, a felhasználó választása).
- **Nincs dőlt betű (2026-12-18):** a műcímek is állók, mert a dőlt linkek mellett az álló linkek következetlennek hatottak; a linket az aláhúzás jelöli.
- **Az első képernyő (2026-12-18):** md-től a bevezetős oldalakon (About, Collaborations, Transcendent Waves) a második szakasz címe az első képernyőn látszik. Megoldás: csak a cím vagy idézet és egy „Read more” gomb, a kép a szöveg magasságában (a böngészőben összevetve, a felhasználó választása). Mobilra nem vonatkozik.
- **About szöveg (2026-12-20):** nincs „Read more”, a teljes szöveg kint van; az első képernyő szabálya az Aboutra már nem vonatkozik, a Collaborations és a Transcendent Waves marad.
- **Collaborations szöveg (2026-12-20):** mint az About: nincs „Read more”, a teljes szöveg kint van. 
- **Transcendent Waves szöveg (2026-12-20):** itt sincs „Read more”, a teljes szöveg kint van. A gomb (`ReadMore`) így egyik oldalon sem kell, kikerült; vele az első képernyős szabály is.
- **Bevezető sorhossza (2026-12-20):** a három bevezetős oldalon egy sorhossz, legfeljebb 65 karakter (`max-w-prose`). Előtte az About keskeny volt, a projektoldalakon a szöveg majdnem a képig ért.
- **Link rámutatásra (2026-12-20):** egyik link sem kap aláhúzást rámutatásra (szöveg, menü, lábléc). Aláhúzás csak a menü aktuális pontján marad.
- **Egységesítés (2026-12-20):** alcím és tartalma között mindenhol `related` (a Photography is); a kiadványleírás a többi folyószöveg méretén; a kiadványoldal részeinél a cím és a tartalom külön tűnik elő, mint a többi szakasznál. A lépcső felső határa `stagger-max` (360 ms), hogy a betöltéskor látszó tartalom 1,2 s alatt megjelenjen.
- **Linkek (2026-12-20):** a folyó szövegben félkövér, aláhúzás nélkül; rámutatásra aláhúzott. Előtte aláhúzott volt.
- **Sorköz (2026-12-20):** a folyó szöveg sortávja 24 / 28 px (mobil / lg-től), a böngészőben összevetett három változatból a legtágabb (C). A `body` sortávja a menüben, táblázatban és kártyán marad.
- **Tördelés (2026-12-20):** egy szabály mindenhol: címek kiegyensúlyozva, folyó szöveg árva szó nélkül, keskeny táblázatcellák kiegyensúlyozva, dátum, gomb, menüpont és linkelt név nem törik. Mindenhol végignézve 1440, 1024, 768, 390 és 360 px-en; javítva a 1024 px-en két sorba tört dátumok.
- **Képek védelme (2026-12-22, Balázs kérése):** a képek mentése, kihúzása és kijelölése tiltva minden oldalon; vízjel nincs. Teljes védelem nem lehetséges.
- **SEO (2026-12-20):** oldalankénti leírás, kanonikus URL, megosztási előnézet, strukturált adat (előadó, album, közelgő események), sitemap, robots.txt, saját 404-oldal. Favicon: a logó Z betűje fekete alapon (a felhasználó kérése). 2026-12-22: kör alakú, kisebb Z-vel. Saját domain később.
- **ChatGPT-frissítés (2026-12-20):** Balázs egy „Zságer web” ChatGPT-projektben soronként ír (esemény, „új bandcamp kiadvány”), majd „update”. A ChatGPT gyűjt, visszaigazol, és update-re egy PR-ban elvégzi, a zöld Check után merge-öl is. Bandcamphez ügynök mód (böngésző), mert a gépi olvasást a Bandcamp tiltja; link nem kell. Cím nélküli esemény címe: „Live act”. A szabályok az `AGENTS.md`-ben, a projekt csak oda mutat (`docs/chatgpt-projekt.md`). Az esemény a GitHub-kapcsolattal tesztelve működik; az ügynök mód Balázs fiókjában még tesztelendő.
- **Bevezetős hero (2026-12-18, javítás):** md-től kitölti a képernyőt, csak a következő szakasz címének hagy helyet; a csak szövegmagasságú kép széles kijelzőn csíkká lapult.
- **About alcím (2026-12-18):** a kiemelt első mondat helyett a bio alcíme, „⁓ explorer of inner landscapes ⁓”.
- **Lábléc (2026-12-18):** © 2027 (`site.copyrightYear`). Transcendent Waves: csak az első négy videó. Sacral Design: a „God is Granular” videó, mint a Kráternél.
- **Dates (2026-12-18):** fekete oldal, inverz (sötét) fejléc; az Upcoming a legkésőbbi dátummal kezd. Az elmúlt dátumok a heti újraépítéssel (hétfő 04:00 UTC) maguktól az archívumba kerülnek; legfeljebb egy hétig még az Upcomingban látszanak (döntés 2026-12-19, napiról hetire).
- **Dates fotó (2026-12-18):** a teljes ablakszélességben, a „Zságer by Nemerov” fotó (hangulatosabb, a felhasználó választása); md-től 3:1, mobilon 3:2. Az első, keskenyebb élő fotós változatot elvetettük. 2026-12-20: ez a fotó is megkapja a görgetési effektet, mint a többi nagy kép.
- **Press kit (2026-12-18):** a láblécben; amíg nincs link, halványan, „(coming soon)” felirattal (`site.press`).
- **Photography oldal (2026-12-18):** új menüpont az Audiovisual után; fotózásonként dátum és hely, alatta rács, kattintásra nagy nézet, letöltés ellen súrlódás. A fotók még nincsenek meg.
- **Fejléc nyolc ponttal (2026-12-18):** lg alatt a menü a név alatt (768 px-en már nem fért el mellette).
- **Nyitóportré mobilon (2026-12-18):** a fotó tetejét tükrözve kb. 50 px-szel megtoldottuk, a kép vágás nélkül, a saját arányában látszik (a 9:10-es `portrait-short` megszűnt), így a második menüsor sem lóg a hajra. Az About képe marad, ott a menü olvasható, és a bokeh tükrözése látszana.

## 2026-12-29

Balázs visszajelzése alapján.

- **Collaborations nyitása:** a Brian Eno-idézet helyett Balázs mottója, fölötte látható oldalcím. A Transcendent Waves és a Photography ugyanígy nyit; a TW mottója a szövegből kiemelt kérdés.
- **Dates:** a fotó felülre került, az Upcoming a legközelebbi dátummal kezd. Felülírja a 2026-12-18-i két döntést (fotó az Upcoming után, legkésőbbi elöl).
- **Discography formátum:** minden sorban Balázs listája szerint. Hat tételnél a lista nem ad formátumot; ott nem találtunk ki semmit (a Lost Tribes Single és a Wings of Love 7" maradt, négy üres).
- **Prizes:** új szakasz az Abouton, 17 tétel.
- **Spotify:** a kiadványok oldalán második gomb; a Kráter Session nincs fent Balázs Spotify-oldalán, ott csak a Bandcamp.
- **Hosszú link:** háromnál több szó már törhet, mert egyben új sorba ugrott.
- **Dead Woods:** az öt fotó élesben is kint van (a felhasználó döntése).
- **Press kit:** Balázs Drive-mappája; a sorrend copyright, mail, press.

## Nyitott

- Balázs válaszára vár: az Inota-videó éve (ő 2025-öt ír, a lemez és a koncertlista 2024-et, az oldalon a feltöltés éve, 2026 látszik), az Esik Eső-videó éve (2024 vagy 2025) és a négy üres formátum.

- A lejátszási lista vagy a névszűrés a videókhoz.
