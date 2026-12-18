# Design brief

Written by design-research from `references/`. Every choice cites a reference. Tentative until the
owner approves it in `specs/decisions.md`.

**Status:** v1, 2026-12-18. Source: ref-01 (look, "exactly like this"), December résumé (all content).

## Direction in one paragraph
A faithful early-2000s desktop OS experience, as in ref-01: a login screen, then a desktop where every
portfolio section is an Explorer-style window you can open, drag, minimise, maximise and close, with a
taskbar and Start menu. Same structure, palette, type, interactions and original XP artwork as ref-01 (Bliss wallpaper,
Windows logo and flag, start button, system icons: references/xp-assets/, owner decision 2026-12-18);
our own code. ref-01's personal files (photo, hobbies, résumé preview) are never used.

## Pages and sections
One page (`/`); each section is a window, reachable by hash (`/#projects`) like ref-01.
- **Login** (ref-01 live-1): the Windows XP logo (xp-assets/startup.png) left of the divider; user tile with avatar, name, "Software Engineer • FIU". Bottom bar:
  "Turn off computer" (Tentative: shows a friendly "It is now safe to close this tab" screen) and help text.
- **Desktop** (live-2): Bliss wallpaper (xp-assets/bliss.jpg); icons About, Projects, Experience, Skills, Contact, Resume,
  GitHub, LinkedIn. **Hobbies left out**: the résumé has no hobbies (inbox).
- **About** window open on arrival (live-2): avatar, name, italic subtitle, 2 paragraphs built only from
  résumé facts, 3 buttons, "Current information" group (Education, Role, Certification).
- **My Projects** (live-3): rows for the résumé's 3 projects; task pane shows the selected project's
  details with one highlighted metric from the résumé.
- **Experience** (live-4): Software Engineer (Dakota Matting), Tech Fellow (CodePath), Peer Mentor
  (FIU Tech Internships), BUILD Committee (INIT), with résumé bullets.
- **Skills, Control Panel** (live-5): résumé skills grouped as chips.
- **Contact, Address Book** (live-6): email, LinkedIn, GitHub from the résumé.
- **Resume** (ref-01 Resume window): the PDF in a window with a Download link.
- **Taskbar and Start menu** (live-7): as ref-01; Log Off returns to login.
- **Phone** (live-8): active window full-screen; menu, nav buttons and task pane hidden; stacked buttons.

## Typography
Tahoma 11px base (ref-01 styles.json: 458 of 480 text nodes), headings 17–24px; fallback Segoe UI,
Verdana, sans-serif. Trebuchet MS bold italic for the "start" label and login name (ref-01).

## Colour
ref-01 styles.json and screenshots: window face #ece9d8, title blue #0058ee→#3a93ff, task pane
#7ba2e7→#6375d6, link/heading blue #003399/#215dc6, panel boxes white with #c6d3f7 header fill,
pale selection #e3efff. **Dark theme** (our addition, the kit requires it): night sky and dark hill,
content panes dark grey with light text; window chrome stays XP blue (Tentative).

## Imagery
No photo yet: avatar is an initials tile ("ML") in the XP user-picture frame (inbox).
Icons: the original XP icons in references/xp-assets/ (see its README for which icon goes where).

## Motion
Login → desktop fade (ref-01), Start menu slide-up, windows open with a short scale-in.
All off under prefers-reduced-motion.

## Where references disagree / gaps
- Phone number on the résumé: **not shown** on the site by default (privacy). Inbox.
- The résumé PDF (with the phone number) is linked in the Resume window. Inbox.
- Location: the résumé has no home location; About shows FIU / Miami, FL only where the résumé says Miami (Tentative).

## Not doing
ref-01's text, photo, personal images or code; Hobbies (no content yet; owner will send).
