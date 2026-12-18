// Desktop behaviour (ref-01): login, windows (open, focus, drag, minimise, maximise, close),
// taskbar buttons, Start menu, hash links (#projects), theme, clock.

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
  if (paneOpen) paneOpen.dataset.openProject = id;
}
function toggleProject(id: string) {
  selectProject(id);
  const more = $(`#project-more-${id}`);
  const btn = $(`.project-open[data-open-project="${id}"]`);
  if (!more || !btn) return;
  more.hidden = !more.hidden;
  btn.setAttribute("aria-expanded", String(!more.hidden));
  btn.firstChild!.textContent = more.hidden ? "Open" : "Close";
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
  $$(".xp-window").forEach(enableDrag);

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
  }

  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    const el = t.closest<HTMLElement>(
      "[data-open], [data-action], [data-taskbar], [data-select], [data-open-project], [data-copy], [data-icon]",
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
    if (el.dataset.select) selectProject(el.dataset.select);
    if (el.dataset.openProject) toggleProject(el.dataset.openProject);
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
    if (action === "shutdown") shutDown();
    if (action === "power-on") location.reload();
  });

  document.addEventListener("dblclick", (e) => {
    const icon = (e.target as HTMLElement).closest<HTMLElement>("[data-icon]");
    if (icon) openWindow(icon.dataset.icon!, false);
  });

  $("#login-user")?.addEventListener("click", (e) => logIn(hash, e.detail === 0));
  startBtn().addEventListener("click", () => setStart(startMenu().classList.contains("hidden")));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !startMenu().classList.contains("hidden")) {
      setStart(false);
      startBtn().focus();
    }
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
