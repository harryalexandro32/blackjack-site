// Murder Mystery rooms on the server: a lobby of people, the host's pick of case, the phase clock, the room chat
// and a tally of wins. Pure functions over JSON. The host can add simple bots to fill seats (mainly for testing):
// they act at once, at random, within the rules (a bot killer lies now and then; innocent bots tell the truth).
// Someone who leaves mid-game stays in the story: their character answers truthfully on their own.
import * as M from "./mystery-engine.js";
import { CASES, caseById } from "./mystery-cases/index.js";
import { RoomError, REACTIONS, cleanName, cleanAvatar } from "./poker-room.js";

export const LIMITS = { chatLen: 240, chatKeep: 120, chatBurst: 6, chatWindowMs: 10000, nameLen: 16, maxPeople: 8 };
const fail = msg => { throw new RoomError(msg); };
const rand = () => globalThis.crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000;
const pickOne = a => a[Math.floor(rand() * a.length)];

export const CATALOG = CASES.map(c => ({ id: c.id, title: c.title, level: c.level, setting: c.setting, min: M.minPlayers(c), max: M.maxPlayers(c), rounds: c.coroner.length }));

export function validateSettings(s) {
  const opt = (v, list, d) => list.includes(+v) ? +v : d;
  return {
    caseId: s.caseId === "random" || caseById(s.caseId) ? s.caseId : "random",
    level: opt(s.level, [0, 1, 2, 3, 4], 0),
    readSeconds: opt(s.readSeconds, [60, 90, 120, 180], 90),
    clueSeconds: opt(s.clueSeconds, [30, 45, 60, 90], 45),
    askSeconds: opt(s.askSeconds, [45, 60, 90, 120], 60),
    answerSeconds: opt(s.answerSeconds, [30, 45, 60], 45),
    talkSeconds: opt(s.talkSeconds, [120, 180, 240, 300, 420], 180)
  };
}

export function newRoom({ code, settings, host, now }) {
  const state = {
    game: "mystery", code, settings: validateSettings(settings || {}),
    seats: [], players: {}, hostId: host.id, hostKeyHash: host.hostKeyHash || null,
    g: null, gameNo: 0, inGame: [], away: [], ghosts: {}, played: [], wins: {}, deadline: null, phaseKey: null, phaseStart: null,
    chat: [], chatSeq: 0, closed: false, createdAt: now
  };
  addPerson(state, host);
  return state;
}

function uniqueName(state, name, selfId) {
  const taken = new Set(state.seats.filter(s => s.id !== selfId).map(s => s.name.toLowerCase()));
  if (!taken.has(name.toLowerCase())) return name;
  for (let k = 2; ; k++) { const n = `${name.slice(0, LIMITS.nameLen - 2)} ${k}`; if (!taken.has(n.toLowerCase())) return n; }
}
// ---------- bots ----------
const BOT_NAMES = ["Rosa", "Kenji", "Amara", "Luis", "Priya", "Otto", "Mei", "Walt"];
const isBot = id => typeof id === "string" && id.startsWith("bot:");
function addBot(state) {
  if (state.seats.length >= LIMITS.maxPeople) fail("This room is full (8 people at most).");
  const used = new Set(state.seats.map(s => s.name.toLowerCase()));
  const free = BOT_NAMES.find(n => !used.has(("bot " + n).toLowerCase()));
  const name = free ? "Bot " + free : uniqueName(state, "Bot", null);
  state.botSeq = (state.botSeq || 0) + 1;
  state.seats.push({ id: "bot:" + state.botSeq, name, avatar: "", bot: true });
}
function removeBot(state) {
  const i = state.seats.map(s => !!s.bot).lastIndexOf(true);
  if (i < 0) fail("There are no bots to remove.");
  state.seats.splice(i, 1);
}
const tryAll = (list, fn) => { for (const x of list.sort(() => rand() - 0.5)) { try { fn(x); return true; } catch { /* next */ } } return false; };
// Every bot still owing a move for this phase makes one.
function botsAct(state, c) {
  const g = state.g;
  state.inGame.forEach((id, s) => {
    if (!isBot(id) || state.away.includes(s) || g.finished) return;
    try {
      if (g.phase === "brief" && !g.ready[s]) M.setReady(g, s);
      else if (g.phase === "clue" && g.clueVotes[s] === undefined) M.voteClue(g, c, s, pickOne(c.clues.filter(x => !g.opened.includes(x.id))).id);
      else if (g.phase === "ask" && !g.questions[s]) {
        const chars = c.cast.map(x => x.id).filter(x => x !== g.chars[s]), topics = M.topicsFor(c);
        tryAll(chars, char => { if (!tryAll(topics.slice(), topic => M.ask(g, c, s, { char, topic }))) throw 0; });
      } else if (g.phase === "answer") {
        g.pending.forEach((q, i) => {
          if (q.seat !== s || g.answers[i]) return;
          const modes = M.answerOptions(g, c, s, q).map(o => o.mode);
          const mode = modes.includes("lie") && rand() < 0.35 ? "lie" : modes.includes("dodge") && rand() < 0.5 ? "dodge" : "truth";
          M.answer(g, c, s, i, mode);
        });
      } else if (g.phase === "accuse" && M.canVote(g, s) && !g.accVotes[s]) {
        const suspects = [...Array(g.n).keys()].filter(t => t !== s && !g.arrested.includes(t));
        const target = suspects.length && rand() < 0.8 ? pickOne(suspects) : -1;
        M.accuse(g, c, s, { target, weapon: target >= 0 && rand() < 0.5 ? pickOne(c.objects).id : null });
      }
    } catch { /* a bot never blocks the game: the clock moves on without it */ }
  });
}

function addPerson(state, { id, name, tokenHash, avatar }) {
  if (state.seats.length >= LIMITS.maxPeople) fail("This room is full (8 people at most).");
  const clean = uniqueName(state, cleanName(name), id);
  state.seats.push({ id, name: clean, avatar: cleanAvatar(avatar) });
  state.players[id] = { name: clean, tokenHash, left: false, chatTimes: [] };
}

const running = state => !!(state.g && !state.g.finished);
const gameSeat = (state, id) => state.inGame.indexOf(id);
const seatInfo = (state, id) => state.seats.find(s => s.id === id) || state.ghosts[id] || null;
const theCase = state => state.g ? caseById(state.g.caseId) : null;

// Which case to play with n people.
function chooseCase(state, n) {
  const s = state.settings;
  if (s.caseId !== "random") {
    const c = caseById(s.caseId);
    if (n < M.minPlayers(c) || n > M.maxPlayers(c)) fail(`"${c.title}" needs ${M.minPlayers(c)} to ${M.maxPlayers(c)} players (${n} here).`);
    return c;
  }
  const fits = CASES.filter(c => (!s.level || c.level === s.level) && n >= M.minPlayers(c) && n <= M.maxPlayers(c));
  if (!fits.length) fail(`No case${s.level ? ` at ${M.LEVELS[s.level]} level` : ""} fits ${n} players.`);
  const fresh = fits.filter(c => !state.played.includes(c.id));
  return pickOne(fresh.length ? fresh : fits);
}

// ---------- the clock ----------
// Seats the game is waiting on (people who left are never waited for).
function waiting(state) {
  const g = state.g, away = s => state.away.includes(s);
  let list = [];
  if (g.phase === "brief") list = M.readyWaiting(g);
  else if (g.phase === "clue") list = M.clueWaiting(g);
  else if (g.phase === "ask") list = M.askWaiting(g);
  else if (g.phase === "answer") list = M.answerWaiting(g).map(i => g.pending[i].seat);
  else if (g.phase === "accuse") list = M.accuseWaiting(g);
  return list.filter(s => !away(s) && !isBot(state.inGame[s]));
}
const PHASE_SETTING = { brief: "readSeconds", clue: "clueSeconds", ask: "askSeconds", answer: "answerSeconds", accuse: "talkSeconds" };
const phaseMs = (state, g) => state.settings[PHASE_SETTING[g.phase]] * 1000;
const keyOf = g => `${g.no}:${g.round}:${g.phase}`;
function setClock(state, now) {
  const g = state.g;
  if (!g || g.finished) { state.deadline = null; state.phaseKey = null; return; }
  const key = keyOf(g);
  if (state.phaseKey === key) return;
  state.phaseKey = key; state.phaseStart = now; state.deadline = now + phaseMs(state, g);
}
function advance(state, c) {
  const g = state.g;
  if (g.phase === "brief") M.endBrief(g);
  else if (g.phase === "clue") M.resolveClue(g, c);
  else if (g.phase === "ask") M.resolveAsk(g, c);
  else if (g.phase === "answer") M.resolveAnswers(g, c);
  else if (g.phase === "accuse") M.resolveAccuse(g, c);
}
function settle(state, now) {
  const g = state.g;
  setClock(state, now);
  for (let guard = 0; guard < 40 && g && !g.finished; guard++) {
    botsAct(state, theCase(state));
    const due = !!(state.deadline && now >= state.deadline);
    if (!due && waiting(state).length) break;
    advance(state, theCase(state));
    state.phaseKey = null;                 // every phase gets a fresh clock
    setClock(state, now);
  }
  if (g && g.finished && !g.counted) {
    g.counted = true;
    state.inGame.forEach((id, s) => {
      const info = seatInfo(state, id); if (!info) return;
      const k = info.name.toLowerCase(), cur = state.wins[k] || { name: info.name, wins: 0, games: 0, sharp: 0 };
      state.wins[k] = { ...cur, games: cur.games + 1, wins: cur.wins + (g.finished.winners.includes(s) ? 1 : 0), sharp: cur.sharp + (g.finished.sharp.includes(s) ? 1 : 0) };
    });
  }
  setClock(state, now);
}

// ---------- chat ----------
function addChat(state, id, entry, now) {
  const p = state.players[id];
  if (!p || p.left) fail("You're not in this room.");
  p.chatTimes = (p.chatTimes || []).filter(at => now - at < LIMITS.chatWindowMs);
  if (p.chatTimes.length >= LIMITS.chatBurst) fail("Slow down a little.");
  p.chatTimes.push(now);
  state.chatSeq += 1;
  state.chat = [...state.chat, { n: state.chatSeq, name: p.name, at: now, game: state.g ? state.g.no : 0, channel: "all", ...entry }].slice(-LIMITS.chatKeep);
}

// ---------- actions ----------
export function applyAction(state, action, ctx) {
  const me = ctx.playerId, now = ctx.now;
  if (state.closed && !["state", "tick"].includes(action.type)) fail("This room is closed.");
  const inRoom = () => { if (!state.players[me] || state.players[me].left) fail("You're not in this room."); };
  const needHost = () => { if (me !== state.hostId) fail("Only the host can do that."); };
  const mySeat = gameSeat(state, me);
  const needPlaying = () => { inRoom(); if (!running(state) || mySeat < 0) fail("You're not playing this game."); };
  const engine = fn => { try { fn(); } catch (e) { if (e instanceof RoomError) throw e; fail(e.message); } };
  const c = theCase(state);
  switch (action.type) {
    case "state": case "tick": break;
    case "join": addPerson(state, { id: me, name: action.name, tokenHash: ctx.tokenHash, avatar: action.avatar }); break;
    case "start": {
      needHost();
      if (running(state)) fail("A game is already on.");
      const n = state.seats.length;
      if (n < M.MIN_PLAYERS) fail(`A case needs at least ${M.MIN_PLAYERS} players (${n} here).`);
      const pick = chooseCase(state, n);
      state.inGame = state.seats.map(s => s.id).sort(() => rand() - 0.5);
      state.away = []; state.ghosts = {};
      state.gameNo += 1;
      state.g = M.startGame(state.gameNo, pick, n);
      state.played = [...state.played.filter(id => id !== pick.id), pick.id];
      state.phaseKey = null;
      break;
    }
    case "ready": needPlaying(); engine(() => M.setReady(state.g, mySeat)); break;
    case "clue": needPlaying(); engine(() => M.voteClue(state.g, c, mySeat, String(action.clue || ""))); break;
    case "ask": needPlaying(); engine(() => M.ask(state.g, c, mySeat, { char: String(action.char || ""), topic: String(action.topic || "") })); break;
    case "answer": needPlaying(); engine(() => M.answer(state.g, c, mySeat, +action.i, String(action.mode || ""))); break;
    case "accuse": needPlaying(); engine(() => M.accuse(state.g, c, mySeat, { target: Number.isInteger(action.target) ? action.target : -1, weapon: action.weapon ? String(action.weapon) : null })); break;
    case "addBot": needHost(); if (running(state)) fail("Add bots between games."); addBot(state); break;
    case "removeBot": needHost(); if (running(state)) fail("Remove bots between games."); removeBot(state); break;
    case "settings":
      needHost();
      if (running(state)) fail("Change the settings between games.");
      state.settings = validateSettings({ ...state.settings, ...action.settings });
      break;
    case "prefs": {
      inRoom();
      const seat = state.seats.find(s => s.id === me);
      if (seat && action.avatar !== undefined) seat.avatar = cleanAvatar(action.avatar);
      break;
    }
    case "leave": {
      inRoom();
      if (running(state) && mySeat >= 0) { state.ghosts[me] = { ...seatInfo(state, me) }; if (!state.away.includes(mySeat)) state.away.push(mySeat); }
      state.seats = state.seats.filter(s => s.id !== me);
      state.players[me].left = true;
      if (me === state.hostId) { const next = state.seats.find(s => !s.bot); if (next) state.hostId = next.id; }
      break;
    }
    case "chat": {
      inRoom();
      const text = String(action.text || "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, LIMITS.chatLen);
      if (!text) fail("Type a message first.");
      addChat(state, me, { kind: "msg", text }, now);
      break;
    }
    case "react":
      inRoom();
      if (!REACTIONS.includes(action.emoji)) fail("Pick one of the reactions.");
      addChat(state, me, { kind: "react", emoji: action.emoji }, now);
      break;
    case "close": needHost(); state.closed = true; break;
    default: fail("Unknown request.");
  }
  settle(state, now);
  return state;
}

export const roomStatus = state => state.closed ? "closed" : running(state) ? "playing" : "waiting";

function shared(state) {
  const g = state.g;
  return {
    game: "mystery", code: state.code, status: roomStatus(state), settings: state.settings, closed: state.closed, catalog: CATALOG,
    lobby: state.seats.map(s => ({ name: s.name, avatar: s.avatar, bot: !!s.bot, host: s.id === state.hostId, playing: state.inGame.includes(s.id) && running(state) })),
    players: state.inGame.map((id, s) => { const x = seatInfo(state, id) || { name: "?", avatar: "" }; return { name: x.name, avatar: x.avatar, bot: isBot(id), here: !state.away.includes(s) }; }),
    gameNo: state.gameNo, running: running(state), deadline: state.deadline, played: state.played,
    phaseMs: g && !g.finished ? (state.phaseStart && state.deadline ? state.deadline - state.phaseStart : phaseMs(state, g)) : 0,
    wins: Object.values(state.wins).sort((a, b) => b.wins - a.wins || a.games - b.games)
  };
}

export function publicState(state) { return { ...shared(state), view: state.g ? M.viewFor(state.g, theCase(state), -1) : null, chat: [] }; }

export function personalState(state, playerId) {
  const p = state.players[playerId], seat = gameSeat(state, playerId);
  return {
    ...shared(state), view: state.g ? M.viewFor(state.g, theCase(state), seat) : null, me: seat, playerId, isHost: playerId === state.hostId,
    myName: p ? p.name : "", left: !!(p && p.left), chat: state.chat, canPost: { all: !!(p && !p.left) }
  };
}

export function findPlayerByTokenHash(state, hash) {
  for (const [id, p] of Object.entries(state.players)) if (p.tokenHash === hash) return id;
  return null;
}

export function claimHost(state, { hostKeyHash, id, tokenHash }) {
  if (!state.hostKeyHash || state.hostKeyHash !== hostKeyHash) fail("That host link doesn't match this room.");
  if (state.closed) fail("This room was closed for good.");
  const current = state.players[state.hostId];
  if (current && !current.left) { current.tokenHash = tokenHash; return state.hostId; }
  addPerson(state, { id, name: current ? current.name : "Host", tokenHash, avatar: "" });
  state.hostId = id;
  return id;
}
