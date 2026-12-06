---
name: daily-brief
description: Use when the user asks to generate today's (or a given date's) current-affairs brief page for this repo — researching real headlines across India, Defence, Geopolitics, International, Politics, Economy, Sports, etc., writing discussion pointers for each, filling templates/daily-brief-template.html, saving it under Dates/, and updating index.html with the new date link.
---

# Daily current-affairs brief

Produces one static HTML page per day for a daily news archive, built from real, sourced headlines.

## 1. Research (do this first, every time)

- Use web search/fetch to find **today's real news** (or the date given by the user). Think from a current-affairs lens: India, Defence/DRDO, domestic affairs, politics, economy, international affairs/geopolitics, science/tech and sports are reference points to widen your search, not a fixed checklist or quota — a genuinely consequential story from any subject area qualifies, and no single beat (including DRDO) should be forced in when nothing significant happened there that day.
- Aim for 10–16 distinct, consequential stories if sourcing supports them; fewer is better than filler. Rank purely by actual significance to discussion and interview preparation, not by category quotas or even beat coverage — allow multiple stories from one beat when merited, and skip a beat entirely (noting the gap) when nothing significant happened.
- For every story, get a real, working source URL (Reuters, BBC, AP, PIB, major outlets, etc.). Never fabricate a headline, quote, figure or link. Cross-check consequential or contested claims against a second independent outlet or an official primary source (DRDO, PIB, Ministry of Defence, Parliament, RBI, UN, etc.).
- Note the outlet + date in the citation text (e.g. "Reuters, 24 Sep").

## 2. Compare with the previous brief (do this before writing)

- Find the most recent existing page under `Dates/` (the one dated immediately before this brief) and read it.
- For each story you plan to cover, check whether it continues something already reported (an ongoing operation, negotiation, trial, investigation, series, etc.). If so, make "What happened?" explicitly state what changed since the earlier report (e.g. "Since the 23 Sep brief, talks progressed from X to Y") rather than re-describing the same status quo as new.
- If a story from the previous brief has clearly concluded or been superseded, you may note that resolution briefly instead of silently dropping it.
- Do not carry a story forward with no material development just to keep it in the archive.
- This is what keeps the archive useful over time instead of becoming 365 near-identical generic news dumps — the point is a dated record of what changed, not a fresh unrelated snapshot each day.

## 2. Neutrality rules

- Distinguish a reported allegation from an established finding. Distinguish an announced proposal from a completed outcome.
- No partisan conclusions. Attribute claims to the party making them ("X alleges…", not "X did…") when unproven.
- Keep Discussion cues practical and balanced, not ideological.

## 3. Per-story content (write all of these for each headline)

- `category`: e.g. `India · Defence`, `Geopolitics · Indo-Pacific`.
- `headline`: short, factual, no clickbait.
- `summary`: ~50 words, standalone precis.
- `event` (What happened?): 1–2 sentences, factual.
- `importance` (Why it matters?): 1–2 sentences.
- `india_angle` (India's stand/perspective): 1–2 sentences on why this news matters to India specifically, or India's stated position — even for non-India stories, tie it to Indian interest, strategy or precedent. If genuinely no India angle exists, say so briefly rather than forcing one.
- `viewpoints` (Competing viewpoints): 1–2 sentences presenting both sides fairly.
- `cue` (Discussion cue): one practical line telling the reader how to talk about this in a GD/Lecturette/PI.
- `explore`: 3–6 short one/two-word keywords for further reading, directly related to the story (e.g. for a NATO–Russia–Ukraine story: `NATO`, `Global impact`, `Baltics`, `Sanctions`).
- `source`: one or more real `<a href="URL">Outlet, DD Mon</a>` links, semicolon-separated if more than one. Use "Source:" singular or "Sources:" plural depending on count.

## 4. Fill the template

Read `templates/daily-brief-template.html` and replace these placeholders (do not change the surrounding markup/CSS):

- `{{DATE_LABEL}}` → e.g. `24 September 2026`
- `{{WEEKDAY}}` → e.g. `Thursday`
- `{{STORY_COUNT}}` → number of stories. Fill `{{PREVIOUS_EDITION}}` and `{{NEXT_EDITION}}` with relative links using rel="prev" and rel="next" to the nearest indexed dates. Omit missing neighbors and update the neighboring editions when inserting a date. Preserve the centered Archive link.
- `{{NAV_ITEMS}}` → one `<a href="#slug">Short Label</a>` per story, concatenated with no separator. `slug` is a short descriptive anchor id (e.g. `defence`, `sanctions`, `summit`) — not `topic-1`.
- `{{NEWS_ITEMS}}` → one `<article id="slug">` block per story, in this exact shape:
  ```html
  <article id="slug">
    <p class="tag">NN / Category</p>
    <h2>Headline</h2>
    <p class="summary"><span class="label">In ~50 words:</span> Summary text.</p>
    <dl>
      <dt>What happened?</dt><dd>Event text.</dd>
      <dt>Why it matters</dt><dd>Importance text.</dd>
      <dt>India's stance</dt><dd>India angle text.</dd>
      <dt>Competing viewpoints</dt><dd>Viewpoints text.</dd>
    </dl>
    <p class="cue"><strong>Discussion cue:</strong> Cue text.</p>
    <p class="explore"><strong>Explore:</strong> <span class="chip">Keyword</span> <span class="chip">Keyword</span> <span class="chip">Keyword</span></p>
    <p class="source">Source(s): <a href="URL">Outlet, DD Mon</a>.</p>
  </article>
  ```
  `NN` is a two-digit sequence number (`01`, `02`, …). Number of `<article>` blocks is not fixed — one per researched story.
- `{{REVISION_POINTS}}` → exactly 3 `<li><strong>Connective theme:</strong> one sentence tying two or more of today's stories together.</li>` items. One of the three must instead be an explicit `<li><strong>Compared with <previous date>:</strong> one sentence naming a concrete thing that changed, advanced, or resolved since the last brief.</li>` (skip this only if this is the first brief in the archive, and say so in your report).

Keep the sticky Diem masthead, visible topics and guidance, and bottom edition navigation.

Use the colour and font variables in `assets/theme.css` for both light and dark modes. Use `--serif` for headlines and `--sans` for body text and controls. Preserve the template’s stylesheet order so new editions inherit the same visual roles as the homepage.

Keep the template’s shared masthead and controls. The .mast-motto fallback is replaced on each load by assets/mottos.js. assets/theme.js creates the bottom-left theme switch and adjacent GitHub Star link, styled by assets/switch.css. Preserve their relative asset paths and the centered Archive link. Check that one motto, one switch and one Star link appear on the finished page.

## 5. Save the file

- Filename: `Dates/<dd><full-month-lowercase><yyyy>.html`, e.g. `Dates/24september2026.html`.
- Write the completed HTML (template + replacements) to that path.

## 6. Update index.html

Keep editions grouped by month, newest first. Follow an existing row: relative edition link, ISO date, visible date and lead headline, and data-search containing the date and headlines. Keep each edition URL unique. Update the homepage lead only when the latest indexed edition changes or its lead is edited.

## 7. Report back

Summarize: date generated, list of headlines with categories, and confirmation that `index.html` was updated (or already up to date).
