# Crows

Unofficial bilingual guide to the October 2026 public playtest (PT3). Static GitHub Pages site under `docs/`; `/` and `/ru/` are the player entry points, `/gm/` and `/ru/gm/` are the Ref entry points. No server, login or session data.

## Reference validation

Browser smoke test (requires Playwright available as a Node module and installed Chromium):

```sh
npm install --no-save playwright
npx playwright install chromium
node tests/reference-smoke.mjs
```

Optional `CHROMIUM_EXECUTABLE_PATH` overrides the executable path. The test visits the same entry points over a local HTTP server at 390px and 1440px in both languages; checks the role/language navigation, search, 13 institutions, 39 hirelings, 117 bestiary profiles, filtering, 276 traits and 807 Russian trait links.

The guide summarizes mechanics in original wording and uses PT3 factual stat values. Source PDF page citations are shown. The Ref section is not a reproduction of complete random encounter, weather or treasure tables and does not include any private campaign notes.
