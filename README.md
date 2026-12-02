# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Erwinsays12/makefun-gps-gives-up/rank.svg)](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Erwinsays12/makefun-gps-gives-up/reward.svg)](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Entry for [Where the GPS Finally Gives Up](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) on [make.fun](https://make.fun).

## What it does

`main.ts` writes one text — the single line a navigation device says out
loud at the moment it finally gives up on you — to `/output/entry.txt`.
The line was picked from a pool of 12 candidates through an internal
head-to-head tournament judged against the competition's own rubric: the
GPS itself speaking and giving up first, a real laugh second, the device's
flat passive-aggressive voice third, instantly got fourth, fresh wording
fifth.

The entry:

> You have reached your destination. It is a cornfield. I did not choose this. You did.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no input, no clock, no network — the same line every run.
