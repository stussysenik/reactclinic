# ReactClinic

**Diagnose first. Then explain.**

A React tutor that refuses to hand you an explanation until it has worked out
*which* concept you actually misunderstand.

---

## The idea

Most React debugging advice starts with the answer. You paste a broken snippet
into a chatbot, and it returns a confident essay on hooks, memoization, and the
render lifecycle. Sometimes that's the problem. Often you had a stale closure,
got an explanation about immutability, and are no better off.

The failure mode isn't ignorance. It's **misdiagnosis**. You don't know what you
don't know, so you can't ask the right question, so you get the wrong answer,
and you learn nothing transferable.

ReactClinic inverts the order:

1. **You describe the symptom** — the raw error text, expected-vs-actual, or a
   snippet that misbehaves.
2. **You answer three narrowing questions** — not "what does this do?" but
   "where does the update happen?", "how are you updating the array?",
   "does the effect list what it reads?". These are diagnostic probes, not
   trivia. Their answers carry a `weight` that points at a concept.
3. **You get a diagnosis with a named concept gap** — "State mutation: same
   reference, no re-render" — plus the wrong/right code pair.
4. **You prove it** with a one-question check. Passing marks the concept
   *verified* and reschedules it. Failing is a real signal, not a shrug.

The last step is the whole product. An explanation you haven't demonstrated you
understood is just text you skimmed. ReactClinic tracks concept mastery over
time (gap → learning → verified → unseen) and drives a spaced review queue, so
the goal is closing gaps, not collecting explanations.

### Why the explanation is optional and switchable

Once the concept is named, the right explanation is whichever one *you* respond
to. Same diagnosis, five modes:

| Mode      | Shape                                              |
| --------- | -------------------------------------------------- |
| `Analogy` | One real-world metaphor, then the concrete rule    |
| `Steps`   | Numbered procedure, max five steps                 |
| `Formal`  | Docs-style precision, cites the react.dev page      |
| `Visual`  | ASCII decision flow, six lines max                 |
| `Diff`    | Wrong vs. right code, one-line reason each         |

This is deliberate: the diagnosis is the valuable, cacheable part. The prose is
disposable, and a learner who needs an analogy and a learner who needs formal
specification should not be served the same paragraph.

---

## Features

- **Diagnose** — the four-step intake → probes → diagnosis → check loop.
- **Error library** — the most common React failure classes (hydration
  mismatch, `undefined` on first render, unhandled rejection in an effect), each
  mapped to its underlying gap and a fix. One click sends any error straight
  into intake.
- **Concept map** — 12 concepts across Foundations / Core / Intermediate, with a
  status and score per node.
- **Spaced review** — an SM-2-shaped queue; passing a check pushes the next due
  date out.
- **Offline by default.** With no API key configured the app runs entirely on
  built-in data. Nothing leaves the browser.
- **Optional live model.** Add a Groq key and the current diagnosis can be
  re-explained by a real model in the selected mode.

## Stack

React 19 · TypeScript (strict) · Vite 8 · UnoCSS (wind3 preset) · oxlint ·
Groq (optional, OpenAI-compatible)

Styling is UnoCSS with a small token set defined in `uno.config.ts` — a warm
paper/ink palette plus semantic status colors (`gap`, `learning`, `verified`,
`unseen`), and shortcut utilities for the repeated shapes (`card`, `btn-*`,
`label`, `mono`).

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script          | Does                                        |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Dev server with HMR                         |
| `npm run build` | Typecheck (`tsc -b`) then production build   |
| `npm run lint`  | oxlint                                       |
| `npm run preview` | Serve the built output                     |

## Optional: live explanations

Copy the env template and add a key:

```bash
cp .env.local.example .env.local
```

```
VITE_GROQ_API_KEY=gsk-...
VITE_GROQ_MODEL=qwen/qwen3.8-27b   # optional
```

The **Generate with …** button only appears when a key is present, and any
failure falls back to the built-in explanation with the error shown inline.

> ⚠️ The `VITE_` prefix inlines the value into the client bundle at build time.
> That is fine for local development and **not** safe for a public deployment —
> the key would be readable by anyone using the site. Moving the call behind a
> server endpoint is the fix, and is the first thing to do before this ships.

`.env.local` is gitignored; only `.env.local.example` is tracked.

## Project structure

```
src/
  App.tsx              phase + tab state, layout
  data.ts              all seed content: concepts, probes, errors, explanations
  api.ts               Groq client, optional, fails soft
  components/
    Intake.tsx         symptom entry (error / expected / code / question)
    Diagnosing.tsx     the three narrowing probes
    Explanation.tsx    diagnosis card, mode switcher, live generate
    ChallengeCard.tsx  the understanding check
    ConceptMap.tsx     concept grid w/ status
    ErrorLibrary.tsx   error → gap → fix
    RightRail.tsx      session summary, due review, history
    SideNav.tsx        workspace nav
    TopBar.tsx         brand, live/local badge, daily quota
uno.config.ts          theme tokens + shortcuts
```

## Status

MVP, phase 1. Builds clean and lints clean, but it is a front-end shell over
static seed data:

- The diagnosis is currently **hardcoded** — probe answers are collected and
  displayed, but they don't yet select between different gaps. The live model
  is wired for *explanations* only.
- Concept scores, review dates, history, and the "seen" counts are fixtures in
  `data.ts`. There is no persistence layer, so nothing survives a reload.
- The daily quota counter is local state, not enforced.
- `Docs` and `Upgrade` in the top bar are non-functional placeholders.

Natural next steps: persist concept state, make probe weights actually resolve
to a diagnosis, and put the model call behind a server route so the key stops
being a client-side secret.