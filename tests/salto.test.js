const test = require('node:test'), a = require('node:assert'), fs = require('fs'), path = require('path');
const S = require('../guia/assets/salto.js'), r = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

test('kit/dados.json é igual aos dados da página', () => a.deepStrictEqual(JSON.parse(r('kit/dados.json')), JSON.parse(JSON.stringify(S.DADOS))));
test('todo gráfico tem fonte https', () => ['renda', 'adocao', 'tarefa', 'preco', 'jovens', 'humanoides'].forEach(k => a.match(S.DADOS[k].fonte, /^https:\/\//)));
test('séries em ordem de data', () => ['renda', 'tarefa'].forEach(k => S.DADOS[k].pontos.reduce((x, y) => (a.ok(x[0] < y[0]), y))));
test('conta de 4 anos a R$ 800', () => a.deepStrictEqual(S.conta(4, 800), { anos: 4, meses: 48, custo: 38400, freia: 4, media: 7, atual: 13 }));
test('meio ano e mensalidade vazia', () => { const c = S.conta('0.5', ''); a.equal(c.custo, 0); a.equal(c.freia, 0); a.equal(c.atual, 1); });
test('entrada ruim não vira número', () => [['', 1], [0, 1], [9, 1], [4, -5], ['abc', 1]].forEach(x => a.equal(S.conta(...x), null)));
test('1º semestre de 2025 sai da alta da IDC', () => a.equal(Math.round(S.sem1de2025() / 100) * 100, 4700));
test('os idiomas têm os mesmos rótulos', () => { const k = Object.keys(S.ROTULOS.pt).sort(); Object.values(S.ROTULOS).forEach(l => a.deepStrictEqual(Object.keys(l).sort(), k)); });
test('cada gráfico desenha nos idiomas, sem undefined nem NaN', () => Object.values(S.ROTULOS).forEach(L => Object.values(S.G).forEach(g => { const s = g(L); a.ok(s.startsWith('<svg')); a.doesNotMatch(s, /undefined|NaN/); })));
test('a frase da conta diz os três ritmos', () => { const t = S.texto(S.ROTULOS.pt, S.conta(4, 800)); a.match(t, /4 anos/); a.match(t, /38\.400/); a.match(t, /4 vezes.*7 vezes.*13 vezes/); });
test('o pedido do kit é o mesmo da página', () => { const p = r('guia/index.html').match(/<pre id="pedidoTxt">([\s\S]*?)<\/pre>/)[1]; a.ok(r('kit/PEDIDO-PARA-SUA-IA.md').includes(p)); });
test('uma dobra só fica no singular', () => { a.match(S.texto(S.ROTULOS.pt, S.conta(1, 0)), /1 vez se ela/); a.match(S.texto(S.ROTULOS.en, S.conta(1, 0)), /1 time if/); a.match(S.texto(S.ROTULOS.es, S.conta(1, 0)), /1 vez si el avance/); });
