// Teste: telas fixas, fantasma vermelho e nomes das operações (versão 3.14).
// Como rodar (na pasta do repositório):  node tests/telas-fixas.js
// Precisa do Playwright com o Chromium instalado.
//
// Parte 1 (telas fixas, Issue #36). No computador (1366 × 860, 1536 × 684, 1280 × 560 e 1024 × 600), no iPhone 13, no
// iPhone SE e em 320 px, nos dois temas: em todas as telas (menu, partida, resumo com a tabela e com o gráfico,
// estatísticas nas quatro abas e configurações) a página não rola, nem com a rodinha do mouse; a área das telas não
// passa da janela; Iniciar jogo, Repetir partida e Voltar ao menu ficam inteiros dentro da janela; a caixa que rola
// das estatísticas e das configurações rola de verdade; ao mudar uma escolha no menu do celular, a caixa continua no
// mesmo ponto; e, no celular, arrastar o dedo fora de uma caixa que rola não move nada. Em janelas com pelo menos
// 684 px de altura (como a janela do usuário, 1536 × 684), o menu cabe inteiro, sem rolar nem por dentro.
// Parte 2 (teclado na tela no computador, Issue #23). Com Configurações → Teclado na tela → Sempre, a partida cabe na
// janela em seis tamanhos, com o teclado inteiro à vista.
// Parte 3 (fantasma vermelho, Issue #37). Com o fantasma ligado, o marcador e o texto "Fantasma n/10" ficam vermelhos
// quando o jogador está 3 s atrás, verdes quando está 4 s à frente e neutros no empate. O degradê entre esses pontos
// (versão 3.14.1, Issue #47) é conferido em ajustes-3-14-1.js.
// Parte 4 (nomes das operações, Issue #40). Com uma letra que não encolhe na proporção do tamanho (espaço fixo entre as
// letras, de 2 px, que imita o negrito largo da Atkinson no computador do GitHub; com um só ajuste, Multiplication
// passaria 3 px do botão no iPhone 13), o nome de cada operação continua cabendo no botão (aqui não se exige letra
// mínima, porque o espaço artificial somado às fontes largas do GitHub já encolhe a letra); e, nas janelas baixas do
// computador, onde os botões ficam mais compactos, os nomes cabem com pelo menos 10 px nos dois idiomas, com a fonte
// do sistema e com a Atkinson Hyperlegible.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const PC = w => ({ viewport: { width: w[0], height: w[1] } });
const APARELHOS = [['computador 1366x860', PC([1366, 860])], ['computador 1536x684', PC([1536, 684])], ['computador 1280x560', PC([1280, 560])],
  ['computador 1024x600', PC([1024, 600])], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];

let falhas = 0;
const conferir = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };

async function abrir(browser, opcoes, prefs) {
  const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
  await ctx.addInitScript(p => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', motion: 'off', ...p }, introSeen: true })); } }, prefs);
  const page = await ctx.newPage();
  const erros = []; page.on('pageerror', e => erros.push(e.message));
  await page.goto(URL);
  await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
  return { ctx, page, erros };
}

// partida de 30 questões com números errados, para o resumo ter a tabela mais longa
function partidaLonga() {
  const qs = [];
  for (let i = 0; i < 30; i++) qs.push({ op: 'mul', a: 7, b: 8, ansM: 56000, dec: 0, lvl: 'mas', base: 30, e: i % 3 ? 1 : 0, w: i % 3 ? [54000] : [], t: 3000 + i * 300, bT: 40 + i, pT: 340 + i });
  return qs;
}

// medidas da tela aberta: quanto a página e a área das telas passam da janela e onde ficam os botões principais
const medir = page => page.evaluate(() => {
  const app = document.querySelector('#app');
  const dentro = sel => [...document.querySelectorAll(sel)].every(b => { const r = b.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight + .5; });
  return { pagina: document.documentElement.scrollHeight - innerHeight, area: app.scrollHeight - app.clientHeight, inicio: dentro('.startbtn'), botoes: dentro('.resbar .btn') };
});

async function parte1(browser) {
  for (const [nome, opcoes] of APARELHOS) for (const tema of ['dark', 'light']) {
    const { ctx, page, erros } = await abrir(browser, opcoes, { theme: tema });
    const n = `${nome} (${tema === 'dark' ? 'escuro' : 'claro'})`;
    const pc = !opcoes.isMobile, [w, h] = [page.viewportSize().width, page.viewportSize().height];
    const rodinha = async () => { if (!pc) return 0; await page.mouse.move(w / 2, h / 2); await page.mouse.wheel(0, 800); await page.waitForTimeout(120); return page.evaluate(() => scrollY); };

    // menu
    let m = await medir(page), rolou = await rodinha();
    conferir(m.pagina <= 0 && m.area <= 0 && rolou === 0 && m.inicio, `${n} menu: página ${m.pagina}px, área ${m.area}px, rodinha ${rolou}px, Iniciar jogo à vista ${m.inicio}`);
    if (pc && h >= 684) {
      const cabe = await page.evaluate(() => ['.cfgbody', '.home>.hero'].map(s => { const e = document.querySelector(s); return e.scrollHeight - e.clientHeight; }));
      conferir(cabe.every(x => x <= 1), `${n} menu cabe inteiro, sem rolar por dentro (opções ${cabe[0]}px, coluna da esquerda ${cabe[1]}px)`);
    }
    if (!pc) {
      // no celular, mudar a dificuldade redesenha o menu e a caixa continua no mesmo ponto
      const r = await page.evaluate(() => { const b = document.querySelector('.screen.home'), rola = b.scrollHeight > b.clientHeight; b.scrollTop = 400; const antes = b.scrollTop; document.querySelector('[data-act=diff][data-v=ava]').click(); return { antes, depois: document.querySelector('.screen.home').scrollTop, rola }; });
      conferir(r.rola && Math.abs(r.antes - r.depois) <= 1, `${n} menu: a caixa rola e fica no mesmo ponto ao mudar a dificuldade (${r.antes} → ${r.depois})`);
      // arrastar o dedo: parado no botão Iniciar jogo (fora da parte que rola), livre na lista do menu
      const toque = await page.evaluate(() => {
        const arrastar = el => { const t = new Touch({ identifier: 1, target: el, clientX: 100, clientY: 300 }); const ev = new TouchEvent('touchmove', { touches: [t], targetTouches: [t], changedTouches: [t], bubbles: true, cancelable: true }); el.dispatchEvent(ev); return ev.defaultPrevented; };
        return { lista: arrastar(document.querySelector('.mode')), topo: arrastar(document.querySelector('.top')) };
      });
      conferir(!toque.lista && toque.topo, `${n} toque: a lista do menu rola (${!toque.lista}) e a barra do topo fica parada (${toque.topo})`);
    }

    // resumo, com a tabela e com o gráfico
    for (const vista of ['table', 'speed']) {
      await page.evaluate(([qs, v]) => {
        S.prefs.resView = v;
        const rec = { id: 'x', mode: 'classic', op: 'mul', diff: 'mas', eff: 'mas', count: 30, dur: 400000, pts: qs.reduce((s, q) => s + q.pT, 0), baseT: 9000, bonusT: 1600, date: dayStr(), ts: Date.now(), qs };
        S.matches = [rec]; UI.last = { rec, ghostInfo: { kind: 'lost', diff: 4200 }, newPts: true, showGhost: true }; show('result');
      }, [partidaLonga(), vista]);
      m = await medir(page); rolou = await rodinha();
      conferir(m.pagina <= 0 && m.area <= 0 && rolou === 0 && m.botoes, `${n} resumo (${vista === 'table' ? 'tabela' : 'gráfico'}): página ${m.pagina}px, área ${m.area}px, rodinha ${rolou}px, Repetir e Menu à vista ${m.botoes}`);
    }

    // estatísticas (quatro abas) e configurações: a caixa de baixo rola e a página não
    for (const aba of ['overview', 'detail', 'facts', 'calendar']) {
      await page.evaluate(a => { UI.statsTab = a; show('stats'); }, aba);
      m = await medir(page); rolou = await rodinha();
      conferir(m.pagina <= 0 && m.area <= 0 && rolou === 0, `${n} estatísticas (${aba}): página ${m.pagina}px, área ${m.area}px, rodinha ${rolou}px`);
    }
    await page.evaluate(() => { UI.statsTab = 'overview'; show('stats'); });
    const caixa = await page.evaluate(() => { const b = document.querySelector('.scrbox'); b.scrollTop = 200; return { rola: b.scrollHeight > b.clientHeight, top: b.scrollTop, titulo: document.querySelector('.sec-head').getBoundingClientRect().top }; });
    conferir(!caixa.rola || (caixa.top > 0 && caixa.titulo > 0), `${n} estatísticas: a caixa rola (${caixa.top}px) e o título continua à vista`);
    await page.evaluate(() => show('settings'));
    m = await medir(page);
    let cfg = 0;
    if (pc) { await page.mouse.move(w / 2, h - 80); await page.mouse.wheel(0, 300); await page.waitForTimeout(150); }
    else await page.evaluate(() => { document.querySelector('.scrbox').scrollTop = 300; });
    cfg = await page.evaluate(() => document.querySelector('.scrbox').scrollTop);
    rolou = await page.evaluate(() => scrollY);
    conferir(m.pagina <= 0 && m.area <= 0 && rolou === 0 && cfg > 0, `${n} configurações: página ${m.pagina}px, área ${m.area}px, a caixa rolou ${cfg}px e a página ${rolou}px`);

    // partida
    await page.evaluate(() => { S.cfg.mode = 'classic'; S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    m = await medir(page); rolou = await rodinha();
    conferir(m.pagina <= 0 && m.area <= 0 && rolou === 0 && !erros.length, `${n} partida: página ${m.pagina}px, área ${m.area}px, rodinha ${rolou}px${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
}

async function parte2(browser) {
  for (const [w, h] of [[1366, 860], [1536, 684], [1366, 657], [1280, 560], [1920, 960], [1024, 600]]) for (const tema of ['dark', 'light']) {
    const { ctx, page } = await abrir(browser, PC([w, h]), { theme: tema, keypad: 'on' });
    await page.evaluate(() => { S.cfg.mode = 'classic'; S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    const r = await page.evaluate(() => { const a = document.querySelector('#app'), kp = document.querySelector('.kp').getBoundingClientRect(); return { area: a.scrollHeight - a.clientHeight, pagina: document.documentElement.scrollHeight - innerHeight, fim: Math.round(innerHeight - kp.bottom), tecla: Math.round(document.querySelector('.kp button').getBoundingClientRect().height) }; });
    await page.mouse.move(w / 2, h / 2); await page.mouse.wheel(0, 600); await page.waitForTimeout(120);
    const rolou = await page.evaluate(() => scrollY + document.querySelector('#app').scrollTop);
    conferir(r.area <= 0 && r.pagina <= 0 && r.fim >= 0 && r.tecla >= 38 && rolou === 0, `${w}x${h} (${tema === 'dark' ? 'escuro' : 'claro'}) teclado na tela: área ${r.area}px, teclado ${r.fim}px acima da borda, tecla de ${r.tecla}px, rodinha ${rolou}px`);
    await ctx.close();
  }
}

async function parte3(browser) {
  for (const [nome, opcoes] of [['computador', PC([1366, 860])], ['iPhone 13', devices['iPhone 13']]]) for (const tema of ['dark', 'light']) for (const contraste of ['off', 'on']) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: tema, contrast: contraste, ghost: true });
    const r = await page.evaluate(() => {
      S.cfg.mode = 'classic'; S.cfg.op = 'add'; S.cfg.diff = 'ini'; S.cfg.count = 10;
      const cum = Array.from({ length: 10 }, (_, i) => (i + 1) * 2000);
      S.ghosts[ghostKey('classic', 'add', 'ini', 10)] = { dur: 20000, cum, pts: 1000, date: dayStr() };
      show('home'); startMatch(); show('game');
      const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const px = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data.slice(0, 3)]; };
      const ref = n => { const d = document.createElement('i'); d.style.color = `var(--${n})`; document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return px(c); };
      const igual = (a, b) => a.every((x, i) => Math.abs(x - b[i]) <= 3);
      const estado = (ms, feitas, tq = 1000) => {
        G.mc = new Clock(ms); G.m.qs = Array.from({ length: feitas }, () => ({ op: 'add', a: 1, b: 1, ansM: 2000, dec: 0, e: 0, t: tq, bT: 0, pT: 10 }));
        updateGhost();
        const tg = document.querySelector('#tg'), tl = document.querySelector('#tl');
        tg.style.transition = tl.style.transition = 'none';
        return { st: tg.dataset.st, cor: px(getComputedStyle(tg).color), borda: px(getComputedStyle(tg).borderTopColor), texto: px(getComputedStyle(tl).color), txt: tl.textContent };
      };
      // atrás 3 s, à frente 4 s (cor cheia) e empate exato (o jogador e o fantasma resolveram 2 questões em 4 s)
      const atras = estado(7000, 1), frente = estado(4500, 4), empate = estado(4000, 2, 2000);
      return { atras: atras.st === 'behind' && igual(atras.cor, ref('bad')) && igual(atras.borda, ref('bad')) && igual(atras.texto, ref('bad')), txt: atras.txt,
        frente: frente.st === 'ahead' && igual(frente.cor, ref('ok')) && igual(frente.texto, ref('ok')),
        empate: empate.st === 'even' && !igual(empate.cor, ref('bad')) && !igual(empate.cor, ref('ok')) };
    });
    conferir(r.atras && r.frente && r.empate, `${nome} (${tema === 'dark' ? 'escuro' : 'claro'}, contraste ${contraste === 'on' ? 'alto' : 'normal'}) fantasma: vermelho atrás ${r.atras} ("${r.txt}"), verde à frente ${r.frente}, neutro no empate ${r.empate}`);
    await ctx.close();
  }
}

async function parte4(browser) {
  const casos = [['iPhone 13', devices['iPhone 13'], '2px'], ['iPhone SE', devices['iPhone SE'], '2px'], ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }, '2px'],
    ['computador 1536x684', PC([1536, 684]), '0px'], ['computador 1280x560', PC([1280, 560]), '0px'], ['computador 1024x600', PC([1024, 600]), '0px']];
  for (const [nome, opcoes, espaco] of casos) for (const lang of ['pt', 'en']) for (const fonte of ['system', 'atkinson']) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: 'dark', lang, font: fonte });
    await page.addStyleTag({ content: `.opt small{letter-spacing:${espaco}}` });
    const r = await page.evaluate(async () => {
      await document.fonts.ready; show('home');
      return [...document.querySelectorAll('.opt small')].map(s => ({ t: s.textContent, cabe: s.scrollWidth <= s.clientWidth, px: parseFloat(getComputedStyle(s).fontSize) }));
    });
    // Com o espaço artificial, só se confere que o nome cabe: a letra mínima de 10 px com as fontes reais é conferida
    // sem espaço aqui (janelas baixas) e em nomes-das-operacoes.js. As fontes do computador do GitHub são mais largas e,
    // somadas ao espaço artificial, levariam a letra abaixo de 10 px sem nenhum defeito no jogo.
    const minimo = espaco === '0px' ? 10 : 0;
    const ruim = r.filter(x => !x.cabe || x.px < minimo);
    conferir(!ruim.length, `${nome} · ${lang} · ${fonte}${espaco !== '0px' ? ` · espaço de ${espaco} entre as letras` : ''}: nomes das operações cabem${minimo ? ' com letra ≥ 10 px' : ' no botão'}${ruim.length ? ' — ' + ruim.map(x => `${x.t} ${x.px.toFixed(1)}px${x.cabe ? '' : ' vaza'}`).join(', ') : ''}`);
    await ctx.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  console.log('Parte 1: telas fixas'); await parte1(browser);
  console.log('Parte 2: teclado na tela no computador'); await parte2(browser);
  console.log('Parte 3: fantasma vermelho'); await parte3(browser);
  console.log('Parte 4: nomes das operações'); await parte4(browser);
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
