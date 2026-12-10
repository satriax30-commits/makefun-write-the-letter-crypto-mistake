// SPDX-License-Identifier: MIT
// Write the Letter a Friend Needs After Their First Crypto Mistake — make.fun bounty entry.
// Writes one short, warm letter to /output/entry.txt (or to the directory given as
// the first argument). Deterministic: the letter is a fixed string, so
// every run produces byte-identical output. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = `Hey — I know that hollow feeling. You put the $250 you'd saved for rent into that coin on Friday because your cousin's group chat wouldn't shut up about it, watched it halve by Sunday night, and sold at the bottom just to make the sick feeling stop. I did the same thing once: panic-sold my first buy from a bus stop in the rain, down $180, and the only thing I kept was one lesson. Never put in money you'll need back by rent day. The $250 is tuition, not a verdict on you. You're not bad at this — you're just early, and early stings. Keep the lesson. — A friend who's been there`;

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
