/* Run: node tests/stacking.test.js
   Plays random games and checks every stacking position against the rules, worked out separately here. */
"use strict";
const assert = require("assert");
global.window = {};
require("../shared.js");
const PB = global.window.PB, seen = {};
for (let k = 0; k < 20000; k++) {
  let s = PB.fresh();
  while (!s.done) {
    /* A started on the right: on the right at an even score, on the left at an odd one. */
    const box = { A: s.us % 2 ? "left" : "right", B: s.us % 2 ? "right" : "left" };
    for (const every of [false, true]) {
      const p = PB.stackPlan(s, every), us = s.serving === "us";
      assert.equal(p.pre[p.active], box[p.active], "server or receiver is in their own box");
      if (us) {
        assert.equal(p.active, s.server);
        assert.deepEqual(p.post, { A: "right", B: "left" }, "A plays the right on every serve");
      } else {
        assert.equal(p.pre[p.active], PB.sideOf(s, s.server), "the serve goes diagonally");
        if (every) assert.deepEqual(p.post, { A: "right", B: "left" });
        else assert.deepEqual(p.post, box, "no stack: nobody changes sides");
      }
      assert.equal(p.stack, s.us % 2 === 1 && (us || every));
      const mate = PB.partner[p.active];
      assert.equal(p.pre[mate], p.stack ? (mate === "A" ? "offRight" : "offLeft") : box[mate]);
      seen[[s.serving, s.us % 2 ? "odd" : "even", p.active, every]] = 1;
    }
    s = PB.step(s, Math.random() < 0.5 ? "us" : "them").st;
  }
}
assert.equal(Object.keys(seen).length, 16, "every situation came up");
console.log("ok: 20000 games, " + Object.keys(seen).length + " situations");
