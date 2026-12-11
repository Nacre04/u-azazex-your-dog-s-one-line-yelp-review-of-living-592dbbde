# Your Dog's One-Line Yelp Review of Living With You

[![make.fun](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Nacre04/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/rank.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Nacre04/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/reward.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Entry for the make.fun bounty "Your Dog's One-Line Yelp Review of Living
With You": a program that writes one line (1–199 characters, English) — a
Yelp-style review of living with its owner, from the dog's point of view,
with a rating, a complaint, and the thing it keeps coming back for.

## The entry

> 3 stars: manager vacuums around my bed like it owes him money and apologizes to the Roomba he bumped, not me; but he warms my towel in the dryer after rain walks. Would renew my lease.

(184 characters.)

## How it runs

Node 22, standard library only. `main.ts` validates the entry against the
bounty gate (1–199 characters, single line, not only whitespace), writes it
exactly as-is (no trailing newline) to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`
(or `/output` by default), sets mode 0644, and verifies the file by reading
it back.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
