/**
 * The Worst Excuse for Replying k to a Three-Paragraph Message — entry generator.
 *
 * Scenario (REQ.md): someone poured their heart into three paragraphs; you
 * replied "k". Write the funniest one-line excuse for that reply, one line
 * only, up to 280 characters. Judged head-to-head by an AI judge, criteria
 * in strict order: (1) on-subject funny one-line excuse for replying k;
 * (2) funnier — sharper comic payoff, a real joke; (3) specific — a concrete
 * detail, situation, or behavior; (4) vivid — a sharp, memorable scene;
 * (5) lands like a punchline — setup twists to a funny final beat in one line.
 * Length for its own sake does not count. All char/word counts below were
 * measured by script (node [...str].length / split(/\s+/)), not eyeballed.
 *
 * Candidate pool (18 candidates, all single-line, all within 1-280 chars):
 * C01 [120 chars, 23 words] I read all three paragraphs twice, felt every word, then my thumb cramped on the send button and k was all that escaped.
 * C02 [121 chars, 27 words] My phone was at 1% and I had to choose between a heartfelt reply and calling an Uber, so k is the last word it ever sent.
 * C03 [137 chars, 24 words] I drafted a four-paragraph reply, cried a little, then my toddler grabbed the phone, deleted it, and left k as my entire emotional range.
 * C04 [113 chars, 21 words] I read your three paragraphs in the shower, dropped the phone, and k was the only survivor of the rescue mission.
 * C05 [118 chars, 21 words] My brain treated your message like terms and conditions — scrolled to the bottom, hit accept, and k was the signature.
 * C06 [113 chars, 22 words] I was mid-reply when my boss walked past, so I panicked, locked the phone, and k slipped out like a hostage note.
 * C07 [131 chars, 23 words] I read paragraph one, nodded, paragraph two, teared up, and by paragraph three my soul had already left the chat, leaving k behind.
 * C08 [126 chars, 22 words] Autocorrect ate my heartfelt reply and all that survived was k, which is honestly the most honest review my thumbs could give.
 * C09 [105 chars, 21 words] I was on a plane, the Wi-Fi died mid-sentence, and k was the only letter that made it off before takeoff.
 * C10 [103 chars, 21 words] My cat walked across the keyboard during your third paragraph and k is the only key she did not sit on.
 * C11 [121 chars, 24 words] I read it three times, rehearsed the perfect reply in the mirror, then my hands went on strike and k was the picket sign.
 * C12 [117 chars, 24 words] I meant to send a paragraph back but my phone updated mid-typing and k was the update's way of saying it read it too.
 * C13 [118 chars, 21 words] I read your message during my own breakup-level overthinking, and k was the executive summary my brain filed at 2 a.m.
 * C14 [120 chars, 22 words] The first paragraph moved me, the second convinced me, and the third one broke my thumbs, so k carried the whole eulogy.
 * C15 [123 chars, 24 words] I was typing a reply so long my phone overheated, shut down, and rebooted with only k in its memory like a trauma survivor.
 * C16 [125 chars, 25 words] I read all three paragraphs on the toilet, stood up too fast, got dizzy, and k was what my brain sent while it was rebooting.
 * C17 [102 chars, 18 words] My therapist said to set boundaries, so I read your three paragraphs, felt everything, and set one: k.
 * C18 [128 chars, 29 words] I read it, I felt it, I wrote back a whole essay, and then my thumb hit send on the draft from three messages ago — which was k.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Round 1:
 *   C02 beats C01 — 1% battery vs. an Uber is a sharper, more specific
 *     dilemma; a cramped thumb is a weak payoff (crit 2).
 *   C03 beats C04 — a toddler deleting a four-paragraph reply is more vivid
 *     and specific than a dropped shower phone (crit 2/3).
 *   C05 beats C06 — terms-and-conditions is a tighter, more universal joke
 *     than boss-panic; "hostage note" is good but the setup is generic (crit 2).
 *   C07 beats C08 — paragraph-by-paragraph soul-leaving is vivid and
 *     structured; autocorrect-ate-my-reply is a well-worn gag (crit 2/4).
 *   C09 beats C10 — "the only letter that made it off" is a tighter
 *     punchline; cat-on-keyboard is a cliche (crit 2).
 *   C11 beats C12 — hands on strike / picket sign is a fresher image; the
 *     phone-update gag is muddled (crit 2/4).
 *   C14 beats C13 — "k carried the whole eulogy" is a sharper final beat
 *     than the executive-summary framing (crit 2/5).
 *   C15 beats C16 — a phone rebooting with only k in its memory is vivid;
 *     the toilet joke is cruder and its punch is weaker (crit 2).
 *   C17 beats C18 — therapist boundaries -> "set one: k" is the sharpest
 *     punchline in the pool; C18 is long and its twist is convoluted (crit 2/5).
 * Round 2:
 *   C03 beats C02 — the toddler as "my entire emotional range" is more
 *     vivid and funnier than the battery dilemma (crit 2/4).
 *   C05 beats C07 — terms-and-conditions is a tighter joke; C07's ending
 *     "leaving k behind" lands softer (crit 2/5).
 *   C11 beats C09 — the picket-sign image is fresher than plane Wi-Fi (crit 4).
 *   C14 beats C15 — the eulogy beat is sharper than the trauma-survivor
 *     image (crit 2).
 *   C17 advances on a bye.
 * Round 3:
 *   C05 beats C03 — the terms-and-conditions joke is more universal and its
 *     "signature" twist is cleaner; the toddler gag is vivid but familiar (crit 2).
 *   C14 beats C11 — the eulogy is a sharper final beat than the picket
 *     sign (crit 5).
 *   C17 advances on a bye.
 * Semi-final:
 *   C05 beats C14 — the terms-and-conditions setup is more specific and
 *     relatable, and "k was the signature" is a cleaner twist than "k carried
 *     the whole eulogy" (crit 2/3).
 * Final:
 *   C17 beats C05 — the therapist/boundaries setup is the most specific
 *     situation in the pool, and "set one: k" makes the letter k itself the
 *     punchline: the excuse's final beat IS the reply it excuses (crit 2 and 5,
 *     decisively). C05 is excellent but its twist describes k; C17's twist
 *     delivers k. C17 also hits both bonuses: A1 (k is the punchline) and
 *     A2 (102 chars).
 *
 * R3 final review (2026-12-05, independent reviewer, SHORT-REVIEW.md §4/§7):
 *   The C17-vs-C05 final was re-judged criterion by criterion, in judge
 *   order: criterion 2 (sharper joke) and criterion 5 (punchline landing)
 *   are both on the champion's side; the champion's only losing criterion
 *   is 4 (vividness), which is on the runner-up's side. Margin approx 2-3
 *   (a clear win, not a rout) — and criterion 2 outranks criterion 4 in
 *   the judge's order, so the final verdict stands. R3 also confirmed the
 *   counts (102 chars / 18 words) and the full elimination chain, scored
 *   R6 90/100, and left S-1 (two-run determinism, not yet re-run by the
 *   reviewer) to be closed by a later step — the gate below now also
 *   machine-checks the confirmed winning point (k itself as the punchline,
 *   carried by the therapist/boundaries situation), so a future rewrite
 *   cannot silently drop it.
 *
 * Champion:   C17 — My therapist said to set boundaries, so I read your three paragraphs, felt everything, and set one: k.
 * Runner-up:  C05 — My brain treated your message like terms and conditions — scrolled to the bottom, hit accept, and k was the signature.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My therapist said to set boundaries, so I read your three paragraphs, felt everything, and set one: k.";

// Regression guards for the current champion line (C17): these anchor
// checks machine-enforce REQ criteria 1/3/5, so a future rewrite cannot
// silently drop the concrete situation (therapist/boundaries), the
// three-paragraph read, or the final-beat k that won the tournament.
const SITUATION_ANCHORS = ["therapist", "boundaries"] as const;
const SUBJECT_ANCHORS = ["three paragraphs"] as const;

function gate(entry: string): void {
  const chars = [...entry].length;
  const words = entry.trim().split(/\s+/).filter(Boolean).length;
  if (!SITUATION_ANCHORS.every((anchor) => entry.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing situation anchor (need all of: ${SITUATION_ANCHORS.join(", ")})`,
    );
  }
  if (!SUBJECT_ANCHORS.every((anchor) => entry.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing subject anchor (need all of: ${SUBJECT_ANCHORS.join(", ")})`,
    );
  }
  if (!entry.trimEnd().endsWith("k.")) {
    throw new Error("gate fail: entry must land its final beat on k");
  }
  // R4 regression anchor for the R3-confirmed winning point (SHORT-REVIEW.md
  // §4): k itself must be the punchline. The final word, with trailing
  // punctuation stripped, must be exactly "k" — so the entry ends on a "k"
  // variant (k. / k! / k? / k) and carries the therapist/boundaries
  // situation anchors checked above. This survives a punctuation change
  // where the exact "k." check alone would be brittle, and it fails any
  // rewrite whose last beat is a noun about k instead of k itself.
  const finalWord = entry
    .trim()
    .split(/\s+/)
    .pop()
    ?.replace(/[.!?]+$/, "");
  if (finalWord !== "k") {
    throw new Error(
      "gate fail: entry must end with a k variant as its punchline (final word must be k)",
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 280) {
    throw new Error(`gate fail: char count ${chars} outside 1-280`);
  }
  if (words < 1) {
    throw new Error("gate fail: entry has no words");
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
