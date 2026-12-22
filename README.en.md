# 📈 Salto 2031

[![Salto 2031](guia/assets/banner-en.jpg)](https://inematds.github.io/salto-2031/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

Knowing a lot has always given people who studied an edge. AI gave everyone access to that knowledge in less time than it takes to earn a college degree. Salto 2031 is a free guide that shows this shift in 6 charts with sources, from centuries of slow change to humanoid robots. It also includes a calculation that shows how much AI could change by the time you finish your program and a prompt you can paste into your AI to see what it can already do in your line of work and what still depends on you. It’s for anyone who studies, makes a living from what they know, or works with their hands. All you need is a phone.

## 📖 User guide

The full guide includes the charts and the calculation. **https://inematds.github.io/salto-2031/guia/en/**

## Getting started

Open the [prompt](kit/PEDIDO-PARA-SUA-IA.md) (in Portuguese), copy it, and paste it into a new chat in ChatGPT, Claude, or Gemini.

---

## Technical setup

You can use the guide as is. To make changes, you need Node 18 or later. There are no dependencies. You’ll also need Chromium to generate the PNG charts. Tested on Linux on December 22, 2026.

```bash
git clone https://github.com/inematds/salto-2031
cd salto-2031
node --test tests/salto.test.js     # 12 tests
node ferramentas/dados.js           # writes kit/dados.json
bash ferramentas/graficos.sh        # generates the 6 PNG charts in kit/graficos/
```

| File | What it contains |
|---|---|
| `guia/assets/salto.js` | the numbers, the 6 charts, the calculation for your program, and labels in 3 languages |
| `kit/dados.json` | the same numbers, with a source for each one |
| `kit/PEDIDO-PARA-SUA-IA.md` | the prompt for your AI |
| `kit/graficos/` | the charts as 1080×1080 PNGs, free to use with attribution |
| `tests/salto.test.js` | tests for data sources, calculations, invalid inputs, languages, and whether the prompt matches the one on the page |
| `guia/` | the guide page (PT, `en/`, `es/`) |

The kit itself uses no AI. If you use the prompt, it runs under your own AI plan. No API is required.

### How the calculation works

`doublings = whole-number part of (months in your program ÷ months per doubling)`. The calculation uses three rates: 12 months (our assumption if AI progress slows), 6.2 months (METR’s average since 2019, or 187.8 days), and 3.6 months (METR, November 2026). These figures illustrate what each rate would imply. METR measures software tasks only, using the task length at which AI succeeds half the time.

## The process, from start to finish

| # | Step | Command | Who does it |
|---|---|---|---|
| 1 | Look up the numbers in the original sources and label each one as a measurement, calculation, or forecast | prompt in the [PLAYBOOK](PLAYBOOK.en.md), step 2 | 🧠 session with Nei |
| 2 | Update `DADOS` in `guia/assets/salto.js` | `node ferramentas/dados.js` | 🧠 session with Nei |
| 3 | Run the tests | `node --test tests/salto.test.js` | ⚙️ script |
| 4 | Generate the artwork | `bash ferramentas/artes.sh` | ⚙️ script (Codex subscription) |
| 5 | Generate the PNG charts | `bash ferramentas/graficos.sh` | ⚙️ script |
| 6 | Build and translate the guide | `novo-guia.py salto-2031 --monta` and `--idiomas` | ⚙️ script |
| 7 | Check and review | `pronto-para-revisar.py salto-2031` and `revisor.sh --autor claude` | ⚙️ script + 🤖 reviewer |
| 8 | Publish | `git push` (GitHub Pages) | 🧠 session with Nei |

## Sources

- Income per person and technology adoption come from Our World in Data. ChatGPT use comes from Pew Research Center, 2026.
- The length of tasks AI can handle comes from METR (CC BY 4.0). The drop in price comes from Epoch AI, 2025.
- Youth employment comes from the Stanford Digital Economy Lab, August 2026.
- Humanoid robot figures come from IDC, as reported by TechNode in September 2026, and from the IFR, 2026.
- Bill Gates’s comments on robots and work come from RCP Magazine, August 2026. Earnings for people with degrees come from MEC and Inep, 2026.

Source links are in `kit/dados.json` and next to each chart in the guide. “In 5 to 10 years, knowledge will no longer set people apart” is Nei Maldaner’s opinion.

Open and free content from [INEMA.CLUB](https://inema.club).
