// Teste: contagem de erros e precisão (versão 3.13, Issue #41).
// Parte 1, no computador (1366 × 860), no tema escuro, com o jogo de verdade:
//  - um número errado do tamanho da resposta conta sozinho, sem Conferir, e limpa o campo;
//  - o mesmo número errado, digitado de novo, não conta outra vez;
//  - apagar um número incompleto não conta;
//  - o tamanho não conta o sinal de menos: em 3 − 8 = −5, digitar 4 conta, e 5 espera o sinal (Issue #52);
//  - Conferir com um número menor que a resposta conta;
//  - os números errados ficam guardados na questão e no histórico, também depois do backup.
// Parte 2, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro, nos dois
// idiomas e com o alto contraste ligado e desligado, com uma partida de 30 questões cheia de números errados longos:
//  - o resumo mostra a coluna Precisão com barra e número, a precisão da partida com barra, e os números errados riscados
//    embaixo da conta; as cores das barras vão do vermelho (0%) ao verde (100%), passando pelo amarelo (50%);
//  - o detalhe do gráfico de Velocidade diz "tentativas: 54 e 58";
//  - o painel da tabuada mostra as Trocas mais comuns;
//  - nenhuma tela fica mais larga que o aparelho, nas cinco fontes (a Humanista simulada com uma fonte mais larga).
// Parte 3, sem tela: o Foco põe primeiro os fatos em Revisar e, na multiplicação, o fato trocado (6 × 9 depois de 54 em 7 × 8).
// Como rodar (na pasta do repositório):  node tests/contagem-de-erros.js
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = [['computador', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];

let total = 0, falhas = 0;
function linha(nome, ok, detalhe) { total++; if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome}: ${detalhe}`); }

async function abrir(browser, opcoes, prefs) {
  const ctx = await browser.newContext({ ...opcoes, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => console.log('erro na página:', e.message));
  await page.goto(URL);
  await page.waitForFunction(() => typeof S !== 'undefined' && typeof UI !== 'undefined');
  await page.evaluate(p => { Object.assign(S.prefs, p); S.prefs.motion = 'off'; applyPrefs(); save(); }, prefs);
  await page.waitForFunction(() => !UI.busy);
  return { ctx, page };
}
// digita um texto letra por letra, como o teclado faz (cada letra dispara o evento de entrada)
async function digitar(page, texto) {
  await page.evaluate(tx => { const inp = document.querySelector('#ans'); for (const ch of tx) { inp.value += ch; inp.dispatchEvent(new Event('input', { bubbles: true })); } }, texto);
}
const estado = page => page.evaluate(() => ({ e: G.m.cur.e, w: G.m.cur.w.slice(), campo: document.querySelector('#ans').value, dica: document.querySelector('#hint').textContent, n: G.m.qs.length }));

async function parte1(browser) {
  const { ctx, page } = await abrir(browser, { viewport: { width: 1366, height: 860 } }, { theme: 'dark', lang: 'pt' });
  await page.evaluate(() => { S.cfg.mode = 'classic'; S.cfg.op = 'mul'; S.cfg.diff = 'ini'; S.cfg.count = 10; startMatch(); });
  await page.waitForFunction(() => UI.screen === 'game' && !UI.busy && G && !G.locked);
  // troca a conta por 7 × 8 para o teste saber a resposta
  await page.evaluate(() => { Object.assign(G.m.cur, { op: 'mul', a: 7, b: 8, ansM: 56000, dec: 0, e: 0, w: [] }); });
  await digitar(page, '54');
  let s = await estado(page);
  linha('Número errado do tamanho da resposta', s.e === 1 && s.campo === '' && /54 não é/.test(s.dica), `erros ${s.e}, campo "${s.campo}", dica "${s.dica}"`);
  await digitar(page, '54');
  s = await estado(page);
  linha('Mesmo número errado de novo', s.e === 1 && s.w.join() === '54000' && /já tentou 54/.test(s.dica), `erros ${s.e}, guardados [${s.w}], dica "${s.dica}"`);
  await digitar(page, '6');
  await page.evaluate(() => { const inp = document.querySelector('#ans'); inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); });
  s = await estado(page);
  linha('Apagar um número incompleto', s.e === 1, `erros ${s.e} (o 6 apagado não contou)`);
  await digitar(page, '6');
  await page.evaluate(() => onCheck());
  s = await estado(page);
  linha('Conferir com um número menor', s.e === 2 && s.w.join() === '54000,6000', `erros ${s.e}, guardados [${s.w}]`);
  await digitar(page, '64');
  s = await estado(page);
  linha('Primeiro algarismo já errado', s.e === 3 && s.w.length === 3, `erros ${s.e} depois de 64`);
  await digitar(page, '56');
  await page.waitForFunction(() => G.m.qs.length === 1);
  const q = await page.evaluate(() => G.m.qs[0]);
  linha('Acerto guarda os números errados', q.e === 3 && q.w.join() === '54000,6000,64000', `questão: ${q.e} erros, [${q.w}]`);
  // resposta negativa: o tamanho não conta o sinal (Issue #52). Em 3 − 8 = −5, "5" espera o sinal; "4" e "-4" contam
  await page.waitForFunction(() => G && !G.locked);
  await page.evaluate(() => { Object.assign(G.m.cur, { op: 'sub', a: 3, b: 8, ansM: -5000, dec: 0, e: 0, w: [] }); });
  const limpar = () => page.evaluate(() => { const inp = document.querySelector('#ans'); inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); });
  await digitar(page, '5');
  s = await estado(page);
  const neg1 = s.e === 0 && s.campo === '5';
  await limpar();
  await digitar(page, '4');
  s = await estado(page);
  const neg2 = s.e === 1 && s.campo === '' && /4 não é/.test(s.dica);
  await digitar(page, '-4');
  s = await estado(page);
  linha('Resposta negativa (−5)', neg1 && neg2 && s.e === 2, `"5" fica no campo; "4" conta sem o sinal; "-4" conta (erros ${s.e}, guardados [${s.w}])`);
  // resposta negativa de dois algarismos: "1" espera, "13" conta, "12" espera o sinal
  await page.evaluate(() => { Object.assign(G.m.cur, { op: 'sub', a: 3, b: 15, ansM: -12000, dec: 0, e: 0, w: [] }); });
  await digitar(page, '1'); const n1 = (await estado(page)).e === 0; await limpar();
  await digitar(page, '12'); const n2 = (await estado(page)).campo === '12'; await limpar();
  await digitar(page, '13'); s = await estado(page);
  await page.evaluate(() => { Object.assign(G.m.cur, { a: 3, b: 8, ansM: -5000, e: 2, w: [4000, -4000] }); }); // volta à questão −5, com os dois erros dela
  linha('Resposta negativa (−12)', n1 && n2 && s.e === 1, `"1" espera; "12" espera o sinal; "13" conta (erros ${s.e})`);
  await page.evaluate(() => { const inp = document.querySelector('#ans'); inp.value = '-5'; inp.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForFunction(() => G.m.qs.length === 2 && !G.locked);
  await page.evaluate(() => { Object.assign(G.m.cur, { op: 'div', a: 15, b: 2, ansM: 7500, dec: 1, e: 0, w: [] }); });
  await digitar(page, '7,');
  s = await estado(page);
  const dec1 = s.e === 0;
  await digitar(page, '4');
  s = await estado(page);
  linha('Resposta com vírgula (7,5)', dec1 && s.e === 1 && /7,4 não é/.test(s.dica), `"7," espera; "7,4" conta (erros ${s.e}, dica "${s.dica}")`);
  // termina a partida e confere o histórico e o backup
  for (let i = 0; i < 12 && await page.evaluate(() => UI.screen === 'game'); i++) {
    await page.waitForFunction(() => UI.screen !== 'game' || (G && !G.locked && !UI.busy));
    await page.evaluate(() => { if (UI.screen === 'game' && G && !G.locked && G.m.cur) { const inp = document.querySelector('#ans'); inp.value = fmtMilli(G.m.cur.ansM, G.m.cur.dec); inp.dispatchEvent(new Event('input', { bubbles: true })); } });
    await page.waitForTimeout(50);
  }
  await page.waitForFunction(() => UI.screen === 'result' && !UI.busy, null, { timeout: 15000 });
  const hist = await page.evaluate(() => { const m = S.matches[S.matches.length - 1]; const b = cleanMatch(JSON.parse(JSON.stringify(m))); return { w: m.qs[0].w, wb: b.qs[0].w, w1: m.qs[1].w, w2: m.qs[2].w }; });
  linha('Histórico e backup', hist.w.join() === '54000,6000,64000' && hist.wb.join() === hist.w.join() && hist.w2.join() === '7400' && hist.w1.join() === '4000,-4000', `guardado [${hist.w}], depois do backup [${hist.wb}]`);
  await ctx.close();
}

// partida de 30 questões com números errados longos (o pior caso para a largura)
function partidaLonga() {
  const qs = [];
  for (let i = 0; i < 30; i++) {
    const op = ['add', 'sub', 'mul', 'div'][i % 4];
    const q = op === 'div' ? { op, a: 98765, b: 8, ansM: 12345625, dec: 3 } : op === 'mul' ? { op, a: 7, b: 8, ansM: 56000, dec: 0 } : op === 'sub' ? { op, a: -9876, b: 98765, ansM: -108641000, dec: 0 } : { op, a: 98765, b: 98765, ansM: 197530000, dec: 0 };
    const w = op === 'div' ? [12345125, 12345675, 12344625] : op === 'mul' ? [54000, 58000] : op === 'sub' ? [-108631000, -108541000, -108640000] : [197520000, 197430000];
    if (i % 5 === 4) w.length = 0;
    qs.push({ ...q, lvl: 'mas', base: 30, e: w.length, w, t: 9000 + i * 1000, bT: 30 + i, pT: 300 + 30 + i });
  }
  return qs;
}

async function parte2(browser) {
  for (const [aparelho, opcoes] of APARELHOS) for (const tema of ['light', 'dark']) for (const contraste of ['off', 'on']) for (const lang of ['pt', 'en']) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: tema, contrast: contraste, lang, resView: 'table' });
    const nome = `${aparelho} · ${tema === 'light' ? 'claro' : 'escuro'} · contraste ${contraste === 'on' ? 'alto' : 'normal'} · ${lang}`;
    const r = await page.evaluate((qs) => {
      const rec = { id: 'x', mode: 'classic', op: 'mul', diff: 'mas', eff: 'mas', count: 30, dur: 400000, pts: qs.reduce((s, q) => s + q.pT, 0), baseT: 9000, bonusT: 600, date: dayStr(), ts: Date.now(), qs };
      S.matches = [rec]; save();
      UI.last = { rec, ghostInfo: { kind: 'born' }, newPts: false, showGhost: false };
      show('result'); renderResult();
      const larg = () => document.documentElement.scrollWidth - innerWidth;
      // cores comparadas pelo pixel pintado num canvas (a mistura de cores sai em outro formato de texto)
      const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const px = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data.slice(0, 3)]; };
      const perto = (a, b) => a.every((x, i) => Math.abs(x - b[i]) <= 3);
      const cor = el => px(getComputedStyle(el).backgroundColor);
      const ref = n => { const d = document.createElement('i'); d.style.background = `var(--${n})`; document.body.appendChild(d); const c = getComputedStyle(d).backgroundColor; d.remove(); return px(c); };
      const linhas = [...document.querySelectorAll('.qtab tbody tr')];
      const barra = i => linhas[i].querySelector('.acc .am i');
      const out = {
        cab: document.querySelectorAll('.qtab thead th')[3].textContent,
        num: linhas[0].querySelector('.acc .tnum').textContent, num4: linhas[4].querySelector('.acc .tnum').textContent,
        riscados: linhas[0].querySelectorAll('.wv s').length, riscados4: linhas[4].querySelectorAll('.wv s').length,
        larguraBarra: linhas[0].querySelector('.acc .am').getBoundingClientRect().width,
        verde: perto(cor(barra(4)), ref('ok')),
        partida: !!document.querySelector('.kpis3 .acc .am i'), largResumo: larg()
      };
      // 50% exato: questão com 1 erro
      out.cor50 = (() => { const h = accBar(.5); const d = document.createElement('div'); d.innerHTML = h; document.body.appendChild(d); const c = cor(d.querySelector('.am i')); d.remove(); return perto(c, ref('warn')); })();
      out.cor0 = (() => { const d = document.createElement('div'); d.innerHTML = accBar(0); document.body.appendChild(d); const c = cor(d.querySelector('.am i')); d.remove(); return perto(c, ref('bad')); })();
      // gráfico de velocidade
      S.prefs.resView = 'speed'; document.querySelector('#rv').innerHTML = resPanel(rec);
      selectBar(document.querySelectorAll('.sbar')[2]);
      out.info = document.querySelector('#spi').textContent; out.largGrafico = larg();
      S.prefs.resView = 'table';
      // painel da tabuada
      show('stats'); UI.statsTab = 'facts'; UI.factOp = 'mul'; UI.factTable = 7; renderStats();
      out.trocas = [...document.querySelectorAll('.swaps .swap')].map(e => e.textContent.replace(/\s+/g, ' ').trim());
      out.largStats = larg();
      return out;
    }, partidaLonga());
    // largura nas cinco fontes (a Humanista simulada com uma fonte mais larga, como em nomes-das-operacoes.js)
    await page.addStyleTag({ content: '[data-font=humanist]{--font:"DejaVu Sans",sans-serif}' });
    r.fontes = await page.evaluate(async () => {
      const out = [], rec = S.matches[0];
      for (const f of ['system', 'humanist', 'serif', 'mono', 'atkinson']) {
        S.prefs.font = f; applyPrefs(); await document.fonts.ready;
        show('result'); renderResult(); const a = document.documentElement.scrollWidth - innerWidth;
        show('stats'); UI.statsTab = 'facts'; renderStats(); const b = document.documentElement.scrollWidth - innerWidth;
        out.push([f, Math.max(a, b)]);
      }
      S.prefs.font = 'system'; applyPrefs();
      return out;
    });
    const pt = lang === 'pt';
    const okRes = r.cab === (pt ? 'Precisão' : 'Accuracy') && /^33(,|\.)3%$/.test(r.num) && r.num4 === '100%' && r.riscados === 2 && r.riscados4 === 0 && r.partida && r.larguraBarra > 20;
    linha(`${nome} · resumo`, okRes, `coluna "${r.cab}", ${r.num} com 2 riscados, ${r.num4} sem riscados, barra de ${r.larguraBarra.toFixed(0)} px`);
    linha(`${nome} · cores`, r.verde && r.cor50 && r.cor0, `100% ${r.verde ? 'verde' : 'NÃO verde'}, 50% ${r.cor50 ? 'amarelo' : 'NÃO amarelo'}, 0% ${r.cor0 ? 'vermelho' : 'NÃO vermelho'}`);
    linha(`${nome} · gráfico`, new RegExp(pt ? 'tentativas: 54 e 58' : 'attempts: 54 and 58').test(r.info), `"${r.info}"`);
    linha(`${nome} · trocas`, r.trocas.length === 2 && /7 × 8 = 56/.test(r.trocas[0]) && /54/.test(r.trocas[0]), r.trocas.join(' | '));
    const fontesRuins = r.fontes.filter(([, x]) => x > 0);
    linha(`${nome} · largura`, r.largResumo <= 0 && r.largGrafico <= 0 && r.largStats <= 0 && !fontesRuins.length, `sobra lateral: resumo ${r.largResumo}, gráfico ${r.largGrafico}, estatísticas ${r.largStats} px; nas cinco fontes ${fontesRuins.length ? 'passa em ' + fontesRuins.map(x => x.join(' ')).join(', ') : 'nenhuma sobra'}`);
    await ctx.close();
  }
}

async function parte3(browser) {
  const { ctx, page } = await abrir(browser, { viewport: { width: 800, height: 600 } }, { lang: 'pt' });
  const r = await page.evaluate(() => {
    const q = (a, b, e, w) => ({ op: 'mul', a, b, ansM: a * b * 1000, dec: 0, lvl: 'ini', base: 10, e, w, t: 3000, bT: 50, pT: 150 });
    // 7 × 8: 1 acerto em 3 tentativas, trocado por 54 e 58 → Revisar. 3 × 4: 2 de 3 → Revisar, sem trocas guardadas.
    S.matches = [{ id: 'a', mode: 'focus', op: 'mul', count: 2, dur: 1, pts: 1, qs: [q(7, 8, 2, [54000, 58000]), q(3, 4, 1, [])] },
      { id: 'b', mode: 'classic', op: 'mul', count: 1, dur: 1, pts: 1, qs: [q(3, 4, 0, [])] }];
    return focusPool('mul').slice(0, 5).map(f => `${f.n}×${f.k}:${f.st}`);
  });
  // 7×8 (33%) antes de 3×4 (67%); depois os pares: 6×9 (54) e nenhum para 58 (não está na tabuada); depois os não estudados
  const ok = r[0] === '7×8:rv' && r[1] === '3×4:rv' && r[2] === '6×9:none';
  linha('Foco · ordem', ok, r.join(', '));
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  await parte1(browser);
  await parte2(browser);
  await parte3(browser);
  await browser.close();
  console.log(`\n${total - falhas} de ${total} passaram`);
  process.exit(falhas ? 1 : 0);
})();
