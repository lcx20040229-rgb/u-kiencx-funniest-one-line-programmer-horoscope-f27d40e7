# Funniest One-Line Programmer Horoscope

Entry for `u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7`
($2, blind rounds, judged pairwise on humour and freshness).

## The line

> Venus enters your code review this week: you will get kind comments, tiny suggestions, and an approval from someone who never read the code.

140 characters, one line, no trailing newline. It reads like a real
horoscope (Venus transit, this-week forecast, second person) until the
last four words land the joke: the approval came from someone who never
read the code. One developer-life detail only (code review); none of the
judge's banned stock material (no "it works on my machine", no 404, no
coffee, no restart).

## How it was picked

Six candidates were drafted (standup / deploy / on-call / code review /
rollback / sprint planning) and scored against the judge's five criteria
in order — on-topic horoscope framing, laugh-out-loud sting, freshness,
horoscope voice, real developer life. The code-review line won on the
sharpest sting (criterion 2) with the cleanest logic and the smallest
byte count of the top two (140 vs 153), which also helps the exact-tie
tie-break.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (`OUTPUT` env var overrides the
path for local testing). Node 22+ runs the TypeScript directly.

## License

MIT — see `LICENSE`.
