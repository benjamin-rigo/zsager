# Átadás

Fiókok, kulcsok, domainek és külső szolgáltatások, amiket átadáskor Balázsra kell vinni.

| Mi | Hol | Kié most | Átadáskor |
|----|-----|----------|-----------|
| GitHub-repó | github.com/benjamin-rigo/zsager (nyilvános) | Benjamin | Repó átruházása Balázs fiókjára (Settings → Transfer) |
| GitHub Pages | ugyanott, Settings → Pages, forrás: GitHub Actions | Benjamin | A repóval együtt megy |
| Heti frissítés | `.github/workflows/deploy.yml`: push mainre, hetente hétfőn 04:00 UTC, kézzel indítható. A GitHub 60 nap repóaktivitás (commit, push) nélkül magától kikapcsolja az ütemezést, és erről e-mailt küld | Benjamin | A repóval együtt megy. Ha leállt: Actions → Deploy → Enable workflow, vagy bármilyen push a mainre |
| Domain | még nincs beállítva; addig benjamin-rigo.github.io/zsager | – | Saját domain: Pages → Custom domain, a base path magától `/` lesz |
| PR-ellenőrzés | `.github/workflows/check.yml`: teszt és build minden pull requestnél | Benjamin | A repóval együtt megy |
| ChatGPT Codex | Balázs saját ChatGPT-előfizetése, GitHubbal összekötve; utasítások: `AGENTS.md` | Balázs | Átadás előtt Benjamin meghívja közreműködőnek |
| Bandcamp API | bandcamp.com/developer, kiadói fiók (Zagarmusic / Free Sequence); kérés folyamatban Balázstól | – | Client ID és secret csak GitHub Actions secretként (`BANDCAMP_CLIENT_ID`, `BANDCAMP_CLIENT_SECRET`), Balázs maga állítja be; e-mailben, chatben nem küldjük |
| Szinkron forrásai | `scripts/sync/config.json`: zsagerbalazs.bandcamp.com, YouTube: zagarmusic csatorna egésze + Free Sequence csatorna „Zságer” című videói | Benjamin | A repóval együtt megy |
