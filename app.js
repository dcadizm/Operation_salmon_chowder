// Operation SALMON CHOWDER — shared state + helpers.
//
// Sync: Firebase Realtime Database REST + Server-Sent Events (no SDK needed).
// Shared state lives at /rooms/<room-code> in the database; every device with
// the room link reads/writes it and receives live updates. Writes are granular
// (one task / name / risk at a time) so simultaneous crew actions don't
// clobber each other. localStorage is only an offline cache + your own role.
// Without a databaseURL in firebase-config.js it falls back to local-only.
(function () {
  const D = window.OSC;
  const byId = Object.fromEntries(D.tasks.map(t => [t.id, t]));
  const FB = window.OSC_FIREBASE || {};
  const DB = FB.databaseURL ? FB.databaseURL.replace(/\/$/, "") : null;

  // ---- room: ?room=<code> in the link is the shared operation
  function sanitizeRoom(r) { return /^[a-z0-9][a-z0-9-]{3,39}$/.test(r || "") ? r : null; }
  let room = sanitizeRoom(new URLSearchParams(location.search).get("room"))
    || sanitizeRoom(localStorage.getItem("osc-room"));
  if (!room) {
    room = "chowder-" + Array.from(crypto.getRandomValues(new Uint8Array(6)),
      b => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
  }
  localStorage.setItem("osc-room", room);
  if (new URLSearchParams(location.search).get("room") !== room) {
    const u = new URL(location.href); u.searchParams.set("room", room);
    history.replaceState(null, "", u);
  }
  const CACHE_KEY = "osc-state-" + room;

  function blank() {
    return {
      startedAt: null, finishedAt: null,
      names: {},                        // role -> participant name (the claim)
      tasks: {},                        // id -> {status, startedAt, completedAt}
      support: {},                      // id -> {claimedBy, status, completedAt}
      bsi: null,                        // LOW | MEDIUM | HIGH
      risks: {},                        // id -> "open" | "mitigated" | "materialized"
      celeryIncidents: 0, leakingBowls: 0, satisfaction: null
    };
  }
  let state;
  try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(CACHE_KEY) || "{}")); }
  catch (e) { state = blank(); }
  state.myRole = localStorage.getItem("osc-myrole-" + room) || null; // per-device, never synced

  function sharedState() { const { myRole, ...rest } = state; return rest; }
  function cache() { localStorage.setItem(CACHE_KEY, JSON.stringify(sharedState())); }
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

  // ---- sync engine
  let syncStatus = DB ? "connecting" : "off";
  function setSync(st) {
    syncStatus = st;
    const el = document.getElementById("syncBadge");
    if (el) el.innerHTML = syncBadgeInner();
  }
  function syncBadgeInner() {
    return DB
      ? `${syncStatus === "live" ? "🟢 Live sync" : syncStatus === "error" ? "🔴 Sync error" : "🟡 Connecting…"} · room <strong>${room}</strong>`
      : `⚪ Local only (no sync configured)`;
  }
  let pendingRender = false;
  function roomUrl(path) {
    return DB + "/rooms/" + room + (path && path.length ? "/" + path.join("/") : "") + ".json";
  }
  function patch(path, value) {
    cache();
    if (!DB) return Promise.resolve();
    return fetch(roomUrl(path), {
      method: value == null ? "DELETE" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: value == null ? undefined : JSON.stringify(value)
    }).then(r => { if (!r.ok) throw new Error(r.status); setSync("live"); })
      .catch(() => { setSync("error"); toast("Sync failed — change kept on this device only. Check connection."); });
  }
  function putWhole() { return patch([], sharedState()); }

  function setNested(path, value) {
    if (!path.length) {
      const myRole = state.myRole;
      state = Object.assign(blank(), value || {}); state.myRole = myRole;
      window.OSCApp.state = state; return;
    }
    let obj = state;
    for (const k of path.slice(0, -1)) obj = obj[k] = obj[k] || {};
    if (value == null) delete obj[path[path.length - 1]];
    else obj[path[path.length - 1]] = value;
  }
  function applyRemote(type, payload) {
    if (!payload) return;
    const path = (payload.path || "/").split("/").filter(Boolean);
    if (type === "put") setNested(path, payload.data);
    else if (type === "patch" && payload.data) {
      for (const [k, v] of Object.entries(payload.data)) setNested([...path, k], v);
    } else return;
    cache();
    const ae = document.activeElement;
    if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) pendingRender = true;
    else render();
  }
  document.addEventListener("focusout", () => {
    if (pendingRender) { pendingRender = false; setTimeout(render, 50); }
  });

  if (DB) {
    const es = new EventSource(roomUrl([]));
    for (const type of ["put", "patch"]) {
      es.addEventListener(type, e => { setSync("live"); applyRemote(type, JSON.parse(e.data)); });
    }
    es.onerror = () => { if (syncStatus === "live") setSync("connecting"); };
    // Initialize an empty room so the crew link lands on a real operation.
    fetch(roomUrl([])).then(r => r.json()).then(v => { if (v == null) putWhole(); }).catch(() => {});
  }

  // ---- derived task status: pending / ready / in_progress / blocked / complete
  function raw(id) { return state.tasks[id] || {}; }
  function isComplete(id) { return raw(id).status === "complete"; }
  function statusOf(task) {
    const s = raw(task.id).status;
    if (s === "complete" || s === "in_progress" || s === "blocked") return s;
    return task.deps.every(isComplete) ? "ready" : "pending";
  }
  function blockers(task) { return task.deps.filter(d => !isComplete(d)).map(d => byId[d]); }
  const _earliest = {};
  function earliestStart(task) {
    if (_earliest[task.id] != null) return _earliest[task.id];
    _earliest[task.id] = task.deps.length
      ? Math.max(...task.deps.map(d => earliestStart(byId[d]) + byId[d].minutes)) : 0;
    return _earliest[task.id];
  }
  const STATUS_LABEL = { pending:"Pending", ready:"Ready", in_progress:"In progress", blocked:"Blocked", complete:"Complete" };

  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 4200);
  }

  const SPECIAL = { B02:"bacon", P04:"potatoes", D04:"bowls", I06:"integrated", F07:"approved", D07:"served", I08:"complete", F01:"tasting" };

  function setTask(id, status) {
    const before = new Set(D.tasks.filter(t => statusOf(t) === "ready").map(t => t.id));
    const rec = state.tasks[id] = raw(id);
    rec.status = status;
    if (status === "in_progress" && !rec.startedAt) rec.startedAt = Date.now();
    if (status === "complete") rec.completedAt = Date.now();
    if (status === "ready") { delete rec.startedAt; delete rec.completedAt; }
    patch(["tasks", id], rec);
    if (status === "blocked") toast(D.notifications.blocked);
    if (status === "complete") {
      if (SPECIAL[id]) toast(D.notifications[SPECIAL[id]]);
      const newly = D.tasks.filter(t => statusOf(t) === "ready" && !before.has(t.id));
      if (newly.length && !SPECIAL[id]) toast(D.notifications.unlocked + " (" + newly.map(t => t.id).join(", ") + ")");
      if (D.tasks.every(t => isComplete(t.id)) && !state.finishedAt) {
        state.finishedAt = Date.now(); patch(["finishedAt"], state.finishedAt);
        toast("MISSION ACCOMPLISHED — " + D.notifications.complete);
      }
    }
    render();
  }

  function fmtClock(ms) {
    if (ms == null || ms < 0) return "—";
    const s = Math.floor(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function elapsed() { return state.startedAt ? (state.finishedAt || Date.now()) - state.startedAt : null; }
  function progress() {
    const done = D.tasks.filter(t => isComplete(t.id)).length;
    return { done, total: D.tasks.length, pct: Math.round(100 * done / D.tasks.length) };
  }
  function currentPhase() {
    for (const p of D.phases) if (D.tasks.some(t => t.phase === p.n && !isComplete(t.id))) return p;
    return null;
  }
  function activeRoles() {
    return Object.keys(D.roles).filter(r =>
      D.tasks.some(t => t.owner === r && statusOf(t) === "in_progress") ||
      D.support.some(s => (state.support[s.id] || {}).claimedBy === r && (state.support[s.id] || {}).status === "in_progress"));
  }
  function roleChip(role) { return `<span class="chip" style="--c:${D.roles[role].color}">${role}</span>`; }
  function personLabel(role) { return state.names[role] ? `${esc(state.names[role])} (${role})` : role; }
  function shareLink() {
    const u = new URL("index.html", location.href); u.searchParams.set("room", room); return u.href;
  }
  function syncBadge() { return `<span class="small" id="syncBadge">${syncBadgeInner()}</span>`; }

  function taskCard(task, opts = {}) {
    const st = statusOf(task), rec = raw(task.id);
    const overdue = st === "in_progress" && rec.startedAt && (Date.now() - rec.startedAt) > task.minutes * 60000;
    const actual = rec.completedAt && rec.startedAt ? fmtClock(rec.completedAt - rec.startedAt) : null;
    const depLink = d => {
      const t = byId[d];
      return `<a class="dep-link ${isComplete(d) ? "dep-done" : "dep-wait"}" href="board.html?room=${room}#task-${d}" title="${esc(t.title)} — ${esc(personLabel(t.owner))}">${isComplete(d) ? "✓" : "⏳"} ${d} · ${t.owner}${state.names[t.owner] ? " (" + esc(state.names[t.owner]) + ")" : ""}</a>`;
    };
    const deps = task.deps.length
      ? `<div class="deps">Depends on: ${task.deps.map(depLink).join(" ")}</div>` : "";
    const blockedBy = st === "pending" ? `<div class="blockedby">⛔ Blocked by: ${blockers(task).map(b =>
        `<a class="dep-link dep-wait" href="board.html?room=${room}#task-${b.id}">${b.id} · ${esc(b.title)} — ${esc(personLabel(b.owner))}</a>`).join(" ")}</div>` : "";
    let actions = "";
    if (opts.actions !== false) {
      if (st === "ready") actions = `<button class="btn primary" data-act="start" data-id="${task.id}">Start</button>
                                     <button class="btn" data-act="complete" data-id="${task.id}">Mark complete</button>`;
      else if (st === "in_progress") actions = `<button class="btn primary" data-act="complete" data-id="${task.id}">Mark complete</button>
                                     <button class="btn" data-act="block" data-id="${task.id}">Blocked</button>`;
      else if (st === "blocked") actions = `<button class="btn primary" data-act="start" data-id="${task.id}">Unblock / resume</button>
                                     <button class="btn" data-act="complete" data-id="${task.id}">Mark complete</button>`;
      else if (st === "complete") actions = `<button class="btn ghost" data-act="reopen" data-id="${task.id}">Reopen</button>`;
    }
    return `<article class="task st-${st}" id="task-${task.id}">
      <div class="task-head">${roleChip(task.owner)}<strong>${task.id} · ${esc(task.title)}</strong>
        <span class="status st-${st}">${STATUS_LABEL[st]}</span></div>
      <p>${esc(task.instructions)}</p>
      <p class="done-crit">Done: ${esc(task.done)}</p>
      ${(() => { const det = (D.taskDetails || {})[task.id]; if (!det) return "";
        const ph = D.phases[task.phase - 1], es = earliestStart(task);
        return `<div class="detail">
          <div>🧺 <strong>Inputs:</strong> ${esc(det.inputs)}</div>
          <div>📐 <strong>Spec:</strong> ${esc(det.spec)}</div>
          <div>⏱ <strong>When:</strong> Phase ${task.phase} (${ph.window})${es === 0 ? " · start at kickoff" : ` · dependency chain puts it ~${es} min in (estimates)`} · est. ${task.minutes} min. ${esc(det.timing)}</div>
        </div>`; })()}
      <div class="meta">Phase ${task.phase} · est. ${task.minutes} min${actual ? ` · actual ${actual}` : ""}${st === "in_progress" && rec.startedAt ? ` · running <span class="tick" data-since="${rec.startedAt}">00:00</span>` : ""}${overdue ? ` · <span class="overdue">schedule variance</span>` : ""}</div>
      ${deps}${blockedBy}
      ${actions ? `<div class="actions">${actions}</div>` : ""}
    </article>`;
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const map = { start: "in_progress", complete: "complete", block: "blocked", reopen: "ready" };
    setTask(b.dataset.id, map[b.dataset.act]);
  });

  setInterval(() => {
    document.querySelectorAll(".tick[data-since]").forEach(el => el.textContent = fmtClock(Date.now() - +el.dataset.since));
    const c = document.getElementById("elapsed");
    if (c && state.startedAt && !state.finishedAt) c.textContent = fmtClock(elapsed());
  }, 1000);

  function nav(active) {
    const pages = [["index.html","Overview"],["my-tasks.html","My tasks"],["board.html","All tasks"],["risks.html","Risks"],["docs.html","Documentation"]];
    const q = "?room=" + room;
    return `<header><a class="brand" href="index.html${q}">🍲 OPERATION SALMON CHOWDER</a>
      <div class="tagline">Five people. One pot. Zero tolerance for unauthorized celery. ${syncBadge()}</div>
      <nav>${pages.map(([h,l]) => `<a href="${h}${q}" class="${h === active ? "on" : ""}">${l}</a>`).join("")}</nav></header>`;
  }
  function footer() {
    return `<footer>Agile Chowder Development · ${DB
      ? "Shared state syncs live via Firebase Realtime Database (room <strong>" + room + "</strong>). Anyone with the room link can view and update this operation."
      : "State is stored on this device only."}</footer>`;
  }

  let renderFn = () => {};
  function render() { renderFn(); }
  window.OSCApp = {
    D, byId, state, esc, statusOf, isComplete, blockers, STATUS_LABEL,
    toast, setTask, fmtClock, elapsed, progress, currentPhase, activeRoles,
    roleChip, personLabel, taskCard, nav, footer, render, patch, room, shareLink,
    get syncStatus() { return syncStatus; },
    setMyRole(role) {
      state.myRole = role;
      if (role) localStorage.setItem("osc-myrole-" + room, role);
      else localStorage.removeItem("osc-myrole-" + room);
    },
    onRender(fn) { renderFn = fn; fn(); },
    reset() {
      const myRole = state.myRole;
      state = blank(); state.myRole = myRole; window.OSCApp.state = state;
      putWhole(); render();
    },
    exportState() { return JSON.stringify(sharedState()); },
    importState(json) {
      const myRole = state.myRole;
      state = Object.assign(blank(), JSON.parse(json)); state.myRole = myRole;
      window.OSCApp.state = state; putWhole(); render();
    }
  };
})();
