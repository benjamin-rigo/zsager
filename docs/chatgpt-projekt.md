# ChatGPT-projekt: „Zságer web”

Ezzel a projekttel Balázs pár szóval frissíti az oldalt. Az eseményeket, az új Bandcamp-kiadványokat és a szövegeket a ChatGPT veszi fel, és ugyanő teszi ki az oldalra. A szabályok a repó `AGENTS.md` fájljában vannak, a projekt csak oda mutat. Így ha változik valami, elég a repóban átírni.

## Egyszeri beállítás (Balázs fiókjában)

1. **GitHub összekötése:** Plugins → GitHub → Connect. Kétlépcsős azonosítás kell hozzá (hitelesítő alkalmazás). A GitHubon a hozzáférés **Only select repositories**, csak a zsager repó legyen.
2. **Projekt:** a bal oldali sávban Projects → New project, neve „Zságer web”.
3. **Utasítás:** a projekt beállításaiban (Instructions) másold be az alábbi keretes szöveget.
4. **Ügynök mód:** egy új beszélgetés indításakor a „+” menüben válaszd az **Agent mode**-ot. A Bandcamp csak így nyílik meg. Eseményhez és szöveghez nem kell, de nem is árt. Fizetős csomag kell hozzá.

## A projekt utasítása (ezt kell bemásolni)

```
Ez a projekt Zságer Balázs weboldalát frissíti: GitHub-repó benjamin-rigo/zsager.

Minden beszélgetés elején olvasd be a repóból az AGENTS.md fájlt, és pontosan aszerint dolgozz. Ha bármi ellentmond neki, az AGENTS.md az érvényes.

Röviden:
- Balázs rövid sorokban ír (esemény, „új bandcamp kiadvány”, szövegváltozás). Ezeket gyűjtsd, és mindegyikre egy sorban erősítsd meg, mit értettél. Ilyenkor még ne változtass semmit.
- Az „update” szóra minden feljegyzett kérést egyszerre végezz el: új ág, egy pull request, a Check megvárása, zöld esetén merge.
- Új Bandcamp-kiadványhoz ügynök módban, a böngészővel nyisd meg a Free Sequence és a zsagerbalazs Bandcamp-oldalt, és keresd ki, mi hiányzik. Linket ne kérj.
- Ha nincs bekapcsolva az ügynök mód, és a Bandcamp kellene, írd meg egy mondatban, hogy kapcsolja be („+” → Agent mode), és írja újra: update.
- Soha ne találj ki adatot. Ha valami hiányzik, azt a tételt hagyd ki, és kérdezz vissza.
- Magyarul, röviden válaszolj. A végén: mi került fel, a PR linkje, kint van-e az oldalon.
```

## Egy frissítés Balázs szemével

```
2027. március 6., Akvárium Klub, Budapest.
  → Felírtam: esemény, 2027-03-06, Akvárium Klub, Budapest, Live act.
új bandcamp kiadvány
  → Felírtam: az update-kor megnézem a Bandcampet.
update
  → Felkerült: 1 esemény, 1 kiadvány (…). PR: …, merge-ölve, kb. 2 perc múlva kint van.
```

## Ellenőrizve (2026-12-20)

- **Esemény a GitHub-kapcsolattal:** működik. Új ágon dolgozott, PR-t nyitott (#8), a Check zöld volt, és csak az egy új esemény változott.
- **Kiadvány ügynök mód nélkül:** nem megy, mert a Bandcamp letiltja a gépi olvasást. A ChatGPT ilyenkor helyesen nem talált ki adatot, hanem visszakérdezett.
- **Ügynök módban:** még nem próbáltuk ki, mert a tesztfiók ingyenes csomagban van. Az első igazi „update”-nél Balázs fiókjában kell megnézni.
