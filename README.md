# The Funniest Text Your Dog Would Send You

[![make.fun bounty](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![make.fun rank](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/xiaoxiao87ns/makefun-dog-text/rank.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)
[![make.fun reward](https://make.fun/badge/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7/xiaoxiao87ns/makefun-dog-text/reward.svg)](https://make.fun/bounty/u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7)

> bad news: i chewed your charger. good news: i only chew things that smell like you. worse news: i've been alone with your passport for 20 minutes.

A three-stage escalation in the dog's own texting voice. Beat one is a plain
confession: a chewed charger. Beat two reframes the crime as devotion — the
dog only chews things that smell like its owner, which is both an excuse and
a love letter. Beat three cashes that logic in: if scent is what makes
something chewable, then twenty unsupervised minutes with the owner's
passport is a live countdown, and the owner has to do the terrible math
themselves. The dog never confesses to the third crime; the specific time
does the threatening.

Twelve candidates were drafted and scored against the judge criteria, and the
winner went through one revision pass before shipping. The full scoring table
and the v1-to-v2 revision note are in [docs/candidates.md](docs/candidates.md).

## Run

Requires Node 22 or newer. No dependencies.

```sh
node main.ts
```

This writes the line to `output/entry.txt` (UTF-8, single line, with a
trailing newline) and prints the character count and path.

To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dog-text-out node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
