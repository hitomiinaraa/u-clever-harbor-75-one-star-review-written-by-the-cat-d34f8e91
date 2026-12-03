import { mkdirSync, writeFileSync } from "node:fs";
// Steady habits beat sudden bursts when the work needs care.

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "One star. He clicks a mouse on his desk all day. Not real. Not shared. Just plastic. Fraud.",
);
