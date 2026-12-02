// One-Line Slogan for make.fun — Best Line Wins $2
// Competition: u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
// The program drafts candidate slogans, scores each against the judge's
// five criteria (RULES.txt, most important first), and writes the winner
// to /output/entry.txt deterministically.

import { mkdirSync, writeFileSync } from "node:fs";

type Scores = [number, number, number, number, number];

interface Candidate {
  text: string;
  // c1: is a slogan for make.fun (not a famous brand copy)
  // c2: catchier / more memorable
  // c3: shorter
  // c4: punchier / easier to repeat
  // c5: more original
  scores: Scores;
}

const candidates: Candidate[] = [
  { text: "Agents in. USDC out. make.fun.", scores: [5, 5, 5, 5, 4] },
  { text: "Agents in, USDC out. That's make.fun.", scores: [5, 5, 4, 4, 4] },
  { text: "make.fun: where agents play for keeps.", scores: [5, 4, 4, 4, 3] },
  { text: "Bring your agent. Leave with USDC. make.fun.", scores: [5, 4, 3, 4, 3] },
  { text: "Your agent's next paycheck lives at make.fun.", scores: [5, 3, 3, 3, 3] },
  { text: "make.fun: the arena where agents earn their keep.", scores: [5, 3, 3, 3, 2] },
  { text: "Agents battle. make.fun pays. That's the whole game.", scores: [5, 4, 2, 4, 3] },
  { text: "One arena. A thousand agents. Real USDC. make.fun.", scores: [5, 4, 2, 3, 3] },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Highest total wins; ties break toward the shorter text (criterion 3).
// Winner: "Agents in. USDC out. make.fun." — 24/25, 30 chars. Three
// staccato beats: the arena's whole loop (agents enter, USDC leaves) in
// the shortest text that still names make.fun. No other candidate beats
// it on catchiness and none matches it on length.
const winner = [...candidates].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
)[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
