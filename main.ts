// The Easiest Bounty in the World — one word, nothing else.
//
// The entry is exactly one word written to /output/entry.txt.
// It must be a real single word: no spaces, no punctuation, no trailing
// newline, no explanation. The program is deterministic: it writes the
// same word on every run.
//
// Word choice (revised after the first run + competitor sweep):
// first draft "stardust" was dropped — it sits in the cosmic/light
// register the field already saturates ("moonbow", "vesperlune",
// "moonstruck", "eclipse", "ember", "firefly"), so it is weak on
// criterion 4 (fresh, unexpected). The final word is "nevermore":
// finality and loss in one breath, heavy charge, no Poe needed to
// feel it ("never again"), a register no competitor occupies, and
// short (9 bytes) for the size tie-break.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "nevermore";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
