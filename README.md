# Financing Finder (MVP)

A digital front door to development finance. A business owner answers a few questions, and the app shows which programmes might fit and what is missing: registration, tax compliance or a TRN. A business that is not ready is never a dead end. It sees a "potential match: steps needed" with the exact next step and links.

Built for the Claude Caribbean Impact Lab. Jamaica and DBJ only in this MVP.

## Run it

Open `index.html` in a browser. There is no build step and no backend. To host it free, turn on GitHub Pages for this repo (Settings, Pages, deploy from `main`).

## How it works

- `rules.js` holds all programmes, fees, structures and fix-it steps. Rules are settings, not code, so another country or programme is a data change.
- `engine.js` evaluates eligibility per programme (not per bank). It has no browser code, so it is tested in Node.
- `app.js` and `style.css` are the questionnaire and results screens.
- "I don't know" is a valid answer for tax compliance. The app never declares anyone compliant, because it has no authorised verification source.

## Test

    node test.js

## Limits

- Rules are from public sources as of 2026-12-02 and must be confirmed with each lender.
- Programme maximums come from DBJ's published product limits. The Melissa recovery loan (M5) has no limit set here.
- No data is stored or sent anywhere. Everything runs in the browser.

## Next steps

Add Barbados (FundAccess) and Belize (DFC) rules, a lender directory, and a verified-source check for tax status where an authorised one exists.

## Licence

MIT
