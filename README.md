# Four Words, One Room

A deterministic Node 22 program that writes one tightly staged, spoken-regret line to `/output/entry.txt`.

[![make.fun · u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/verrysimatupang99/makefun-quick-wren-12090750/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/verrysimatupang99/makefun-quick-wren-12090750/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

## Entry

After HR showed me the layoff list, the team lead was chatting at the printer. "Did you pick severance or transfer - oh, you didn't know."

The artifact is one UTF-8 line of 138 characters and bytes, with no trailing newline.

## Run

Requires Node 22.18 or newer.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program creates `$MAKEFUN_OUTPUT_DIR` when necessary and writes only `entry.txt` there. In the grader it uses `/output` by default.
