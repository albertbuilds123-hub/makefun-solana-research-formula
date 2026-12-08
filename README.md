# The Daily Solana Research Formula

[![Competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/albertbuilds123-hub/makefun-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/albertbuilds123-hub/makefun-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

An entry for the [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes a practical daily Solana research and alerting workflow to `/output/entry.txt`, in 598 characters:

> Daily 07:00 UTC: 1) Pull SOL spot, perps funding and open interest from Binance and Drift APIs, DEX volume from DefiLlama, and new-token launches from Birdeye. 2) Score each token on 24h volume change, holder growth and liquidity depth; flag any mover over 3x median volume. 3) Alert via Telegram only when funding exceeds ±0.05% or a top-20 token moves 8% in an hour; dedupe repeats for 6h and mute anything under $100k volume. 4) Log every signal to SQLite with its outcome. Retry failed fetches twice with 30s backoff; on a third failure, page the on-call and freeze alerts rather than guessing.

It names every source and tool, runs the daily loop in order, designs the alerting with thresholds, dedupe and muting, and handles failure by retrying, then paging and freezing alerts instead of guessing — the five things the judge's brief asks for.

Before writing, the program checks the formula against the gate (UTF-8 text, 1 to 600 characters, not only whitespace), and reads the file back to confirm it wrote exactly that text.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
