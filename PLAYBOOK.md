# PLAYBOOK — Salto 2031, da pasta vazia ao guia no ar

## 1. Pastas

```
salto-2031/
├── guia/                      # a página (PT, en/, es/)
│   └── assets/salto.js        # números, gráficos, conta e rótulos
├── kit/dados.json             # os números com a fonte
├── kit/PEDIDO-PARA-SUA-IA.md  # o pedido
├── kit/graficos/              # PNG para post
├── ferramentas/               # dados.js, graficos.sh, artes.sh, gerar-foto.sh
└── tests/salto.test.js
```

## 2. Pesquisa antes do desenho

Prompt para o Claude Code ou o Codex:

> Quero mostrar em gráficos a velocidade da mudança em [tema]. Para cada número, abra a fonte original e me dê o valor, a data, o link e o que exatamente foi medido. Marque: medido, conta nossa ou previsão. Não junte na mesma linha números de fontes que contam coisas diferentes. Se só achar em blog, diga.

## 3. Os gráficos

- Uma ideia por gráfico, uma cor de destaque (amarelo) e cinza no resto.
- Escala começa no zero. Previsão sai tracejada e com a palavra "previsão".
- Cada elemento leva `data-at="k"`: ele aparece na batida `k` da animação. Com movimento reduzido, tudo aparece pronto.
- Confira: `node --test tests/salto.test.js` → `pass 12`.

## 4. A conta

`conta(anos, mensalidade)` devolve o custo e as dobras em três ritmos. Mostre sempre mais de um ritmo: um só pareceria previsão.

## 5. A página e a publicação

Preencha o corpo, monte, traduza, rode a conferência, peça a um revisor que não escreveu e só então publique. Os comandos estão no [README](README.md), em "O processo, do início ao fim".

## 6. Atualizar

A cada três meses, reabra as fontes de `kit/dados.json`, mude `DADOS` e `conferido_em` em `salto.js`, rode `node ferramentas/dados.js`, os testes e `ferramentas/graficos.sh`, e acerte os textos do guia.
