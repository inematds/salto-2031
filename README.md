# 📈 Salto 2031

[![Salto 2031](guia/assets/banner.jpg)](https://inematds.github.io/salto-2031/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Saber muito sempre foi a vantagem de quem estudou. A IA entregou isso a todo mundo, e em menos tempo do que dura uma faculdade. O Salto 2031 é um guia gratuito que mostra essa virada em 6 gráficos com fonte, de séculos quase parados até os robôs humanoides. Traz também uma conta (quanto a IA muda até o fim do seu curso) e um pedido para colar na sua IA, que separa o que ela já faz na sua profissão do que ainda depende de você. É para quem estuda, vive do que sabe ou trabalha com as mãos. Basta um celular.

## 📖 Guia de uso

Guia completo, com os gráficos e a conta: **https://inematds.github.io/salto-2031/guia/**

## Para começar

Abra o [pedido](kit/PEDIDO-PARA-SUA-IA.md), copie e cole numa conversa nova do ChatGPT, do Claude ou do Gemini.

---

## Instalação técnica

Não há o que instalar para usar. Para mexer: Node 18 ou mais novo, sem dependências. Os PNG dos gráficos pedem também o Chromium. Testado em Linux, em 22/12/2026.

```bash
git clone https://github.com/inematds/salto-2031
cd salto-2031
node --test tests/salto.test.js     # 12 testes
node ferramentas/dados.js           # grava kit/dados.json
bash ferramentas/graficos.sh        # os 6 gráficos em PNG, em kit/graficos/
```

| Arquivo | O que tem |
|---|---|
| `guia/assets/salto.js` | os números, os 6 gráficos, a conta do curso e os rótulos em 3 idiomas |
| `kit/dados.json` | os mesmos números, com a fonte de cada um |
| `kit/PEDIDO-PARA-SUA-IA.md` | o pedido para a sua IA |
| `kit/graficos/` | os gráficos em PNG 1080×1080, livres para usar com a fonte |
| `tests/salto.test.js` | dados com fonte, contas, entradas erradas, idiomas e pedido igual ao da página |
| `guia/` | a página (PT, `en/`, `es/`) |

O que gasta IA: nada no kit. A IA só entra se você usar o pedido, no seu plano. Nenhuma API.

### Como a conta funciona

`dobras = parte inteira de (meses de curso ÷ meses para dobrar)`, em três ritmos: 12 meses (hipótese nossa, se a IA frear), 6,2 meses (média do METR desde 2019, 187,8 dias, teste TH1.1) e 3,6 meses (METR, novembro de 2026, testes TH1.1 e TH2 juntos). É conta, não previsão, e o METR mede só tarefas de software, com acerto em metade das vezes.

## O processo, do início ao fim

| # | Passo | Comando | Quem faz |
|---|---|---|---|
| 1 | Pesquisar os números na fonte e marcar o que é medido, conta ou previsão | prompt do [PLAYBOOK](PLAYBOOK.md), passo 2 | 🧠 sessão com o Nei |
| 2 | Atualizar `DADOS` em `guia/assets/salto.js` | `node ferramentas/dados.js` | 🧠 sessão com o Nei |
| 3 | Testar | `node --test tests/salto.test.js` | ⚙️ script |
| 4 | Gerar as artes | `bash ferramentas/artes.sh` | ⚙️ script (Codex, assinatura) |
| 5 | Gerar os gráficos em PNG | `bash ferramentas/graficos.sh` | ⚙️ script |
| 6 | Montar e traduzir o guia | `novo-guia.py salto-2031 --monta` e `--idiomas` | ⚙️ script |
| 7 | Conferir e revisar | `pronto-para-revisar.py salto-2031` e `revisor.sh --autor claude` | ⚙️ script + 🤖 revisor |
| 8 | Publicar | `git push` (GitHub Pages) | 🧠 sessão com o Nei |

## Fontes

- PIB por pessoa e adoção de tecnologia: Our World in Data. Uso do ChatGPT: Pew Research Center, 2026.
- Tamanho da tarefa que a IA resolve: METR (CC BY 4.0). Queda do preço: Epoch AI, 2025.
- Emprego de jovens: Stanford Digital Economy Lab, agosto de 2026.
- Humanoides: IDC, pelo TechNode, setembro de 2026; IFR, 2026.
- Bill Gates sobre robôs e trabalho: RCP Magazine, agosto de 2026. Renda de quem tem diploma: MEC e Inep, 2026.

Os links estão em `kit/dados.json` e ao lado de cada gráfico no guia. "Em 5 a 10 anos o conhecimento deixa de diferenciar" é a opinião de Nei Maldaner.

Conteúdo aberto e gratuito do [INEMA.CLUB](https://inema.club).
