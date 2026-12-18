# Reference notes

Written by design-research. What each reference shows. Captures are in `captures/` (git-ignored).

## ref-01: emanuelnader.dev
Captured 2026-12-18: `captures/ref-01/desktop.png`, `mobile.png`, `styles.json`, and live views
`live-1.png` (login) … `live-8-mobile.png`.

**Concept:** the portfolio is a Windows XP–style desktop. Every section is an Explorer-style window.

**1. Login screen** (`live-1.png`)
- Full-screen blue (#5a7edc-ish), darker blue bands top and bottom; a thin light vertical divider just left of centre.
- Left of the divider: OS logo. Right: "To begin, click your user name", then a user tile: framed photo
  (white 2px border, rounded), name in large light text, subtitle "Software Engineer • UCSD".
- Bottom bar (dark blue, orange top line): red power button "Turn off computer" (left), small help text (right).
- Clicking the tile goes to the desktop.

**2. Desktop** (`live-2-desktop.png`, `live-7-start.png`)
- Wallpaper: blue sky with clouds over a green rolling hill (a famous stock photo; **we don't copy it**: we draw our own).
- Desktop icons (48px glyph, white label with text shadow), loosely scattered in a left-hand grid:
  About, Projects, Experience, Skills, Contact, Hobbies, Resume, GitHub, LinkedIn. Double-click opens.
- About window is open on arrival.

**3. Window chrome** (all `live-*` shots)
- Title bar: bright blue gradient (#0058ee → #3a93ff → #0050d8), rounded top corners, white bold title with
  shadow, 16px icon left; minimise, maximise (blue squares), close (red-orange square, white X) right.
  Inactive windows: paler blue title bar.
- Menu bar on beige (#ece9d8): File Edit View (Favorites Tools) Help.
- Toolbar: Back / Forward (green circle arrows, greyed), Up (folder), then "Address" field with path
  `C:\Users\<Name>\<Section>` (and a green "Go" on Projects).
- Body: left task pane (blue gradient #7ba2e7 → #6375d6) with white rounded boxes, bold blue header
  ("Quick Links", "Current", "Project Details", "Actions", "File and Folder Tasks", "See Also",
  "Contact Tasks") and small blue links; right content pane white with a classic grey scrollbar.
- Status bar (beige): "About <Name> • Updated September 2026", "9 objects", "3 positions", "43 skills", "4 contact methods".
- Font: Tahoma 11px nearly everywhere; headings 17–24px.

**4. Section windows**
- **About** (`live-2-desktop.png`): photo, name 24px, italic grey subtitle, 2 short paragraphs, three
  buttons (primary blue "Explore Projects", beige "View Résumé", "Contact"), then a group box
  "Current information" with Location / Education / Role rows. Task pane: Quick Links + "Current" box.
- **My Projects** (`live-3-projects.png`): list of rows: folder icon, bold 17px name, one-line summary,
  "Tech • Tech • Tech" grey line, "Open" link right; selected row has blue border and pale blue fill.
  Task pane: "Project Details" (big folder, name, highlighted metric in blue, summary, role) + "Actions".
- **Experience** (`live-4-experience.png`): rows with briefcase icon, bold role, company, dates and
  place right-aligned, bullet list. Task pane: "File and Folder Tasks" (View résumé, Download PDF, Contact me).
- **Skills — Control Panel** (`live-5-skills.png`): category headings (bold blue, dotted rule) with
  beige "chip" buttons per skill.
- **Contact — Address Book** (`live-6-contact.png`): group box "Internet" with label/value rows
  (bold blue links), note box below. Task pane: Send Email, Copy Email, Open LinkedIn, Open GitHub…
- **Resume**: a window that shows the PDF.

**5. Taskbar and Start menu** (`live-7-start.png`)
- Taskbar: blue gradient bar, green "start" button (rounded right end, italic bold white "start");
  a button per open window (active one darker/pressed); tray at right (light blue, volume, network, clock).
- Start menu: blue header with photo and name; left white column (pinned sections), right pale blue
  column (My Computer, My Documents…), blue footer with "Log Off" and "Turn Off Computer". Log Off returns to the login screen.

**6. Phone** (`live-8-mobile.png`)
- After login, the active window fills the screen above the taskbar. Menu bar, Back/Forward and the
  task pane are hidden; Address bar stays. About buttons become full-width stacked. Taskbar keeps start,
  small window buttons, tray.

**Use / don't use** (owner decision 2026-12-18): use the original XP artwork ref-01 uses (wallpaper,
Windows logo and flag, start button, system icons; saved in `xp-assets/`). Don't use the ref-01
owner's photo, text, personal images or code.
