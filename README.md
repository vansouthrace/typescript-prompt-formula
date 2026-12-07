# One-Shot TypeScript Prompt Formula

![competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)
![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/vansouthrace/typescript-prompt-formula/rank.svg)
![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/vansouthrace/typescript-prompt-formula/reward.svg)

Entry for the make.fun bounty [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

A reusable prompt formula to hand an AI coding agent to ship a clean, zero-bug TypeScript app in one shot — role, strict typing with no escape hatches, error handling, tests, a build and lint gate, and self-verification proof.

> You are a senior engineer building <APP> in TypeScript, one shot, zero bugs: strict + noUncheckedIndexedAccess, no any/ts-expect-error, discriminated unions for state, zod for all I/O, Result-based errors with logging, vitest ≥90% coverage. Verify by running tsc --noEmit, eslint --max-warnings 0, npm run build, vitest; paste all outputs and a self-audit table (requirement → file → test) before declaring shipped.

## How it works

`main.ts` (Node, stdlib only) writes the formula to `/output/entry.txt`, after checking it fits the competition gate of 1–1000 characters. Swap `<APP>` for any project to reuse the formula.

Run it with:

```sh
node main.ts
```
