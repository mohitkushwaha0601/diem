Walk me through today's news that holds eminence for discussion and interview preparation — real, current headlines from any subject area (India, Defence, Geopolitics, International affairs, Politics, Economy, Sports, or anything else genuinely consequential that day). These categories are reference points to widen your search, not a fixed checklist — don't force a story into a category just to fill it, and don't skip an important story just because it doesn't fit one of these labels.

**Before writing, find and read the most recent existing brief in `Dates/`** (the one dated immediately before today). For any story that continues something already reported (an ongoing operation, negotiation, trial, investigation, etc.), state in "What happened?" what changed since that earlier report instead of re-describing the same status quo as new. Make one of the three revision-section points an explicit "Compared with <previous date>" connection naming a concrete change, advance, or resolution since the last brief (skip this only if there is no earlier brief, and say so in your report).

For each headline, research it with real sources (no fabrication, include working source links) and give me, in this order:
1. Category (e.g. "India · Defence")
2. Headline
3. Summary (50-75 words)
4. What happened?
5. Why it matters?
6. India's stance/perspective — why this news matters to India specifically, or India's stated position (tie non-India stories back to Indian interest/strategy; if there's genuinely no angle, say so)
7. Competing viewpoints (balanced, both sides, no partisan conclusion)
8. Discussion cue — one practical line for how to talk about this in a GD / Lecturette / PI
9. Explore — a small section at the bottom of each news item with 3-6 one/two-word keywords to dig into further (e.g. for a NATO-Russia-Ukraine story: NATO, Global impact, Baltics, Sanctions)
10. Source(s) — real link(s), outlet + date

Then:
- Build today's brief page using `templates/daily-brief-template.html`, filling `{{DATE_LABEL}}`, `{{WEEKDAY}}`, `{{STORY_COUNT}}`, `{{PREVIOUS_EDITION}}`, `{{NEXT_EDITION}}`, `{{NAV_ITEMS}}`, `{{NEWS_ITEMS}}`, `{{REVISION_POINTS}}` (see `skills/daily-brief/SKILL.md` for the exact markup contract and file-naming rules if you can read it).
- Save it as `Dates/<dd><month-lowercase><yyyy>.html`.
- Use the shared palette and typography from `assets/theme.css` as described in the daily-brief skill. Keep the template’s shared masthead and controls. The .mast-motto fallback is replaced on each load by assets/mottos.js. assets/theme.js creates the bottom-left theme switch and adjacent GitHub Star link, styled by assets/switch.css. Preserve their relative asset paths and the centered Archive link. Check that one motto, one switch and one Star link appear on the finished page.
- Keep editions grouped by month, newest first. Follow an existing row: relative edition link, ISO date, visible date and lead headline, and data-search containing the date and headlines. Keep each edition URL unique. Update the homepage lead only when the latest indexed edition changes or its lead is edited.
- Report the date generated, the list of headlines by category, the previous brief you compared against and what changed, and confirm the index.html update.

Date: {{TODAY'S DATE, e.g. "24 September 2026"}}
