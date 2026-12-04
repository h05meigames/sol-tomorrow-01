# SOL Tomorrow: The Sharpest Call Wins

[![Bounty](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/h05meigames/sol-tomorrow-01/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/h05meigames/sol-tomorrow-01/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

Entry for the [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The call

**SOL/USD $70.50 at 21:00 WIB, 5 Dec 2026.** Down 8.7% on the week, SOL bounced 6.8% off the $62.61 low to $66.88 on $8.4B volume, tracking BTC's reclaim above its realized price; momentum retests today's $70.68 high. A daily close below $64.00 voids the call.

## Reference price

SOL $66.88, +2.3% in 24h (24h low $62.61, high $70.68, 7d -8.7%, 24h volume $8.4B), observed 4 Dec 2026 ~09:41 UTC (16:41 WIB) via the CoinGecko public API (no key).

## How it works

`main.ts` (Node 24, stdlib only) writes the call text to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` in the grader sandbox). The sandbox has no network, so the call is hard-coded from the market data above.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
