// Operation SALMON CHOWDER — shared state + helpers.
// State lives in localStorage on this device. GitHub Pages is static hosting:
// there is no server to sync five phones. Export/import (Overview page) moves
// state between devices; a real backend can replace load()/save() later.
(function () {
  const KEY = "osc-state-v1";
  const D = window.OSC;
  const byId = Object.fromEntries(D.tasks.map(t => [t.id, t]));

  function blank() {
    return {
      startedAt: null, finishedAt: null,
      myRole: null, names: {},          // role -> participant name
      tasks: {},                        // id -> {status, startedAt, completedAt}
      support: {},                      // id -> {claimedBy, status, completedAt}
      bsi: null,                        // LOW | MEDIUM | HIGH
      risks: {},                        // id -> "open" | "mitigated" | "materialized"
      celeryIncidents: 0, leakingBowls: 0, satisfaction: null
    };
  }
  let state;
  try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
  catch (e) { state = blank(); }

  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

  // ---- derived task status: pending / ready / in_progress / blocked / complete
  function raw(id) { return state.tasks[id] || {}; }
  function isComplete(id) { return raw(id).status === "complete"; }
  function statusOf(task) {
    const s = raw(task.id).status;
    if (s === "complete" || s === "in_progress" || s === "blocked") return s;
    return task.deps.every(isComplete) ? "ready" : "pending";
  }
  function blockers(task) { return task.deps.filter(d => !isComplete(d)).map(d => byId[d]); }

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
    if (status === "blocked") toast(D.notifications.blocked);
    if (status === "complete") {
      if (SPECIAL[id]) toast(D.notifications[SPECIAL[id]]);
      const newly = D.tasks.filter(t => statusOf(t) === "ready" && !before.has(t.id));
      if (newly.length && !SPECIAL[id]) toast(D.notifications.unlocked + " (" + newly.map(t => t.id).join(", ") + ")");
      if (D.tasks.every(t => isComplete(t.id)) && !state.finishedAt) {
        state.finishedAt = Date.now(); toast("MISSION ACCOMPLISHED — " + D.notifications.complete);
      }
    }
    save(); render();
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
  function roleChip(role) {
    const r = D.roles[role];
    return `<span class="chip" style="--c:${r.color}">${role}</span>`;
  }
  function personLabel(role) { return state.names[role] ? `${esc(state.names[role])} (${role})` : role; }

  function taskCard(task, opts = {}) {
    const st = statusOf(task), rec = raw(task.id);
    const overdue = st === "in_progress" && rec.startedAt && (Date.now() - rec.startedAt) > task.minutes * 60000;
    const actual = rec.completedAt && rec.startedAt ? fmtClock(rec.completedAt - rec.startedAt) : null;
    const deps = task.deps.length
      ? `<div class="deps">Deps: ${task.deps.map(d => `<span class="${isComplete(d) ? "dep-done" : "dep-wait"}">${d}</span>`).join(" ")}</div>` : "";
    const blockedBy = st === "pending" ? `<div class="blockedby">Waiting on ${blockers(task).map(b => `${b.id} (${personLabel(b.owner)})`).join(", ")}</div>` : "";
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

  // 1s ticker for clocks without full re-render
  setInterval(() => {
    document.querySelectorAll(".tick[data-since]").forEach(el => el.textContent = fmtClock(Date.now() - +el.dataset.since));
    const c = document.getElementById("elapsed");
    if (c && state.startedAt && !state.finishedAt) c.textContent = fmtClock(elapsed());
  }, 1000);

  function nav(active) {
    const pages = [["index.html","Overview"],["my-tasks.html","My tasks"],["board.html","All tasks"],["risks.html","Risks"],["docs.html","Documentation"]];
    return `<header><a class="brand" href="index.html">🍲 OPERATION SALMON CHOWDER</a>
      <div class="tagline">Five people. One pot. Zero tolerance for unauthorized celery.</div>
      <nav>${pages.map(([h,l]) => `<a href="${h}" class="${h === active ? "on" : ""}">${l}</a>`).join("")}</nav></header>`;
  }
  function footer() {
    return `<footer>Agile Chowder Development · State is stored on this device only (GitHub Pages has no server).
      Use Export/Import on the Overview to move state between phones, or run one host device as source of truth.</footer>`;
  }

  let renderFn = () => {};
  function render() { renderFn(); }
  window.OSCApp = {
    D, byId, state, save, esc, statusOf, isComplete, blockers, STATUS_LABEL,
    toast, setTask, fmtClock, elapsed, progress, currentPhase, activeRoles,
    roleChip, personLabel, taskCard, nav, footer,
    onRender(fn) { renderFn = fn; fn(); },
    reset() { state = blank(); window.OSCApp.state = state; save(); render(); },
    exportState() { return JSON.stringify(state); },
    importState(json) { state = Object.assign(blank(), JSON.parse(json)); window.OSCApp.state = state; save(); render(); }
  };
})();
