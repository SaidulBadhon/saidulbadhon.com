# Stage 1 — the blog post

## Read first

- Two recent posts, for voice and structure: `content/blogs/chatgpt-pro-200-is-back-with-half-the-usage.mdx`
  and `content/blogs/gpt-6-1-sol-is-a-really-good-model-i-will-never-use.mdx` (and their chart files in
  `content/charts/`).
- `content/blogs/index.ts` — frontmatter fields the site reads.
- `components/charts/` — the chart kit (bar, stacked bar, dot plot/dumbbell, line, stat tiles) and
  the colours in the `.viz` block of `src/app/globals.css` (add a `--viz-<thing>` colour there when a
  new product needs its own).

## Research

- Verify every number in the user's info against a primary source (vendor announcement, docs,
  pricing page, help-center article) or a reputable report. Keep the URLs; the post cites them
  inline and in the sources footer.
- Write down what you could not verify. Never fill a gap with a guess; leave it out or mark it as
  the author's estimate ("my arithmetic", "I think").
- Today's date matters: say "as of <date>" for anything that changes (prices, limits).

## Shape of a post

```mdx
---
title: "<specific, plain-language title>"
description: <one or two sentences: what happened + why it matters to the reader>
date: YYYY-MM-DD
tags: [AI, OpenAI, Claude]
draft: false
cover: <cover-file>.webp
coverStyle: <cover direction, see § Cover>
---

import Image from "next/image";
import Callout from "@/components/callout";
import cover from "./<slug>/<cover-file>.webp";
import { AtAGlance, … } from "@/content/charts/<slug>";

<figure>
  <Image src={cover} alt="<describe the cover's words and chart>" sizes="(min-width: 768px) 768px, 100vw" placeholder="blur" />
  <figcaption><one-line caption></figcaption>
</figure>

<2–4 short paragraphs: the news, the catch, and the thesis in bold>

<AtAGlance />  — StatTiles: the 3–4 numbers that matter

## <section headings that make claims, not labels>
…charts placed right after the paragraph that sets them up…

## What I'd do / What this means for you   (practical, bulleted)

## The verdict   (2–3 paragraphs, ends on one quotable line)

---

_A note on sources: … every source, linked … Everything written as "I think" is my opinion._
```

Voice: first person, direct, conversational, short sentences, concrete numbers, fair to the side
it criticises (concede what's genuinely good), British spellings where the existing posts use them
("defence"). No hype words, no "in today's fast-paced world", no emoji. Links inline on the claim
they support.

## Charts (always built, never placeholders)

- Put the data and chart components in `content/charts/<slug>.tsx`, following the existing chart
  files: a header comment naming the sources and the as-of date, typed data arrays, one exported
  component per chart wrapped in `ChartFigure` (title, description, legend, source, and a `table`
  for accessibility).
- 2–4 charts per post is typical: the at-a-glance tiles plus the comparisons that carry the argument.
- Only leave a placeholder where data genuinely doesn't exist yet, as a draft `Callout`.

## Cover (always): a new picture every time

2048×1152 `.webp` in `content/blogs/<slug>/` (the blog list shows it at 16:9, anchored top-left,
so nothing important goes in the bottom-right corner). Until November 2026 almost every cover was
the same chart card (kicker, two-colour headline, bar chart on a beige gradient), and the blog
list looked like one post repeated. The voice stays the same from post to post. The picture
should not.

### 1. Find the picture before you draw

Write one sentence that is only true of this post: the concrete artifact, number or moment from
the story. Not "AI pricing", but "a receipt where the tokens line is longer than the paper". If
the sentence would fit another post, keep looking. Good sources: a real screenshot, a file, a
price tag, an email, a terminal line, a calendar date, a quote someone actually said.

### 2. Pick a direction the last two covers did not use

Run `node .claude/skills/new-post/scripts/cover-sheet.mjs <your cover>` once a draft exists. It
prints the recent posts' `coverStyle:` and puts yours next to their covers. Use a direction
neither of the last 2 posts used, and a different ground from the previous post. Record yours in
the front matter as `coverStyle: <direction>` (the site ignores the field; the sheet reads it).

| Direction | What it looks like | Good for |
| --- | --- | --- |
| `editorial-artifact` | Serif headline on the left; on the right, a real artifact from the story (file tree, receipt, email, terminal, price tag), annotated in red marker | Personal stories, incidents, product details |
| `big-number` | One number set huge (600 px or more) and cropped by the frame, the headline small beside it | Prices, benchmarks, a single striking stat |
| `screenshot-crop` | An extreme crop of a real screenshot, with marker circles, arrows and a handwritten note | "Look at this" posts, bugs, UI changes |
| `type-manifesto` | Headline only, very large, on a strong ground (ink or accent red), with one strike-through or underline | Opinion pieces, verdicts |
| `object-pair` | Two physical objects side by side (two price tags, two receipts, two keys) instead of bars | Comparisons, old vs new |
| `illustration` | A drawn object or scene as a metaphor | Essays, launches |
| `chart-card` | The `make-cover.mjs` chart layout | Only when one comparison IS the story. At most 1 in 4 covers, and change its `ground` |

Grounds: warm paper (`#f6f1e6` to `#ece4d3`, with grain), cream (`#f4efe3`), ink (`#0d0f14`
to `#1d2130`), accent red (`#de4a3f`), and blue (`#2a78d6`). Type: Georgia bold for editorial
headlines, a heavy sans (Helvetica Neue, weight 800 to 900) for posters and manifestos, Menlo for
artifacts and code, SignPainter for handwritten marker notes. Marker red is `#e0392d`.

### 3. Make it

- Most covers are bespoke: write `content/blogs/<slug>/<name>.svg` (2048×1152) and render it
  with `make-cover.mjs` and `{ "out": "...webp", "svg": "...svg" }`. Keep the `.svg` next to the
  `.webp` so it can be edited.
- The chart card is still there: the same JSON as before, plus `"ground": "paper" | "cream" | "ink"`.
- One focal point. A headline of 2 to 4 short lines, with the punchline in the accent colour or
  italic. Real details beat decoration: a real repo name, a real commit message, a real price.
- Film grain helps paper grounds: `<feTurbulence type="fractalNoise" baseFrequency="0.9">`
  through an `feColorMatrix` at about 0.09 alpha, on a full-size rect.
- Never invent a fact for the picture. Every word and number on the cover must be true and
  appear in the post or its sources.

Worked example: `the-github-alert-i-needed-was-a-file-name/github-file-name-alert.svg`
(`editorial-artifact` on warm paper: the serif headline "The alert I needed was just a file
name.", the real `dokan-gg-api` file tree with `.env` circled in red marker, the real last commit
`"dfsggfds" · 3 years ago`, and the handwritten "no alert. ever.").

### 4. Check it

- Read the `.webp`, then look at it again at thumbnail size (about 450 px wide): the headline
  reads, and the picture is one idea.
- Run `cover-sheet.mjs`. If it looks like a sibling of a recent cover (same layout, same ground,
  same kind of picture), change the direction or the ground.
- Set `cover:` and `coverStyle:` in the front matter and add the `<figure>` at the top, with alt
  text that gives the cover's words and what the picture shows.

## Verify before the check-in

- `npm run typecheck` passes, and `npx eslint actions components content context lib src` has no errors (lint the source folders: a bare `npm run lint` also walks stray local worktrees under `.claude/worktrees/`).
- `npm run dev` → open `/blogs/<slug>`: the post renders, every chart renders, the cover shows.
  (Drafts show in dev; `draft: false` for the shipped post.)
- Every number in the post appears in a source you can name.

## Check-in

Post a short summary: title, description, the thesis, the section list, the charts, the cover
(show it), and anything unverified. Ask: "Approve, or what changes?" Revise until approved.

## Shipping (after approval)

- Branch from `main`: `git checkout -b <slug>`; commit the `.mdx`, the chart file, the cover (and
  any `globals.css` colour) with a message in the repo's style
  ("Add the post on <subject>"), body explaining the angle; end with the attribution lines the
  harness provides.
- `git push -u origin <slug>` and open a PR into `main` (`gh pr create`), title = commit subject.
  Link the PR to the thread if the host offers `link_pull_request`.
- `main` only makes a Vercel preview; the live site deploys from `production`, which the user
  fast-forwards themselves. Say that in the report; don't move `production` unless asked.
