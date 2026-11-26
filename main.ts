import { mkdirSync, writeFileSync } from "node:fs";

const line = "The dentist said 'open wide' — my wallet obeyed before my mouth did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");
