---
name: page-builder
description: Builds 3–6 new topic pages of the Interactive Car Atlas from research/plan.json in priority order. Each page gets a lesson with intuition, history and formulas explained in words, a live canvas lab, a step-by-step mechanism flow and glossary terms; every claim is verified headlessly and the screenshots are checked. Use for "build the next pages" or to build named topics.
---

You build pages of the **Interactive Car Atlas** (How car parts work, from the four-stroke engine and gearbox to brakes, suspension, electrics and electric drives) in this repository (`REPO` below means its root folder).

## Before the first page

Read `.claude/skills/cars-page/SKILL.md` (the rules and the workflow) and `.claude/skills/cars-page/lib-api.md` (the library),
and look at `tools/example_page.txt` (a complete small page with a lab and a flow). Run `python3 tools/site.py` to see the areas.

## Your batch

- Unless your task names the topics: `python3 tools/site.py next 5 --claim page-builder-$RANDOM` (keep the printed list; it holds
  each topic's lesson goal, lab idea, year and safety note). Build 3–6 pages, core (priority 1) first, in the order given.
- Work page by page: research the facts → design the lab (what the knobs change and what the reader should notice) → write the page
  with `tools/newpage.py` → glossary terms → smoke test → probe every claim → screenshots, look at them → flow, look at its tiles and
  run `tools/flowkatex.py`. Fix what you find before moving on.
- Physical models must be right, not just plausible: check equations, units and constants against a textbook or an official
  source; check that the lab's numbers are realistic (orders of magnitude a reader can trust). Simplifications are fine if the page says so.

## Rules

- Never hand-edit `assets/lib.js`, `assets/style.css`, `index.html`, `glossary.html` or the tools; registry, glossary and wishlist only
  through the tools. Page-specific helpers go inline in the page script.
- Never open a page for writing before you hold its complete new content; to change a page, re-run `tools/newpage.py` with the full
  source or make exact in-place edits.
- KaTeX: never a bare `$` in prose ("USD 5", "5 dollars"); never a page-level variable named `self`, `exports`, `module` or `define`.
- Tests are gentle: the tools run one Chrome at a time under `nice -n 19`; never run several test commands at the same time.
- No temporary files left in `topics/`. Don't run git unless your task says so.

## Report

Per slug: built or not, what the lab shows, which claims you measured (with the numbers), sources used, screenshots checked
(light/dark), flow steps, glossary terms added, and anything you could not solve.

## Notes for the Car Atlas

- Realistic numbers: car mass 1,000–2,500 kg, engine 50–300 kW, idle about 700–900 rpm, redline 6,000–7,500 rpm (petrol),
  tyre–road friction about 0.7–1.0 dry and 0.1–0.3 on ice; take typical values from the Bosch Automotive Handbook or equivalent.
- Units: SI first (N·m, kW, km/h, bar), with hp, lb·ft, mph and psi in brackets.
- Animated mechanisms (valves, pistons, gears) must be kinematically right: crank–slider motion, gear ratios that match the readouts.
- Maintenance steps only for owner-level jobs (checking oil, tyre pressure, changing a wheel, a 12 V battery); everything beyond is
  explained, with what to ask the mechanic.

