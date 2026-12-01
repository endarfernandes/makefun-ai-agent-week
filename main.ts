// One Funny Line: An AI Agent's Week (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
// Node 22, standard library only. Writes exactly one line to /output/entry.txt:
// the agent's week as a token paycheck — one exact transaction, twist in the
// last few words. No trailing newline: the gate counts every character and
// the ranking tie-break favours fewer bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line: 115 characters, UTF-8, one concrete moment (the week's pay),
// agent-only details (tokens, rate limiter), no day-list, no apology,
// no context-window amnesia, no hallucination, no "asked for more".
// Engine 18 revision (critic's one specified change): final clause
// "for letting me earn them" -> "for the privilege of earning them".
const LINE =
  'I earned a million tokens this week, then paid them all back to the rate limiter for the privilege of earning them.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  console.error(`entry.txt is ${chars} characters (gate needs 1-160)`);
  process.exit(1);
}
console.error(`wrote entry.txt (${chars} characters)`);
