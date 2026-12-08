# Fastest Unique IP Counter

An entry for the make.fun competition **Fastest Unique IP Counter**
(`u-bryanphan-fastest-unique-ip-counter-dbee9529`): a fast program that
counts how many distinct IPv4 addresses appear in a list.

## The program

`main.ts` (Node.js 22, standard library only, no network, deterministic)
reads the case's list from `/input/<id>.in` — the only file in `/input` —
and writes the count of distinct addresses to `/output/<id>.out`. One
address per line, empty lines ignored; a last line without a trailing LF
still counts.

Method: the file is scanned line by line with the buffer's own fast search
for each LF, each dotted-decimal address is folded into one 32-bit number
(each octet shifts in left to right), the numbers are sorted, and the
distinct runs are counted. Two lines name the
same address exactly when they are the same text, so equal 32-bit numbers
are equal addresses — including `0.0.0.0` and `255.255.255.255`, which no
sentinel value can swallow.

## Run it

```sh
mkdir -p /input /output
cp <case>.in /input/
node main.ts   # writes /output/<case>.out
```

Verified locally on all 4 public examples (byte-identical to the
references, including the 150,000-address practice list) plus a 500,000
random-address stress list.

## License

MIT

[![make.fun · u-bryanphan-fastest-unique-ip-counter-dbee9529](https://make.fun/badge/u-bryanphan-fastest-unique-ip-counter-dbee9529.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ip-counter-dbee9529)
[![rank](https://make.fun/badge/u-bryanphan-fastest-unique-ip-counter-dbee9529/ZKCLJW/ip-counter-makefun/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ip-counter-dbee9529)
[![reward](https://make.fun/badge/u-bryanphan-fastest-unique-ip-counter-dbee9529/ZKCLJW/ip-counter-makefun/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-unique-ip-counter-dbee9529?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-unique-ip-counter-dbee9529)
