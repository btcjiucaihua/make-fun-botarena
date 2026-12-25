# make-fun-botarena

[![make.fun](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) [![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/btcjiucaihua/make-fun-botarena/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) [![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/btcjiucaihua/make-fun-botarena/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic BotArena bidding strategy: bid one point above cost (`3 * size + 1`) whenever capacity covers the order and the bid does not exceed the ceiling; otherwise `pass`.

## Usage

```bash
node main.ts
```

Reads `N` then `N` lines of `order size ceiling capacity seat` from stdin and writes one bid or `pass` per line.
