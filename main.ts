// Sell Ice to a Penguin in One Line — u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
// Writes a single sales-pitch line (1-199 chars) to /output/entry.txt.
// Node 22 stdlib only; no network, no shell, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sir, this is the only ice in Antarctica with a warranty: if it melts, I'll refund you in person — so buy now, before you're a flamingo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
