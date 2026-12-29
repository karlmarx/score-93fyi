# score-93fyi

Odd or even: where to stand in pickleball doubles, plus a scoring quiz and a stacking trainer. Live at https://score.93.fyi. Static files, no build step. Vercel deploys `main`.

- `/` (`index.html`): the odd-or-even explainer, the score checker and the rally simulator.
- `/quiz/` (`quiz/index.html`): the scoring quiz. `?topic=points|call|serve|sides` opens on one topic.
- `/stacking/` (`stacking/index.html`): stacking step by step, plus a "where do you stand?" game. "You" is the player who started on the right.
- `shared.js`: every string (EN, ES, PT, DE, FR, IT), the language switch, the scoring rules (`PB.step`), the stacking positions (`PB.stackPlan`) and the court drawing (`PB.mountCourt`).
- `shared.css`: colours, buttons and the court.

To preview locally, run `python3 -m http.server` in this folder. The pages load `/shared.js` and `/shared.css` by absolute path, so opening the HTML files directly will not work.

To check the stacking positions, run `node tests/stacking.test.js`.
