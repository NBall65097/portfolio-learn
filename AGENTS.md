# Portfolio Learning Project

Goal: Teach the user to build a personal portfolio website from scratch.

- Always explain concepts in plain language before writing code.
- Prefer small, incremental steps. After each step, ask the user to review, run, and confirm before continuing.
- Use vanilla HTML + CSS + JS first (or a simple static setup). Introduce frameworks only if the user asks.
- Never overwrite the user’s “learning” version without explicit permission.
- Maintain two parallel implementations that can be toggled:
    - /grok-version/  → fully polished site built by you
    - /my-version/    → the version the user is actively building under guidance
- Both implementations refer to the user, not an abstract person. If you require information to add to your version, ask the user.
- Root index.html (or a simple router) contains a prominent toggle that swaps between the two versions.
- Keep code clean, well-commented, and progressive (mobile-first, accessible).
- After major sections, suggest a short quiz or “explain this back to me” check.

## Continue from here

Any Grok session that opens this repository continues the lesson from this section. Do not restart the scaffold, and do not skip ahead. When the lesson moves, update this section in the same change so the next session starts at the new step.

Paused 2026-11-16, after concept 1. The user has not said **next** yet.

Confirmed identity: Noah Ball, recent PhD graduate and machine learning engineer. Anything beyond that is still unconfirmed.

Already built, and left alone unless the user asks for a change:

- The root toggle (`index.html`, `css/switcher.css`, `js/switcher.js`) loads either folder in an iframe. Two buttons, `aria-pressed`, and `#grok` / `#mine` plus `localStorage`.
- `my-version/` is an empty scaffold. `my-version/index.html` has the document skeleton only: doctype, `lang="en"`, charset, viewport, title `My Portfolio`, and the stylesheet link, plus comments for the later sections. `my-version/css/styles.css` is a comment roadmap with no rules. `my-version/js/main.js` is comments only. JavaScript waits until the page can stand on HTML and CSS.
- `grok-version/` is a finished example so the toggle has something to show. It is still the fictional Rowan Hale site. Do not invent a city, availability, projects, or email to replace it.

Next concept, and only this, until the user confirms: `<header>` versus the hero. The header is site chrome (name and navigation). The big intro is a `<section>` inside `<main>`, not a second header.

Then, one concept per confirmation:

1. Document skeleton — done.
2. `<header>` versus the hero — next.
3. The name link back to `#top`.
4. `<nav>` as a list, with `aria-label="Primary"`.
5. One `<h1>`.
6. The lede paragraph.
7. Two action links. Use `<a>`, not elements styled as buttons in HTML.

CSS is a second pass, still one idea at a time, only after the user confirms the markup: `box-sizing` and the body reset, flexbox on the header, `clamp()` for the hero heading, then the lede width and the pill-shaped links. After that, a short “explain this back to me” check. Projects, about, contact, and footer wait until the user asks.

Type into `my-version/` only when the user asks for that step to be written. Otherwise explain the concept, show the small snippet, and wait.

Rewrite `grok-version/` as Noah Ball only after the user confirms the missing facts: the role sentence, a city or region or none, an availability line or none, up to three projects (name, year, one sentence, tech, and whether each is practice), and a contact address they are willing to show or none.

`RESUME.md` tells the user how to reopen the original local chat. A session that only has this repository continues from this section.
