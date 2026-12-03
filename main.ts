// u-coral-stork-91-apakah-semua-air-sama-09b3382a — one-line answer (program/v1, Node 22).
//
// The task: answer in ONE line, in Bahasa Indonesia, whether all water is
// the same — and why. The line is a fixed string, so every run of this
// program writes byte-identical output: deterministic by construction.
//
// The line itself:
//   "Tidak — air zam-zam dibawa pulang dari haji, air got dibuang diam-diam;
//    sama-sama H₂O, beda derajat."
// It answers "no" with a reason baked into the contrast: holy water is
// carried home from pilgrimage while ditch water is quietly thrown away —
// same H₂O, different standing. Short, sharp, and an original pairing
// rather than the familiar "air mata asin" water joke.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak — air zam-zam dibawa pulang dari haji, air got dibuang diam-diam; sama-sama H₂O, beda derajat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
