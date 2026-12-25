# 🍲 Operation SALMON CHOWDER

**Strategic Alignment, Logistics, Mobilization, Operations & Nutrition**

Five people. One pot. Zero tolerance for unauthorized celery.

A functional, joke-serious project management site for cooking smoked salmon
chowder in sourdough bread bowls with five people in five roles
(EFFO, CPO, BOM, DBI, SCIM), built from the source document
*Operation_Salmon_Chowder.pdf* (Execution Plan / Website Handoff),
transcribed in full on the Documentation page.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Overview: elapsed timer, % complete, utilization (min 80%), BSI, current phase, who's doing what, milestones, release criteria (x/9), open risks, post-project report |
| `my-tasks.html` | Pick your role, add your name, see your tasks (ready / in progress / blocked / waiting / complete), start & complete them, EFFO publishes the Baseline Salinity Index, claim support tasks when idle |
| `board.html` | All 37 tasks with live status, filterable by role / status / phase |
| `risks.html` | Risk register (11 risks) — mark mitigated / materialized / reopen |
| `docs.html` | Full documentation: charter, bill of materials, org structure, schedule, backlog, BSI, dependency map, utilization policy, governance, release criteria |

## How it works

- **Dependency engine:** a task is *Ready* only when all its dependencies are
  complete; completing a task unlocks downstream work automatically.
- **Statuses:** Pending → Ready → In Progress → Complete (Blocked from In Progress).
- **Timers:** project elapsed time plus per-task running time vs. estimate
  ("schedule variance detected" when over).
- **State:** stored in `localStorage` on each device. GitHub Pages is static
  hosting — there is no server to sync five phones. Run one host device as
  source of truth, or use Export/Import on the Overview to move state.
  True multiplayer sync needs a small backend (e.g. Firebase); only the
  state layer in `app.js` (`load`/`save`) would need to change.
- No build step, no dependencies: plain HTML/CSS/JS. Serve the folder with
  any static host or GitHub Pages (branch `main`, folder `/ (root)`).

## Definition of done

Everyone fed, kitchen clean, no follow-up meetings.
