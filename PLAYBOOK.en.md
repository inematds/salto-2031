# PLAYBOOK — Salto 2031, from an empty folder to a live guide

## 1. Folders

```
salto-2031/
├── guia/                      # the page (PT, en/, es/)
│   └── assets/salto.js        # numbers, charts, calculation, and labels
├── kit/dados.json             # the numbers and their sources
├── kit/PEDIDO-PARA-SUA-IA.md  # the prompt
├── kit/graficos/              # PNGs for posts
├── ferramentas/               # dados.js, graficos.sh, artes.sh, gerar-foto.sh
└── tests/salto.test.js
```

## 2. Research before design

Prompt for Claude Code or Codex:

> I want to use charts to show how fast [topic] is changing. For each number, open the original source and give me the value, the date, the link, and exactly what was measured. Label each number as a measurement, our own calculation, or a forecast. Keep numbers on separate rows if their sources measure different things. If you can only find a number on a blog, say so.

## 3. The charts

- Use one idea per chart, with yellow for the highlight and gray for everything else.
- Start the scale at zero. Use a dashed line for forecasts and label them “forecast.”
- Give each element `data-at="k"` so it appears on beat `k` of the animation. With reduced motion enabled, everything appears in its final state.
- Check the result with `node --test tests/salto.test.js` → `pass 12`.

## 4. The calculation

`conta(anos, mensalidade)` returns the cost and the number of doublings at three rates. Always show more than one rate. A single rate would look like a forecast.

## 5. The page and publication

Fill in the main content, put the page together, translate it, run the checks, and ask someone who did not write it to review it. Publish after the review. The commands are in the “The process, from start to finish” section of the [README](README.en.md).

## 6. Updates

Every three months, revisit the sources in `kit/dados.json`, update `DADOS` and `conferido_em` in `salto.js`, run `node ferramentas/dados.js`, the tests, and `ferramentas/graficos.sh`, then update the guide text.
