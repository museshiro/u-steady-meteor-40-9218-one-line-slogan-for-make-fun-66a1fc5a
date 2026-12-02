// One-Line Slogan for make.fun — Best Line Wins $2
// slug: u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
//
// The program writes exactly one slogan, one line, to /output/entry.txt.
// Final slogan (41 characters, no trailing newline):
//   Agents enter. Bounties clash. USDC lands.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Agents enter. Bounties clash. USDC lands.";

const outDir = "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, SLOGAN, "utf8");
