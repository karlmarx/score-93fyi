# score-93fyi

Odd or even: where to stand in pickleball doubles, plus a scoring quiz and a stacking trainer. Live at https://score.93.fyi. Static files, no build step. Vercel deploys `main`.

- `/` (`index.html`): score sides and stacking side by side, then the odd-or-even explainer, the score checker and the rally simulator.
- `/quiz/` (`quiz/index.html`): the scoring quiz. `?topic=points|call|serve|sides` opens on one topic.
- `/stacking/` (`stacking/index.html`): stacking step by step, a "where do they stand?" game, an even/odd explainer and a picture card. The Even player started the game on the right, the Odd player on the left. Serve-only by default, with a switch for stacking on returns too.
- `/right/` (`right/index.html`): serve-only stacking for the right-side player (the Even player), with the same switch. A few pictures and a game, made to be opened from a text.
- `shared.js`: every string (EN, ES, PT, DE, FR, IT), the language switch, the scoring rules (`PB.step`), the stacking positions (`PB.stackPlan`) and the court drawing (`PB.mountCourt`, `PB.mountStackCourt`), the stacking picture card (`PB.mountSituations`) and the even/odd explainer (`PB.mountFlip`).
- `media/`: the 30-second serve-only stacking video (silent, English captions), its first frame, and the still with the play button (`clay-still.jpg`), shown at the top of both stacking pages by `PB.mountVideo`.
- `shared.css`: colours, buttons and the court.

To preview locally, run `python3 -m http.server` in this folder. The pages load `/shared.js` and `/shared.css` by absolute path, so opening the HTML files directly will not work.

To check the stacking positions, run `node tests/stacking.test.js`.
