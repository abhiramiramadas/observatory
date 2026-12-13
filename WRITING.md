# Writing for Pool of Curiosity

Two kinds of post. Aim for about four a week: mostly notes, a deep dive when a question won't let go.

## A note (10–20 minutes)

1. Copy `src/content/notes/_template.md` and rename it: `YYYY-MM-DD-short-title.md`.
2. Fill in:
   - `title`: the question, as you'd say it out loud.
   - `dek`: one line: the question and what you found.
   - `spark`: **how it started**. Where you were, what you were doing, why it bugged you. This is the heart of the post.
   - The body: what I guessed first, what I found, what I still don't know, sources.
3. Set `draft: false`, commit, push. It appears at the top of the homepage feed and in the RSS feed.

You can also just send Claude the story and the question and ask for a note.

## A deep dive (a few days)

The full format: claims ledger, sources, debate, a tool. Add an entry to `src/data/investigations.json` (with a `spark` story), a data file in `src/data/`, and a page in `src/pages/investigations/`. Copy `why-we-cover.astro` as the starting point.

## Questions from readers

The box on the homepage and on `/pool` sends questions to Abhi's email (Formspree form `xdezodjb`, shared with the koi portfolio). Public questions use giscus: once GitHub Discussions and the giscus app are switched on, paste the repo and category IDs into `GISCUS` at the top of `src/pages/pool.astro`.
