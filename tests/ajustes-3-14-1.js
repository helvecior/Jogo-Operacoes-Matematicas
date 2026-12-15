// Teste: ajustes da versão 3.14.1, pedidos no teste em aparelho da 3.14 (Issue #44).
// Como rodar (na pasta do repositório):  node tests/ajustes-3-14-1.js
// Precisa do Playwright com o Chromium instalado.
//
//  - Fantasma em degradê (#47). No computador (1366 × 860) e no iPhone 13, nos dois temas, com e sem alto contraste:
//    no empate exato, o marcador e o texto "Fantasma n/10" ficam neutros; 1 s atrás, entre o neutro e o vermelho;
//    2 s atrás, mais perto do vermelho que com 1 s; 3,5 s atrás, vermelho cheio; e 4 s à frente, verde cheio.
//  - Fantasma do resumo (#48). Na comparação do resumo, o fantasma fica vermelho quando chegou antes e verde quando o
//    jogador venceu.
//  - Resumo em janela estreita (#49). No computador com a janela pela metade (926 × 850 e 760 × 700), as caixas do
//    resumo (pontuação, botões, abas e tabela ou gráfico) começam e terminam na mesma linha, numa coluna no centro.
//  - Faixa presa no pé (#50). No resumo (926 × 850 e iPhone 13) e no menu do celular (iPhone 13 e 320 px), a faixa de
//    Repetir partida e Voltar ao menu (ou de Iniciar jogo) ocupa a largura toda da caixa que rola, tem fundo quase
//    opaco e uma linha em cima.
//  - Partida em janela pequena (#51). No computador com janelas de 390 × 560, 440 × 330 e 600 × 480, a partida ocupa a
//    largura da janela, o campo tem pelo menos 130 px (mesmo com as fontes mais largas do GitHub) e, a partir de
//    400 px, Conferir resposta fica numa linha só, sem cortar o texto.
//  - Brilho inteiro (versão 3.14.2, teste da 3.14.1). O brilho em volta de Repetir partida (resumo) e de Iniciar jogo
//    (menu) cabe inteiro dentro da caixa que corta o que passa da borda, sem a linha reta de corte embaixo: no
//    computador (1536 × 684 e 1366 × 860) e no iPhone 13, nos dois temas.
//  - Sombra na troca de tema (versão 3.14.3, teste da 3.14.2). No meio da troca do escuro para o claro (e de volta),
//    a sombra das caixas também está no meio do caminho, junto com as outras cores, em vez de trocar de uma vez.
//  - Nome e versão nas Configurações (versão 3.14.3). No celular (iPhone 13, iPhone SE, 320 px) e no computador
//    (926 × 850 e 1366 × 860), o rodapé com o nome e a versão não aparece no menu, no resumo nem nas Configurações;
//    o nome e a versão ficam no fim das Configurações, dentro da caixa que rola.
//  - Voltar à partida (versão 3.14.3). No computador e no iPhone 13, com uma partida em andamento (uma questão já
//    acertada), as Configurações mostram Voltar à partida, que leva de volta à partida com a questão acertada; sem
//    partida em andamento, o botão não aparece.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const PC = (w, h) => ({ viewport: { width: w, height: h } });

let falhas = 0;
const conferir = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };

async function abrir(browser, opcoes, prefs = {}) {
  const ctx = await browser.newContext(opcoes);
  await ctx.addInitScript(p => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', motion: 'off', ...p }, introSeen: true })); } }, prefs);
  const page = await ctx.newPage();
  await page.goto(URL); await page.waitForFunction(() => UI.screen === 'home');
  return { ctx, page };
}

async function degrade(browser) {
  for (const [nome, opcoes] of [['computador', PC(1366, 860)], ['iPhone 13', devices['iPhone 13']]]) for (const tema of ['dark', 'light']) for (const contraste of ['off', 'on']) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: tema, contrast: contraste, ghost: true });
    const r = await page.evaluate(() => {
      S.cfg.mode = 'classic'; S.cfg.op = 'add'; S.cfg.diff = 'ini'; S.cfg.count = 10;
      const cum = Array.from({ length: 10 }, (_, i) => (i + 1) * 2000);
      S.ghosts[ghostKey('classic', 'add', 'ini', 10)] = { dur: 20000, cum, pts: 1000, date: dayStr() };
      show('home'); startMatch(); show('game');
      const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const px = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data.slice(0, 3)]; };
      const ref = n => { const d = document.createElement('i'); d.style.color = `var(--${n})`; document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return px(c); };
      const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      // o jogador resolveu `feitas` questões de 2 s cada (empate com o fantasma) e está pensando há `pensa` ms
      const estado = (feitas, pensa, tq = 2000) => {
        G.m.qs = Array.from({ length: feitas }, () => ({ op: 'add', a: 1, b: 1, ansM: 2000, dec: 0, e: 0, t: tq, bT: 0, pT: 10 }));
        G.m.cum = G.m.qs.map((q, i) => (i + 1) * tq);
        G.mc = new Clock(feitas * tq + pensa);
        updateGhost();
        const tg = document.querySelector('#tg'), tl = document.querySelector('#tl');
        tg.style.transition = tl.style.transition = 'none';
        return { st: tg.dataset.st, cor: px(getComputedStyle(tg).color), texto: px(getComputedStyle(tl).color) };
      };
      const bad = ref('bad'), ok = ref('ok'), muted = ref('muted');
      const empate = estado(2, 1500), um = estado(2, 3000), dois = estado(2, 4000), cheio = estado(2, 5500), frente = estado(4, 0, 1000);
      return {
        empate: empate.st === 'even' && dist(empate.cor, muted) <= 4,
        um: um.st === 'behind' && dist(um.cor, bad) > 20 && dist(um.cor, muted) > 20 && dist(um.texto, bad) > 20,
        dois: dois.st === 'behind' && dist(dois.cor, bad) < dist(um.cor, bad),
        cheio: cheio.st === 'behind' && dist(cheio.cor, bad) <= 4 && dist(cheio.texto, bad) <= 4,
        frente: frente.st === 'ahead' && dist(frente.cor, ok) <= 4 && dist(frente.texto, ok) <= 4
      };
    });
    conferir(Object.values(r).every(Boolean), `${nome} (${tema === 'dark' ? 'escuro' : 'claro'}, contraste ${contraste === 'on' ? 'alto' : 'normal'}) fantasma em degradê: empate neutro ${r.empate}, 1 s atrás meio vermelho ${r.um}, 2 s mais vermelho ${r.dois}, 3,5 s vermelho cheio ${r.cheio}, 4 s à frente verde ${r.frente}`);
    await ctx.close();
  }
}

async function resumoFantasma(browser) {
  for (const tema of ['dark', 'light']) {
    const { ctx, page } = await abrir(browser, PC(1366, 860), { theme: tema, ghost: true });
    const cor = async tipo => page.evaluate(t => {
      demoGhost(t);
      const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const px = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data.slice(0, 3)]; };
      const ref = n => { const d = document.createElement('i'); d.style.color = `var(--${n})`; document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return px(c); };
      const g = px(getComputedStyle(document.querySelector('.gv .gbody')).color), alvo = ref(t === 'lost' ? 'bad' : 'ok');
      return Math.hypot(g[0] - alvo[0], g[1] - alvo[1], g[2] - alvo[2]) <= 4;
    }, tipo);
    const perdeu = await cor('lost'), venceu = await cor('beat');
    conferir(perdeu && venceu, `resumo (${tema === 'dark' ? 'escuro' : 'claro'}): fantasma vermelho quando chegou antes ${perdeu}, verde quando você venceu ${venceu}`);
    await ctx.close();
  }
}

async function resumoEstreito(browser) {
  for (const [w, h] of [[926, 850], [760, 700]]) for (const aba of ['Tabela', 'Velocidade']) {
    const { ctx, page } = await abrir(browser, PC(w, h), { theme: 'dark', ghost: true });
    await page.evaluate(() => demoGhost('lost'));
    await page.evaluate(a => { const b = [...document.querySelectorAll('.seg button')].find(x => x.textContent.includes(a)); b && b.click(); }, aba);
    const r = await page.evaluate(() => {
      const caixas = ['.scorecard', '.res-actions', '#rv'].map(s => document.querySelector(s).getBoundingClientRect());
      const seg = document.querySelector('.resview').getBoundingClientRect(), sc = document.querySelector('.screen.res').getBoundingClientRect();
      const esq = caixas.map(c => c.left), dir = caixas.map(c => c.right);
      return { esq: Math.max(...esq) - Math.min(...esq), dir: Math.max(...dir) - Math.min(...dir), seg: Math.abs(seg.left - esq[0]),
        centro: Math.abs((esq[0] - sc.left) - (sc.right - dir[0])) };
    });
    const ok = r.esq <= 1 && r.dir <= 1 && r.seg <= 1 && r.centro <= 16;
    conferir(ok, `${w}x${h} resumo (${aba}): caixas alinhadas (esquerda ${r.esq.toFixed(1)}px, direita ${r.dir.toFixed(1)}px, abas ${r.seg.toFixed(1)}px) e no centro (diferença ${r.centro.toFixed(1)}px)`);
    await ctx.close();
  }
}

async function faixa(browser) {
  const casos = [['resumo 926x850', PC(926, 850), 'res'], ['resumo iPhone 13', devices['iPhone 13'], 'res'],
    ['menu iPhone 13', devices['iPhone 13'], 'home'], ['menu 320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }, 'home']];
  for (const [nome, opcoes, tela] of casos) for (const tema of ['dark', 'light']) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: tema, ghost: true });
    if (tela === 'res') await page.evaluate(() => demoGhost('lost'));
    const r = await page.evaluate(t => {
      const bar = document.querySelector(t === 'res' ? '.resbar' : '.startbar'), sc = document.querySelector(t === 'res' ? '.screen.res' : '.screen.home');
      const b = bar.getBoundingClientRect(), s = sc.getBoundingClientRect(), cs = getComputedStyle(bar);
      const m = cs.backgroundColor.match(/[\d.]+/g).map(Number), alfa = m.length > 3 ? m[3] : 1;
      return { larg: Math.abs(b.width - sc.clientWidth), esq: Math.abs(b.left - s.left), alfa, linha: parseFloat(cs.borderTopWidth) >= 1, preso: cs.position === 'sticky' };
    }, tela);
    const ok = r.larg <= 1 && r.esq <= 1 && r.alfa >= .9 && r.linha && r.preso;
    conferir(ok, `${nome} (${tema === 'dark' ? 'escuro' : 'claro'}): faixa presa no pé com a largura toda (diferença ${r.larg.toFixed(1)}px), fundo ${Math.round(r.alfa * 100)}% e linha em cima ${r.linha}`);
    await ctx.close();
  }
}

async function partidaPequena(browser) {
  for (const [w, h] of [[390, 560], [440, 330], [600, 480]]) for (const op of ['sub', 'div']) {
    const { ctx, page } = await abrir(browser, PC(w, h), { theme: 'dark' });
    await page.evaluate(o => { S.cfg.mode = 'classic'; S.cfg.op = o; S.cfg.diff = 'mas'; show('home'); startMatch(); show('game'); }, op);
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    const r = await page.evaluate(() => {
      const main = document.querySelector('main'), cs = getComputedStyle(main), g = document.querySelector('.game').getBoundingClientRect();
      const util = main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const bt = document.querySelector('.checkbtn'), ans = document.querySelector('#ans');
      return { falta: util - g.width, teclado: !!document.querySelector('.game.haskp'), linha: (() => { const tx = [...bt.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); const rg = document.createRange(); rg.selectNodeContents(tx); return new Set([...rg.getClientRects()].map(c => Math.round(c.top))).size === 1; })() && bt.scrollWidth <= bt.clientWidth + 1, campo: ans.getBoundingClientRect().width };
    });
    const ok = !r.teclado && r.falta <= 1 && (w < 400 || r.linha) && r.campo >= 130;
    conferir(ok, `${w}x${h} (${op === 'sub' ? 'subtração' : 'divisão'} Master): partida com a largura da janela (faltam ${r.falta.toFixed(1)}px), campo de ${Math.round(r.campo)}px${w >= 400 ? `, Conferir resposta numa linha ${r.linha}` : ''}`);
    await ctx.close();
  }
}

async function brilho(browser) {
  const casos = [['computador 1536x684', PC(1536, 684)], ['computador 1366x860', PC(1366, 860)], ['iPhone 13', devices['iPhone 13']]];
  for (const [nome, opcoes] of casos) for (const tema of ['dark', 'light']) for (const tela of ['res', 'home']) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: tema });
    if (tela === 'res') await page.evaluate(() => demoGhost('lost'));
    const r = await page.evaluate(t => {
      const bt = document.querySelector(t === 'res' ? '.resbar .btn.primary' : '.startbar .btn.primary');
      const sh = getComputedStyle(bt).boxShadow.match(/(-?[\d.]+)px/g).map(parseFloat); // x, y, blur, spread
      const alcance = sh[1] + sh[2] + (sh[3] || 0); // a sombra desce o deslocamento mais o desfoque, menos o encolhimento
      let e = bt.parentElement; while (e && getComputedStyle(e).overflowY === 'visible' && getComputedStyle(e).overflowX === 'visible') e = e.parentElement;
      const caixa = e.getBoundingClientRect(), borda = parseFloat(getComputedStyle(e).borderBottomWidth) || 0;
      const corte = caixa.bottom - borda; // a caixa corta o que passa da borda de dentro dela
      return { folga: corte - (bt.getBoundingClientRect().bottom + alcance) };
    }, tela);
    conferir(r.folga >= -0.5, `${nome} (${tema === 'dark' ? 'escuro' : 'claro'}) ${tela === 'res' ? 'Repetir partida' : 'Iniciar jogo'}: brilho inteiro, ${r.folga.toFixed(1)}px de folga embaixo`);
    await ctx.close();
  }
}

async function sombraTema(browser) {
  for (const [de, para] of [['dark', 'light'], ['light', 'dark']]) {
    const { ctx, page } = await abrir(browser, PC(1366, 860), { theme: de, motion: 'on' });
    const r = await page.evaluate(([de, para]) => {
      const caixa = document.querySelector('.panel');
      const sombra = () => getComputedStyle(caixa).boxShadow;
      const cor = sh => { const m = sh.match(/rgba?\([^)]*\)/g); return m ? m[m.length - 1] : ''; };
      const antes = cor(sombra());
      setTheme(para);
      const runs = document.documentElement.getAnimations();
      runs.forEach(a => { a.pause(); a.currentTime = 275; });
      const meio = cor(sombra()), linha = getComputedStyle(document.documentElement).getPropertyValue('--line').trim();
      runs.forEach(a => { a.currentTime = 550; a.play(); });
      return { antes, meio, depois: cor(getComputedStyle(document.documentElement).getPropertyValue('--sh-c')) || getComputedStyle(document.documentElement).getPropertyValue('--sh-c').trim(), animando: runs.length };
    }, [de, para]);
    await page.waitForTimeout(700);
    const fim = await page.evaluate(() => { const c = document.querySelector('.panel'); const m = getComputedStyle(c).boxShadow.match(/rgba?\([^)]*\)/g); return m ? m[m.length - 1] : ''; });
    const ok = r.animando > 0 && r.meio !== r.antes && r.meio !== fim && r.antes !== fim;
    conferir(ok, `troca de tema ${de === 'dark' ? 'escuro → claro' : 'claro → escuro'}: sombra das caixas no meio do caminho (${r.antes} → ${r.meio} → ${fim})`);
    await ctx.close();
  }
}

async function rodape(browser) {
  const casos = [['iPhone 13', devices['iPhone 13'], false], ['iPhone SE', devices['iPhone SE'], false], ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }, false],
    ['computador 926x850', PC(926, 850), false], ['computador 1366x860', PC(1366, 860), false]];
  for (const [nome, opcoes, larga] of casos) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: 'dark' });
    const r = await page.evaluate(() => {
      const vis = () => { const w = document.querySelector('#wm'); return getComputedStyle(w).display !== 'none' && w.getBoundingClientRect().height > 0; };
      const menu = vis(); demoGhost('lost'); const res = vis(); show('settings'); const cfg = vis();
      const cr = document.querySelector('.scrbox .credit');
      return { menu, res, cfg, credito: !!cr && cr.textContent.includes('v' + VERSION) && cr.textContent.includes('Helvecio') };
    });
    const ok = r.credito && !r.cfg && (larga ? r.menu && r.res : !r.menu && !r.res);
    conferir(ok, `${nome}: rodapé no menu ${r.menu}, no resumo ${r.res}, nas Configurações ${r.cfg}; nome e versão no fim das Configurações ${r.credito}`);
    await ctx.close();
  }
}

async function voltarPartida(browser) {
  for (const [nome, opcoes] of [['computador 1366x860', PC(1366, 860)], ['iPhone 13', devices['iPhone 13']]]) {
    const { ctx, page } = await abrir(browser, opcoes, { theme: 'dark' });
    const semPartida = await page.evaluate(() => { show('settings'); return !!document.querySelector('.backgame'); });
    await page.evaluate(() => { S.cfg.mode = 'classic'; S.cfg.op = 'mul'; S.cfg.diff = 'ini'; show('home'); startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy && G && !G.locked);
    await page.evaluate(() => { document.querySelector('#ans').value = fmtVal(G.m.cur.ansM); onType(); });
    await page.waitForFunction(() => G.m.qs.length === 1 && !G.locked);
    await page.evaluate(() => navigate('settings')); await page.waitForFunction(() => UI.screen === 'settings' && !UI.busy);
    const botao = await page.evaluate(() => { const b = document.querySelector('.backgame'); return !!b && b.getBoundingClientRect().height > 0; });
    if (botao) await page.click('.backgame');
    const volta = botao && await page.waitForFunction(() => UI.screen === 'game' && !UI.busy, null, { timeout: 8000 }).then(() => true, () => false);
    const feitas = volta ? await page.evaluate(() => G.m.qs.length) : -1;
    conferir(!semPartida && botao && volta && feitas === 1, `${nome}: sem partida, nada de Voltar à partida (${!semPartida}); com partida, o botão aparece (${botao}) e volta à partida com ${feitas} questão acertada`);
    await ctx.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  console.log('Fantasma em degradê (#47)'); await degrade(browser);
  console.log('Fantasma do resumo (#48)'); await resumoFantasma(browser);
  console.log('Resumo em janela estreita (#49)'); await resumoEstreito(browser);
  console.log('Faixa presa no pé (#50)'); await faixa(browser);
  console.log('Partida em janela pequena (#51)'); await partidaPequena(browser);
  console.log('Brilho inteiro dos botões presos (3.14.2)'); await brilho(browser);
  console.log('Sombra na troca de tema (3.14.3)'); await sombraTema(browser);
  console.log('Nome e versão nas Configurações (3.14.3)'); await rodape(browser);
  console.log('Voltar à partida (3.14.3)'); await voltarPartida(browser);
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
