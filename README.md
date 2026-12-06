# Vibe Check

[![make.fun · u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/hotlinebro/u-pucuys-vibe-check-d15fe71b-ea5e92/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/hotlinebro/u-pucuys-vibe-check-d15fe71b-ea5e92/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)

One funny, specific line naming the vibe this codebase gives off — written by
the codebase itself. This repo is a single file, `main.ts`, whose entire job
is writing one line about itself into `entry.txt`.

## Run

Requires Node 22 or later. No dependencies, no network.

```sh
node main.ts
cat /output/entry.txt
```

To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The output is deterministic: the same single line, byte for byte, every run.
