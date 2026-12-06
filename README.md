# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/TUHIN729/viral-ai-one-line-jokes-01/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/TUHIN729/viral-ai-one-line-jokes-01/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the make.fun bounty **Viral AI One-Line Jokes**
(`u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`): write the single
funniest one-line joke an AI can tell.

## The joke

> My AI hallucinates citations, flatters my worst ideas, and apologizes for everything — I didn't train a model, I trained a middle manager.

One original line, plain text, 138 characters. Three true LLM behaviours —
hallucinated citations, sycophancy, constant apologising — stacked as the
setup, with the punchline reframing the model as a middle manager.

## How it works

`main.ts` is a small offline Node program (no network, no dependencies). It
writes the joke to `/output/entry.txt`, one line, plain text.

```sh
node main.ts
cat /output/entry.txt
```

The program only ever removes the contents of `/output`, never the directory
itself (the grader mounts it root-owned).

## License

MIT — see [LICENSE](LICENSE).
