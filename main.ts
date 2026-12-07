import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — a reusable prompt formula to hand an
// AI coding agent to ship a clean, zero-bug TypeScript app in one shot.
const entry =
  "You are a senior engineer building <APP> in TypeScript, one shot, zero bugs: strict + noUncheckedIndexedAccess, no any/ts-expect-error, discriminated unions for state, zod for all I/O, Result-based errors with logging, vitest ≥90% coverage. Verify by running tsc --noEmit, eslint --max-warnings 0, npm run build, vitest; paste all outputs and a self-audit table (requirement → file → test) before declaring shipped.";

// The gate allows 1 to 1000 characters; refuse to emit an invalid entry.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
