# Pool of Curiosity

**An observation log of things I'm trying to understand.**

My [portfolio](https://abhiramiramadas-portfolio.vercel.app) shows what I've built. This shows what I've investigated. Every topic I study becomes a small research piece: a question, the sources, the claims (each labelled by how sure I am), something interactive, and a public record of what I got wrong.

Live: https://abhiramiramadas.github.io/observatory

## What's inside

| Page | What it does |
| --- | --- |
| `/` | Star chart of investigations and concepts. Bright stars are active investigations, cyan stars are concepts, faint lines show how they connect |
| `/investigations/who-gets-represented` | **Investigation 001**: delimitation and the 132nd Amendment. Includes a timeline, a vote-weight chart, a seat simulator (5 allocation rules), a claims ledger, both sides of the debate, a belief changelog, predictions and sources |
| `/questions` | A public board of questions, from open to answered (or abandoned) |
| `/concepts` | Concept cards you can read at three depths: simple, student or deep |
| `/errata` | Every belief I've had to correct |
| `/method` | How the observatory works and what the claim labels mean |

### Claim labels

`verified` · `reported` · `disputed` · `computed` · `interpretation`

## Adding things

All content lives in `src/data/` as JSON. You don't need to touch any components to add content.

- **New question:** add an entry to `questions.json`
- **New concept:** add an entry to `concepts.json` and link it to an investigation id; it shows up on the star chart automatically
- **New correction:** add an entry to the top of `errata.json`
- **New investigation:** add it to `investigations.json` (with `x`/`y` between 0 and 1 to place its star). Then create `src/data/<topic>.json` and a page in `src/pages/investigations/`, copying `who-gets-represented.astro` as a template

> The changelog, predictions and errata entries are starter drafts. Rewrite them in your own words.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

Deploys to GitHub Pages on every push to `main` (see `.github/workflows/deploy.yml`). To deploy on Vercel instead, import the repo; it builds at `/` with no extra settings.

## Stack

Astro 5 · vanilla JS · Canvas · no UI framework · fonts: Instrument Serif, Newsreader, IBM Plex Mono

## Roadmap

- [x] V1: archive, first investigation, simulator, claims ledger
- [ ] V2: calibration chart once predictions resolve, plus search (Pagefind)
- [ ] V3: a full research graph page
- [ ] V4: an AI that red-teams a draft instead of summarising it
- [ ] V5: a source importer

## What I learned

**Keep the words in data files and the design in components.** All content lives in JSON files in `src/data/`. Adding a question, concept or correction means editing data, not code, and the star chart updates itself. Every claim also gets a label (verified, reported, disputed, computed, interpretation), which keeps me honest about what I actually know.

More on [View Source](https://abhiramiramadas.github.io/view-source/projects/observatory.html), where I explain the tech behind my projects in plain words.
