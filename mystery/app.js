// Murder Mystery screens: open or join a room, pick a case, then the rounds: the coroner's line, a vote on which
// clue to open, one question each, the answers, and a vote on who did it. Big announcements for each step.
import { REACTIONS } from "../supabase/functions/_shared/poker-room.js";
import { avatarSvg, PRESETS, DEFAULT_AVATAR } from "../poker/avatars.js";
import { openLook } from "../poker/look.js";
import { play as sound } from "../poker/sound.js";
// the music follows the game (theme.js; does nothing while the music is off)
const cue = { level: i => window.CR_CUE && window.CR_CUE.level(i), sting: k => window.CR_CUE && window.CR_CUE.sting(k) };

const $ = id => document.getElementById(id);
const CONFIG = window.POKER_CONFIG || {};
const onlineEnabled = !!(CONFIG.supabaseUrl && CONFIG.anonKey);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const online = () => import("./online.js");
const LEVELS = { 1: "Rookie", 2: "Detective", 3: "Inspector", 4: "Mastermind" };
const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

// ---------- pictures ----------
const ICONS = {
  lobby: `<svg viewBox="0 0 100 100"><circle cx="42" cy="42" r="24" fill="#2a1a1a" stroke="#e8d9b5" stroke-width="6"/><circle cx="42" cy="42" r="15" fill="#4a2f2f" opacity=".6"/><path d="M60 60 L84 84" stroke="#e8d9b5" stroke-width="10" stroke-linecap="round"/><path d="M34 34 C38 30 44 30 48 32" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></svg>`,
  brief: `<svg viewBox="0 0 100 100"><path d="M14 26 H40 L46 32 H86 V82 H14Z" fill="#c9a96a"/><path d="M14 36 H86 V82 H14Z" fill="#e8d9b5"/><rect x="24" y="46" width="40" height="5" fill="#8a6d3b"/><rect x="24" y="56" width="52" height="4" fill="#b59a6a"/><rect x="24" y="64" width="46" height="4" fill="#b59a6a"/><rect x="58" y="22" width="26" height="10" rx="2" fill="#9b2226" transform="rotate(8 70 27)"/><text x="71" y="31" font-size="7" text-anchor="middle" fill="#fff" font-weight="800" transform="rotate(8 70 27)">SECRET</text></svg>`,
  clue: `<svg viewBox="0 0 100 100"><path d="M24 20 H76 L72 86 H28Z" fill="#e3f2fd" fill-opacity=".85" stroke="#90a4ae" stroke-width="3"/><rect x="24" y="16" width="52" height="10" rx="2" fill="#9b2226"/><text x="50" y="24" font-size="7" text-anchor="middle" fill="#fff" font-weight="800">EVIDENCE</text><path d="M40 50 L58 44 L62 60 L44 66Z" fill="#6d4c41"/><circle cx="50" cy="74" r="4" fill="#9b2226"/></svg>`,
  ask: `<svg viewBox="0 0 100 100"><path d="M14 22 H70 a8 8 0 0 1 8 8 V56 a8 8 0 0 1 -8 8 H40 L26 76 V64 H14 a8 8 0 0 1 -8 -8 V30 a8 8 0 0 1 8 -8Z" fill="#e8d9b5"/><text x="42" y="54" font-size="34" text-anchor="middle" fill="#9b2226" font-weight="800" font-family="Georgia">?</text><path d="M66 50 H90 a6 6 0 0 1 6 6 V76 a6 6 0 0 1 -6 6 H86 V92 L76 82 H66 a6 6 0 0 1 -6 -6 V56 a6 6 0 0 1 6 -6Z" fill="#6d4c41"/></svg>`,
  answer: `<svg viewBox="0 0 100 100"><rect x="18" y="14" width="64" height="76" rx="6" fill="#e8d9b5"/><rect x="28" y="28" width="44" height="4" fill="#6d4c41"/><rect x="28" y="38" width="38" height="4" fill="#8d6e63"/><rect x="28" y="48" width="42" height="4" fill="#8d6e63"/><rect x="28" y="58" width="30" height="4" fill="#8d6e63"/><path d="M60 70 L84 46 L90 52 L66 76 L58 78Z" fill="#37474f"/></svg>`,
  accuse: `<svg viewBox="0 0 100 100"><rect x="20" y="30" width="44" height="18" rx="4" fill="#6d4c41" transform="rotate(-30 42 39)"/><rect x="38" y="40" width="10" height="44" rx="3" fill="#8d6e63" transform="rotate(-30 43 62)"/><rect x="16" y="82" width="56" height="8" rx="3" fill="#4e342e"/><circle cx="78" cy="30" r="12" fill="none" stroke="#c0c0c0" stroke-width="5"/><circle cx="78" cy="58" r="12" fill="none" stroke="#c0c0c0" stroke-width="5"/><rect x="74" y="40" width="8" height="8" fill="#c0c0c0"/></svg>`,
  detectives: `<svg viewBox="0 0 100 100"><path d="M50 8 L84 22 V48 C84 70 68 84 50 92 C32 84 16 70 16 48 V22Z" fill="#c9a96a" stroke="#8a6d3b" stroke-width="3"/><path d="M50 26 L56 42 H72 L59 52 L64 68 L50 58 L36 68 L41 52 L28 42 H44Z" fill="#fff8e1"/></svg>`,
  killer: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="30" ry="6" fill="#000" opacity=".4"/><path d="M28 88 C28 62 38 54 50 54 C62 54 72 62 72 88Z" fill="#1a1a1a"/><circle cx="50" cy="40" r="13" fill="#1a1a1a"/><path d="M26 34 H74 L68 28 H62 L60 16 H40 L38 28 H32Z" fill="#111"/><rect x="38" y="25" width="24" height="4" fill="#9b2226"/><path d="M14 92 C30 80 70 80 86 92" stroke="#cfd8dc" stroke-width="3" fill="none" opacity=".25"/></svg>`,
  arrest: `<svg viewBox="0 0 100 100"><circle cx="34" cy="50" r="18" fill="none" stroke="#cfd8dc" stroke-width="7"/><circle cx="66" cy="50" r="18" fill="none" stroke="#cfd8dc" stroke-width="7"/><rect x="44" y="45" width="12" height="10" fill="#cfd8dc"/></svg>`,
  coroner: `<svg viewBox="0 0 100 100"><rect x="22" y="12" width="56" height="78" rx="5" fill="#fbf5e6" stroke="#8a6d3b" stroke-width="3"/><rect x="38" y="8" width="24" height="10" rx="3" fill="#8a6d3b"/><path d="M32 34 H68 M32 46 H68 M32 58 H60 M32 70 H52" stroke="#6d4c41" stroke-width="4"/><path d="M58 70 L64 76 L76 62" stroke="#9b2226" stroke-width="5" fill="none"/></svg>`
};

// ---------- your look ----------
const myAvatar = () => store.get("pk-avatar", DEFAULT_AVATAR);
function drawLookButtons() { document.querySelectorAll("[data-look]").forEach(b => b.innerHTML = `<span class="av">${avatarSvg(myAvatar())}</span>`); }
document.querySelectorAll("[data-look]").forEach(b => b.addEventListener("click", async () => { const code = await openLook(myAvatar()); if (code) { store.set("pk-avatar", code); drawLookButtons(); } }));
function avatarOf(p) {
  if (p && p.avatar) return p.avatar;
  let h = 0; for (const ch of (p && p.name) || "") h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return PRESETS[h % PRESETS.length].code;
}
const miniAv = code => `<span class="mini-av">${avatarSvg(code)}</span>`;

// ---------- screens ----------
function showScreen(id) {
  ["scrSetup", "scrRoom"].forEach(s => $(s).hidden = s !== id);
  $("meters").hidden = id !== "scrRoom";
  if (id !== "scrRoom") document.body.className = "";
}
let ctrl = null, unsub = null, view = null;
function attach(c) {
  if (unsub) unsub();
  if (ctrl && ctrl !== c) ctrl.destroy();
  ctrl = c; lastSeen = null; revealQueue = []; lastChatN = null; cardOpen = false; askDraft = {}; actionsKey = null;
  showScreen("scrRoom");
  unsub = ctrl.subscribe(v => { view = v; render(); });
}
function backToLobby() {
  if (ctrl) ctrl.destroy();
  if (unsub) unsub();
  ctrl = null; view = null; unsub = null;
  initSetup();
}
const nameOf = id => $(id).value.trim().replace(/\s+/g, " ").slice(0, 16);
function guard(fn) { return async (...a) => { try { await fn(...a); } catch (err) { flash(err.message); } }; }
function flash(text) {
  const h = $("actHint") || $("phaseText"); if (!h) return;
  h.textContent = text;
  if (h.id === "actHint") { h.dataset.flash = "1"; setTimeout(() => { delete h.dataset.flash; }, 3500); }
}

$("formCreate").addEventListener("submit", guard(async e => {
  e.preventDefault();
  const name = nameOf("crName");
  if (!name) return $("crErr").textContent = "Enter your name.";
  $("crErr").textContent = ""; $("btnCreate").disabled = true;
  try { store.set("pk-name", name); const { OnlineMystery } = await online(); attach(await OnlineMystery.create({ name, avatar: myAvatar() })); }
  catch (err) { $("crErr").textContent = err.message; }
  finally { $("btnCreate").disabled = false; }
}));
$("formJoin").addEventListener("submit", async e => {
  e.preventDefault();
  const code = $("jnCode").value.trim().toUpperCase(), name = nameOf("jnName");
  if (code.length !== 6) return $("jnErr").textContent = "Room codes are 6 letters and numbers.";
  if (!name) return $("jnErr").textContent = "Enter your name.";
  $("jnErr").textContent = ""; $("btnJoin").disabled = true;
  try { store.set("pk-name", name); const { OnlineMystery } = await online(); attach(await OnlineMystery.join({ code, name, avatar: myAvatar() })); }
  catch (err) { $("jnErr").textContent = err.message; }
  finally { $("btnJoin").disabled = false; }
});
$("jnCode").addEventListener("change", async () => {
  const code = $("jnCode").value.trim().toUpperCase();
  $("jnRules").textContent = "";
  if (code.length !== 6 || !onlineEnabled) return;
  try {
    const { peekRoom } = await online();
    const r = await peekRoom(code);
    $("jnRules").textContent = !r ? "No open room with that code." : r.game !== "mystery" ? "That code is a different game. Join it from its own page." : `${r.humans} ${r.humans === 1 ? "person" : "people"} in the room${r.running ? " · a case is under way (you'll join the next one)" : ""}`;
  } catch {}
});
$("btnRejoin").addEventListener("click", async () => {
  try { const { OnlineMystery } = await online(); attach(await OnlineMystery.resume()); }
  catch (err) { $("jnErr").textContent = err.message; $("btnRejoin").hidden = true; }
});
const params = new URLSearchParams(location.search);
function initSetup() {
  const name = store.get("pk-name", "");
  if (name) { $("crName").value = name; $("jnName").value = name; }
  drawLookButtons();
  $("formCreate").hidden = $("formJoin").hidden = !onlineEnabled;
  $("onlineOff").hidden = onlineEnabled;
  showScreen("scrSetup");
  if (!onlineEnabled) return;
  if (params.get("code") && params.get("host")) {
    const code = params.get("code").toUpperCase().slice(0, 6), key = params.get("host");
    window.history.replaceState(null, "", location.pathname);
    online().then(m => m.OnlineMystery.claim({ code, hostKey: key })).then(attach).catch(err => { $("jnCode").value = code; $("jnErr").textContent = err.message; });
    return;
  }
  if (params.get("code")) { $("jnCode").value = params.get("code").toUpperCase().slice(0, 6); $("jnCode").dispatchEvent(new Event("change")); }
  online().then(m => { $("btnRejoin").hidden = !m.hasSavedSeat(); }).catch(() => {});
}

// ---------- helpers over the view ----------
const g = () => view && view.view;
let cardOpen = false, lastChatN = null, askDraft = {}, actionsKey = null, lastTurnCue = null;
const charOf = id => g().cast.find(x => x.id === id) || (g().case.victim.id === id ? g().case.victim : null);
const charName = id => (charOf(id) || {}).name || id;
const playerName = s => s === view.me ? "You" : (view.players[s] && view.players[s].name) || "Someone";
const seatLabel = s => `${playerName(s)} (${charName(g().chars[s])})`;
const objName = id => (g().case.objects.find(o => o.id === id) || {}).name || id;
function topicLabel(topic) {
  const i = topic.indexOf(":"), kind = topic.slice(0, i), key = topic.slice(i + 1);
  if (kind === "time") return `Where were you around ${key}, and what did you see?`;
  if (kind === "person") return `What do you know about ${charName(key)}?`;
  return `What do you know about the ${objName(key).toLowerCase()}?`;
}
const roundNo = v => `${v.round + 1} of ${v.rounds}`;

function render() {
  if (!view) return;
  if (view.ended) { backToLobby(); return; }
  const v = g(), me = view.me;
  const phase = !v ? "lobby" : v.finished ? "done" : v.phase;
  const inGame = !!v && me >= 0;
  document.body.className = "mmp-" + phase;   // "mmp-": the phase names are also class names of parts (.mm-ask, .mm-clue, .mm-answer)
  cue.level(phase === "lobby" || phase === "done" || phase === "brief" ? 0 : phase === "accuse" && v.arrestRound ? 2 : 1);
  if (inGame && !v.finished) {
    const mine = myTurn(v, phase);
    const k = mine ? `${v.no}:${v.round}:${phase}` : null;
    if (k && k !== lastTurnCue) cue.sting("turn");
    lastTurnCue = k;
  }
  $("mRound").textContent = v ? (v.finished ? "Over" : v.phase === "brief" ? "Reading" : roundNo(v)) : "–";
  $("mWarrants").textContent = v ? `${v.warrants} left` : "–";
  $("mLevel").textContent = v ? LEVELS[v.case.level] : "–";
  $("mCode").textContent = view.code;

  $("phaseIcon").innerHTML = ICONS[phase === "done" ? v.finished.winner : phase];
  $("phaseTitle").textContent = phaseTitle(v, phase);
  $("phaseText").textContent = bannerText(v, phase, inGame);

  renderCase(v);
  renderCard(v, inGame);
  renderPlayers(v, phase, inGame);
  renderActions(v, phase, inGame);
  renderBoards(v, phase, inGame);
  renderSolution(v);
  renderLobby(v);
  renderLog(v);
  renderChat();
  announce(v);
  tickClock();
}
function myTurn(v, phase) {
  if (phase === "brief") return !v.ready.includes(view.me);
  if (phase === "clue") return v.myClue === null;
  if (phase === "ask") return !v.myQuestion;
  if (phase === "answer") return v.toAnswer.some(q => !q.done);
  if (phase === "accuse") return !v.myAccuse && !v.arrested.includes(view.me);
  return false;
}
function phaseTitle(v, phase) {
  if (phase === "lobby") return "Before the case";
  if (phase === "done") return v.finished.winner === "detectives" ? "Case closed" : "The killer got away";
  if (phase === "brief") return v.case.title;
  if (phase === "clue") return `Round ${v.round + 1}: the evidence`;
  if (phase === "ask") return `Round ${v.round + 1}: questions`;
  if (phase === "answer") return `Round ${v.round + 1}: answers`;
  return v.arrestRound ? `Round ${v.round + 1}: arrest?` : `Round ${v.round + 1}: hunches`;
}
function bannerText(v, phase, inGame) {
  if (phase === "lobby") {
    const people = view.lobby.length;
    return view.isHost ? `${people} ${people === 1 ? "person" : "people"} here. Share the code ${view.code}, pick a case below, and start when everyone's in (4 to 8 players).` : "Waiting for the host to pick a case and start.";
  }
  if (phase === "done") {
    const f = v.finished, k = seatLabel(f.killer);
    return f.winner === "detectives" ? `${k} did it, and the detectives caught them.` : f.how === "warrants" ? `Two wrong arrests. ${k} did it.` : `Out of time. ${k} did it.`;
  }
  if (phase === "brief") return inGame ? "Read your character card (tap it below). Remember: innocents must tell the truth." : "The players are reading their characters.";
  if (phase === "clue") return inGame ? (v.myClue ? `You voted to open "${(v.clues.find(c => c.id === v.myClue) || {}).title}". ${v.clueVoted.length} of ${v.n} have voted.` : "Tap the clue on the evidence board you want turned over.") : "The players are choosing a clue.";
  if (phase === "ask") return inGame ? (v.myQuestion ? `Asked. ${v.asked.length} of ${v.n} questions in.` : "Pick one character and one question.") : "The players are picking their questions.";
  if (phase === "answer") return inGame && v.toAnswer.length ? (v.toAnswer.every(q => q.done) ? "Answered. Waiting for the others…" : `You've been asked ${v.toAnswer.length === 1 ? "a question" : v.toAnswer.length + " questions"}. Pick your answer${v.toAnswer.length === 1 ? "" : "s"}.`) : `Waiting for answers: ${v.answeredCount} of ${v.pendingCount}. They're all shown together.`;
  if (phase === "accuse") {
    if (inGame && v.arrested.includes(view.me)) return "You've been cleared, but you can't vote any more. Keep talking.";
    const need = v.last ? "the most votes arrests" : `${Math.floor((v.n - v.arrested.length) / 2) + 1} votes arrest`;
    return v.arrestRound ? `Talk it over, then vote. ${need[0].toUpperCase() + need.slice(1)}. ${v.warrants} warrant${v.warrants === 1 ? "" : "s"} left.` : "Talk it over, then a secret hunch vote. Only the tally is shown, and nobody gets arrested yet.";
  }
  return "";
}

// ---------- the case file ----------
function renderCase(v) {
  const box = $("caseBox");
  box.hidden = !v;
  if (!v) return;
  const key = `${view.gameNo}:${v.phase === "brief"}`;
  if (box.dataset.key === key) return;
  box.dataset.key = key;
  const c = v.case;
  box.innerHTML = `<details ${v.phase === "brief" ? "open" : ""}><summary><b>${esc(c.title)}</b> <span class="lvl lvl${c.level}">${LEVELS[c.level]}</span> <span class="mm-setting">${esc(c.setting)}</span></summary>
    <p class="mm-intro">${esc(c.intro)}</p>
    <p class="mm-victim"><b>The victim:</b> ${esc(c.victim.name)}. ${esc(c.victim.about)}</p>
    <p class="mm-objects"><b>Objects:</b> ${c.objects.map(o => `<span title="${esc(o.about)}">${esc(o.name)}</span>`).join(" · ")}</p></details>`;
}

function renderCard(v, inGame) {
  const box = $("myCard");
  box.hidden = !inGame;
  $("stage").querySelector(".mm-main").classList.toggle("no-role", !inGame);
  if (!inGame) return;
  const c = v.card;
  const key = `${view.gameNo}:${c.liesLeft}`;
  $("cardToggle").setAttribute("aria-expanded", cardOpen);
  $("cardHint").textContent = cardOpen ? "Tap to hide" : "Tap to look";
  $("cardBody").hidden = !cardOpen;
  box.classList.toggle("killer", c.killer && cardOpen);
  if ($("cardBody").dataset.key === key) return;
  $("cardBody").dataset.key = key;
  const answers = Object.entries(c.answers).filter(([t]) => t.startsWith("time:") || c.answers[t] !== "Nothing useful comes to mind.");
  $("cardBody").innerHTML = `
    <h3>${esc(c.name)} <small>${esc(c.role)}</small></h3>
    ${c.killer ? `<div class="mm-killer"><b>You are the killer.</b><p>${esc(c.killerBrief)}</p>
      <p><b>Your cover story</b> (said for you, free): ${Object.entries(c.cover).map(([t, s]) => `<br><i>${esc(topicLabel(t))}</i> “${esc(s)}”`).join("")}</p>
      <p><b>Lies left:</b> ${c.liesLeft}. Use one when the truth would hurt.</p>
      <details><summary>What every clue will show</summary><ul>${c.allClues.map(x => `<li><b>${esc(x.title)}:</b> ${esc(x.text)}</li>`).join("")}</ul></details></div>` : ""}
    <p>${esc(c.brief)}</p>
    ${c.secret ? `<p class="mm-secret"><b>Your secret:</b> ${esc(c.secret)}${c.dodge.length ? ` You may refuse to answer: ${c.dodge.map(t => esc(topicLabel(t))).join("; ")}` : ""}</p>` : ""}
    <details><summary>What you'll say if asked</summary><dl>${answers.map(([t, s]) => `<dt>${esc(topicLabel(t))}</dt><dd>${esc(s)}</dd>`).join("")}</dl></details>`;
}
$("cardToggle").addEventListener("click", () => { cardOpen = !cardOpen; render(); });

// ---------- players ----------
function lastTally(v) {
  for (let i = v.log.length - 1; i >= 0; i--) { const e = v.log[i]; if (e.type === "hunch" || e.type === "arrest vote") return e.tally; }
  return null;
}
function renderPlayers(v, phase, inGame) {
  const box = $("players"); box.innerHTML = "";
  if (!v) {
    view.lobby.forEach(p => {
      const el = document.createElement("div"); el.className = "wp";
      el.innerHTML = `<div class="pic">${avatarSvg(avatarOf(p))}</div><div class="nm"></div><div class="tag"></div>`;
      el.querySelector(".nm").textContent = p.name;
      el.querySelector(".tag").textContent = p.host ? "Host" : p.bot ? "Bot" : "";
      box.appendChild(el);
    });
    return;
  }
  const me = view.me;
  const voting = phase === "accuse" && inGame && !v.arrested.includes(me);
  const tally = phase === "accuse" ? null : lastTally(v);
  const done = phase === "brief" ? v.ready : phase === "clue" ? v.clueVoted : phase === "ask" ? v.asked : phase === "accuse" ? v.accVoted : [];
  view.players.forEach((p, s) => {
    const cleared = v.arrested.includes(s);
    const clickable = voting && s !== me && !cleared;
    const el = document.createElement(clickable ? "button" : "div");
    if (clickable) el.type = "button";
    const chosen = v.myAccuse && v.myAccuse.target === s;
    const ch = charOf(v.chars[s]);
    el.className = "wp mm-p" + (s === me ? " me" : "") + (cleared ? " cleared" : "") + (chosen ? " picked" : "")
      + (v.finished && v.finished.killer === s ? " culprit" : "") + (!p.here ? " away" : "");
    el.innerHTML = `<div class="pic">${avatarSvg(avatarOf(p))}</div><div class="nm"></div><div class="ch"></div><div class="tag"></div>`;
    el.querySelector(".nm").textContent = (s === me ? "You" : p.name) + (p.here ? "" : " · left");
    el.querySelector(".ch").textContent = `${ch.name}, ${ch.role.toLowerCase()}`;
    el.querySelector(".tag").textContent = cleared ? "cleared" : v.finished && v.finished.killer === s ? "the killer" : done.includes(s) ? "✓" : "";
    if (tally && tally[s]) { const b = document.createElement("div"); b.className = "votes"; b.textContent = tally[s]; b.title = "Votes last time"; el.appendChild(b); }
    if (clickable) el.onclick = guard(async () => { await ctrl.accuse(s, currentWeapon()); sound("chips", 0); });
    el.setAttribute("aria-label", `${p.name}, playing ${ch.name}${cleared ? ", cleared" : ""}`);
    box.appendChild(el);
  });
  v.cast.filter(x => x.seat < 0).forEach(x => {
    const el = document.createElement("div"); el.className = "wp mm-p absent";
    el.innerHTML = `<div class="pic mm-silhouette">${ICONS.killer}</div><div class="nm"></div><div class="ch"></div><div class="tag">not played</div>`;
    el.querySelector(".nm").textContent = x.name;
    el.querySelector(".ch").textContent = x.role.toLowerCase();
    el.title = `${x.name}: ${x.about} Nobody plays this character; they still answer questions.`;
    box.appendChild(el);
  });
}

// ---------- actions ----------
const currentWeapon = () => { const sel = $("accWeapon"); return sel && sel.value ? sel.value : (g().myAccuse && g().myAccuse.weapon) || null; };
function renderActions(v, phase, inGame) {
  const box = $("actions");
  // rebuild only when what I can do changes, so a half-picked question survives other players' moves
  const key = JSON.stringify([view.gameNo, phase, v && v.round, inGame, view.isHost, v && v.myQuestion, v && v.myAccuse, v && v.toAnswer, v && v.ready.includes(view.me), phase === "lobby" || phase === "done" ? [view.lobby.length, view.settings] : 0]);
  if (actionsKey !== key) { actionsKey = key; buildActions(box, v, phase, inGame); }
  const hint = $("actHint");
  if (hint && !hint.dataset.flash) hint.textContent = actionHint(v, phase, inGame);
}
function actionHint(v, phase, inGame) {
  if (phase === "lobby" || phase === "done") return view.isHost ? (view.lobby.length < 4 ? `Need at least 4 players: ${view.lobby.length} here.` : startNote()) : "Waiting for the host to start.";
  if (!inGame) return "Watching this case. You'll be dealt in next time.";
  if (phase === "brief") return v.ready.includes(view.me) ? `${v.ready.length} of ${v.n} ready.` : "Take your time: the rest of the game leans on what's on your card.";
  if (phase === "clue") return "Tap a face-down clue on the evidence board below.";
  if (phase === "ask") return v.myQuestion ? `${v.asked.length} of ${v.n} questions in. You can change yours until time's up.` : "Everyone sees every question and answer once they're in.";
  if (phase === "answer") return v.toAnswer.length ? "Nobody sees who answered when: all answers appear together." : `${v.answeredCount} of ${v.pendingCount} answers in.`;
  if (phase === "accuse") return v.arrested.includes(view.me) ? "You've been cleared: no vote." : v.myAccuse ? `${v.accVoted.length} of ${v.n - v.arrested.length} have voted. You can change your vote.` : "Tap a player to vote for them, or hold off.";
  return "";
}
function startNote() {
  const n = view.lobby.length, s = view.settings;
  if (s.caseId === "random") return `${n} players: a random ${s.level ? LEVELS[s.level] + " " : ""}case.`;
  const c = view.catalog.find(x => x.id === s.caseId);
  return c && (n < c.min || n > c.max) ? `"${c.title}" needs ${c.min} to ${c.max} players.` : `${n} players: "${c ? c.title : "?"}".`;
}
function buildActions(box, v, phase, inGame) {
  box.innerHTML = "";
  const hint = document.createElement("div"); hint.className = "hint"; hint.id = "actHint"; box.appendChild(hint);
  const btn = (label, cls, fn, parent = box) => { const b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = label; b.onclick = guard(fn); parent.appendChild(b); return b; };
  if (phase === "lobby" || phase === "done") {
    if (view.isHost) { const b = btn(phase === "done" ? "Next case" : "Start the case", "primary", () => ctrl.start()); b.disabled = view.lobby.length < 4; }
    return;
  }
  if (!inGame) return;
  if (phase === "brief") {
    if (!v.ready.includes(view.me)) btn("I've read my card", "primary", async () => { await ctrl.ready(); });
    else btn("Ready ✓", "ghost", async () => {}).disabled = true;
  } else if (phase === "ask") {
    buildAskForm(box, v);
  } else if (phase === "answer") {
    v.toAnswer.forEach(q => {
      const card = document.createElement("div"); card.className = "mm-answer";
      card.innerHTML = `<div class="q">Someone asks <b>${esc(charName(q.char))}</b>: ${esc(topicLabel(q.topic))}</div>`;
      const row = document.createElement("div"); row.className = "opts"; card.appendChild(row);
      q.options.forEach(o => {
        const label = o.mode === "truth" ? "Tell it" : o.mode === "dodge" ? "Refuse (your secret)" : `Lie (${v.card.liesLeft} left)`;
        const b = document.createElement("button"); b.type = "button"; b.className = "mm-opt " + o.mode + (q.done ? "" : "");
        b.innerHTML = `<b>${label}</b><span>“${esc(o.text)}”</span>`;
        b.disabled = q.done;
        b.onclick = guard(async () => { await ctrl.answer(q.i, o.mode); sound("deal", 0); });
        row.appendChild(b);
      });
      if (q.done) card.classList.add("done");
      box.appendChild(card);
    });
  } else if (phase === "accuse" && !v.arrested.includes(view.me)) {
    if (v.arrestRound) {
      const wrap = document.createElement("label"); wrap.className = "mm-weapon";
      wrap.innerHTML = `<span>Weapon (for bragging rights)</span><select id="accWeapon" class="text-input"><option value="">Not sure</option>${v.case.objects.map(o => `<option value="${esc(o.id)}">${esc(o.name)}</option>`).join("")}</select>`;
      box.appendChild(wrap);
      const sel = wrap.querySelector("select");
      if (v.myAccuse && v.myAccuse.weapon) sel.value = v.myAccuse.weapon;
      sel.onchange = guard(async () => { if (v.myAccuse && v.myAccuse.target >= 0) await ctrl.accuse(v.myAccuse.target, currentWeapon()); });
    }
    if (v.myAccuse && v.myAccuse.target >= 0) { const d = document.createElement("div"); d.className = "mm-myvote"; d.textContent = `Your vote: ${seatLabel(v.myAccuse.target)}`; box.appendChild(d); }
    btn(v.myAccuse && v.myAccuse.target === -1 ? "Holding off ✓" : v.arrestRound ? "No arrest yet" : "No hunch yet", v.myAccuse && v.myAccuse.target === -1 ? "primary" : "ghost", () => ctrl.accuse(-1, null));
  }
}
function buildAskForm(box, v) {
  const myId = v.card.id;
  const form = document.createElement("div"); form.className = "mm-ask";
  const others = v.cast.filter(x => x.id !== myId);
  if (!askDraft.char || !others.some(x => x.id === askDraft.char)) askDraft = { char: (v.myQuestion && v.myQuestion.char) || "", kind: "time", topic: "" };
  if (v.myQuestion && askDraft.topic === "") { askDraft.char = v.myQuestion.char; askDraft.topic = v.myQuestion.topic; askDraft.kind = v.myQuestion.topic.slice(0, v.myQuestion.topic.indexOf(":")); }
  form.innerHTML = `
    <label><span>Ask</span><select id="askChar" class="text-input"><option value="">Who?</option>${others.map(x => `<option value="${esc(x.id)}">${esc(x.name)}${x.seat >= 0 ? ` (${esc(playerName(x.seat))})` : " (not played)"}</option>`).join("")}</select></label>
    <label><span>About</span><select id="askKind" class="text-input"><option value="time">A time</option><option value="person">A person</option><option value="object">An object</option></select></label>
    <label><span>Which</span><select id="askTopic" class="text-input"></select></label>`;
  box.appendChild(form);
  const fillTopics = () => {
    const sel = $("askTopic"), c = v.case;
    const list = askDraft.kind === "time" ? c.times.map(t => ["time:" + t, t])
      : askDraft.kind === "person" ? [[`person:${c.victim.id}`, c.victim.name + " (the victim)"], ...v.cast.filter(x => x.id !== askDraft.char).map(x => [`person:${x.id}`, x.name])]
      : c.objects.map(o => [`object:${o.id}`, o.name]);
    sel.innerHTML = list.map(([k, l]) => `<option value="${esc(k)}">${esc(l)}</option>`).join("");
    if (list.some(([k]) => k === askDraft.topic)) sel.value = askDraft.topic; else askDraft.topic = list[0][0];
    $("askPreview").textContent = askDraft.char ? `${charName(askDraft.char)}, ${topicLabel(askDraft.topic).replace(/^./, ch => ch.toLowerCase())}` : "";
  };
  const preview = document.createElement("div"); preview.className = "mm-preview"; preview.id = "askPreview"; box.appendChild(preview);
  $("askChar").value = askDraft.char; $("askKind").value = askDraft.kind;
  $("askChar").onchange = () => { askDraft.char = $("askChar").value; fillTopics(); };
  $("askKind").onchange = () => { askDraft.kind = $("askKind").value; askDraft.topic = ""; fillTopics(); };
  $("askTopic").onchange = () => { askDraft.topic = $("askTopic").value; fillTopics(); };
  fillTopics();
  const b = document.createElement("button"); b.type = "button"; b.className = "primary";
  b.textContent = v.myQuestion ? "Change my question" : "Ask";
  b.onclick = guard(async () => { if (!askDraft.char) throw new Error("Pick who to ask."); await ctrl.ask(askDraft.char, askDraft.topic); sound("deal", 0); });
  box.appendChild(b);
}

// ---------- coroner, evidence, questions, notebook ----------
function renderBoards(v, phase, inGame) {
  $("boards").hidden = !v;
  if (!v) return;
  const cor = $("coroner"); cor.innerHTML = "";
  if (!v.coroner.length) cor.innerHTML = `<li class="note">The first line comes with round 1.</li>`;
  v.coroner.forEach((line, i) => { const li = document.createElement("li"); li.textContent = line; if (i === v.coroner.length - 1 && !v.finished) li.className = "new"; cor.appendChild(li); });

  const box = $("clues"); box.innerHTML = "";
  const choosing = phase === "clue" && inGame;
  v.clues.forEach(cl => {
    const el = document.createElement(choosing && !cl.open ? "button" : "div");
    if (el.tagName === "BUTTON") el.type = "button";
    el.className = "mm-clue" + (cl.open ? " open" : "") + (v.myClue === cl.id ? " mine" : "") + (cl.open && v.opened[v.opened.length - 1] === cl.id && !v.finished ? " fresh" : "") + (!cl.open && v.finished ? " never" : "");
    el.innerHTML = `<b></b>${cl.text ? "<p></p>" : `<span class="face">${cl.open ? "" : "?"}</span>`}`;
    el.querySelector("b").textContent = cl.title;
    if (cl.text) el.querySelector("p").textContent = cl.text;
    if (el.tagName === "BUTTON") el.onclick = guard(async () => { await ctrl.voteClue(cl.id); sound("chips", 0); });
    box.appendChild(el);
  });

  const qa = $("qa");
  const qaKey = `${view.gameNo}:${v.qa.length}:${!!v.finished}`;
  if (qa.dataset.key !== qaKey) {
    qa.dataset.key = qaKey; qa.innerHTML = "";
    if (!v.qa.length) qa.innerHTML = `<div class="note">Nothing asked yet.</div>`;
    for (let r = v.round; r >= 0; r--) {
      const rows = v.qa.filter(q => q.round === r);
      if (!rows.length) continue;
      const h = document.createElement("div"); h.className = "hand-sep"; h.textContent = `Round ${r + 1}`; qa.appendChild(h);
      rows.forEach(q => {
        const d = document.createElement("div"); d.className = "mm-q" + (q.lie ? " lie" : "");
        d.innerHTML = `<div class="who"></div><div class="said"></div>`;
        d.querySelector(".who").textContent = `${seatLabel(q.from)} asked ${charName(q.char)}: ${topicLabel(q.topic)}`;
        d.querySelector(".said").textContent = `“${q.text}”${q.lie ? "  (a lie)" : ""}`;
        qa.appendChild(d);
      });
    }
  }
  const notesKey = `mm-notes:${view.code}:${view.gameNo}`;
  if ($("notes").dataset.key !== notesKey) { $("notes").dataset.key = notesKey; $("notes").value = store.get(notesKey, ""); }
}
$("notes").addEventListener("input", () => store.set($("notes").dataset.key, $("notes").value));

function renderSolution(v) {
  const box = $("solution");
  box.hidden = !(v && v.finished);
  if (box.hidden) return;
  const key = `${view.gameNo}`;
  if (box.dataset.key === key) return;
  box.dataset.key = key;
  const f = v.finished;
  box.innerHTML = `<h2>${f.winner === "detectives" ? "Solved" : "Unsolved"}: ${esc(v.case.title)}</h2>
    <p><b>The killer:</b> ${esc(charName(f.killerChar))}, played by ${esc(playerName(f.killer))}. <b>The weapon:</b> ${esc(objName(f.weapon))}.</p>
    <p>${esc(f.how)}</p>
    <h3>What gave it away</h3><ul>${f.giveaways.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${f.sharp.length ? `<p class="note">Named the weapon too: ${f.sharp.map(s => esc(playerName(s))).join(", ")}.</p>` : ""}`;
}

// ---------- the room ----------
function renderLobby(v) {
  const list = $("lobbyList"); list.innerHTML = "";
  view.lobby.forEach(p => {
    const row = document.createElement("div"); row.className = "pl";
    row.innerHTML = `<span>${miniAv(avatarOf(p))}<span></span></span><span class="pts"></span>`;
    row.children[0].lastChild.textContent = p.name + (p.name === view.myName ? " (you)" : "");
    row.children[1].textContent = [p.host && "host", p.bot && "bot", p.playing === false && v && !v.finished && "next case"].filter(Boolean).join(" · ");
    list.appendChild(row);
  });
  const sb = $("settingsBox");
  sb.hidden = !(view.isHost && !view.running);
  if (!sb.hidden) {
    const sel = $("sCase");
    const ck = JSON.stringify([view.catalog.length, view.played]);
    if (sel.dataset.key !== ck) {
      sel.dataset.key = ck;
      sel.innerHTML = `<option value="random">A random case</option>` + [1, 2, 3, 4].map(l => `<optgroup label="${LEVELS[l]}">${view.catalog.filter(c => c.level === l).map(c => `<option value="${esc(c.id)}">${esc(c.title)} · ${c.min}–${c.max} players${view.played.includes(c.id) ? " · played" : ""}</option>`).join("")}</optgroup>`).join("");
    }
    [["sCase", "caseId"], ["sLevel", "level"], ["sRead", "readSeconds"], ["sClue", "clueSeconds"], ["sAsk", "askSeconds"], ["sAnswer", "answerSeconds"], ["sTalk", "talkSeconds"]]
      .forEach(([id, k]) => { if (document.activeElement !== $(id)) $(id).value = String(view.settings[k]); });
    $("levelField").hidden = view.settings.caseId !== "random";
    $("btnAddBot").disabled = view.lobby.length >= 8;
    $("btnRemoveBot").disabled = !view.lobby.some(p => p.bot);
  }
  $("btnHostLink").hidden = !(view.isHost && view.hostKey);
  $("btnClose").hidden = !view.isHost;
  const wins = $("winsList"); wins.innerHTML = "";
  if (!view.wins.length) wins.innerHTML = '<div class="note">No cases finished yet.</div>';
  view.wins.forEach(w => { const r = document.createElement("div"); r.className = "pl"; r.innerHTML = "<span></span><b></b>"; r.firstChild.textContent = w.name + (w.sharp ? ` · ${w.sharp}🔍` : ""); r.lastChild.textContent = `${w.wins} of ${w.games}`; wins.appendChild(r); });
}
$("sCase").addEventListener("change", guard(() => ctrl.settings({ caseId: $("sCase").value })));
$("btnAddBot").addEventListener("click", guard(() => ctrl.addBot()));
$("btnRemoveBot").addEventListener("click", guard(() => ctrl.removeBot()));
for (const [id, k] of [["sLevel", "level"], ["sRead", "readSeconds"], ["sClue", "clueSeconds"], ["sAsk", "askSeconds"], ["sAnswer", "answerSeconds"], ["sTalk", "talkSeconds"]]) $(id).addEventListener("change", guard(() => ctrl.settings({ [k]: +$(id).value })));

// the story so far
function tallyText(t) { const e = Object.entries(t || {}).sort((a, b) => b[1] - a[1]); return e.length ? e.map(([s, n]) => `${seatLabel(+s)} ${n}`).join(", ") : "nobody"; }
function storyLine(v, e) {
  if (e.type === "round") return `Round ${e.round + 1}. Coroner: ${v.coroner[e.round] || "…"}`;
  if (e.type === "clue") return `Evidence opened: ${(v.clues.find(c => c.id === e.id) || {}).title}${e.votes ? ` (${e.votes} vote${e.votes === 1 ? "" : "s"}${e.tie ? ", tie drawn at random" : ""})` : " (no votes, drawn at random)"}.`;
  if (e.type === "qa") return `${e.count} question${e.count === 1 ? "" : "s"} answered.`;
  if (e.type === "hunch") return `Hunches: ${tallyText(e.tally)}.`;
  if (e.type === "arrest vote") return e.target >= 0 ? `Arrest vote: ${tallyText(e.tally)}.` : `No arrest. Votes: ${tallyText(e.tally)}${e.needed === "most" ? "" : ` (${e.needed} needed)`}.`;
  if (e.type === "arrest") return `${seatLabel(e.seat)} was arrested, and is innocent.`;
  if (e.type === "end") return e.winner === "detectives" ? "The killer was arrested. Case closed." : "The killer got away.";
  return "";
}
function renderLog(v) {
  const box = $("log");
  if (!v) { box.innerHTML = '<div class="note">The case hasn\'t started.</div>'; return; }
  box.innerHTML = "";
  v.log.forEach(e => { const t = storyLine(v, e); if (!t) return; const d = document.createElement("div"); d.textContent = t; if (e.type === "round") d.className = "hand-sep"; box.appendChild(d); });
  box.scrollTop = box.scrollHeight;
}

// ---------- the big announcements ----------
let lastSeen = null, revealQueue = [], revealTimer = 0;
function announce(v) {
  if (!v) return;
  const key = view.gameNo;
  if (!lastSeen || lastSeen.game !== key) {
    const fresh = v.log.length === 0;
    lastSeen = { game: key, n: fresh ? 0 : v.log.length };
    if (fresh && view.me >= 0) queueReveal("brief", `You are ${v.card.name}`, `${v.card.role}. ${v.card.killer ? "And you are the killer. Nobody else knows." : "You're innocent, so tell the truth."}`);
  }
  for (const e of v.log.slice(lastSeen.n)) {
    if (e.type === "round") queueReveal("coroner", `Round ${e.round + 1}`, `Coroner: ${v.coroner[e.round] || ""}`);
    else if (e.type === "clue") { const c = v.clues.find(x => x.id === e.id) || {}; queueReveal("clue", c.title || "Evidence", c.text || ""); }
    else if (e.type === "hunch") queueReveal("accuse", "Hunches", tallyText(e.tally));
    else if (e.type === "arrest vote" && e.target < 0) queueReveal("accuse", "No arrest", `Votes: ${tallyText(e.tally)}.`);
    else if (e.type === "arrest") { cue.sting("big"); queueReveal("arrest", `${playerName(e.seat)} is arrested`, `${charName(v.chars[e.seat])} is innocent. ${v.warrants} warrant${v.warrants === 1 ? "" : "s"} left, and the killer gets another lie.`); }
    else if (e.type === "end") {
      if (view.me >= 0) cue.sting(v.finished && v.finished.winners.includes(view.me) ? "win" : "lose");
      queueReveal(e.winner, e.winner === "detectives" ? "Case closed!" : "The killer got away", `${charName(v.finished.killerChar)} did it, with the ${objName(v.finished.weapon).toLowerCase()}.`);
    }
  }
  lastSeen.n = v.log.length;
}
function queueReveal(icon, title, text) {
  revealQueue.push({ icon, title, text });
  if (revealQueue.length === 1) showReveal();
}
function showReveal() {
  const r = revealQueue[0]; if (!r) return;
  $("revealIcon").innerHTML = ICONS[r.icon] || "";
  $("revealTitle").textContent = r.title; $("revealText").textContent = r.text;
  $("reveal").hidden = false;
  sound(r.icon === "killer" || r.icon === "arrest" ? "allin" : r.icon === "detectives" ? "win" : "pot", 0);
  clearTimeout(revealTimer);
  revealTimer = setTimeout(nextReveal, r.icon === "clue" || r.icon === "coroner" ? 4500 : 3200);
}
function nextReveal() { clearTimeout(revealTimer); revealQueue.shift(); $("reveal").hidden = true; if (revealQueue.length) setTimeout(showReveal, 200); }
$("reveal").addEventListener("click", nextReveal);

// ---------- the clock ----------
function tickClock() {
  if (!view) return;
  const left = view.deadline && view.phaseMs ? Math.max(0, Math.min(100, (view.deadline - Date.now()) / view.phaseMs * 100)) : 0;
  $("phaseBar").style.width = left + "%";
}
setInterval(tickClock, 250);

// ---------- chat ----------
function renderChat() {
  const box = $("chatLog"); box.innerHTML = "";
  if (!view.chat.length) box.innerHTML = `<div class="note">No messages yet.</div>`;
  view.chat.forEach(c => {
    const d = document.createElement("div"); d.className = "chat-line all" + (c.kind === "react" ? " react" : "");
    d.innerHTML = "<b></b> <span></span>"; d.firstChild.textContent = c.name; d.lastChild.textContent = c.kind === "react" ? c.emoji : c.text;
    box.appendChild(d);
  });
  box.scrollTop = box.scrollHeight;
  $("chatInput").disabled = !view.canPost.all;
  const newest = view.chat.length ? view.chat[view.chat.length - 1].n : 0;
  if (lastChatN !== null && newest > lastChatN) sound("chat", 0);
  lastChatN = newest;
}
REACTIONS.forEach(e => {
  const b = document.createElement("button"); b.type = "button"; b.className = "react-btn"; b.textContent = e; b.setAttribute("aria-label", "Send " + e);
  b.onclick = guard(() => ctrl.react(e));
  $("chatReacts").appendChild(b);
});
$("chatForm").addEventListener("submit", guard(async e => { e.preventDefault(); const t = $("chatInput").value.trim(); if (!t) return; await ctrl.chat(t); $("chatInput").value = ""; }));

// ---------- room tools ----------
$("btnLook").onclick = guard(async () => { const code = await openLook(myAvatar()); if (!code) return; store.set("pk-avatar", code); drawLookButtons(); await ctrl.setPrefs({ avatar: code }); });
$("btnCopyLink").onclick = async () => {
  const url = `${location.origin}${location.pathname}?code=${view.code}`;
  try { await navigator.clipboard.writeText(url); $("btnCopyLink").textContent = "Link copied"; } catch { $("btnCopyLink").textContent = url; }
  setTimeout(() => $("btnCopyLink").textContent = "Copy invite link", 2500);
};
$("btnHostLink").onclick = async () => {
  const url = `${location.origin}${location.pathname}?code=${view.code}&host=${view.hostKey}`;
  try { await navigator.clipboard.writeText(url); $("btnHostLink").textContent = "Host link copied. Keep it private"; } catch { $("btnHostLink").textContent = url; }
  setTimeout(() => $("btnHostLink").textContent = "Copy host link", 3500);
};
let leaveArmed = 0, closeArmed = 0;
$("btnLeave").onclick = guard(async () => {
  if (!leaveArmed) { leaveArmed = setTimeout(() => { leaveArmed = 0; $("btnLeave").textContent = "Leave the room"; }, 4000); $("btnLeave").textContent = view.running && view.me >= 0 ? "Tap again: your character carries on without you" : "Tap again to leave"; return; }
  clearTimeout(leaveArmed); leaveArmed = 0;
  await ctrl.leave().catch(() => {});
  backToLobby();
});
$("btnClose").onclick = guard(async () => {
  if (!closeArmed) { closeArmed = setTimeout(() => { closeArmed = 0; $("btnClose").textContent = "Close room for good"; }, 4000); $("btnClose").textContent = "Tap again to close the room"; return; }
  clearTimeout(closeArmed); closeArmed = 0;
  await ctrl.close();
});

initSetup();
