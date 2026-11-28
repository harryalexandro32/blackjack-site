// Murder Mystery, as a pure JSON-friendly engine. Seats 0..n-1 are the people in this game.
//
// Every case is hand-written (mystery-cases/). Each player is dealt one character from the case's cast; one
// character is the killer and is always played by a person. Characters nobody plays are "absent": they still
// answer questions (the app answers for them), but nobody can arrest them.
//
// A game is 5 or 6 rounds (one per coroner line). Each round:
//   clue    the coroner adds a line; everyone secretly votes which face-down clue to turn over; most votes wins
//           (ties are broken at random). The killer knows what every clue says.
//   ask     everyone secretly picks one question for one character: where were you around <time>, what do you
//           know about <person>, or about <object>.
//   answer  each person asked picks their answer. Innocent characters must tell the truth, but one with a secret
//           may say "I'd rather not talk about that" on that one topic. The killer's cover story is free; on top of
//           that the killer has one lie per game. All answers are shown together, so speed gives nobody away.
//   accuse  talk it over, then a secret vote. Rounds 1-2 are hunches (only the tally is shown). From round 3 the
//           group can arrest: it needs more than half of the players who can still vote (in the last round the
//           most votes is enough). The group has 2 warrants. A wrong arrest shows that player is innocent, takes
//           away their vote, and gives the killer one more lie. Arrest the killer and the detectives win; run out
//           of warrants or rounds and the killer gets away.

export const LEVELS = { 1: "Rookie", 2: "Detective", 3: "Inspector", 4: "Mastermind" };
export const MIN_PLAYERS = 4;
export const ARREST_FROM = 2;           // round index: arrests are possible from the 3rd round
export const WARRANTS = 2;
export const DODGE_TEXT = "I'd rather not talk about that.";
export const DENY_TEXT = "I don't know anything about that.";
export const NOTHING_TEXT = "Nothing useful comes to mind.";

function randInt(n) {
  const r = new Uint32Array(1);
  globalThis.crypto.getRandomValues(r);
  return r[0] % n;
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- cases ----------
// A case's solution can be sealed (base64 JSON behind "sealed:") so the file doesn't spoil it at a glance.
const b64encode = s => { const u = new TextEncoder().encode(s); let out = ""; for (let i = 0; i < u.length; i += 0x8000) out += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(out); };
const b64decode = s => new TextDecoder().decode(Uint8Array.from(atob(s), ch => ch.charCodeAt(0)));
export const sealSolution = sol => "sealed:" + b64encode(JSON.stringify(sol));
const opened = new WeakMap();
export function openSolution(c) {
  if (opened.has(c)) return opened.get(c);
  const sol = typeof c.solution === "string" ? JSON.parse(b64decode(c.solution.replace(/^sealed:/, ""))) : c.solution;
  opened.set(c, sol);
  return sol;
}
export const minPlayers = c => Math.max(MIN_PLAYERS, c.cast.filter(x => x.core).length);
export const maxPlayers = c => c.cast.length;
export const charById = (c, id) => c.cast.find(x => x.id === id) || null;

export function topicsFor(c) {
  return [
    ...c.times.map(t => "time:" + t),
    ...[c.victim.id, ...c.cast.map(x => x.id)].map(id => "person:" + id),
    ...c.objects.map(o => "object:" + o.id)
  ];
}
const topicKind = topic => topic.slice(0, topic.indexOf(":"));
const topicKey = topic => topic.slice(topic.indexOf(":") + 1);
export function topicLabel(c, topic) {
  const kind = topicKind(topic), key = topicKey(topic);
  if (kind === "time") return `Where were you around ${key}, and what did you see?`;
  if (kind === "person") { const p = key === c.victim.id ? c.victim : charById(c, key); return `What do you know about ${p ? p.name : key}?`; }
  if (kind === "object") { const o = c.objects.find(x => x.id === key); return `What do you know about the ${o ? o.name.toLowerCase() : key}?`; }
  return topic;
}
// Which topics may this character be asked about? Anything except themselves.
export const canAsk = (c, charId, topic) => topicsFor(c).includes(topic) && topic !== "person:" + charId;

// What a character says. mode: "truth" (the killer's cover story counts as their truth), "dodge", "lie".
export function answerText(c, charId, topic, mode = "truth") {
  const sol = openSolution(c), ch = charById(c, charId);
  if (mode === "dodge") return DODGE_TEXT;
  if (mode === "lie") return (sol.lies && sol.lies[topic]) || DENY_TEXT;
  if (charId === sol.killer && sol.cover && sol.cover[topic]) return sol.cover[topic];
  return (ch.answers && ch.answers[topic]) || NOTHING_TEXT;
}

// Everything that has to hold for a case to be playable. Returns a list of problems (empty = fine).
export function checkCase(c) {
  const errs = [], err = m => errs.push(`${c && c.id || "?"}: ${m}`);
  if (!c || typeof c !== "object") return ["not a case"];
  for (const k of ["id", "title", "setting", "intro"]) if (!c[k] || typeof c[k] !== "string") err(`missing ${k}`);
  if (!LEVELS[c.level]) err("level must be 1 to 4");
  if (!c.victim || !c.victim.id || !c.victim.name) err("victim needs id and name");
  if (!Array.isArray(c.times) || c.times.length < 4) err("needs at least 4 times");
  if (!Array.isArray(c.objects) || c.objects.length < 4) err("needs at least 4 objects");
  if (!Array.isArray(c.cast) || c.cast.length < MIN_PLAYERS || c.cast.length > 8) err("cast must be 4 to 8 characters");
  if (!Array.isArray(c.coroner) || c.coroner.length < 5 || c.coroner.length > 6) err("coroner must have 5 or 6 lines (one per round)");
  if (!Array.isArray(c.clues) || c.clues.length < c.coroner.length + 3) err("needs at least (rounds + 3) clues");
  if (errs.length) return errs;
  const ids = [c.victim.id, ...c.cast.map(x => x.id), ...c.objects.map(o => o.id)];
  if (new Set(ids).size !== ids.length) err("ids of victim, cast and objects must all be different");
  if (new Set(c.clues.map(x => x.id)).size !== c.clues.length) err("clue ids must be different");
  c.clues.forEach(x => { if (!x.id || !x.title || !x.text) err(`clue ${x.id} needs id, title and text`); });
  let sol;
  try { sol = openSolution(c); } catch { err("solution can't be opened"); return errs; }
  if (!sol || !charById(c, sol.killer)) { err("solution.killer must be a cast id"); return errs; }
  if (!charById(c, sol.killer).core) err("the killer must be core");
  if (!c.objects.some(o => o.id === sol.weapon)) err("solution.weapon must be an object id");
  for (const k of ["killerBrief", "how"]) if (!sol[k]) err(`solution.${k} missing`);
  if (!Array.isArray(sol.giveaways) || sol.giveaways.length < 2) err("solution.giveaways needs at least 2 lines");
  const topics = new Set(topicsFor(c));
  for (const [k, v] of Object.entries(sol.cover || {})) { if (!topics.has(k)) err(`cover topic ${k} unknown`); if (!v) err(`cover ${k} empty`); }
  for (const [k, v] of Object.entries(sol.lies || {})) { if (!topics.has(k)) err(`lie topic ${k} unknown`); if (!v) err(`lie ${k} empty`); }
  if (!Object.keys(sol.cover || {}).length) err("the killer needs a cover story (solution.cover)");
  if (minPlayers(c) > maxPlayers(c)) err("too many core characters");
  for (const ch of c.cast) {
    for (const k of ["id", "name", "role", "about", "brief"]) if (!ch[k]) err(`${ch.id}: missing ${k}`);
    for (const k of Object.keys(ch.answers || {})) if (!topics.has(k)) err(`${ch.id}: answer topic ${k} unknown`);
    if ((ch.answers || {})["person:" + ch.id]) err(`${ch.id}: answers a question about themself`);
    for (const t of c.times) {
      const covered = ch.id === sol.killer && sol.cover && sol.cover["time:" + t];
      if (!(ch.answers || {})["time:" + t] && !covered) err(`${ch.id}: no answer for time ${t}`);
      if (covered && (ch.answers || {})["time:" + t]) err(`${ch.id}: has both a true answer and a cover for ${t} (leave the true one out)`);
    }
    for (const d of ch.dodge || []) { if (!topics.has(d)) err(`${ch.id}: dodge topic ${d} unknown`); if (ch.id === sol.killer) err("the killer can't have dodges (they have the lie)"); }
    if ((ch.dodge || []).length && !ch.secret) err(`${ch.id}: dodges need a secret`);
  }
  return errs;
}

// ---------- the game ----------
// cast: optional fixed list of character ids, one per seat (tests); otherwise dealt at random.
export function startGame(no, c, n, { cast = null } = {}) {
  if (n < minPlayers(c) || n > maxPlayers(c)) throw new Error(`"${c.title}" needs ${minPlayers(c)} to ${maxPlayers(c)} players.`);
  const sol = openSolution(c);
  let chars = cast ? cast.slice() : null;
  if (!chars) {
    const core = c.cast.filter(x => x.core).map(x => x.id), rest = shuffle(c.cast.filter(x => !x.core).map(x => x.id));
    chars = shuffle([...core, ...rest.slice(0, n - core.length)]);
  }
  if (!chars.includes(sol.killer)) throw new Error("The killer must be played.");
  return {
    no, caseId: c.id, n, chars, absent: c.cast.map(x => x.id).filter(id => !chars.includes(id)),
    killer: chars.indexOf(sol.killer), rounds: c.coroner.length, round: 0, phase: "brief",
    ready: {}, opened: [], clueVotes: {}, questions: {}, pending: [], answers: {}, qa: [], accVotes: {},
    arrested: [], warrants: WARRANTS, liesLeft: 1, log: [], finished: null
  };
}

const need = (cond, msg) => { if (!cond) throw new Error(msg); };
const seatOk = (g, s) => need(Number.isInteger(s) && s >= 0 && s < g.n, "Not a player in this game.");
const inPhase = (g, p) => { need(!g.finished, "The game is over."); need(g.phase === p, "Not now."); };

export function setReady(g, s) { inPhase(g, "brief"); seatOk(g, s); g.ready[s] = true; }
export const readyWaiting = g => [...Array(g.n).keys()].filter(s => !g.ready[s]);
export function endBrief(g) { inPhase(g, "brief"); g.phase = "clue"; g.log.push({ type: "round", round: 0 }); }

export function voteClue(g, c, s, clueId) {
  inPhase(g, "clue"); seatOk(g, s);
  need(c.clues.some(x => x.id === clueId), "No such clue.");
  need(!g.opened.includes(clueId), "That clue is already open.");
  g.clueVotes[s] = clueId;
}
export const clueWaiting = g => [...Array(g.n).keys()].filter(s => g.clueVotes[s] === undefined);
export function resolveClue(g, c) {
  inPhase(g, "clue");
  const count = {};
  Object.values(g.clueVotes).forEach(id => { count[id] = (count[id] || 0) + 1; });
  const closed = c.clues.map(x => x.id).filter(id => !g.opened.includes(id));
  let pool = closed;
  if (Object.keys(count).length) { const top = Math.max(...Object.values(count)); pool = closed.filter(id => count[id] === top); }
  const pick = pool[randInt(pool.length)];
  g.opened.push(pick);
  g.log.push({ type: "clue", round: g.round, id: pick, votes: count[pick] || 0, tie: pool.length > 1 && !!count[pick] });
  g.clueVotes = {};
  g.phase = "ask";
}

export function ask(g, c, s, { char, topic }) {
  inPhase(g, "ask"); seatOk(g, s);
  need(charById(c, char), "Pick a character to ask.");
  need(char !== g.chars[s], "You can't question yourself.");
  need(canAsk(c, char, topic), "Pick something to ask about.");
  g.questions[s] = { char, topic };
}
export const askWaiting = g => [...Array(g.n).keys()].filter(s => !g.questions[s]);

// Who answers each question: the person playing that character, or nobody (absent: the app answers).
export function resolveAsk(g, c) {
  inPhase(g, "ask");
  g.pending = Object.entries(g.questions).map(([from, q]) => ({ from: +from, char: q.char, topic: q.topic, seat: g.chars.indexOf(q.char) }))
    .sort((a, b) => a.from - b.from);
  g.questions = {}; g.answers = {};
  g.phase = "answer";
  if (!answerWaiting(g).length) resolveAnswers(g, c);
}
// The choices a seat has for one question.
export function answerOptions(g, c, seat, q) {
  const ch = charById(c, q.char);
  const out = [{ mode: "truth", text: answerText(c, q.char, q.topic, "truth") }];
  if (seat === g.killer) { if (g.liesLeft > 0) out.push({ mode: "lie", text: answerText(c, q.char, q.topic, "lie") }); }
  else if ((ch.dodge || []).includes(q.topic)) out.push({ mode: "dodge", text: DODGE_TEXT });
  return out;
}
export const answerWaiting = g => g.pending.map((q, i) => q.seat >= 0 && !g.answers[i] ? i : -1).filter(i => i >= 0);
export function answer(g, c, s, i, mode) {
  inPhase(g, "answer"); seatOk(g, s);
  const q = g.pending[i];
  need(q && q.seat === s, "That question isn't for you.");
  need(!g.answers[i], "You've answered that already.");
  need(answerOptions(g, c, s, q).some(o => o.mode === mode), "You can't answer that way.");
  if (mode === "lie") g.liesLeft -= 1;
  g.answers[i] = { mode };
}
export function resolveAnswers(g, c) {
  inPhase(g, "answer");
  g.pending.forEach((q, i) => {
    let mode = g.answers[i] ? g.answers[i].mode : "truth";
    if (q.seat < 0 && (charById(c, q.char).dodge || []).includes(q.topic)) mode = "dodge";    // absent characters keep their secrets
    g.qa.push({ round: g.round, from: q.from, char: q.char, topic: q.topic, text: answerText(c, q.char, q.topic, mode), lie: mode === "lie" });
  });
  g.log.push({ type: "qa", round: g.round, count: g.pending.length });
  g.pending = []; g.answers = {};
  g.phase = "accuse";
}

export const canVote = (g, s) => !g.arrested.includes(s);
export const arrestRound = g => g.round >= ARREST_FROM;
export function accuse(g, c, s, { target, weapon = null }) {
  inPhase(g, "accuse"); seatOk(g, s);
  need(canVote(g, s), "You've been arrested: you can't vote.");
  need(target === -1 || (Number.isInteger(target) && target >= 0 && target < g.n), "Pick a suspect.");
  need(target !== s, "You can't vote for yourself.");
  need(!g.arrested.includes(target), "They've already been cleared.");
  need(weapon === null || c.objects.some(o => o.id === weapon), "No such object.");
  g.accVotes[s] = { target, weapon };
}
export const accuseWaiting = g => [...Array(g.n).keys()].filter(s => canVote(g, s) && !g.accVotes[s]);
export function resolveAccuse(g, c) {
  inPhase(g, "accuse");
  const sol = openSolution(c);
  const voters = [...Array(g.n).keys()].filter(s => canVote(g, s));
  const tally = {};
  Object.values(g.accVotes).forEach(v => { if (v.target >= 0) tally[v.target] = (tally[v.target] || 0) + 1; });
  const last = g.round === g.rounds - 1;
  if (!arrestRound(g)) {
    g.log.push({ type: "hunch", round: g.round, tally });
  } else {
    const top = Math.max(0, ...Object.values(tally));
    const leaders = Object.keys(tally).filter(t => tally[t] === top).map(Number);
    const target = top > 0 && leaders.length === 1 && (last || top * 2 > voters.length) ? leaders[0] : -1;
    g.log.push({ type: "arrest vote", round: g.round, tally, target, needed: last ? "most" : Math.floor(voters.length / 2) + 1 });
    if (target >= 0) {
      if (target === g.killer) {
        const sharp = Object.entries(g.accVotes).filter(([, v]) => v.target === g.killer && v.weapon === sol.weapon).map(([s]) => +s);
        return finish(g, "detectives", "arrested", sharp);
      }
      g.arrested.push(target); g.warrants -= 1; g.liesLeft += 1;
      g.log.push({ type: "arrest", round: g.round, seat: target });
      if (g.warrants <= 0) return finish(g, "killer", "warrants");
    }
  }
  g.accVotes = {};
  if (last) return finish(g, "killer", "escaped");
  g.round += 1;
  g.phase = "clue";
  g.log.push({ type: "round", round: g.round });
}
function finish(g, winner, how, sharp = []) {
  g.accVotes = {};
  g.phase = "done";
  const winners = winner === "killer" ? [g.killer] : [...Array(g.n).keys()].filter(s => s !== g.killer);
  g.finished = { winner, how, winners, sharp };
  g.log.push({ type: "end", winner, how });
}

// ---------- what each seat sees ----------
export function viewFor(g, c, s) {
  if (!g) return null;
  const sol = openSolution(c), me = s >= 0 ? s : -1, myChar = me >= 0 ? charById(c, g.chars[me]) : null, done = !!g.finished;
  const isKiller = me >= 0 && me === g.killer;
  const card = myChar ? {
    id: myChar.id, name: myChar.name, role: myChar.role, brief: myChar.brief, secret: myChar.secret || "",
    dodge: myChar.dodge || [], killer: isKiller,
    killerBrief: isKiller ? sol.killerBrief : "", cover: isKiller ? sol.cover : null, liesLeft: isKiller ? g.liesLeft : 0,
    allClues: isKiller ? c.clues.map(x => ({ id: x.id, title: x.title, text: x.text })) : null,
    // the character's own answers, so they know what they'll say
    answers: Object.fromEntries(topicsFor(c).filter(t => canAsk(c, myChar.id, t)).map(t => [t, answerText(c, myChar.id, t, "truth")]))
  } : null;
  return {
    no: g.no, n: g.n, phase: g.phase, round: g.round, rounds: g.rounds,
    case: { id: c.id, title: c.title, level: c.level, setting: c.setting, intro: c.intro, victim: c.victim, times: c.times, objects: c.objects },
    cast: c.cast.map(x => ({ id: x.id, name: x.name, role: x.role, about: x.about, seat: g.chars.indexOf(x.id) })),
    chars: g.chars, coroner: c.coroner.slice(0, g.phase === "brief" ? 0 : g.round + 1),
    clues: c.clues.map(x => ({ id: x.id, title: x.title, text: g.opened.includes(x.id) || done ? x.text : null, open: g.opened.includes(x.id) })),
    opened: g.opened, qa: g.qa.map(q => ({ ...q, lie: done ? q.lie : undefined })),
    arrested: g.arrested, warrants: g.warrants, arrestRound: arrestRound(g), last: g.round === g.rounds - 1,
    ready: Object.keys(g.ready).map(Number),
    clueVoted: Object.keys(g.clueVotes).map(Number), myClue: me >= 0 ? g.clueVotes[me] ?? null : null,
    asked: Object.keys(g.questions).map(Number), myQuestion: me >= 0 ? g.questions[me] || null : null,
    pendingCount: g.pending.filter(q => q.seat >= 0).length, answeredCount: Object.keys(g.answers).length,
    // questions waiting for my answer (who asked is shown once everything is revealed)
    toAnswer: me >= 0 && g.phase === "answer" ? g.pending.map((q, i) => q.seat === me ? { i, char: q.char, topic: q.topic, done: !!g.answers[i], options: answerOptions(g, c, me, q) } : null).filter(Boolean) : [],
    accVoted: Object.keys(g.accVotes).map(Number), myAccuse: me >= 0 ? g.accVotes[me] || null : null,
    me, card, log: g.log,
    finished: done ? { ...g.finished, killer: g.killer, killerChar: sol.killer, weapon: sol.weapon, how: sol.how, giveaways: sol.giveaways } : null
  };
}
