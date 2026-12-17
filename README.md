# AI Invoice Generator

Clean-room showcase app by **Oluwasegun Israel Emmanuel** ([portfolio](https://israelsegun.name.ng)): describe work in plain language, review the parsed line items, save the invoice, print/PDF it.

> Built from scratch as a portfolio piece. No client code, names or secrets are included.

## Features
- AI-assisted prompt → line items (mock parser offline; Gemini key stays server-side when configured)
- Invoice CRUD API + JSON-file storage, VAT totals (7.5% default)
- Print/PDF view, navy/gold UI
- Zero runtime dependencies (Node 20+), tests with `node --test`

## Run
```bash
cp .env.example .env   # edit PORT / CORS_ORIGINS / optional GEMINI_API_KEY
npm test
npm start              # http://localhost:4000
```
Try: `2 logo designs at 50000, hosting for 30000`

## Architecture
`public/` vanilla frontend (relative API base) → `src/server.js` Node HTTP API → `src/invoice.js` totals + mock AI parser → `src/store.js` JSON store. Config only from environment (`src/config.js`).

## Bug patterns deliberately avoided
- **Hardcoded localhost API URLs** in the frontend — relative base by default, `window.API_BASE` override only.
- **CORS mismatch** — allowed origins come from `CORS_ORIGINS` env, matched exactly.
- **Secrets in the repo** — `.env.example` only; real keys never committed, AI key never sent to browser.
- **AI deciding money** — parser only proposes items; deterministic code computes totals/VAT and the user reviews before saving.

## Screenshots
Run locally and capture: prompt entry, parsed items with totals, saved list, print preview. (Add images under `docs/` when deploying a demo.)

## Honest AI-use note
Built with AI assistance (Muse) as accelerator; architecture, review, tests and verification owned by the author. Mock mode is labelled as mock — it does not pretend to be a live model.
