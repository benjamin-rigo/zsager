# Az új oldal: mit kell intézned

Rövid lista arról, mi kell az oldal elindításához és átadásához. A technikai részt mi csináljuk, ezek azok a dolgok, amiket csak te tudsz megtenni.

## 1. GitHub-fiók

Az oldal kódja és tartalma GitHubon lesz, és a GitHub ingyen ki is szolgálja (GitHub Pages). Először Benjamin fiókján fut, átadáskor átkerül a tiédre.

- Regisztrálj ingyenes fiókot: github.com/signup.
- Kapcsold be a kétlépcsős azonosítást (Settings → Password and authentication). Telefonos hitelesítő alkalmazással a legegyszerűbb.
- Küldd el a felhasználóneved Benjaminnak; az átadás egy kattintás (a repó átruházása), semmi nem vész el.

## 2. Domain

- **zsagerbalazs.com:** foglalt, 2023 óta, a Netim nevű regisztrátornál. Ha a tiéd, kell hozzá a belépés a Netimhez (vagy ahol kezeled), hogy beállíthassuk. Ha nem a tiéd, más név kell.
- **zsagerbalazs.hu:** szabad. Magyar regisztrátornál (pl. Rackhost, Tárhely.eu, Websupport) évi néhány ezer forint.
- **Ingyenes lehetőség:** a freeseq.com már a tiétek (az e-mail címetek is ezen van), így a `zsager.freeseq.com` aldomain új költség nélkül használható.
- **Mit kell beállítani:** a domain DNS-beállításaiban néhány bejegyzés (A és CNAME) a GitHub felé. Ezt Benjamin megmondja pontosan, vagy hozzáférést adsz, és beállítja. A HTTPS (lakat) ingyenes és automatikus.
- A domain mindig a te nevedre legyen regisztrálva, ne Benjaminéra.

## 3. Bandcamp API (lásd lent)

A kiadványok automatikus frissítéséhez. A részletek és egy mintalevél lent, a „Kérés a Bandcamp felé” részben.

## 4. YouTube-lejátszási lista

Az oldal „Videos” része egy YouTube-lejátszási listából frissül magától.

- Hozz létre egy nyilvános (vagy nem listázott) lejátszási listát, pl. „Website” néven, és tedd bele a videókat, amiket az oldalon szeretnél. Bármelyik csatorna videója mehet bele.
- Küldd el a lista linkjét. Onnantól amit beleraksz vagy kiveszel, az az oldalon is megjelenik vagy eltűnik (hetente, hétfőn frissül; ha sürgős, egy push azonnal frissíti).
- Addig a zagarmusic csatorna videói és a Free Sequence csatorna „Zságer” nevű videói jelennek meg.

## 5. Tartalom, amit tőled kérünk

- **Instagram-link:** az oldalon az instagram.com/zsagerbalazs szerepel (a Telekom Spots fellépőoldaláról); ha nem ez a jó fiók, szólj.
- **Fotók:** a főoldali portré eredeti, nagy felbontású fájlja, és mindkét fotó (portré, About oldal képe) fotósának neve. Az About oldal képét a Bandcampről eredeti méretben megtaláltuk.
- **Fellépésfotók (About oldal alja):** most a netről vannak: a Telekom Spots oldaláról (Infinite Resonance, 2026), a Várkert Bazár oldaláról (2023) és négy kocka a saját élő videóidból (Ozora, Trafó, Inota, Kráter Session). Ha vannak friss fellépésfotóid, küldd el őket a fotósok nevével, és lecseréljük; a netes képek fotósaitól engedélyt kérni is jó lenne.
- **Események:** a „Transcendent Waves · ambisonic ambient night” (Turbina, 2026) dátuma hiányzik, ezért egyelőre kimaradt; két 2025-ös és egy 2024-es eseménynél a helyszín hiányzik.
- **Diszkográfia:** a lista a magyar Wikipédia-szócikkből bővült, új „Role” oszloppal. A saját és Žagar-lemezeknél „Composer, producer” áll; nézd át, hogy jó-e. Ezeknél nincs szerep, írd meg, mi volt: Sena – New Morning, Trevira Modern, Yonderboi – Pabadam, Future Sound of Budapest Vol. 2, Garderobe – Golden Age. Ahol a formátum hiányzik (pl. Early Works, Ghost Orchid), azt is pótold, ha tudod. Az „Eternal Beta Mode” és a „Sacral Design” formátuma és éve a Bandcampről jön.
- **Bemutatkozás:** a Wikipédia-cikk állításai mellett „[forrás?]” áll; az oldalon ezekből a kiadók (2019), a Transcendent Waves (2022) és a fesztiválok (Róma, Krakkó, London, Berlin, Szöul, Peking) szerepelnek. Nézd át, hogy pontosak-e.

## 6. Frissítés ChatGPT-vel

Az eseményeket, az új Bandcamp-kiadványokat és a szövegeket a ChatGPT veszi fel, és ő is teszi ki az oldalra. Kódhoz nem kell nyúlnod, linket sem kell bemásolnod. A videók maguktól frissülnek.

**Egyszeri beállítás:** a lépések és a bemásolandó szöveg a `docs/chatgpt-projekt.md`-ben vannak (GitHub összekötése, „Zságer web” projekt, ügynök mód). Ezt Benjamin végigcsinálja veled.

**Egy frissítés:** a „Zságer web” projektben nyiss új beszélgetést ügynök módban („+” → Agent mode), és írd le, mi változott, soronként:

```
2027. március 6., Akvárium Klub, Budapest.
új bandcamp kiadvány
update
```

- Minden sorra visszaírja, mit értett belőle. Ha valamit rosszul értett, javítsd ki egy mondatban.
- Az **update** szóra mindent egyszerre elvégez, ellenőrzi, és kiteszi az oldalra. Kb. 3–5 perc múlva kint van.
- Ha nem adsz címet, az esemény címe „Live act” lesz. Ha más kell, írd a dátum elé, például: „AV performance, 2027. március 6., Akvárium Klub, Budapest”.
- Múltbeli eseményt nem kell törölni, és a sorrenddel sem kell foglalkozni, az oldal maga rendezi.
- Ha valami félrement, írd meg neki („vedd ki a március 6-i eseményt”, majd update), vagy szólj Benjaminnak.

---

# Vinyl-értékesítés a Free Sequence oldalon: mi kell hozzá?

Rövid összefoglaló arról, hogyan lehetne a lemezeket a saját oldalon eladni, és mit kell ehhez intézni. A postázást ti csináljátok, ezzel itt nem foglalkozunk.

## Három út, a legegyszerűbbtől

### 1. Bandcamp merch (javasolt kezdésnek)

A Free Sequence már a Bandcampen van, ott a vinylt „merch” tételként lehet felvenni a kiadvány mellé. Néhány kiadványnál ez már meg is van (pl. Aqua Obscura: 12" vinyl és kazetta). Az új oldal ezeket automatikusan átveszi: formátum, ár, készleten van-e, és a gomb egyenesen a Bandcamp vásárlási részére visz.

- **Mit ad:** kosár, fizetés (PayPal vagy kártya), szállítási díj régiónként (Magyarország, EU, világ), készletkövetés, értesítés minden rendelésről, vevő címe.
- **A saját oldalon:** minden lemeznél egy „Vinyl megvásárlása” gomb, ami a Bandcamp-oldalra visz. Fejlesztés gyakorlatilag nincs.
- **Költség:** a Bandcamp a fizikai termékek árának 10%-át tartja meg (a szállítási díj és az adó nem számít bele), erre jön a fizetési szolgáltató díja, nagyjából 4–7%.
- **Hátrány:** a vásárlás nem a saját oldalon történik.

### 2. PayPal „Buy” gomb a saját oldalon

A céges PayPal-fiókban lemezenként egy fizetőgomb hozható létre kód nélkül, ezt beillesztjük az oldalba.

- **Mit ad:** fizetés a saját oldalon, a szállítási díj a gombban beállítható, a vevő címét a PayPal elkéri.
- **Mit nem ad:** nincs kosár (lemezenként külön fizetés), nincs készletkövetés. Ha elfogy egy lemez, a tartalomfájlban „elfogyott”-ra állítjuk, és a gomb eltűnik.
- **Költség:** csak a PayPal tranzakciós díja (az aktuális magyar üzleti díjat a PayPal-fiókban érdemes megnézni). Havidíj nincs.

### 3. Teljes webshop (Shopify, Snipcart és társaik)

Kosár, kuponok, készlet, számlázó-integráció. Havidíjas vagy jutalékos, néhány lemezhez túlzás. Akkor érdemes, ha később sok termék lesz.

## Ami a saját oldalon történő eladáshoz mindenképp kell (2. és 3. út)

Ezeket a cégnek kell biztosítania, érdemes könyvelővel vagy jogásszal átnézni:

1. **Impresszum:** cégnév, székhely, cégjegyzékszám, adószám, elérhetőség.
2. **ÁSZF:** a vásárlás feltételei, árak, szállítás, fizetés, panaszkezelés, szavatosság.
3. **Elállási jog tájékoztató:** a vevő 14 napon belül indoklás nélkül elállhat, ehhez minta-nyilatkozat is kell.
4. **Adatkezelési tájékoztató (GDPR):** milyen adatot kértek (név, cím, e-mail), mire, meddig tároljátok, és hogy a PayPal is kezeli.
5. **Számla:** minden eladásról számla kell, ami a NAV Online Számla rendszerébe kerül. Egyszerű megoldás egy online számlázó (pl. Számlázz.hu, Billingo), ott kézzel is gyorsan kiállítható rendelésenként.
6. **ÁFA és külföldi vevők:** a lemez ára után ÁFA-t kell fizetni; EU-s magánvevőknél évi 10 000 euró feletti összforgalom fölött a vevő országának ÁFA-ja vonatkozik (OSS rendszer). Ezt a könyvelővel kell egyeztetni.
7. **Szállítási díjak:** régiónként fix díj (pl. Magyarország, EU, világ), ezt a gomb vagy a Bandcamp számolja.

A Bandcamp útnál (1.) a jogi szövegek egy része a Bandcamp oldalán van, de a számlázási és adózási kérdéseket ott is érdemes a könyvelővel tisztázni, mert az eladó a kiadó marad.

## Kérés a Bandcamp felé: API-hozzáférés

Az új oldal a kiadványokat és a vinyleket a Bandcampről mutatja. Ahhoz, hogy ez magától frissüljön (új lemez, ár, készlet), a Bandcamp hivatalos hozzáférése (API) kell. A Bandcamp a sima, programból jövő oldallekérést egy ellenőrző oldallal megállítja, ezt nem akarjuk megkerülni.

- **Ki kérheti:** a Free Sequence kiadói fiókjának tulajdonosa. A Bandcamp az API-t csak kiadói (label) fiókoknak adja, és nem önkiszolgáló, kérni kell.
- **Hol:** a Bandcamp ügyfélszolgálatán (bandcamp.com/help → Contact), vagy a fejlesztői oldalról: bandcamp.com/developer.
- **Mit kérjetek:** hozzáférést az **Account API**-hoz és a **Merch Orders API**-hoz („get_merch_details”), hogy a saját oldalunkon megjeleníthessük a kiadványokat és a fizikai termékeket (ár, készlet). Rendelést, vásárlói adatot nem kérünk le.
- **Mintaszöveg (angolul):**
  > Hi, we run the label Free Sequence (freesequence.bandcamp.com). We are building our own website and would like to show our releases and physical merch (price and stock) there, linking buyers back to Bandcamp. Could you please enable API access (Account API and Merch Orders API) for our label account? We only need read access to our own catalogue and merch details. Thank you!
- **Ha megadják:** a Bandcamp beállításainál, az „API Access” fülön megjelenik egy „client ID” és „client secret”. Ezt **ne küldjétek el e-mailben**, hanem tegyétek be közvetlenül a GitHub-repó titkai közé (Settings → Secrets), vagy szóljatok, és közösen beállítjuk.
- **Addig:** a kiadványok listáját kézzel frissítjük. Egy új lemeznél elég szólni (vagy később az AI-nak megírni a Bandcamp-linket), és felkerül.

## Javaslat

Induljatok a Bandcamp merch-csel: nincs fejlesztés, nincs új jogi szöveg, és kiderül, mekkora az érdeklődés. Ha később fontos, hogy a vásárlás a saját oldalon történjen, a PayPal gomb utólag beépíthető.

## Mit kérünk tőletek, ha a 2. utat választjátok

- Hozzáférés a céges PayPal-fiókhoz (a gombokat ti hozzátok létre, mi csak beillesztjük).
- Szállítási díjak régiónként.
- A cég adatai az impresszumhoz, és az ÁSZF, elállási és adatkezelési szöveg (könyvelő, jogász vagy sablonszolgáltató).

Források: [Bandcamp díjak](https://get.bandcamp.help/hc/en-us/articles/23020665520663-What-are-Bandcamp-s-fees), [PayPal kód nélküli fizetőgomb](https://developer.paypal.com/guides/low-code-buy-button), [Számlázási kisokos webáruházaknak (Adózóna)](https://adozona.hu/afa/Szamlazasi_kisokos_indulo_webaruhazaknak_RU8UHI), [NAIH webáruház-tájékoztató](https://naih.hu/files/2017-02-17-webaruhaz-tajekoztato-NAIH-2017-1060-V.pdf), [EU: e-kereskedelem és távértékesítés](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/ecommerce-distance-selling/index_hu.htm).
