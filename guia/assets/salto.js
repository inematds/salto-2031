/* Salto 2031 — os 6 gráficos e a conta do curso. Sem dependência, sem rede, nada sai do navegador.
   Os números ficam em DADOS (cópia em kit/dados.json, conferida pelos testes). Rótulos por idioma em ROTULOS. */
(function (raiz) {
  'use strict';

  var DADOS = {
    conferido_em: '2026-12-22',
    renda: {
      medida: 'PIB por pessoa no mundo, por ano, em dólares internacionais de 2021 (descontam a inflação e a diferença de preços entre países)',
      fonte: 'https://ourworldindata.org/grapher/global-average-gdp-per-capita-over-the-long-run',
      pontos: [[1, 1100], [1000, 1100], [1500, 1300], [1600, 1400], [1700, 1400], [1820, 1500], [1850, 1800], [1870, 2100], [1900, 3100],
        [1920, 3400], [1940, 4700], [1950, 4600], [1960, 6000], [1970, 8200], [1980, 9900], [1990, 11275], [2000, 12781], [2010, 16051], [2020, 18812], [2025, 21914]]
    },
    adocao: {
      medida: 'anos para ir de cerca de 10% a cerca de 44% das casas nos EUA; ChatGPT: do zero a 44% dos adultos',
      fonte: 'https://ourworldindata.org/grapher/technology-adoption-by-households-in-the-united-states',
      fonte_chatgpt: 'https://www.pewresearch.org/chart/the-share-of-americans-who-say-they-use-chatgpt-has-more-than-doubled-since-2023/',
      anos: { telefone: 40, eletricidade: 16, computador: 14, internet: 8, celular: 7, radio: 5, redes: 4, chatgpt: 3.2 }
    },
    tarefa: {
      medida: 'minutos que um especialista leva na tarefa de software que a melhor IA da época acerta em metade das vezes',
      fonte: 'https://metr.org/time-horizons/',
      fonte_2026: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
      limite_confiavel_min: 960,
      pontos: [['2023-03-14', 3.99], ['2023-11-06', 4.04], ['2024-05-13', 6.99], ['2024-06-20', 11.4], ['2024-09-12', 20.33], ['2024-12-05', 38.83],
        ['2025-02-24', 60.39], ['2025-04-16', 119.73], ['2025-08-07', 203.01], ['2025-11-24', 292.99], ['2025-12-11', 352.25], ['2026-02-05', 718.81], ['2026-04-07', 1044.78]]
    },
    preco: {
      medida: 'preço de usar uma IA com o mesmo acerto do GPT-4 em perguntas de ciência de nível de doutorado: caiu 40 vezes por ano',
      fonte: 'https://epoch.ai/data-insights/llm-inference-price-trends',
      queda_por_ano: 40
    },
    jovens: {
      medida: 'quanto falta de emprego a quem tem 22 a 25 anos nas ocupações mais expostas à IA, comparado às menos expostas, nos EUA (%)',
      fonte: 'https://digitaleconomy.stanford.edu/news/canariesaug26/',
      jul_2025: 15, jun_2026: 19
    },
    humanoides: {
      medida: 'robôs humanoides enviados no mundo (IDC)',
      fonte: 'https://technode.com/2026/09/29/china-accounts-for-77-9-of-global-humanoid-robot-shipments-in-h1-idc-says/',
      sem1_2026: 25000, alta_pct: 432.1, previsao_2030: 750000
    },
    ritmos: { nota: 'meses para dobrar; freia = hipótese nossa; media = METR, teste TH1.1, desde 2019 (187,8 dias); atual = METR, novembro de 2026, testes TH1.1 e TH2 juntos', freia: 12, media: 6.2, atual: 3.6 }
  };

  /* ---------- contas (testadas em tests/salto.test.js) ---------- */
  function sem1de2025() { var h = DADOS.humanoides; return h.sem1_2026 / (1 + h.alta_pct / 100); }
  function conta(anos, mensal) {
    anos = Number(anos); mensal = Number(mensal) || 0;
    if (!(anos >= 0.5 && anos <= 8) || mensal < 0) return null;
    var m = anos * 12, r = DADOS.ritmos, d = function (x) { return Math.floor(m / x + 1e-9); };
    return { anos: anos, meses: m, custo: mensal * m, freia: d(r.freia), media: d(r.media), atual: d(r.atual) };
  }

  var ROTULOS = {
    pt: {
      loc: 'pt-BR', contaNossa: '* conta nossa, pela alta de 432%', u375: '375.000', doZero: 'do zero, adultos',
      ano1: 'ano 1', hoje: '2025', renda1: '1.100', renda1970: '1970: 8.200', renda2025: '21.900', plano: '1.800 anos quase sem sair do lugar', eixoRenda: 'PIB por pessoa, em dólares internacionais',
      a_telefone: 'Telefone', a_eletricidade: 'Eletricidade', a_computador: 'Computador', a_internet: 'Internet', a_celular: 'Celular', a_radio: 'Rádio', a_redes: 'Redes sociais', a_chatgpt: 'ChatGPT', anos: 'anos',
      min4: '4 minutos', h1: '1 hora', h12: '12 horas', h17: 'mais de 16 horas', curso: 'os 4 anos de uma faculdade', entrou: 'entrou', forma: 'se forma',
      hoje0: 'preço inicial', em1: '1 ano depois', em2: '2 anos depois', c60: '63 centavos', r1000: 'R$ 1.000', r25: 'R$ 25',
      vagas: '100 empregos, no ritmo das outras profissões', falta15: '15 a menos em julho de 2025', falta19: '19 a menos em junho de 2026',
      s25: '1º semestre de 2025', s26: '1º semestre de 2026', p30: '2030, média por semestre', previsao: 'previsão', u47: '4.700*', u25: '25.000',
      alt_renda: 'Linha do PIB por pessoa no mundo, em dólares internacionais: 1.100 no ano 1, 1.500 em 1820, 8.200 em 1970 e 21.900 em 2025',
      alt_adocao: 'Barras com os anos para ir de 10% a quase metade das casas: telefone 40, eletricidade 16, computador 14, internet 8, celular 7, rádio 5, redes sociais 4. Separado, o ChatGPT: 3,2 anos, do zero a quase metade dos adultos',
      alt_tarefa: 'Curva do tamanho da tarefa que a IA faz sozinha: 4 minutos em março de 2023, 1 hora em fevereiro de 2025, 12 horas em fevereiro de 2026 e mais de 16 horas em abril de 2026',
      alt_preco: 'Três colunas: preço inicial de 1.000 reais, 25 reais 1 ano depois e 63 centavos 2 anos depois',
      alt_jovens: 'Cem quadrados que representam os empregos de jovens se seguissem as profissões menos expostas; 15 se apagam em julho de 2025 e 19 em junho de 2026',
      alt_humanoides: 'Três colunas por semestre: 4.700 humanoides no 1º de 2025, por conta nossa, 25 mil no 1º de 2026 e previsão média de 375 mil em 2030',
      r_curso: 'Seu curso: {anos} e {custo}.', r_curso0: 'Seu curso: {anos}.', umAno: '1 ano', nAnos: '{n} anos',
      r_frase: 'Até a sua formatura, a tarefa de software que a IA acerta em metade das tentativas dobraria de tamanho {f} se ela frear, {m} na média desde 2019 e {a} no ritmo do teste de 2026.',
      vezes: 'vezes', vez: 'vez', erro: 'Escreva de meio ano a 8 anos, e uma mensalidade de zero para cima.'
    }
  };
  ROTULOS.en = {
loc: 'en-US', contaNossa: '* our estimate, based on 432% growth', u375: '375,000', doZero: 'from zero, adults',
      ano1: 'year 1', hoje: '2025', renda1: '1,100', renda1970: '1970: 8,200', renda2025: '21,900', plano: '1,800 years of little change', eixoRenda: 'GDP per person, in international dollars',
      a_telefone: 'Telephone', a_eletricidade: 'Electricity', a_computador: 'Computer', a_internet: 'Internet', a_celular: 'Cell phone', a_radio: 'Radio', a_redes: 'Social media', a_chatgpt: 'ChatGPT', anos: 'years',
      min4: '4 minutes', h1: '1 hour', h12: '12 hours', h17: 'over 16 hours', curso: '4 years of college', entrou: 'started college', forma: 'graduated',
      hoje0: 'starting price', em1: '1 year later', em2: '2 years later', c60: 'R$0.63', r1000: 'R$1,000', r25: 'R$25',
      vagas: '100 jobs, at the pace of other occupations', falta15: '15 fewer in July 2025', falta19: '19 fewer in June 2026',
      s25: 'First half of 2025', s26: 'First half of 2026', p30: '2030, average per half-year', previsao: 'forecast', u47: '4,700*', u25: '25,000',
      alt_renda: 'Line chart of global GDP per person in international dollars: 1,100 in year 1, 1,500 in 1820, 8,200 in 1970, and 21,900 in 2025',
      alt_adocao: 'Bars show years to go from 10% to nearly half of households: telephone 40, electricity 16, computer 14, internet 8, cell phone 7, radio 5, social media 4. Separately, ChatGPT went from zero to nearly half of adults in 3.2 years',
      alt_tarefa: 'Curve showing the length of tasks AI can do on its own: 4 minutes in March 2023, 1 hour in February 2025, 12 hours in February 2026, and over 16 hours in April 2026',
      alt_preco: 'Three columns: starting price of 1,000 reais, 25 reais 1 year later, and 63 centavos 2 years later',
      alt_jovens: '100 squares represent jobs for young workers if they followed the trend in less exposed occupations. 15 fade out in July 2025 and 19 in June 2026',
      alt_humanoides: 'Three columns with half-year figures: 4,700 humanoid robots in the first half of 2025 by our estimate, 25,000 in the first half of 2026, and a projected average of 375,000 per half in 2030',
      r_curso: 'Your program: {anos} and {custo}.', r_curso0: 'Your program: {anos}.', umAno: '1 year', nAnos: '{n} years',
      r_frase: 'By graduation, the length of software tasks AI can complete with a 50% success rate could double {f} if progress slows, {m} at the average pace since 2019, or {a} at the pace of the 2026 test.',
      vezes: 'times', vez: 'time', erro: 'Enter a duration from half a year to 8 years and a monthly tuition of zero or more.'
  };
  ROTULOS.es = {
loc: 'es-AR', contaNossa: '* cálculo propio, con un alza del 432%', u375: '375.000', doZero: 'desde cero, adultos',
      ano1: 'año 1', hoje: '2025', renda1: '1.100', renda1970: '1970: 8.200', renda2025: '21.900', plano: '1.800 años casi sin avanzar', eixoRenda: 'PIB por persona, en dólares internacionales',
      a_telefone: 'Teléfono', a_eletricidade: 'Electricidad', a_computador: 'Computadora', a_internet: 'Internet', a_celular: 'Celular', a_radio: 'Radio', a_redes: 'Redes sociales', a_chatgpt: 'ChatGPT', anos: 'años',
      min4: '4 minutos', h1: '1 hora', h12: '12 horas', h17: 'más de 16 horas', curso: 'los 4 años de una carrera', entrou: 'entraste', forma: 'te gradúas',
      hoje0: 'precio inicial', em1: '1 año después', em2: '2 años después', c60: '63 centavos', r1000: 'R$ 1.000', r25: 'R$ 25',
      vagas: '100 empleos, al ritmo de las otras profesiones', falta15: '15 menos en julio de 2025', falta19: '19 menos en junio de 2026',
      s25: '1.er semestre de 2025', s26: '1.er semestre de 2026', p30: '2030, promedio por semestre', previsao: 'previsión', u47: '4.700*', u25: '25.000',
      alt_renda: 'Línea del PIB por persona en el mundo, en dólares internacionales: 1.100 en el año 1, 1.500 en 1820, 8.200 en 1970 y 21.900 en 2025',
      alt_adocao: 'Barras con los años para pasar del 10% a casi la mitad de los hogares: teléfono 40, electricidad 16, computadora 14, internet 8, celular 7, radio 5, redes sociales 4. Aparte, ChatGPT: 3,2 años, de cero a casi la mitad de los adultos',
      alt_tarefa: 'Curva de la duración de la tarea que la IA puede hacer por sí sola: 4 minutos en marzo de 2023, 1 hora en febrero de 2025, 12 horas en febrero de 2026 y más de 16 horas en abril de 2026',
      alt_preco: 'Tres columnas: precio inicial de 1.000 reales, 25 reales 1 año después y 63 centavos 2 años después',
      alt_jovens: 'Cien cuadrados representan los empleos de jóvenes si siguieran el ritmo de las profesiones menos expuestas. Se apagan 15 en julio de 2025 y 19 en junio de 2026',
      alt_humanoides: 'Tres columnas por semestre: 4.700 humanoides en el primero de 2025, según nuestro cálculo, 25.000 en el primero de 2026 y una proyección promedio de 375.000 en 2030',
      r_curso: 'Tu carrera: {anos} y {custo}.', r_curso0: 'Tu carrera: {anos}.', umAno: '1 año', nAnos: '{n} años',
      r_frase: 'Para cuando te gradúes, la tarea de software que la IA resuelve en la mitad de los intentos duplicaría su tamaño {f} si el avance de la IA se desacelera, {m} al ritmo promedio desde 2019 y {a} al ritmo de la prueba de 2026.',
      vezes: 'veces', vez: 'vez', erro: 'Ingresa una duración de medio año a 8 años y una cuota mensual de cero o más.'
  };

  /* ---------- desenho ---------- */
  var W = 400, H = 330;
  function svg(alt, dentro) { return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + alt + '" class="gr">' + dentro + '</svg>'; }
  function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" class="' + (o.c || 'g-t') + '" text-anchor="' + (o.a || 'start') + '"' + at(o.at) + '>' + s + '</text>'; }
  function at(k) { return k == null ? '' : ' data-at="' + k + '"'; }
  function linha(p) { return p.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(''); }
  var BASE = 280;

  var G = {
    renda: function (L) {
      var x = function (a) { return 16 + (a - 1) / 2024 * 362; }, y = function (v) { return BASE - v / 21914 * 210; };
      var P = DADOS.renda.pontos.map(function (p) { return [x(p[0]), y(p[1]), p[0]]; });
      var ate = function (a, b) { return P.filter(function (p) { return p[2] >= a && p[2] <= b; }); };
      return svg(L.alt_renda, '<line class="g-eixo" x1="16" x2="384" y1="' + BASE + '" y2="' + BASE + '"/>' +
        '<path class="g-l0" d="' + linha(ate(1, 1820)) + '" data-at="0"/><path class="g-l0" d="' + linha(ate(1820, 1970)) + '" data-at="2"/>' +
        '<path class="g-l1" d="' + linha(ate(1970, 2025)) + '" data-at="3"/>' +
        '<circle class="g-p" cx="' + x(2025) + '" cy="' + y(21914) + '" r="6" data-at="3"/>' +
        t(16, 302, L.ano1, { c: 'g-m' }) + t(384, 302, L.hoje, { c: 'g-m', a: 'end' }) + t(16, 254, L.renda1, { at: 0 }) +
        t(190, 226, L.plano, { a: 'middle', c: 'g-m', at: 1 }) + t(x(1970) - 12, y(8200) - 2, L.renda1970, { a: 'end', at: 2 }) +
        t(362, 62, L.renda2025, { a: 'end', c: 'g-n', at: 3 }) + t(16, 24, L.eixoRenda, { c: 'g-m' }));
    },
    adocao: function (L) {
      var k = Object.keys(DADOS.adocao.anos), s = '';
      k.forEach(function (n, i) {
        var v = DADOS.adocao.anos[n], y = 10 + i * 39, w = Math.max(6, v / 40 * 186), ult = n === 'chatgpt', a = Math.min(4, Math.floor(i / 2) + (ult ? 1 : 0));
        if (ult) s += '<line class="g-eixo" stroke-dasharray="4 4" x1="0" x2="392" y1="' + (y - 8) + '" y2="' + (y - 8) + '"/>' + t(248, y + 19, L.doZero, { c: 'g-m', at: a });
        s += t(0, y + 20, L['a_' + n], { c: ult ? 'g-f' : 'g-t' }) + '<rect class="' + (ult ? 'g-b1' : 'g-b0') + '" x="126" y="' + y + '" width="' + w + '" height="24" rx="4" data-at="' + a + '"/>' +
          t(126 + w + 8, y + 19, v.toLocaleString(L.loc) + (i === 0 || ult ? ' ' + L.anos : ''), { c: ult ? 'g-n2' : 'g-t', at: a });
      });
      return svg(L.alt_adocao, s);
    },
    tarefa: function (L) {
      var d0 = Date.parse('2023-01-01'), d1 = Date.parse('2026-12-31');
      var x = function (d) { return 16 + (Date.parse(d) - d0) / (d1 - d0) * 368; }, y = function (m) { return BASE - m / 1045 * 200; };
      var P = DADOS.tarefa.pontos.map(function (p) { return [x(p[0]), y(p[1]), p[0], p[1]]; });
      var ate = function (a, b) { return P.filter(function (p) { return p[2] >= a && p[2] <= b; }); };
      var bola = function (d, k, oca) { var p = P.filter(function (q) { return q[2] === d; })[0]; return '<circle class="' + (oca ? 'g-oca' : 'g-p') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="6" data-at="' + k + '"/>'; };
      return svg(L.alt_tarefa, '<rect class="g-faixa" x="16" y="34" width="368" height="' + (BASE - 34) + '"/>' + t(200, 24, L.curso, { a: 'middle', c: 'g-m' }) +
        '<line class="g-eixo" x1="16" x2="384" y1="' + BASE + '" y2="' + BASE + '"/>' +
        '<path class="g-l1" d="' + linha(ate('2023-01-01', '2025-02-24')) + '" data-at="1"/><path class="g-l1" d="' + linha(ate('2025-02-24', '2026-02-05')) + '" data-at="2"/>' +
        '<path class="g-l1 g-trac" d="' + linha(ate('2026-02-05', '2026-04-07')) + '" data-at="3"/>' +
        bola('2023-03-14', 0) + bola('2025-02-24', 1) + bola('2026-02-05', 2) + bola('2026-04-07', 3, true) +
        t(30, 262, L.min4, { at: 0 }) + t(P[6][0] - 6, P[6][1] - 14, L.h1, { a: 'end', at: 1 }) + t(P[11][0] - 14, P[11][1] + 5, L.h12, { a: 'end', at: 2 }) +
        t(P[12][0] - 14, P[12][1] + 5, L.h17, { a: 'end', c: 'g-f', at: 3 }) +
        t(16, 302, '2023', { c: 'g-m' }) + t(16, 320, L.entrou, { c: 'g-m' }) + t(384, 302, '2026', { c: 'g-m', a: 'end' }) + t(384, 320, L.forma, { c: 'g-m', a: 'end' }));
    },
    preco: function (L) {
      var q = DADOS.preco.queda_por_ano, v = [1000, 1000 / q, 1000 / q / q], r = [L.r1000, L.r25, L.c60], e = [L.hoje0, L.em1, L.em2], s = '';
      v.forEach(function (n, i) {
        var h = Math.max(2, n / 1000 * 220), cx = 66 + i * 134;
        s += '<rect class="' + (i ? 'g-b1' : 'g-b0') + '" x="' + (cx - 42) + '" y="' + (BASE - h) + '" width="84" height="' + h + '" rx="' + Math.min(4, h / 2) + '" data-at="' + i + '"/>' +
          t(cx, BASE - h - 12, r[i], { a: 'middle', c: i === 2 ? 'g-n2' : 'g-f', at: i }) + t(cx, 304, e[i], { a: 'middle', c: 'g-m' });
      });
      return svg(L.alt_preco, '<line class="g-eixo" x1="16" x2="384" y1="' + BASE + '" y2="' + BASE + '"/>' + s);
    },
    jovens: function (L) {
      var s = '', j = DADOS.jovens;
      for (var i = 0; i < 100; i++) {
        var c = i % 20, l = Math.floor(i / 20), n = 99 - i, k = n < j.jul_2025 ? 1 : n < j.jun_2026 ? 2 : null, x = 3 + c * 19.8, y = 44 + l * 38;
        s += '<rect class="g-v" x="' + x + '" y="' + y + '" width="15" height="30" rx="4"/>';
        if (k) s += '<rect class="g-vaz" x="' + x + '" y="' + y + '" width="15" height="30" rx="4" data-at="' + k + '"/>';
      }
      return svg(L.alt_jovens, t(0, 24, L.vagas, { c: 'g-m' }) + s + t(0, 268, L.falta15, { at: 1 }) + t(0, 304, L.falta19, { c: 'g-n2', at: 2 }));
    },
    humanoides: function (L) {
      var h = DADOS.humanoides, v = [sem1de2025(), h.sem1_2026, h.previsao_2030 / 2], r = [L.u47, L.u25, L.u375], e = [L.s25, L.s26, L.p30], s = '';
      v.forEach(function (n, i) {
        var a = Math.max(2, n / 375000 * 200), cx = 66 + i * 134, partes = e[i].split(/ (?=de 20|of 20|del? 20|por|per)/);
        s += '<rect class="' + (i === 2 ? 'g-prev' : 'g-b1') + '" x="' + (cx - 42) + '" y="' + (BASE - a) + '" width="84" height="' + a + '" rx="' + Math.min(4, a / 2) + '" data-at="' + i + '"/>' +
          t(cx, BASE - a - 12, r[i], { a: 'middle', c: i === 2 ? 'g-n2' : 'g-f', at: i }) + partes.map(function (p, k) { return t(cx, 302 + k * 18, p, { a: 'middle', c: 'g-m' }); }).join('');
      });
      return svg(L.alt_humanoides, '<line class="g-eixo" x1="16" x2="384" y1="' + BASE + '" y2="' + BASE + '"/>' + s + t(334, 172, L.previsao, { a: 'middle', c: 'g-m', at: 2 }) + t(16, 24, L.contaNossa, { c: 'g-m', at: 0 }));
    }
  };

  function preenche(m, v) { return m.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }); }
  function vz(L, n) { return n + ' ' + (n === 1 ? L.vez : L.vezes); }
  function texto(L, r) {
    if (!r) return L.erro;
    var an = r.anos === 1 ? L.umAno : preenche(L.nAnos, { n: r.anos.toLocaleString(L.loc) });
    var cu = 'R$ ' + Math.round(r.custo).toLocaleString(L.loc);
    return preenche(r.custo ? L.r_curso : L.r_curso0, { anos: an, custo: cu }) + ' ' + preenche(L.r_frase, { f: vz(L, r.freia), m: vz(L, r.media), a: vz(L, r.atual) });
  }

  var API = { DADOS: DADOS, ROTULOS: ROTULOS, G: G, conta: conta, texto: texto, sem1de2025: sem1de2025 };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  raiz.Salto = API;

  var L = ROTULOS[(document.documentElement.lang || 'pt').slice(0, 2)] || ROTULOS.pt;
  [].forEach.call(document.querySelectorAll('[data-g]'), function (el) { el.innerHTML = G[el.getAttribute('data-g')](L); });
  var f = document.getElementById('conta-form');
  if (f) {
    var calc = function () {
      var r = conta(f.anos.value, f.mensal.value), s = document.getElementById('conta-saida');
      s.textContent = texto(L, r); s.classList.toggle('ruim', !r);
      ['freia', 'media', 'atual'].forEach(function (k) {
        var n = r ? r[k] : 0, b = document.getElementById('b-' + k);
        b.querySelector('i').innerHTML = new Array(n + 1).join('<u></u>');
        b.querySelector('b').textContent = vz(L, n);
      });
    };
    f.addEventListener('input', calc); f.addEventListener('submit', function (e) { e.preventDefault(); calc(); }); calc();
  }
})(typeof window !== 'undefined' ? window : this);
