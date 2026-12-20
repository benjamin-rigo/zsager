# Átadás

Fiókok, kulcsok, domainek és külső szolgáltatások, amiket átadáskor Balázsra kell vinni.

| Mi | Hol | Kié most | Átadáskor |
|----|-----|----------|-----------|
| GitHub-repó | github.com/benjamin-rigo/zsager (nyilvános) | Benjamin | Repó átruházása Balázs fiókjára (Settings → Transfer) |
| GitHub Pages | ugyanott, Settings → Pages, forrás: GitHub Actions | Benjamin | A repóval együtt megy |
| Heti frissítés | `.github/workflows/deploy.yml`: push mainre, hetente hétfőn 04:00 UTC, kézzel indítható. A GitHub 60 nap repóaktivitás (commit, push) nélkül magától kikapcsolja az ütemezést, és erről e-mailt küld | Benjamin | A repóval együtt megy. Ha leállt: Actions → Deploy → Enable workflow, vagy bármilyen push a mainre |
| Domain | még nincs beállítva; addig benjamin-rigo.github.io/zsager | – | Saját domain: Pages → Custom domain, a base path magától `/` lesz |
| PR-ellenőrzés | `.github/workflows/check.yml`: teszt és build minden pull requestnél | Benjamin | A repóval együtt megy |
| ChatGPT-frissítés | Balázs ChatGPT-fiókja (fizetős, ügynök mód), „Zságer web” projekt, GitHub-bővítmény csak a zsager repóra; utasítás: `docs/chatgpt-projekt.md` → `AGENTS.md` | most: Benjamin (tesztelve) | lásd lent: „A ChatGPT-frissítés átadása” |
| Bandcamp API | bandcamp.com/developer, kiadói fiók (Zagarmusic / Free Sequence); kérés folyamatban Balázstól | – | Client ID és secret csak GitHub Actions secretként (`BANDCAMP_CLIENT_ID`, `BANDCAMP_CLIENT_SECRET`), Balázs maga állítja be; e-mailben, chatben nem küldjük |
| Szinkron forrásai | `scripts/sync/config.json`: zsagerbalazs.bandcamp.com, YouTube: zagarmusic csatorna egésze + Free Sequence csatorna „Zságer” című videói | Benjamin | A repóval együtt megy |

## A ChatGPT-frissítés átadása

Balázs gépén vagy vele együtt, kb. 20 perc. Előfeltétel: Balázsnak van GitHub-fiókja és fizetős ChatGPT-csomagja.

**1. Hozzáférés a repóhoz**
- A repó átruházása előtt: GitHub → zsager → Settings → Collaborators → Add people, Balázs felhasználóneve, Write jog. Az átruházás után a repó az övé, ez a lépés kimarad.

**2. A ChatGPT összekötése (Balázs fiókjában)**
- Kétlépcsős azonosítás bekapcsolása a ChatGPT-ben: hitelesítő alkalmazás a telefonon, QR-kód beolvasása, a hatjegyű kód beírása. A helyreállító kódot Balázs mentse el.
- Plugins → GitHub → Connect → Connect GitHub, belépés Balázs GitHub-fiókjával.
- A GitHubon: Repository access → **Only select repositories** → zsager → Save. Ellenőrzés: github.com/settings/installations → ChatGPT Codex Connector → Configure; ott csak a `zsager` legyen.

**3. A projekt**
- Projects → New project → „Zságer web”. Az Instructions mezőbe a `docs/chatgpt-projekt.md` keretes szövege.

**4. Próba Balázzsal**
- Új beszélgetés a projektben, ügynök módban („+” → Agent mode). Balázs beír egy próbaeseményt, mellé egy sort: „új bandcamp kiadvány”, végül: update.
- Ellenőrzés: a ChatGPT minden sorra visszaigazolt; új ágon dolgozott; a PR-ban csak az új esemény és az esetleges új kiadvány változott; a Check zöld; az oldalon kint van.
- Utána a próbaeseményt egy újabb üzenettel kivetetjük („vedd ki a … eseményt”, update). Ez egyben a törlés próbája is.
- Ha az ügynök mód a Bandcampet sem tudja megnyitni, a kiadványokra a Bandcamp API marad (fent), addig Balázs a kiadvány linkjét és adatait küldi.

**5. Benjamin tesztkapcsolatának megszüntetése**
- Benjamin ChatGPT-fiókjában: Settings → Apps → GitHub → Disconnect. A GitHubon: github.com/settings/installations → ChatGPT Codex Connector → Uninstall, ha a repó már nem Benjaminé.
- A 2026-12-20-i teszt-PR-t (#8, „TESZT esemény”) merge nélkül le kell zárni, és az ágát (`content/add-bandcamp-release-and-test-event`) törölni.

