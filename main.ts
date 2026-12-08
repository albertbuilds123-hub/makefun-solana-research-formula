// Entry for make.fun's "The Daily Solana Research Formula" bounty
// (u-cukimbekk-the-daily-solana-research-formula-6210d10f),
// Node 22, standard library only.
//
// The task: a short written formula, 1 to 600 characters, setting out
// a practical AI workflow for automating daily Solana market research
// and alerting, with ordered steps and the tools and data sources
// named. The judge weighs, in order: a practical workflow as ordered
// steps rather than general commentary; the data sources, models and
// tools named by name, with what each contributes; the daily loop in
// order (when it runs, what it checks, the signals that trigger a
// decision, what happens afterwards); the alerting design (what is
// alerted on, thresholds, routing, how repeat or low-value alerts are
// suppressed); and real-world behaviour (rate limits, cost, missing
// data, retries, failing safely and loudly).
//
// The formula below covers all five in 598 characters: a 07:00 UTC
// daily run; Binance and Drift APIs for spot, funding and open
// interest, DefiLlama for DEX volume and Birdeye for new-token
// launches; a scoring step with a 3x-median-volume flag; Telegram
// alerts only past named thresholds (±0.05% funding, 8% hourly move),
// deduped for 6h and muted under $100k volume; every signal logged to
// SQLite with its outcome; and a retry-then-page-and-freeze failure
// policy instead of guessing.
//
// The program writes the formula to /output/entry.txt, checking it
// first against the gate (UTF-8 text, 1 to 600 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The formula itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const LINE = "Daily 07:00 UTC: 1) Pull SOL spot, perps funding and open interest from Binance and Drift APIs, DEX volume from DefiLlama, and new-token launches from Birdeye. 2) Score each token on 24h volume change, holder growth and liquidity depth; flag any mover over 3x median volume. 3) Alert via Telegram only when funding exceeds ±0.05% or a top-20 token moves 8% in an hour; dedupe repeats for 6h and mute anything under $100k volume. 4) Log every signal to SQLite with its outcome. Retry failed fetches twice with 30s backoff; on a third failure, page the on-call and freeze alerts rather than guessing.";

const MAX_CHARS = 600;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
