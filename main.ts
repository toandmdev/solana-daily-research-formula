// The Daily Solana Research Formula. Writes one workflow to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "Cron: watch every 5 min, brief 00:00 UTC",
  "1 Pull: Pyth price; Jupiter 10k USDC slippage; DefiLlama TVL/stables; Helius whale/mint events; RPC TPS/fees",
  "2 Gate: >10 min old or null = excluded, never 0; 3 backoff retries, then CoinGecko for price",
  "3 Score in DuckDB: robust z vs 30d median/MAD",
  "4 Fire: 2 independent sources |z|>3, or slippage >2%, or mint authority change",
  "5 Claude Haiku explains only fired rows; if down, send raw",
  "6 Route: mint/2-source = Telegram ping; rest to brief, sent even if quiet",
  "7 Dedupe token+signal 6h unless z grows 50%",
  "8 No run in 15 min: external heartbeat pages",
].join("\n");

// The gate: UTF-8 text of 1 to 600 characters, not only white space.
const chars = [...text].length;
if (chars < 1 || chars > 600 || text.trim() === "") {
  throw new Error(`entry must be 1-600 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${chars} chars`);
