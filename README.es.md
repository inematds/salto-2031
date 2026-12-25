# 📈 Salto 2031

[![Salto 2031](guia/assets/banner-es.jpg)](https://inematds.github.io/salto-2031/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Saber mucho siempre fue la ventaja de quienes estudiaron. La IA puso esa ventaja al alcance de todos en menos tiempo del que dura una carrera universitaria. Salto 2031 es una guía gratuita que muestra ese cambio en 6 gráficos con sus fuentes, desde siglos en los que casi nada cambió hasta los robots humanoides. También incluye un cálculo de cuánto cambia la IA antes de que termines tu carrera y una instrucción para pegar en tu IA. Esa instrucción distingue lo que la IA ya puede hacer en tu profesión de lo que todavía depende de ti. La guía es para quienes estudian, viven de lo que saben o trabajan con las manos. Solo necesitas un celular.

## 📖 Guía de uso

Consulta la guía completa con los gráficos y el cálculo en **https://inematds.github.io/salto-2031/guia/es/**

## Para empezar

Abre la [instrucción en la guía](https://inematds.github.io/salto-2031/guia/es/#comecar), cópiala y pégala en una conversación nueva de ChatGPT, Claude o Gemini.

## Cuánto cuesta

La guía, los gráficos, el cálculo y la instrucción son gratuitos. Solo necesitas un celular o una computadora y un chat con IA, que puede ser la versión gratuita. El kit no cobra por uso. Si quieres un plan de pago de IA, revisa el precio en el sitio oficial.

- **🧠 IA:** Tu IA lee la instrucción, hace preguntas, separa tus tareas y arma el plan de 30 días. Esto consume el límite de tu plan, incluso el gratuito.
- **⚙️ Programa, sin IA:** Los 6 gráficos y el cálculo del curso funcionan en tu navegador, sin gastar IA. Lo que escribes en el cálculo no se envía.

## Qué incluye el kit

Este kit te ayuda a ver el tamaño del salto de la IA, hacer el cálculo de tu curso y armar un plan de 30 días con lo que todavía depende de ti. Para eso, recibes lo siguiente:

**Las piezas principales**

- **[Instrucción para tu IA (en 3 idiomas en la guía)](guia/es/index.html)**: divide tus tareas entre lo que la IA ya puede hacer, lo que depende de ti y lo que requiere manos, y arma un plan de 30 días.
- **[Cálculo de tu curso](guia/assets/salto.js)**: muestra cuánto vas a pagar y cuántas veces se duplicaría el alcance de la IA en tareas de software hasta entonces, a tres ritmos.
- **[Gráficos del pasado hasta la IA](kit/graficos)**: muestran el ingreso mundial en 2 mil años, la adopción de novedades en EE. UU. y el tamaño de la tarea de software que la IA resuelve.
- **[Gráficos del impacto](kit/graficos)**: muestran la caída del precio de usar IA, el empleo de jóvenes en EE. UU. y los robots humanoides enviados, con la previsión en línea punteada.

**Lo que viene incluido**

- **[Cifras con su fuente](kit/dados.json)**: reúne los datos de los 6 gráficos, con lo que mide cada uno y el enlace de donde salió.
- **[Playbook](PLAYBOOK.es.md)**: enseña a armar una guía como esta, desde la investigación de las cifras hasta la publicación, con una instrucción lista para investigar.
- **[Generador de los gráficos](ferramentas/graficos.sh)**: vuelve a dibujar las 6 imágenes cuadradas, listas para publicar. Requiere Node (ejecuta el programa) y el navegador Chromium.
- **[Pruebas](tests/salto.test.js)**: comprueban si el cálculo cuadra, si cada gráfico tiene enlace a la fuente y si la instrucción es igual a la de la página. Requieren Node.

---

## Instalación técnica

Puedes usar la guía sin instalar nada. Para modificar el proyecto, necesitas Node 18 o una versión más reciente. El proyecto no tiene dependencias. Para generar los gráficos en PNG, también necesitas Chromium. Se probó en Linux el 22/12/2026.

```bash
git clone https://github.com/inematds/salto-2031
cd salto-2031
node --test tests/salto.test.js     # 12 pruebas
node ferramentas/dados.js           # guarda kit/dados.json
bash ferramentas/graficos.sh        # los 6 gráficos en PNG, en kit/graficos/
```

| Archivo | Qué contiene |
|---|---|
| `guia/assets/salto.js` | las cifras, los 6 gráficos, el cálculo de la carrera y las etiquetas en 3 idiomas |
| `kit/dados.json` | las mismas cifras, con la fuente de cada una |
| `kit/PEDIDO-PARA-SUA-IA.md` | la instrucción para tu IA (en portugués) |
| `kit/graficos/` | los gráficos en PNG 1080×1080, de uso libre si citas la fuente |
| `tests/salto.test.js` | pruebas de los datos y sus fuentes, los cálculos, las entradas incorrectas, los idiomas y la coincidencia de la instrucción con la de la página |
| `guia/` | la página (PT, `en/`, `es/`) |

El kit funciona sin IA. Solo usas IA si pegas la instrucción, con tu propio plan. El kit funciona sin API.

### Cómo funciona el cálculo

`duplicaciones = parte entera de (meses de carrera ÷ meses para duplicarse)`. El cálculo usa tres ritmos de duplicación: 12 meses (nuestra hipótesis si el avance de la IA se desacelera), 6,2 meses (promedio de METR desde 2019, 187,8 días, prueba TH1.1) y 3,6 meses (METR, noviembre de 2026, pruebas TH1.1 y TH2 juntas). El cálculo muestra qué pasaría a cada ritmo. METR solo mide tareas de software que la IA logra resolver la mitad de las veces.

## El proceso, de principio a fin

| # | Paso | Comando | Quién lo hace |
|---|---|---|---|
| 1 | Buscar las cifras en sus fuentes e indicar cuáles son mediciones, cálculos o predicciones | instrucción del [PLAYBOOK](PLAYBOOK.es.md), paso 2 | 🧠 sesión con Nei |
| 2 | Actualizar `DADOS` en `guia/assets/salto.js` | `node ferramentas/dados.js` | 🧠 sesión con Nei |
| 3 | Ejecutar las pruebas | `node --test tests/salto.test.js` | ⚙️ script |
| 4 | Generar las imágenes | `bash ferramentas/artes.sh` | ⚙️ script (Codex, suscripción) |
| 5 | Generar los gráficos en PNG | `bash ferramentas/graficos.sh` | ⚙️ script |
| 6 | Armar y traducir la guía | `novo-guia.py salto-2031 --monta` y `--idiomas` | ⚙️ script |
| 7 | Verificar y revisar | `pronto-para-revisar.py salto-2031` y `revisor.sh --autor claude` | ⚙️ script + 🤖 revisor |
| 8 | Publicar | `git push` (GitHub Pages) | 🧠 sesión con Nei |

## Fuentes

- Datos del PIB por persona y de la adopción de tecnología de Our World in Data. Datos del uso de ChatGPT de Pew Research Center, 2026.
- Datos del tamaño de las tareas que resuelve la IA de METR (CC BY 4.0). Datos de la caída del precio de Epoch AI, 2025.
- Datos del empleo juvenil de Stanford Digital Economy Lab, agosto de 2026.
- Datos sobre robots humanoides de IDC, citados por TechNode, septiembre de 2026, y de IFR, 2026.
- Comentarios de Bill Gates sobre los robots y el trabajo en RCP Magazine, agosto de 2026. Datos de ingresos de quienes tienen un título universitario del MEC y el Inep, 2026.

Los enlaces están en `kit/dados.json` y junto a cada gráfico en la guía. «En 5 a 10 años, el conocimiento dejará de marcar la diferencia» es la opinión de Nei Maldaner.

Contenido abierto y gratuito de [INEMA.CLUB](https://inema.club).
