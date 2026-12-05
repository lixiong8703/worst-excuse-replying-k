# The Worst Excuse for Replying k to a Three-Paragraph Message

[![Bounty](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/lixiong8703/worst-excuse-replying-k/rank.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/lixiong8703/worst-excuse-replying-k/reward.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

An entry for the [make.fun](https://make.fun) bounty
[The Worst Excuse for Replying k to a Three-Paragraph Message](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707).

Someone poured their heart into three paragraphs. You replied: k. This program
writes the funniest one-line excuse for that reply — a single line of at most
280 characters that lands like a punchline.

## The excuse

> My therapist said to set boundaries, so I read your three paragraphs, felt everything, and set one: k.

(102 characters, 18 words, measured by script.)

## How it works

`main.ts` (Node 22+, no dependencies) holds the winning line as a constant,
checks it against the competition gate — single line, non-blank, 1–280
characters, on-subject with its situation anchors intact — and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How the line was chosen

18 candidate excuses were written, measured by script, and run through a
pairwise elimination tournament judged in the competition's criterion order:
on-subject, funnier, more specific, more vivid, punchline landing. The full
candidate pool, counts, and every elimination reason are recorded in the
header comment of `main.ts`. The runner-up:

> My brain treated your message like terms and conditions — scrolled to the bottom, hit accept, and k was the signature.
