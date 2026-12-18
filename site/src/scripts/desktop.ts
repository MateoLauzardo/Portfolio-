// Desktop behaviour (ref-01): login, windows (open, focus, drag, minimise, maximise, close),
// taskbar buttons, Start menu, hash links (#projects), theme, clock.
import { asset } from "../lib/url";

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T & HTMLElement>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & HTMLElement>(sel));

const SMALL = matchMedia("(max-width: 700px)");
let zTop = 20;

const win = (id: string) => $(`#win-${id}`);
const windowIds = () => $$<HTMLElement>(".xp-window").map((w) => w.dataset.window!);

// ---------- windows ----------
function focusWindow(id: string) {
  const w = win(id);
  if (!w) return;
  $$(".xp-window.active").forEach((x) => x !== w && x.classList.remove("active"));
  w.classList.add("active");
  w.style.zIndex = String(++zTop);
  history.replaceState(null, "", `#${id}`);
  syncTaskbar();
}

// What opened each window, so focus can go back there when it closes.
const openers = new Map<string, HTMLElement>();
const focusInto = (w: HTMLElement) => $<HTMLElement>(".win-content", w)?.focus({ preventScroll: true });

function openWindow(id: string, moveFocus = true) {
  const w = win(id);
  if (!w) return;
  const from = document.activeElement as HTMLElement | null;
  if (from && from !== document.body && !w.contains(from)) openers.set(id, from);
  w.classList.remove("hidden");
  w.dataset.open = "true";
  delete w.dataset.minimized;
  focusWindow(id);
  if (moveFocus) focusInto(w);
}

function topOpenWindow(except?: string) {
  return $$(".xp-window:not(.hidden)")
    .filter((w) => w.dataset.window !== except)
    .sort((a, b) => Number(b.style.zIndex || 0) - Number(a.style.zIndex || 0))[0];
}

function hideWindow(id: string, minimize: boolean, moveFocus = true) {
  const w = win(id);
  if (!w) return;
  const hadFocus = w.contains(document.activeElement);
  w.classList.add("hidden");
  w.classList.remove("active");
  if (minimize) w.dataset.minimized = "true";
  else {
    delete w.dataset.open;
    delete w.dataset.minimized;
    w.classList.remove("maximized");
  }
  const next = topOpenWindow(id);
  if (next) focusWindow(next.dataset.window!);
  else {
    history.replaceState(null, "", location.pathname + location.search);
    syncTaskbar();
  }
  // Focus was inside the window that just went away: move it somewhere sensible.
  if (moveFocus && (hadFocus || document.activeElement === document.body)) {
    const opener = openers.get(id);
    if (next) focusInto(next);
    else if (opener?.isConnected && opener.offsetParent !== null) opener.focus();
    else {
      const tb = $<HTMLElement>(`[data-taskbar="${id}"]`);
      if (tb) tb.focus();
      else startBtn().focus();
    }
  }
}

function toggleMaximize(id: string) {
  const w = win(id);
  if (!w) return;
  const max = w.classList.toggle("maximized");
  $(".win-max", w)?.setAttribute("aria-label", `${max ? "Restore" : "Maximize"} ${w.dataset.label}`);
  focusWindow(id);
}

// ---------- taskbar ----------
function syncTaskbar() {
  const list = $("#taskbar-windows");
  if (!list) return;
  const open = windowIds().filter((id) => win(id)?.dataset.open === "true");
  // Keep keyboard focus on the same taskbar button across the rebuild.
  const focusedId = (document.activeElement as HTMLElement | null)?.dataset?.taskbar;
  list.replaceChildren(
    ...open.map((id) => {
      const w = win(id)!;
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "taskbar-btn";
      b.dataset.taskbar = id;
      const active = w.classList.contains("active") && !w.classList.contains("hidden");
      b.setAttribute("aria-pressed", String(active));
      b.setAttribute("aria-label", w.dataset.label!);
      const icon = $(".xp-icon, svg", $(".win-titlebar", w)!)?.cloneNode(true);
      if (icon) b.append(icon);
      const span = document.createElement("span");
      span.textContent = w.dataset.label!;
      b.append(span);
      li.append(b);
      return li;
    }),
  );
  if (focusedId) $<HTMLElement>(`[data-taskbar="${focusedId}"]`, list)?.focus();
}

// ---------- start menu ----------
const startMenu = () => $("#start-menu")!;
const startBtn = () => $("#start-btn")!;
function setStart(open: boolean) {
  startMenu().classList.toggle("hidden", !open);
  startBtn().setAttribute("aria-expanded", String(open));
  if (open) $<HTMLElement>(".sm-item", startMenu())?.focus();
}

// ---------- login / logoff / shutdown ----------
// While the login or shutdown screen shows, the desktop and taskbar can't be reached.
function setDesktopInert(inert: boolean) {
  $$("#desktop, .taskbar, #start-menu").forEach((el) => el.toggleAttribute("inert", inert));
}
// Focus moves into a window only when it was opened from the keyboard (T1 review note 9):
// a mouse or touch open leaves focus where it was, so no focus ring is drawn around the content.
function logIn(initial: string | undefined, keyboard: boolean) {
  const login = $("#login")!;
  login.classList.add("leaving");
  setTimeout(() => login.classList.add("hidden"), 400);
  sessionStorage.setItem("loggedIn", "1");
  setDesktopInert(false);
  // The login click is the user gesture browsers need for audio. Skip it if the chime just played on power-on.
  const chime = sounds.startup;
  const chimePlaying = !!chime && !chime.paused && !chime.ended;
  if (!startupPlayed && !chimePlaying) playSound("startup");
  startupPlayed = false;
  openWindow(initial && win(initial) ? initial : "about", keyboard);
}
function logOff() {
  setStart(false);
  windowIds().forEach((id) => hideWindow(id, false));
  sessionStorage.removeItem("loggedIn");
  const login = $("#login")!;
  login.classList.remove("hidden", "leaving");
  setDesktopInert(true);
  $("#login-user")?.focus();
}
function shutDown() {
  setStart(false);
  $("#shutdown")!.classList.remove("hidden");
  $("#login")!.setAttribute("inert", "");
  setDesktopInert(true);
  $<HTMLButtonElement>("[data-action='power-on']")?.focus();
}

// ---------- theme ----------
function setThemeLabel() {
  const dark = document.documentElement.dataset.theme === "dark";
  $$("[data-theme-label]").forEach((el) => (el.textContent = dark ? "Light theme" : "Dark theme"));
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  setThemeLabel();
}

// ---------- projects ----------
function selectProject(id: string) {
  $$(".project-row").forEach((r) =>
    r.dataset.project === id ? r.setAttribute("aria-current", "true") : r.removeAttribute("aria-current"),
  );
  $$(".project-detail").forEach((d) => (d.hidden = d.dataset.detail !== id));
  const paneOpen = $("#pane-open-project");
  if (paneOpen) paneOpen.dataset.exploreOpen = id;
}

// ---------- explorer views (Projects, Hobbies): folder list <-> one item, Back / Previous / Next ----------
// Markup: [data-explore-list] holds [data-explore-item=id]; [data-explore-detail=id data-title] per item;
// optional [data-explore-preview=id] in the task pane; toolbar [data-nav]; [data-address] and [data-status].
const explorerWin = (el: Element) => el.closest<HTMLElement>(".xp-window")!;
const detailIds = (w: HTMLElement) => $$("[data-explore-detail]", w).map((d) => d.dataset.exploreDetail!);
const openDetailId = (w: HTMLElement) => $("[data-explore-detail]:not([hidden])", w)?.dataset.exploreDetail;

function exploreSelect(w: HTMLElement, id: string) {
  $$("[data-explore-item]", w).forEach((b) => {
    if (b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", String(b.dataset.exploreItem === id));
  });
  $$("[data-explore-preview]", w).forEach((p) => (p.hidden = p.dataset.explorePreview !== id));
  if (w.dataset.window === "projects") selectProject(id);
}

function setNav(w: HTMLElement, name: string, opts: { disabled?: boolean; hidden?: boolean }) {
  const b = $<HTMLButtonElement>(`[data-nav="${name}"]`, w);
  if (!b) return;
  if (opts.disabled !== undefined) b.disabled = opts.disabled;
  if (opts.hidden !== undefined) b.hidden = opts.hidden;
}

function exploreOpen(w: HTMLElement, id: string, moveFocus: boolean) {
  const ids = detailIds(w);
  const detail = $(`[data-explore-detail="${id}"]`, w);
  if (!detail) return;
  exploreSelect(w, id);
  $("[data-explore-list]", w)!.hidden = true;
  $$("[data-explore-detail]", w).forEach((d) => (d.hidden = d !== detail));
  const title = detail.dataset.title!;
  const addr = $("[data-address]", w);
  if (addr) addr.textContent = `${addr.dataset.base}\\${title}`;
  const status = $("[data-status]", w);
  if (status) status.textContent = `${ids.indexOf(id) + 1} of ${ids.length} • ${title}`;
  setNav(w, "back", { disabled: false });
  setNav(w, "up", { disabled: false });
  setNav(w, "prev", { hidden: ids.length < 2 });
  setNav(w, "next", { hidden: ids.length < 2 });
  const content = $(".win-content", w);
  if (content) content.scrollTop = 0;
  if (moveFocus) content?.focus({ preventScroll: true });
}

function exploreClose(w: HTMLElement, moveFocus: boolean) {
  const id = openDetailId(w);
  if (!id) return;
  $$("[data-explore-detail]", w).forEach((d) => (d.hidden = true));
  $("[data-explore-list]", w)!.hidden = false;
  const addr = $("[data-address]", w);
  if (addr) addr.textContent = addr.dataset.base!;
  const status = $("[data-status]", w);
  if (status) status.textContent = status.dataset.base!;
  setNav(w, "back", { disabled: true });
  setNav(w, "up", { disabled: true });
  setNav(w, "prev", { hidden: true });
  setNav(w, "next", { hidden: true });
  // Keyboard users go back to the item they came from.
  if (moveFocus) $(`[data-explore-item="${id}"]`, w)?.focus();
}

function exploreStep(w: HTMLElement, step: number, moveFocus: boolean) {
  const id = openDetailId(w);
  if (!id) return;
  const ids = detailIds(w);
  exploreOpen(w, ids[(ids.indexOf(id) + step + ids.length) % ids.length]!, moveFocus);
}

// ---------- sounds (ref-01: XP startup chime on log on, shutdown chime on turn off / restart) ----------
const sounds: Record<string, HTMLAudioElement> = {};
const muted = () => localStorage.getItem("muted") === "1";
function playSound(name: "startup" | "shutdown"): HTMLAudioElement | undefined {
  if (muted()) return undefined;
  const a = (sounds[name] ??= new Audio(asset(`xp/sounds/xp-${name}.mp3`)));
  a.currentTime = 0;
  a.play().catch(() => {}); // browsers may block audio without a user gesture
  return a;
}
function syncMute() {
  const b = $("[data-action='mute']");
  b?.setAttribute("aria-pressed", String(muted()));
  b?.setAttribute("aria-label", muted() ? "Unmute sounds" : "Mute sounds");
  b?.classList.toggle("is-muted", muted());
}
function toggleMute() {
  localStorage.setItem("muted", muted() ? "0" : "1");
  syncMute();
}

// ---------- dialogs: Turn off computer, Stand By, Run ----------
let dialogReturn: HTMLElement | null = null;
const loginShowing = () => !$("#login")!.classList.contains("hidden");
function openDialog(id: "shutdown-dialog" | "run-dialog") {
  setStart(false);
  dialogReturn = document.activeElement as HTMLElement | null;
  $(`#${id}`)!.classList.remove("hidden");
  setDesktopInert(true);
  $("#login")!.toggleAttribute("inert", true);
  if (id === "shutdown-dialog") {
    document.body.classList.add("dimmed");
    $<HTMLElement>("[data-action='turnoff']")?.focus();
  } else {
    const input = $<HTMLInputElement>("#run-input")!;
    input.value = "";
    $("#run-error")!.textContent = "";
    input.focus();
  }
}
function closeDialogs(restoreFocus = true) {
  $$("#shutdown-dialog, #run-dialog").forEach((d) => d.classList.add("hidden"));
  document.body.classList.remove("dimmed");
  $("#login")!.toggleAttribute("inert", false);
  setDesktopInert(loginShowing());
  if (restoreFocus) {
    if (dialogReturn?.isConnected && dialogReturn.offsetParent !== null) dialogReturn.focus();
    else if (loginShowing()) $("#login-user")?.focus();
    else startBtn().focus();
  }
}
function standBy() {
  closeDialogs(false);
  const s = $<HTMLButtonElement>("#standby")!;
  s.classList.remove("hidden");
  s.focus();
}
function wake() {
  $("#standby")!.classList.add("hidden");
  if (loginShowing()) $("#login-user")?.focus();
  else startBtn().focus();
}
function turnOff() {
  closeDialogs(false);
  playSound("shutdown");
  shutDown();
}
// Turning back on (Turn on button, end of Restart): back to the login screen with the XP startup chime,
// without reloading the page, so the click still counts as the gesture browsers need for audio.
let startupPlayed = false;
function powerOn() {
  const s = $("#shutdown")!;
  s.classList.add("hidden");
  $("[data-shutdown-msg]", s)!.textContent = "It is now safe to close this tab.";
  $("[data-shutdown-actions]", s)!.hidden = false;
  $("#login")!.toggleAttribute("inert", false);
  logOff();
  startupPlayed = !!playSound("startup");
}
function restart() {
  closeDialogs(false);
  const a = playSound("shutdown");
  shutDown();
  $("[data-shutdown-msg]")!.textContent = "Windows is restarting…";
  $("[data-shutdown-actions]")!.hidden = true;
  let done = false;
  const boot = () => { if (!done) { done = true; powerOn(); } };
  if (a) a.addEventListener("ended", boot, { once: true });
  setTimeout(boot, a ? 4500 : 800);
}

// Run: window names and a few aliases, like ref-01.
const RUN: Record<string, string> = {
  about: "about", "about me": "about", "my computer": "about",
  projects: "projects", "my projects": "projects",
  experience: "experience", "my documents": "experience",
  skills: "skills", "control panel": "skills",
  contact: "contact", email: "contact", mail: "contact",
  hobbies: "hobbies", "my pictures": "hobbies", pictures: "hobbies",
  resume: "resume", "résumé": "resume", cv: "resume",
};
function runCommand(raw: string) {
  const q = raw.trim().toLowerCase();
  if (!q) return;
  const links: Record<string, string> = {
    github: $<HTMLAnchorElement>(".desktop-icon[href*='github']")?.href ?? "",
    linkedin: $<HTMLAnchorElement>(".desktop-icon[href*='linkedin']")?.href ?? "",
  };
  const link = Object.keys(links).find((k) => q.includes(k));
  if (link) {
    closeDialogs(false);
    window.open(links[link], "_blank", "noopener");
    return;
  }
  const key = RUN[q] ? q : Object.keys(RUN).find((k) => k.startsWith(q) || q.includes(k));
  if (!key) {
    $("#run-error")!.textContent = `Windows cannot find '${raw.trim()}'. Try about, projects, hobbies or resume.`;
    return;
  }
  closeDialogs(false);
  openWindow(RUN[key]!, true);
}

// ---------- resizing (status bar grip) ----------
function enableResize(w: HTMLElement) {
  const grip = $("[data-resize]", w);
  if (!grip) return;
  grip.addEventListener("pointerdown", (e) => {
    if (SMALL.matches || w.classList.contains("maximized")) return;
    e.preventDefault();
    focusWindow(w.dataset.window!);
    const rect = w.getBoundingClientRect();
    const startX = e.clientX, startY = e.clientY;
    grip.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const width = Math.min(Math.max(rect.width + ev.clientX - startX, 320), innerWidth - rect.left - 4);
      const height = Math.min(Math.max(rect.height + ev.clientY - startY, 240), innerHeight - rect.top - 44);
      w.style.setProperty("--w", `${width}px`);
      w.style.setProperty("--h", `${height}px`);
    };
    const up = () => {
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
  });
}

// ---------- dragging ----------
function enableDrag(w: HTMLElement) {
  const bar = $(".win-titlebar", w)!;
  bar.addEventListener("pointerdown", (e) => {
    if (SMALL.matches || w.classList.contains("maximized")) return;
    if ((e.target as Element).closest("button")) return;
    focusWindow(w.dataset.window!);
    const startX = e.clientX, startY = e.clientY;
    const rect = w.getBoundingClientRect();
    bar.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const maxX = innerWidth - 80, maxY = innerHeight - 80;
      const x = Math.min(Math.max(rect.left + ev.clientX - startX, -rect.width + 120), maxX);
      const y = Math.min(Math.max(rect.top + ev.clientY - startY, 0), maxY);
      w.style.setProperty("--x", `${x}px`);
      w.style.setProperty("--y", `${y}px`);
    };
    const up = () => {
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", up);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", up);
  });
  bar.addEventListener("dblclick", (e) => {
    if (!(e.target as Element).closest("button") && !SMALL.matches) toggleMaximize(w.dataset.window!);
  });
}

// ---------- clock ----------
function tick() {
  const el = $("#clock");
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  el.setAttribute("datetime", now.toISOString());
}

// ---------- wiring ----------
export function initDesktop() {
  // Windows rendered "open" by the server count as open.
  $$(".xp-window.active").forEach((w) => (w.dataset.open = "true"));
  $$(".xp-window").forEach((w) => { enableDrag(w); enableResize(w); });
  syncMute();

  const params = new URLSearchParams(location.search);
  const hash = location.hash.slice(1);
  // ?login=0 skips the login screen (used by scripts/shoot.mjs); a session that already logged in skips it too.
  if (params.get("login") === "0" || sessionStorage.getItem("loggedIn")) {
    $("#login")!.classList.add("hidden");
    if (hash && win(hash)) openWindow(hash, false);
    else syncTaskbar();
  } else {
    // Until login, the desktop isn't reachable by keyboard or screen reader.
    setDesktopInert(true);
    $("#login-user")?.focus();
    // "Turning on": try the XP startup chime now. Most browsers block audio until the first click;
    // then it plays on the login click instead (logIn), never twice.
    if (!muted()) {
      const a = (sounds.startup ??= new Audio(asset("xp/sounds/xp-startup.mp3")));
      a.play().then(() => { startupPlayed = true; }, () => {});
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    const el = t.closest<HTMLElement>(
      "[data-open], [data-action], [data-taskbar], [data-explore-item], [data-explore-open], [data-nav], [data-copy], [data-icon]",
    );

    // Close the Start menu on any click outside it.
    if (!t.closest("#start-menu") && !t.closest("#start-btn")) setStart(false);

    // Clicking inside a window focuses it.
    const w = t.closest<HTMLElement>(".xp-window");
    if (w && !w.classList.contains("active")) focusWindow(w.dataset.window!);

    if (!el) return;
    if (el.dataset.icon) {
      // Desktop icons: select on click, open on double-click; keyboard (detail 0) and touch open at once.
      const pe = e as PointerEvent;
      $$(".desktop-icon[aria-pressed]").forEach((i) => i.setAttribute("aria-pressed", String(i === el)));
      if (e.detail === 0 || pe.pointerType === "touch" || SMALL.matches) openWindow(el.dataset.icon, e.detail === 0);
      return;
    }
    if (el.dataset.open) { setStart(false); openWindow(el.dataset.open, e.detail === 0); }
    // Explorer views: click selects; keyboard, touch and small screens open at once; double-click opens.
    if (el.dataset.exploreItem) {
      const pe = e as PointerEvent;
      const w = explorerWin(el);
      exploreSelect(w, el.dataset.exploreItem);
      if (e.detail === 0 || pe.pointerType === "touch" || SMALL.matches) exploreOpen(w, el.dataset.exploreItem, e.detail === 0);
    }
    if (el.dataset.exploreOpen) exploreOpen(explorerWin(el), el.dataset.exploreOpen, e.detail === 0);
    if (el.dataset.nav) {
      const w = explorerWin(el);
      // Back / Up disable themselves once closed, so focus always moves to the item (T3 review note 1).
      if (el.dataset.nav === "back" || el.dataset.nav === "up") exploreClose(w, true);
      if (el.dataset.nav === "prev") exploreStep(w, -1, false);
      if (el.dataset.nav === "next") exploreStep(w, 1, false);
    }
    if (el.dataset.copy) {
      const status = $("[data-status]", el.closest(".xp-window")!);
      const say = (msg: string) => { if (status) status.textContent = msg; };
      const text = el.dataset.copy;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => say("Email copied to clipboard"),
          () => say(`Couldn't copy. The email is ${text}`),
        );
      } else say(`Couldn't copy. The email is ${text}`);
    }
    if (el.dataset.taskbar) {
      const id = el.dataset.taskbar;
      const tw = win(id)!;
      // From the taskbar, focus stays on the taskbar button.
      if (tw.classList.contains("active") && !tw.classList.contains("hidden")) hideWindow(id, true, false);
      else openWindow(id, false);
    }
    const action = el.dataset.action;
    const host = el.closest<HTMLElement>(".xp-window")?.dataset.window;
    if (action === "close" && host) hideWindow(host, false);
    if (action === "minimize" && host) hideWindow(host, true);
    if (action === "maximize" && host) toggleMaximize(host);
    if (action === "theme") toggleTheme();
    if (action === "logoff") logOff();
    if (action === "shutdown") openDialog("shutdown-dialog");
    if (action === "run") openDialog("run-dialog");
    if (action === "cancel-dialog") closeDialogs();
    if (action === "standby") standBy();
    if (action === "turnoff") turnOff();
    if (action === "restart") restart();
    if (action === "mute") toggleMute();
    if (action === "power-on") powerOn();
  });

  document.addEventListener("dblclick", (e) => {
    const t = e.target as HTMLElement;
    const icon = t.closest<HTMLElement>("[data-icon]");
    if (icon) openWindow(icon.dataset.icon!, false);
    const item = t.closest<HTMLElement>("[data-explore-item]");
    if (item) exploreOpen(explorerWin(item), item.dataset.exploreItem!, false);
  });

  $("#run-form")!.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand($<HTMLInputElement>("#run-input")!.value);
  });
  $("#standby")!.addEventListener("click", wake);
  // Clicking the dim area around a dialog cancels it, like pressing Cancel.
  $$(".xp-overlay").forEach((o) => o.addEventListener("click", (e) => { if (e.target === o) closeDialogs(); }));

  $("#login-user")?.addEventListener("click", (e) => logIn(hash, e.detail === 0));
  startBtn().addEventListener("click", () => setStart(startMenu().classList.contains("hidden")));

  document.addEventListener("keydown", (e) => {
    // Stand By: any key wakes the screen.
    if (!$("#standby")!.classList.contains("hidden")) { e.preventDefault(); wake(); return; }
    const dialogOpen = $$("#shutdown-dialog, #run-dialog").some((d) => !d.classList.contains("hidden"));
    if (e.key === "Escape" && dialogOpen) { closeDialogs(); return; }
    if (e.key === "Escape" && !startMenu().classList.contains("hidden")) {
      setStart(false);
      startBtn().focus();
      return;
    }
    // In an open project or photo: arrows step through items, Backspace goes back to the folder.
    const t = e.target as HTMLElement;
    if (dialogOpen || t.matches("input, textarea")) return;
    const w = t.closest<HTMLElement>(".xp-window");
    if (!w || !openDetailId(w)) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      exploreStep(w, e.key === "ArrowLeft" ? -1 : 1, t.matches(".win-content"));
      e.preventDefault();
    }
    if (e.key === "Backspace") { exploreClose(w, true); e.preventDefault(); }
  });
  // Arrow keys move through the Start menu items.
  startMenu().addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const items = $$<HTMLElement>("[role='menuitem']", startMenu());
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next = items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length];
    next?.focus();
    e.preventDefault();
  });

  addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (id && win(id) && $("#login")!.classList.contains("hidden")) openWindow(id, false);
  });

  setThemeLabel();
  tick();
  setInterval(tick, 30_000);
}
