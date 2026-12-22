# 📈 Salto 2031

[![Salto 2031](guia/assets/banner-es.jpg)](https://inematds.github.io/salto-2031/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Saber mucho siempre fue la ventaja de quienes estudiaron. La IA puso esa ventaja al alcance de todos en menos tiempo del que dura una carrera universitaria. Salto 2031 es una guía gratuita que muestra ese cambio en 6 gráficos con sus fuentes, desde siglos de pocos cambios hasta los robots humanoides. También incluye un cálculo de cuánto cambia la IA de aquí al final de tu carrera y una instrucción para pegar en tu IA, que distingue lo que ya puede hacer en tu profesión de lo que todavía depende de ti. Es para quienes estudian, viven de lo que saben o trabajan con las manos. Basta con un celular.

## 📖 Guía de uso

Guía completa, con los gráficos y el cálculo  
**https://inematds.github.io/salto-2031/guia/es/**

## Para empezar

Abre la [instrucción](kit/PEDIDO-PARA-SUA-IA.md) (en portugués), cópiala y pégala en una conversación nueva de ChatGPT, Claude o Gemini.

---

## Instalación técnica

Puedes usarlo sin instalar nada. Para hacer cambios, necesitas Node 18 o una versión más reciente, sin dependencias. Para generar los gráficos en PNG también necesitas Chromium. Probado en Linux el 22/12/2026.

```bash
git clone https://github.com/inematds/salto-2031
cd salto-2031
node --test tests/salto.test.js     # 12 pruebas
node ferramentas/dados.js           # guarda kit/dados.json
bash ferramentas/graficos.sh        # los 6 gráficos en PNG, en kit/graficos/
```

| Archivo | Qué contiene |
|---|---|
| `guia/assets/salto.js` | los números, los 6 gráficos, el cálculo para tu carrera y las etiquetas en 3 idiomas |
| `kit/dados.json` | los mismos números, con la fuente de cada uno |
| `kit/PEDIDO-PARA-SUA-IA.md` | la instrucción para tu IA |
| `kit/graficos/` | los gráficos en PNG 1080×1080, de uso libre si citas la fuente |
| `tests/salto.test.js` | pruebas de los datos y sus fuentes, los cálculos, los valores incorrectos, los idiomas y la coincidencia de la instrucción con la de la página |
| `guia/` | la página (PT, `en/`, `es/`) |

El kit funciona sin IA. Solo usas IA si pegas la instrucción, con tu propio plan. No se usa ninguna API.

### Cómo funciona el cálculo

`dobras = parte entera de (meses de carrera ÷ meses para duplicarse)`. El cálculo usa tres ritmos. 12 meses (nuestra hipótesis si la IA pierde velocidad), 6,2 meses (promedio de METR desde 2019, 187,8 días) y 3,6 meses (METR, noviembre de 2026). El resultado es un cálculo teórico. METR mide únicamente tareas de software que la IA logra resolver la mitad de las veces.

## El proceso, de principio a fin

| # | Paso | Comando | Quién lo hace |
|---|---|---|---|
| 1 | Consultar los números en la fuente e indicar si son mediciones, cálculos o pronósticos | instrucción del [PLAYBOOK](PLAYBOOK.es.md), paso 2 | 🧠 sesión con Nei |
| 2 | Actualizar `DADOS` en `guia/assets/salto.js` | `node ferramentas/dados.js` | 🧠 sesión con Nei |
| 3 | Ejecutar las pruebas | `node --test tests/salto.test.js` | ⚙️ script |
| 4 | Generar las imágenes | `bash ferramentas/artes.sh` | ⚙️ script (Codex, suscripción) |
| 5 | Generar los gráficos en PNG | `bash ferramentas/graficos.sh` | ⚙️ script |
| 6 | Armar y traducir la guía | `novo-guia.py salto-2031 --monta` y `--idiomas` | ⚙️ script |
| 7 | Verificar y revisar | `pronto-para-revisar.py salto-2031` y `revisor.sh --autor claude` | ⚙️ script + 🤖 revisor |
| 8 | Publicar | `git push` (GitHub Pages) | 🧠 sesión con Nei |

## Fuentes

- Ingreso por persona y adopción de tecnología. Our World in Data.
- Uso de ChatGPT. Pew Research Center, 2026.
- Tamaño de las tareas que resuelve la IA. METR (CC BY 4.0).
- Caída del precio. Epoch AI, 2025.
- Empleo juvenil. Stanford Digital Economy Lab, agosto de 2026.
- Robots humanoides. IDC, citado por TechNode, septiembre de 2026, e IFR, 2026.
- Bill Gates sobre robots y trabajo. RCP Magazine, agosto de 2026.
- Ingresos de las personas con título universitario. MEC e Inep, 2026.

Los enlaces están en `kit/dados.json` y junto a cada gráfico de la guía. «En 5 a 10 años, el conocimiento dejará de marcar la diferencia» es la opinión de Nei Maldaner.

Contenido abierto y gratuito de [INEMA.CLUB](https://inema.club).
