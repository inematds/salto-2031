# PLAYBOOK — Salto 2031, de la carpeta vacía a la guía publicada

## 1. Carpetas

```
salto-2031/
├── guia/                      # la página (PT, en/, es/)
│   └── assets/salto.js        # números, gráficos, cálculo y etiquetas
├── kit/dados.json             # los números con su fuente
├── kit/PEDIDO-PARA-SUA-IA.md  # la solicitud
├── kit/graficos/              # PNG para publicaciones
├── ferramentas/               # dados.js, graficos.sh, artes.sh, gerar-foto.sh
└── tests/salto.test.js
```

## 2. Investigación antes del diseño

Prompt para Claude Code o Codex:

> Quiero mostrar en gráficos la velocidad del cambio en [tema]. Para cada número, abre la fuente original y dame el valor, la fecha, el enlace y qué se midió exactamente. Indica si es un dato medido, un cálculo nuestro o una previsión. No juntes en la misma línea números de fuentes que cuentan cosas distintas. Si solo lo encuentras en un blog, dilo.

## 3. Los gráficos

- Usa una idea por gráfico, un color para destacar (amarillo) y gris para el resto.
- La escala empieza en cero. Muestra la previsión con una línea discontinua y la palabra «previsión».
- Cada elemento lleva `data-at="k"` y aparece en el pulso `k` de la animación. Con el movimiento reducido, todo aparece desde el principio.
- Verifica el resultado con `node --test tests/salto.test.js` → `pass 12`.

## 4. El cálculo

`conta(anos, mensalidade)` devuelve el costo y cuántas veces se duplica el valor en tres ritmos. Muestra siempre más de un ritmo, porque uno solo parecería una previsión.

## 5. La página y la publicación

Completa el contenido, arma la página, tradúcela, ejecuta la verificación y pídele a alguien que no la haya escrito que la revise. Después, publícala. Los comandos están en el [README](README.es.md), en «El proceso, de principio a fin».

## 6. Actualizar

Cada tres meses, vuelve a consultar las fuentes de `kit/dados.json`, actualiza `DADOS` y `conferido_em` en `salto.js`, ejecuta `node ferramentas/dados.js`, las pruebas y `ferramentas/graficos.sh`, y ajusta los textos de la guía.
