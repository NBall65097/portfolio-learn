# Resume this lesson

This file is a bookmark for the original chat on this computer. A Grok session that only has the repository follows the “Continue from here” section of `AGENTS.md`. That section is the source of truth, and it should be updated whenever the lesson advances.

## Restore the same conversation

From this folder, in a terminal:

```
grok --resume 01a1ac4c-7e3d-7d51-bba5-12a029c26763
```

Or open Grok here and run:

```
/resume 01a1ac4c-7e3d-7d51-bba5-12a029c26763
```

`Ctrl+R` opens the same picker. The welcome screen also lists recent sessions for this folder.

Before you quit, you can give the session a name you will recognize:

```
/rename Portfolio hero lesson
```

After that, `grok --resume "Portfolio hero lesson"` finds it. A manual rename is not overwritten by the automatic title.

`/rewind` only shortens the conversation. It does not put files back.

## Where the lesson stopped

Date of the pause: 2026-11-16.

Concept 1 is done and waiting on you. Say **next** to continue. Do not skip ahead.

1. Document skeleton — explained. Tags already in `my-version/index.html`: doctype, `lang`, charset, viewport, title, stylesheet link.
2. `<header>` versus the hero — next.
3. Name link back to `#top`.
4. `<nav>` as a list, and `aria-label="Primary"`.
5. One `<h1>`.
6. The lede paragraph.
7. Two action links (`<a>`, not fake buttons).

CSS comes after the markup, one idea at a time: `box-sizing` and the body reset, flexbox on the header, `clamp()` on the hero heading, then the lede and the pill-shaped links. Then a short explain-it-back check. Projects, about, contact, and footer wait until you ask.

## Files

- `index.html`, `css/switcher.css`, `js/switcher.js` — the version toggle. Leave these alone.
- `my-version/` — empty scaffold. Header, hero, and their CSS were cleared on purpose. `js/main.js` stays comments only.
- `grok-version/` — still the fictional Rowan Hale site, so the toggle opens a finished page.

## Still needed before rewriting the polished site

Do not invent these. Noah Ball, recent PhD, machine learning engineer, is the only confirmed identity.

- Name, if it is not Noah Ball
- One or two sentences for the role
- City or region, or none
- Availability line, or none
- Up to three projects: name, year, one sentence, tech, and whether each is practice
- A contact address you are willing to show, or none
