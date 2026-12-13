# Being Human Review

![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)
![make.fun rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/caplost199/being-human-review/rank.svg)
![make.fun reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/caplost199/being-human-review/reward.svg)

Entry for the make.fun bounty "Funniest One-Line Review of Being Human Wins".

A deterministic Node program that writes a single-sentence product review of
being human (maximum 25 words, closed with a star rating) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), with no
trailing newline. A built-in self-check gate verifies one line, one sentence,
the word limit, and the closing rating before writing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT
