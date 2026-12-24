// Teste: telas mais organizadas (versão 3.15).
// Como rodar (na pasta do repositório):  node tests/telas-organizadas.js
// Precisa do Playwright com o Chromium instalado.
//
// Parte 1 (tempos em minutos, Issue #53). Sem tela: abaixo de 60 s o tempo fica em segundos; a partir de 60 s, em
// minutos, inclusive quando o arredondamento chega a 60 (59,96 s), nos dois idiomas.
// Parte 2 (Configurações, Issue #54, e backup, Issue #55). No computador, no iPhone 13, no iPhone SE e em 320 px, nos
// dois temas: Configurações não tem tema, idioma, transições nem backup; os botões do topo trocam o tema e o idioma; uma
// duração de transição guardada por uma versão antiga é ignorada; Dados e backup fica no fim das quatro abas das
// Estatísticas, antes de Reiniciar; importar um backup pela tela atualiza as estatísticas na hora; e Rever apresentação
// abre a ajuda.
// Parte 3 (tempos longos nas telas). Resumo com questões de mais de 60 s, nas cinco fontes e nos dois idiomas, com a
// tabela e com o gráfico: os tempos aparecem em minutos, não ficam um por cima do outro no gráfico e nenhuma tela fica
// mais larga que o aparelho. A tabela é comparada com a mesma tabela de tempos curtos: os minutos não podem alargá-la.
// Parte 4 (ajuda na tela cheia, Issue #66). No computador, em sete janelas, nas cinco fontes e nos dois idiomas, a janela
// Como funciona o jogo? cabe inteira, sem rolar; no celular, ela rola por dentro e os cartões seguem a ordem de leitura.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const PC = (width, height) => ({ viewport: { width, height } });
const APARELHOS = [['computador 1366x860', PC(1366, 860)], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];
const JANELAS = [[1366, 860], [1366, 657], [1536, 684], [1536, 864], [1920, 960], [1280, 720], [1024, 768]];
const FONTES = ['system', 'humanist', 'serif', 'mono', 'atkinson'];

let falhas = 0, total = 0;
const conferir = (ok, texto) => { total++; if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };

async function abrir(browser, opcoes, prefs) {
  const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
  await ctx.addInitScript(p => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', motion: 'off', ...p }, introSeen: true })); } }, prefs);
  const page = await ctx.newPage();
  const erros = []; page.on('pageerror', e => erros.push(e.message));
  await page.goto(URL);
  await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
  // partida de 10 questões, metade com mais de 60 s
  await page.evaluate(() => {
    window.partida = curta => {
      const qs = [];
      for (let i = 0; i < 10; i++) qs.push({ op: 'mul', a: 7, b: 8, ansM: 56000, dec: 0, lvl: 'mas', base: 30, e: i % 3 ? 0 : 1, w: i % 3 ? [] : [54000], t: curta ? 13900 : i % 2 ? 76900 + i * 100000 : 3000, bT: 40 + i, pT: 340 + i });
      return { id: 'teste', mode: 'classic', op: 'mul', diff: 'mas', eff: 'mas', count: 10, dur: qs.reduce((s, q) => s + q.t, 0), pts: 3445, baseT: 3000, bonusT: 445, date: '2026-12-24', ts: 1, qs };
    };
    // a Gill Sans do iPhone não existe aqui: a Humanista é simulada com uma fonte mais larga
    window.usarFonte = async f => {
      S.prefs.font = f; applyPrefs();
      if (f === 'humanist') document.documentElement.style.setProperty('--font', '"DejaVu Sans",Verdana,sans-serif'); else document.documentElement.style.removeProperty('--font');
      if (f === 'atkinson') await Promise.all([document.fonts.load('400 16px "Atkinson Hyperlegible"'), document.fonts.load('700 16px "Atkinson Hyperlegible"')]);
    };
  });
  return { ctx, page, erros };
}

async function tempos(browser) {
  const { ctx, page } = await abrir(browser, PC(1366, 860), {});
  const ler = l => page.evaluate(l => { S.prefs.lang = l; return [[5000, 59900, 59960, 60000, 76900, 605000].map(fmtSec), [5000, 59960, 76900, 605000].map(fmtShort)].map(x => x.join('|').replace(/\u00a0/g, ' ')); }, l);
  const pt = await ler('pt'), en = await ler('en');
  conferir(pt[0] === '5,0 s|59,9 s|1 min 0,0 s|1 min 0,0 s|1 min 16,9 s|10 min 5,0 s', `tempos por extenso em português: ${pt[0]}`);
  conferir(pt[1] === '5,0|1:00,0|1:16,9|10:05,0', `tempos curtos em português: ${pt[1]}`);
  conferir(en[0] === '5.0 s|59.9 s|1 min 0.0 s|1 min 0.0 s|1 min 16.9 s|10 min 5.0 s' && en[1] === '5.0|1:00.0|1:16.9|10:05.0', `tempos em inglês: ${en.join(' · ')}`);
  await ctx.close();
}

async function telas(browser, nome, opcoes, tema) {
  const n = `${nome}, ${tema === 'dark' ? 'escuro' : 'claro'}:`;
  const { ctx, page, erros } = await abrir(browser, opcoes, { theme: tema, dur: 5 });
  // Configurações
  await page.evaluate(() => show('settings'));
  const cfg = await page.evaluate(() => ({ titulos: [...document.querySelectorAll('.sbox h3')].map(h => h.textContent).join(', '), fora: document.querySelectorAll('[data-act=settheme],[data-act=setlang],[data-act=testboom],[data-act=testfade],#dur,[data-act=export],[data-act=import]').length, dur: 'dur' in S.prefs, fade: FADE.dur, larg: document.documentElement.scrollWidth - innerWidth }));
  conferir(cfg.titulos === 'Alto contraste, Fonte, Animações, Sons, Teclado na tela, Fantasma' && cfg.fora === 0 && cfg.larg <= 0, `${n} Configurações tem só: ${cfg.titulos}`);
  conferir(!cfg.dur && cfg.fade === 1, `${n} a duração antiga (5 s) é ignorada e a transição dura ${cfg.fade} s`);
  await page.click('[data-act=intro]');
  conferir(await page.locator('.mbox.help').count() === 1, `${n} Rever apresentação abre a ajuda`);
  await page.keyboard.press('Escape');
  await page.click('#topbar [data-act=theme]');
  await page.click('#topbar [data-act=lang]');
  await page.waitForFunction(() => document.querySelector('.sec-head h2').textContent === 'Settings');
  const topo = await page.evaluate(() => ({ tema: document.documentElement.dataset.theme, lang: S.prefs.lang }));
  conferir(topo.tema !== tema && topo.lang === 'en', `${n} os botões do topo trocam o tema e o idioma`);
  await page.click('#topbar [data-act=lang]');
  await page.waitForFunction(() => document.querySelector('.sec-head h2').textContent === 'Configurações');

  // backup no fim das estatísticas
  const fim = [];
  for (const aba of ['overview', 'detail', 'facts', 'calendar']) fim.push(await page.evaluate(a => {
    UI.statsTab = a; show('stats');
    const c = document.querySelector('.scrbox'); c.scrollTop = c.scrollHeight;
    const d = document.querySelector('.databox'), r = document.querySelector('.danger-zone'), corpo = document.querySelector('#stbody');
    return !!d && d.getBoundingClientRect().top >= corpo.getBoundingClientRect().bottom && r.getBoundingClientRect().top >= d.getBoundingClientRect().bottom && document.documentElement.scrollWidth <= innerWidth;
  }, aba));
  conferir(fim.every(Boolean), `${n} Dados e backup fica no fim das quatro abas, antes de Reiniciar`);
  await page.evaluate(() => { UI.statsTab = 'overview'; show('stats'); });
  const texto = await page.evaluate(() => JSON.stringify({ app: 'operacoes-pro', matches: [partida()], ghosts: {} }));
  await page.click('[data-act=import]');
  await page.fill('#bkin', texto);
  await page.click('[data-act=bkapply]');
  await page.click('[data-act=myes]');
  const dep = await page.evaluate(() => ({ n: S.matches.length, kpi: document.querySelector('.kpi b').textContent }));
  conferir(dep.n === 1 && dep.kpi === '1', `${n} importar pela tela atualiza as estatísticas na hora (${dep.kpi} partida)`);
  await page.click('[data-act=export]');
  const exp = await page.evaluate(() => JSON.parse(document.querySelector('#bkout').value).matches.length);
  conferir(exp === 1, `${n} exportar mostra o histórico`);
  await page.keyboard.press('Escape');

  // tempos longos no resumo
  const larg = [];
  for (const lang of ['pt', 'en']) for (const f of FONTES) for (const v of ['table', 'speed']) larg.push(await page.evaluate(async ([l, f, v]) => {
    S.prefs.lang = l; S.prefs.resView = v; await usarFonte(f);
    const abrir = async curta => {
      UI.last = { rec: partida(curta), ghostInfo: { kind: 'lost', diff: 976900 }, showGhost: true }; show('result'); fitText();
      await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const c = document.querySelector(v === 'table' ? '.tablewrap' : '.speed'); return c.scrollWidth - c.clientWidth;
    };
    const base = await abrir(true), sobra = await abrir(false);
    const cx = document.querySelector(v === 'table' ? '.qtab' : '.speed'), p = cx.closest('.panel') || cx;
    const caixa = p.getBoundingClientRect();
    const sai = [...document.querySelectorAll('.tm, .sv, .kpis3 b, .gv')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + .5 || r.left < -.5; }).length;
    const rotulos = [...document.querySelectorAll('.sv')].filter(e => getComputedStyle(e).visibility !== 'hidden').map(e => e.getBoundingClientRect());
    let junto = 0; rotulos.forEach((a, i) => { const b = rotulos[i + 1]; if (b && a.right - 5 > b.left + 5 + 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) junto++; });
    const ok = document.documentElement.scrollWidth <= innerWidth && caixa.right <= innerWidth + .5 && sobra <= Math.max(1, base) && !sai && !junto;
    return ok ? '' : `${l}/${f}/${v} (página ${document.documentElement.scrollWidth - innerWidth}, caixa ${sobra}, com tempos curtos ${base}, fora ${sai}, juntos ${junto})`;
  }, [lang, f, v]));
  const ruins = larg.filter(Boolean);
  conferir(!ruins.length, `${n} resumo com tempos longos cabe nas cinco fontes e nos dois idiomas${ruins.length ? ' — ' + ruins.join('; ') : ''}`);
  const t = await page.evaluate(async () => {
    S.prefs.lang = 'pt'; S.prefs.resView = 'table'; await usarFonte('system'); show('result');
    const celula = document.querySelectorAll('.qtab .tm')[1].textContent, fantasma = document.querySelector('.gv .sr').textContent.replace(/\u00a0/g, ' ');
    S.prefs.resView = 'speed'; show('result'); document.querySelectorAll('.sbar')[1].click();
    return { celula, fantasma, info: document.querySelector('#spi').textContent.replace(/\u00a0/g, ' ') };
  });
  conferir(t.celula === '2:56,9' && t.fantasma.includes('16 min 16,9 s') && t.info.includes('2 min 56,9 s'), `${n} em minutos na tabela (${t.celula}), no fantasma e no gráfico (${t.info})`);

  // celular: a ajuda rola por dentro e segue a ordem de leitura
  if (!nome.startsWith('computador')) {
    const aj = await page.evaluate(() => { openHelp(); const c = [...document.querySelectorAll('.hcard')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map(e => e.className.slice(-1)).join(''); const s = document.querySelector('.mscroll'); return { c, rola: s.scrollHeight > s.clientHeight, larg: s.scrollWidth - s.clientWidth }; });
    conferir(aj.c === 'pmlsgk' && aj.rola && aj.larg <= 0, `${n} a ajuda rola por dentro, na ordem de leitura`);
  }
  if (erros.length) conferir(false, `${n} erros na página: ${erros.join(' | ')}`);
  await ctx.close();
}

async function ajuda(browser, [w, h], tema) {
  const { ctx, page } = await abrir(browser, PC(w, h), { theme: tema });
  const ruins = [];
  for (const lang of ['pt', 'en']) for (const f of FONTES) {
    const m = await page.evaluate(async ([l, f]) => {
      S.prefs.lang = l; await usarFonte(f); openHelp();
      const s = document.querySelector('.mscroll'), b = document.querySelector('.mbox.help').getBoundingClientRect(), e = document.querySelector('.mfoot .btn').getBoundingClientRect();
      const r = { sobra: s.scrollHeight - s.clientHeight, dentro: b.top >= 0 && b.bottom <= innerHeight && e.bottom <= b.bottom };
      closeModal(); return r;
    }, [lang, f]);
    if (m.sobra > 0 || !m.dentro) ruins.push(`${lang}/${f}: ${m.sobra}px`);
  }
  conferir(!ruins.length, `ajuda em ${w}x${h}, ${tema === 'dark' ? 'escuro' : 'claro'}: cabe inteira nas cinco fontes e nos dois idiomas${ruins.length ? ' — ' + ruins.join('; ') : ''}`);
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  await tempos(browser);
  for (const [nome, opcoes] of APARELHOS) await Promise.all(['dark', 'light'].map(t => telas(browser, nome, opcoes, t)));
  for (const j of JANELAS) await Promise.all(['dark', 'light'].map(t => ajuda(browser, j, t)));
  await browser.close();
  console.log(`\n${total - falhas} de ${total} passaram`);
  if (falhas) process.exit(1);
})();
