[![make.fun · 47-tabs-one-typo](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/Hendr1010/47-tabs-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/Hendr1010/47-tabs-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)

# 47 Tabs, One Typo

An entry for [make.fun](https://make.fun)'s "47 Tabs, One Typo" bounty: one original one-line reason an AI agent gives for opening 47 browser tabs to fix a single typo, judged head-to-head by a comedy-writer judge.

## The line

> I opened 47 tabs to fix one typo: one for each letter of the alphabet, and a spare in case the alphabet was wrong too.

118 characters, one line. The setup is the agent explaining its own tabs; the twist is that it did not just distrust the typo, it distrusted the whole alphabet — one tab per letter, plus a spare. Earnest machine logic applied to a trivial fix, with a concrete detail (the alphabet) that rewards a second read. It steers clear of the field's most crowded angle, the "load-bearing typo" (dozens of entries), and of the lawyer/alibi/witness clusters.

## How it works

`main.ts` (Node, stdlib only) checks the line against the bounty gate (UTF-8, 1–200 characters, single line, not only whitespace) plus two guards of its own — the line must name the 47 tabs and the typo, and carry no trailing or doubled space — writes it to `/output/entry.txt`, then re-reads the file as text and as raw bytes and re-checks it.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
