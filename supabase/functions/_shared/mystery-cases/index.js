// Every Murder Mystery case, in menu order. Add a case: write the file (see README.md), import it here,
// run `node tools/mystery-seal.mjs` to seal its solution, then `node --test mystery.test.mjs`.
import lastToast from "./01-last-toast.js";
import nightTrain from "./02-night-train.js";
import gamelan from "./03-gamelan.js";
import rooftopPool from "./04-rooftop-pool.js";
import fogDieng from "./05-fog-dieng.js";
import finalLecture from "./06-final-lecture.js";
import weddingEve from "./07-wedding-eve.js";
import deadAir from "./08-dead-air.js";
import belowDeck from "./09-below-deck.js";
import masquerade from "./10-masquerade.js";

export const CASES = [lastToast, nightTrain, gamelan, rooftopPool, fogDieng, finalLecture, weddingEve, deadAir, belowDeck, masquerade];
export const caseById = id => CASES.find(c => c.id === id) || null;
