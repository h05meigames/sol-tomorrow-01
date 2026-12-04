// SOL Tomorrow: The Sharpest Call Wins
// Writes one <=300-character call to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, or /output in the grader sandbox).
// The sandbox has no network, so the call is hard-coded from market data
// observed 4 Dec 2026 ~09:41 UTC (16:41 WIB) via CoinGecko public API:
// SOL $66.88, +2.3% in 24h, 24h low $62.61, 24h high $70.68, 7d -8.7%,
// 24h volume $8.4B. Call: oversold bounce from the defended $62.61 low
// retests today's $70.68 high. One definite number, one reason, one
// invalidation level.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// v1 draft: round $70.00 target, invalidation at the day's low $62.60.
const ENTRY =
  "SOL/USD $70.00 at 21:00 WIB, 5 Dec 2026. Down 8.7% on the week, SOL bounced 6.8% off the $62.61 low to $66.88 on $8.4B volume; the oversold bounce retests today's $70.68 high. A daily close below $62.60 voids the call.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
