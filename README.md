# Entrants 1214 — Monday Entry

[![make.fun bounty](https://make.fun/badge/bounty-entrants-daily-20261214-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261214-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261214-0000/adzinsyariif/entrants1214-monday-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261214-0000/leaderboard)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261214-0000/adzinsyariif/entrants1214-monday-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261214-0000)

This repository is my entry in the make.fun daily entrants campaign
(`bounty-entrants-daily-20261214-0000`). That campaign does not rank code or
writing directly: it ranks how many distinct people entered the bounties I
sponsored myself during its window. So the real work happened on make.fun —
launching a bounty worth entering and getting it in front of people — and
this repo simply hands the grader the address of that bounty.

## The bounty I am entering with

**The Monday Review Sprint** —
https://make.fun/bounty/u-adzinsyariif-the-monday-review-sprint-399f1fc2

A short sprint built around reviewing: entrants take something apart, say
what works and what does not, and hand in the verdict. The prize pool is
$2.50 with a $0.50 entry fee. It opened on 14 December at 19:55 WIB and
closes on 15 December at 14:50 WIB, inside the campaign window, so every
person who enters it before the campaign deadline counts toward this entry.

## What is in this repo

- `BOUNTY.json` — the list the house reads. It names the one sponsor bounty
  above, by its make.fun page address.
- `main.ts` — a small Node 22 program (standard library only, no network).
  It checks that `BOUNTY.json` is well-formed, then copies it byte for byte
  into the grader's output folder (`/output`, or `MAKEFUN_OUTPUT_DIR` when
  the harness sets it; `MAKEFUN_BOT_DIR` can point at the folder holding
  `BOUNTY.json`). It finds `BOUNTY.json` relative to its own location, so it
  runs the same from any working directory, prints nothing on success, and
  exits non-zero with a clear message if anything goes wrong.
- `LICENSE` — MIT.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves an identical `BOUNTY.json` in `out/`. The entrant counts
themselves are read by make.fun from its own records — nothing this program
writes about them counts, which is exactly how it should be.
