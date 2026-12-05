# Átadás

Fiókok, kulcsok, domainek és külső szolgáltatások, amiket átadáskor Balázsra kell vinni.

| Mi | Hol | Kié most | Átadáskor |
|----|-----|----------|-----------|
| GitHub-repó | github.com/benjamin-rigo/zsager (nyilvános) | Benjamin | Repó átruházása Balázs fiókjára (Settings → Transfer) |
| GitHub Pages | ugyanott, Settings → Pages, forrás: GitHub Actions | Benjamin | A repóval együtt megy |
| Napi frissítés | `.github/workflows/deploy.yml`: push mainre, naponta 04:00 UTC, kézzel indítható | Benjamin | A repóval együtt megy |
| Domain | még nincs beállítva; addig benjamin-rigo.github.io/zsager | – | Saját domain: Pages → Custom domain, a base path magától `/` lesz |
| PR-ellenőrzés | `.github/workflows/check.yml`: teszt és build minden pull requestnél | Benjamin | A repóval együtt megy |
| ChatGPT Codex | Balázs saját ChatGPT-előfizetése, GitHubbal összekötve; utasítások: `AGENTS.md` | Balázs | Átadás előtt Benjamin meghívja közreműködőnek |
