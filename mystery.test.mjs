// Run with: node --test
import test from "node:test";
import assert from "node:assert";
import * as M from "./supabase/functions/_shared/mystery-engine.js";
import lastToast from "./supabase/functions/_shared/mystery-cases/01-last-toast.js";

const C = lastToast;
const sol = M.openSolution(C);
// 5 players: Darmawan is the killer
const CAST = ["rudi", "kirana", "darmawan", "lestari", "ningsih"];
const K = CAST.indexOf(sol.killer);
const fresh = () => { const g = M.startGame(1, C, 5, { cast: CAST.slice() }); M.endBrief(g); return g; };
const openClue = (g, id = C.clues.find(x => !g.opened.includes(x.id)).id) => { for (let s = 0; s < g.n; s++) M.voteClue(g, C, s, id); M.resolveClue(g, C); };
const noQuestions = g => { M.resolveAsk(g, C); if (g.phase === "answer") M.resolveAnswers(g, C); };
const voteAll = (g, target, weapon = null) => { for (let s = 0; s < g.n; s++) if (M.canVote(g, s) && s !== target) M.accuse(g, C, s, { target, weapon }); M.resolveAccuse(g, C); };
const round = (g, target = -1, weapon = null) => { openClue(g); noQuestions(g); voteAll(g, target, weapon); };

test("every case file passes the checker, and sealing round-trips", async () => {
  assert.deepStrictEqual(M.checkCase(C), []);
  const sealed = { ...C, solution: M.sealSolution(sol) };
  assert.match(sealed.solution, /^sealed:/);
  assert.deepStrictEqual(M.openSolution(sealed), sol);
  assert.deepStrictEqual(M.checkCase(sealed), []);
  let all = null;
  try { all = (await import("./supabase/functions/_shared/mystery-cases/index.js")).CASES; } catch { /* cases still being written */ }
  if (all) for (const c of all) assert.deepStrictEqual(M.checkCase(c), [], c.id);
});

test("the checker catches broken cases", () => {
  const broken = JSON.parse(JSON.stringify(C));
  broken.solution = { ...sol, killer: "nobody" };
  assert.ok(M.checkCase(broken).some(e => /killer/.test(e)));
  const noTime = JSON.parse(JSON.stringify(C));
  delete noTime.cast[0].answers["time:20:00"];
  assert.ok(M.checkCase(noTime).some(e => /time 20:00/.test(e)));
});

test("dealing: the killer and core characters are always played, the rest absent", () => {
  for (let i = 0; i < 30; i++) {
    const g = M.startGame(1, C, 4);
    assert.strictEqual(g.chars.length, 4);
    C.cast.filter(x => x.core).forEach(x => assert.ok(g.chars.includes(x.id)));
    assert.strictEqual(g.chars[g.killer], sol.killer);
    assert.strictEqual(g.absent.length, 2);
  }
  assert.throws(() => M.startGame(1, C, 3), /needs 4 to 6/);
  assert.throws(() => M.startGame(1, C, 7), /needs 4 to 6/);
});

test("clue vote: most votes opens, ties at random among the tied, no votes picks any", () => {
  const g = fresh();
  [0, 1, 2].forEach(s => M.voteClue(g, C, s, "phone"));
  [3, 4].forEach(s => M.voteClue(g, C, s, "will"));
  M.resolveClue(g, C);
  assert.deepStrictEqual(g.opened, ["phone"]);
  assert.strictEqual(g.phase, "ask");
  noQuestions(g); voteAll(g, -1);
  assert.throws(() => M.voteClue(g, C, 0, "phone"), /already open/);
  [0, 1].forEach(s => M.voteClue(g, C, s, "will")); [2, 3].forEach(s => M.voteClue(g, C, s, "rack"));
  M.resolveClue(g, C);
  assert.ok(["will", "rack"].includes(g.opened[1]));
});

test("questions: innocents tell the truth, secrets can be dodged, the killer's cover is free and the lie is limited", () => {
  const g = fresh();
  openClue(g);
  M.ask(g, C, 0, { char: "kirana", topic: "time:21:30" });          // Rudi asks Kirana
  M.ask(g, C, 1, { char: "darmawan", topic: "time:21:30" });        // Kirana asks the killer: cover story
  M.ask(g, C, 3, { char: "rudi", topic: "time:21:30" });            // Lestari asks Rudi: he can dodge
  M.ask(g, C, 4, { char: "darmawan", topic: "object:bottle" });     // Ningsih asks the killer about the weapon
  M.ask(g, C, 2, { char: "wibowo", topic: "time:21:30" });          // the killer asks the absent doctor (keeps his secret)
  assert.throws(() => M.ask(g, C, 2, { char: "darmawan", topic: "time:20:00" }), /yourself/);
  assert.throws(() => M.ask(g, C, 0, { char: "kirana", topic: "person:kirana" }), /something/);
  M.resolveAsk(g, C);
  assert.strictEqual(g.phase, "answer");
  const mine = s => g.pending.map((q, i) => q.seat === s ? i : -1).filter(i => i >= 0);
  assert.deepStrictEqual(M.answerOptions(g, C, 1, g.pending[mine(1)[0]]).map(o => o.mode), ["truth"]);
  assert.deepStrictEqual(M.answerOptions(g, C, 0, g.pending[mine(0)[0]]).map(o => o.mode), ["truth", "dodge"]);
  const killerQs = mine(K);
  assert.strictEqual(killerQs.length, 2);
  assert.ok(M.answerOptions(g, C, K, g.pending[killerQs[0]]).some(o => o.mode === "lie"));
  assert.throws(() => M.answer(g, C, 1, killerQs[0], "truth"), /isn't for you/);
  M.answer(g, C, 1, mine(1)[0], "truth");
  M.answer(g, C, 0, mine(0)[0], "dodge");
  const bottleQ = killerQs.find(i => g.pending[i].topic === "object:bottle"), coverQ = killerQs.find(i => i !== bottleQ);
  M.answer(g, C, K, bottleQ, "lie");
  assert.throws(() => M.answer(g, C, K, coverQ, "lie"), /can't answer that way/);
  M.answer(g, C, K, coverQ, "truth");
  assert.strictEqual(M.answerWaiting(g).length, 0);
  M.resolveAnswers(g, C);
  const said = (from) => g.qa.find(q => q.from === from).text;
  assert.strictEqual(said(1), sol.cover["time:21:30"]);
  assert.strictEqual(said(0), C.cast.find(x => x.id === "kirana").answers["time:21:30"]);
  assert.strictEqual(said(3), M.DODGE_TEXT);
  assert.strictEqual(said(4), sol.lies["object:bottle"]);
  assert.strictEqual(said(2), M.DODGE_TEXT);
  assert.strictEqual(g.liesLeft, 0);
  assert.strictEqual(g.phase, "accuse");
  // nobody else sees that it was a lie until the end
  assert.strictEqual(M.viewFor(g, C, 0).qa.find(q => q.from === 4).lie, undefined);
});

test("questions only to absent characters skip the answer phase", () => {
  const g = fresh();
  openClue(g);
  M.ask(g, C, 0, { char: "wibowo", topic: "person:darmawan" });
  M.resolveAsk(g, C);
  assert.strictEqual(g.phase, "accuse");
  assert.match(g.qa[0].text, /big shock/);
});

test("rounds 1-2 are hunches; from round 3 a majority arrests; a wrong arrest costs a warrant and gives a lie", () => {
  const g = fresh();
  round(g, 0);
  assert.strictEqual(g.arrested.length, 0);
  assert.strictEqual(g.log.filter(e => e.type === "hunch").length, 1);
  round(g, 0);
  assert.strictEqual(g.round, 2);
  // round 3: only 2 of 5 for Rudi: not enough
  openClue(g); noQuestions(g);
  M.accuse(g, C, 1, { target: 0 }); M.accuse(g, C, 3, { target: 0 });
  M.resolveAccuse(g, C);
  assert.strictEqual(g.arrested.length, 0);
  // round 4: everyone (but Rudi) arrests Rudi: wrong
  round(g, 0);
  assert.deepStrictEqual(g.arrested, [0]);
  assert.strictEqual(g.warrants, 1);
  assert.strictEqual(g.liesLeft, 2);
  assert.ok(!g.finished);
  assert.throws(() => { openClue(g); noQuestions(g); M.accuse(g, C, 0, { target: K }); }, /arrested/);
});

test("arresting the killer wins for the detectives; those who also named the weapon are sharp", () => {
  const g = fresh();
  round(g); round(g);
  openClue(g); noQuestions(g);
  for (let s = 0; s < g.n; s++) if (s !== K) M.accuse(g, C, s, { target: K, weapon: s === 0 ? "bottle" : "bar" });
  M.resolveAccuse(g, C);
  assert.strictEqual(g.finished.winner, "detectives");
  assert.deepStrictEqual(g.finished.sharp, [0]);
  assert.ok(!g.finished.winners.includes(K));
  const v = M.viewFor(g, C, 1);
  assert.strictEqual(v.finished.killerChar, sol.killer);
  assert.ok(v.finished.how);
});

test("two wrong arrests, or running out of rounds, and the killer gets away; the last round needs only the most votes", () => {
  const g = fresh();
  round(g); round(g); round(g, 0); round(g, 1);
  assert.deepStrictEqual([g.finished.winner, g.finished.how], ["killer", "warrants"]);
  assert.deepStrictEqual(g.finished.winners, [K]);

  const h = fresh();
  for (let r = 0; r < 4; r++) round(h);
  openClue(h); noQuestions(h);
  M.accuse(h, C, 0, { target: K }); M.accuse(h, C, 1, { target: K }); M.accuse(h, C, 3, { target: 4 });
  M.resolveAccuse(h, C);
  assert.strictEqual(h.finished.winner, "detectives");     // 2 of 5 is enough in the last round

  const k = fresh();
  for (let r = 0; r < 5; r++) round(k);
  assert.deepStrictEqual([k.finished.winner, k.finished.how], ["killer", "escaped"]);
});

test("what each player sees: only their own card; the killer sees the clue texts and their cover", () => {
  const g = fresh();
  const inno = M.viewFor(g, C, 0), kil = M.viewFor(g, C, K), pub = M.viewFor(g, C, -1);
  assert.strictEqual(inno.card.id, "rudi");
  assert.strictEqual(inno.card.killer, false);
  assert.strictEqual(inno.card.allClues, null);
  assert.strictEqual(inno.card.killerBrief, "");
  assert.strictEqual(kil.card.killer, true);
  assert.strictEqual(kil.card.allClues.length, C.clues.length);
  assert.strictEqual(kil.card.answers["time:21:30"], sol.cover["time:21:30"]);
  assert.strictEqual(pub.card, null);
  assert.ok(pub.clues.every(x => x.text === null));
  assert.strictEqual(JSON.stringify(pub).includes("killerBrief\":\"You"), false);
  assert.strictEqual(pub.finished, null);
  assert.strictEqual(inno.coroner.length, 1);
});

test("room bots: the host adds them, they play every phase at once, and a game with one person runs to the end", async () => {
  const R = await import("./supabase/functions/_shared/mystery-room.js");
  let now = 1000;
  const state = R.newRoom({ code: "ABCDEF", settings: { caseId: "random" }, host: { id: "h", name: "Host", tokenHash: "x" }, now });
  const act = (type, extra = {}) => R.applyAction(state, { type, ...extra }, { playerId: "h", now });
  for (let i = 0; i < 3; i++) act("addBot");
  assert.strictEqual(state.seats.filter(s => s.bot).length, 3);
  assert.deepStrictEqual(R.publicState(state).lobby.map(p => p.bot), [false, true, true, true]);
  act("removeBot"); act("addBot");
  act("start");
  const me = () => R.personalState(state, "h").view;
  for (let step = 0; step < 60 && !me().finished; step++) {
    const v = me();
    // bots never hold the game up: it only ever waits on the one person
    if (v.phase === "brief") act("ready");
    else if (v.phase === "clue") act("clue", { clue: v.clues.find(x => !x.open).id });
    else if (v.phase === "ask") { const other = v.cast.find(x => x.id !== v.card.id); act("ask", { char: other.id, topic: "person:" + v.cast.find(x => x.id !== other.id).id }); }
    else if (v.phase === "answer") v.toAnswer.filter(q => !q.done).forEach(q => act("answer", { i: q.i, mode: "truth" }));
    else if (v.phase === "accuse") { if (v.arrested.includes(v.me)) { now += 10 * 60 * 1000; act("tick"); } else act("accuse", { target: -1 }); }
  }
  assert.ok(me().finished, "the game ended");
  assert.ok(me().qa.length >= 4, "bots asked questions");
});
