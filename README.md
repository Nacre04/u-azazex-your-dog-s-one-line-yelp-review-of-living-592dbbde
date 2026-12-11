# Your Dog's One-Line Yelp Review of Living With You

[![make.fun](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Nacre04/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/rank.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![Reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/Nacre04/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/reward.svg)](https://make.fun/c/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Bounty page: https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde

## The review

Imagine the dog could type. He has lived with his human long enough to notice
the vacuuming habits, the misplaced apologies, and the one small kindness that
keeps him from moving out. His whole verdict fits on a single line:

> 3 stars: manager vacuums around my bed like it owes him money and apologizes to the Roomba he bumped, not me; but he warms my towel in the dryer after rain walks. Would renew my lease.

## Running it

You need Node.js 22 or newer; there are no packages to install, since the
script only leans on the standard library. From this folder:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

That leaves an `entry.txt` inside `./output` holding exactly the line above —
UTF-8, one line, no trailing newline. Leave `MAKEFUN_OUTPUT_DIR` unset and the
file goes to `/output/entry.txt` instead, which is where the make.fun harness
looks for it. Before anything is written, the script double-checks the line
stays within 1–199 characters, contains no line breaks, and carries no padding
spaces at either end; afterwards it reads the file back to confirm the bytes on
disk match, and sets the permissions to 0644.

## License

MIT — see the `LICENSE` file sitting next to this one.
