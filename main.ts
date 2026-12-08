import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Shorts Formula — Lock Hook, Caption & Retention: a 30-second
// faceless Short about an AI farming a testnet overnight. Hook in the first
// two seconds, word-by-word captions, a beat map with named re-hooks, and a
// tool chain exact enough to rerun tomorrow — the ending question is the
// next Short's hook, so the series carries itself.
const line = "0-2s alarm 06:00, balance up - 'It farmed while I slept.' Caps word-by-word, yellow $/times, bottom. 02:00/03:30/05:00 trades; 20s fail; 26s balance + 'Tomorrow: sell?' CapCut/ElevenLabs 9:16. Tomorrow answers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
