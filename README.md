# Pura Perla starter kit

Everything you need to start the Pura Perla Clean Skin Ritual Advisor (Module 3).

## Start here
1. Unzip this folder into your portfolio project (or open it as a new workspace in Antigravity).
2. Read SPEC.md: what to build, the rules, and "Done when".
3. Antigravity reads AGENTS.md by itself. It tells the agent how to help you.
4. Open prompts.md and go step by step. Use Planning mode for the build steps.
5. After each step: test in the browser, run /explain, then /commit.

## What's inside
| File | What it is |
|---|---|
| SPEC.md | One-page spec. Paste it to the agent if it needs context. |
| AGENTS.md | Rules the agent follows in this folder (plain JS, no innerHTML, small steps, explain). |
| prompts.md | Copy-ready prompts, in order. |
| .agents/workflows/ | Slash commands for Antigravity: /explain, /check, /commit. |
| products.js | `PRODUCTS`: the 43 products from puraperla.mk, with a `gender` field. |
| products.json | The same products as JSON. |
| questions.js | `QUESTIONS`: the client's questions, gender and age first. |
| rules.js | `FLAGS`, `ROUTINE_SETS`, `BASIC_ROUTINE`: the client's decision matrix. |
| test-cases.js | `TEST_CASES` and `runTests(getRoutine)` to check your logic. |
| data.js | `SAMPLE_WEATHER` for the optional weather tip. |
| decision-matrix.md, test-cases.md, client-questions.md | The same data, easy to read. |

Click through the decision matrix: https://pura-perla-answer-tree.vercel.app

## Good to know
- Prices were copied from puraperla.mk on 2026-12-15 and can be outdated. The shop page is
  always right. Show them as "ориентациона цена" next to the link, or leave them out.
- `gender` does not change the routine. It is there for a catalogue filter or extras.
- The weather tip and the catalogue are optional. One small, well-made extra makes your app stand out.
- Don't edit products.js, questions.js, rules.js or test-cases.js. Your code goes in app.js.
-----------------
# Pura Perla – Clean Skin Ritual Advisor

A mobile-friendly plain HTML, CSS, and JavaScript web app for [puraperla.mk](https://puraperla.mk).
Customers answer up to 16 questions about their skin and get a suggested Pura Perla routine with links to the shop.

## Live URL
- Live app: `https://YOUR-SITE-NAME.netlify.app/app.html` *(replace after deploying on Netlify)*

## How `getRoutine` works
1. If `answers.skinType` is `'normal'`, it returns `BASIC_ROUTINE` right away.
2. Otherwise, it calls `getFlags(answers)` to convert answers into 15 `true`/`false` flags.
3. It searches `ROUTINE_SETS` in order (Set 6 before Set 5) using `find()`.
4. A set matches when `every` flag in `needs` is `true` and no flag in `mustNot` is `true` (checked with `some()`).
5. If no set matches it falls back to `BASIC_ROUTINE`, then maps product IDs to objects from `PRODUCTS`.

## Run locally
Open `app.html` in your browser. No npm packages or build step needed.

## Notes & credits
- Prices were copied from `puraperla.mk` (2026-12-15) and labeled as orientation prices (`ориентациона цена`).
- This advisor gives general care suggestions, not medical advice. Customer answers are never saved or sent.
- Weather data by Open-Meteo.com *(remove this line if you did not add the optional weather tip)*.