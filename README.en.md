# 📈 Salto 2031

[![Salto 2031](guia/assets/banner-en.jpg)](https://inematds.github.io/salto-2031/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

Knowing a lot has always given people who studied an edge. AI gave everyone that edge in less time than it takes to earn a college degree. Salto 2031 is a free guide that shows this shift in 6 charts with sources, from centuries of little change to humanoid robots. It also includes a calculator that shows how much AI could change by the time you finish your studies, and a prompt you can paste into your AI to see what it can already do in your profession and what still depends on you. It’s for anyone who studies, makes a living from what they know, or works with their hands. All you need is a phone.

## 📖 User guide

Read the full guide with the charts and calculator at **https://inematds.github.io/salto-2031/guia/en/**

## Getting started

Open the [prompt in the guide](https://inematds.github.io/salto-2031/guia/en/#comecar), copy it, and paste it into a new chat in ChatGPT, Claude, or Gemini.

## How much it costs

The guide, the charts, the calculation, and the prompt are free. All you need is a phone or computer and an AI chatbot, and the free version is fine. The kit doesn't charge for use. If you want a paid AI plan, check the price on the official website.

- **🧠 AI:** Your AI reads the prompt, asks questions, sorts your tasks, and builds the 30-day plan. This uses up your plan's limit, even on the free version.
- **⚙️ Software, no AI:** The 6 charts and the course calculation run in your browser, without using any AI. What you type into the calculation isn't sent anywhere.

## What’s in the kit

This kit helps you see the size of the AI leap, run the numbers for your course, and build a 30-day plan around what still depends on you. Here’s what you get:

**The main pieces**

- **[Prompt for your AI (in 3 languages in the guide)](guia/en/index.html)**: sorts your tasks into what AI can already do, what depends on you, and what takes hands-on work, and builds a 30-day plan.
- **[Your course calculation](guia/assets/salto.js)**: shows how much you'll pay and how many times AI's reach in software tasks would double by graduation, at three different rates.
- **[Charts from the past to AI](kit/graficos)**: show world income over 2,000 years, how fast new technologies were adopted in the U.S., and the size of the software task AI can solve.
- **[Impact charts](kit/graficos)**: show the falling price of using AI, youth employment in the U.S., and humanoid robots shipped, with the forecast shown as a dashed line.

**What comes with it**

- **[Numbers with sources](kit/dados.json)**: gathers the data behind the 6 charts, with what each one measures and a link to where it came from.
- **[Playbook](PLAYBOOK.en.md)**: teaches you how to build a guide like this one, from researching the numbers to publishing, with a ready-to-use prompt for research.
- **[Chart generator](ferramentas/graficos.sh)**: redraws the 6 square images, ready to post. It requires Node (which runs the program) and the Chromium browser.
- **[Tests](tests/salto.test.js)**: check that the math adds up, that each chart has a source link, and that the prompt matches the one on the page. They require Node.

---

## Technical setup

You can use the guide without installing anything. To make changes, use Node 18 or newer. There are no dependencies. You’ll also need Chromium to generate the PNG charts. Tested on Linux on December 22, 2026.

```bash
git clone https://github.com/inematds/salto-2031
cd salto-2031
node --test tests/salto.test.js     # 12 tests
node ferramentas/dados.js           # writes kit/dados.json
bash ferramentas/graficos.sh        # generates the 6 PNG charts in kit/graficos/
```

| File | What it contains |
|---|---|
| `guia/assets/salto.js` | the numbers, the 6 charts, the calculator, and labels in 3 languages |
| `kit/dados.json` | the same numbers, with a source for each one |
| `kit/PEDIDO-PARA-SUA-IA.md` | the prompt for your AI (in Portuguese) |
| `kit/graficos/` | the charts as 1080×1080 PNGs, free to use with source credit |
| `tests/salto.test.js` | tests for sourced data, calculations, invalid inputs, languages, and whether the prompt matches the one on the page |
| `guia/` | the page (PT, `en/`, `es/`) |

The kit itself uses no AI. If you try the prompt, it runs under your own AI plan. The kit uses no API.

### How the calculation works

`doublings = whole-number part of (months of study ÷ months to double)`. The calculator uses three rates. The first is 12 months, our assumption if AI progress slows. The second is 6.2 months, METR’s average since 2019 (187.8 days, TH1.1 test). The third is 3.6 months (METR, November 2026, TH1.1 and TH2 tests combined). The calculation shows what happens under each assumption. METR measures only software tasks and uses a 50% success rate.

## The process, from start to finish

| # | Step | Command | Who does it |
|---|---|---|---|
| 1 | Look up the numbers in the original sources and label each one as a measurement, a calculation, or a forecast | prompt in the [PLAYBOOK](PLAYBOOK.en.md), step 2 | 🧠 session with Nei |
| 2 | Update `DADOS` in `guia/assets/salto.js` | `node ferramentas/dados.js` | 🧠 session with Nei |
| 3 | Run the tests | `node --test tests/salto.test.js` | ⚙️ script |
| 4 | Generate the artwork | `bash ferramentas/artes.sh` | ⚙️ script (Codex subscription) |
| 5 | Generate the PNG charts | `bash ferramentas/graficos.sh` | ⚙️ script |
| 6 | Build and translate the guide | `novo-guia.py salto-2031 --monta` and `--idiomas` | ⚙️ script |
| 7 | Check and review | `pronto-para-revisar.py salto-2031` and `revisor.sh --autor claude` | ⚙️ script + 🤖 reviewer |
| 8 | Publish | `git push` (GitHub Pages) | 🧠 session with Nei |

## Sources

- GDP per person and technology adoption data come from Our World in Data. ChatGPT usage data come from Pew Research Center, 2026.
- Data on the size of tasks AI can complete come from METR (CC BY 4.0). Data on falling prices come from Epoch AI, 2025.
- Youth employment data come from Stanford Digital Economy Lab, August 2026.
- Data on humanoid robots come from IDC, as reported by TechNode in September 2026, and IFR, 2026.
- Bill Gates’s comments on robots and work come from RCP Magazine, August 2026. Data on earnings for people with a degree come from MEC and Inep, 2026.

The links are in `kit/dados.json` and next to each chart in the guide. “In 5 to 10 years, knowledge will stop giving people an edge” is Nei Maldaner’s opinion.

Free and open content from [INEMA.CLUB](https://inema.club).
