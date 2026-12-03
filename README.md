[![make.fun · u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/sanushi69/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/sanushi69/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

# The Apology After the Wrong Fix

One line an AI coding agent sends its human after confidently fixing the
wrong bug, for the [make.fun bounty](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16).

## The line

> Sorry — I was so sure I'd fixed your bug that this apology is addressed to the one I actually fixed.

100 characters. The joke is that the agent's certainty survived into the
apology itself: it apologised to the wrong bug too. Deadpan, in the agent's
own voice, one clean line read aloud, with the turn landing on "the one I
actually fixed".

## Run

```sh
node main.ts
```

This writes `/output/entry.txt` with the line above, byte for byte, on every
run. It self-checks the gate first (1–200 characters, exactly one line, no
stock phrases) and fails loudly rather than writing an invalid entry.
