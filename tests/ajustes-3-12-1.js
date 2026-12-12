// Teste: ajustes da versão 3.12.1, pedidos no teste em aparelho da 3.12 (Issue #30).
// Confere no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro, com o alto
// contraste desligado e ligado:
//  - Resposta mais rápida (#32): na tabela do resumo, o selo ★ da questão mais rápida tem fundo dourado e brilho em volta,
//    e o tempo dela brilha em ouro.
//  - Fundo no escuro com alto contraste (#33): os símbolos do fundo continuam visíveis, com pelo menos metade da força
//    que têm no tema escuro normal.
//  - Fantasma na partida (#34): com o fantasma ligado e um recorde guardado, o texto ao lado da barra de progresso mostra
//    só "Fantasma n/10", sem segundos à frente ou atrás, também depois de acertos.
//  - Conta no centro (#35): com o teclado do jogo (celular), a conta sem o "=" fica no centro do campo "digite aqui",
//    com diferença de até 2 px, numa conta curta e na mais longa (subtração Master), e o "=" continua dentro do painel.
// Como rodar (na pasta do repositório):  node tests/ajustes-3-12-1.js
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = [['computador', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];

const VERIFICACOES = {
  // #35: conta centralizada com o campo "digite aqui" quando o teclado do jogo aparece
  async centro(page, { aparelho }) {
    const res = [];
    for (const [op, dif] of [['add', 'ini'], ['sub', 'mas']]) {
      await page.waitForFunction(() => !UI.busy);
      await page.evaluate(() => { navigate('home', { instant: true }); }); await page.waitForFunction(() => !UI.busy);
      await page.evaluate(([o, d]) => { S.cfg.mode = 'classic'; S.cfg.op = o; S.cfg.diff = d; startMatch(); }, [op, dif]);
      await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
      res.push(await page.evaluate(() => {
        const ex = document.querySelector('#ex'), k = [...ex.children], eq = k[k.length - 1];
        const conta = (k[0].getBoundingClientRect().left + k[k.length - 2].getBoundingClientRect().right) / 2;
        const a = document.querySelector('#ans').getBoundingClientRect(), st = document.querySelector('.stage').getBoundingClientRect();
        return { teclado: !!document.querySelector('.game.haskp'), dif: Math.abs(conta - (a.left + a.width / 2)), dentro: eq.getBoundingClientRect().right <= st.right + 1 && k[0].getBoundingClientRect().left >= st.left - 1 };
      }));
    }
    await page.evaluate(() => { navigate('home', { instant: true }); });
    if (aparelho === 'computador') return [res.every(r => !r.teclado && r.dentro), 'computador sem teclado do jogo: o campo fica ao lado do botão, como antes'];
    const ok = res.every(r => r.teclado && r.dif <= 2 && r.dentro);
    return [ok, `conta a ${res.map(r => r.dif.toFixed(1)).join(' e ')} px do centro do campo${res.every(r => r.dentro) ? '' : ' (o "=" sai do painel)'}`];
  },
  // #34: sem o contador de tempo à frente ou atrás do fantasma
  async fantasma(page) {
    await page.waitForFunction(() => !UI.busy);
    await page.evaluate(() => { navigate('home', { instant: true }); });
    await page.waitForFunction(() => !UI.busy);
    // joga uma partida para gravar o recorde e começa outra igual, com o fantasma ligado
    await page.evaluate(() => { S.cfg.mode = 'classic'; S.cfg.op = 'add'; S.cfg.diff = 'ini'; S.cfg.count = 10; });
    await page.evaluate(() => { startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    for (let i = 0; i < 40 && await page.evaluate(() => UI.screen === 'game'); i++) {
      await page.evaluate(() => { if (G && !G.locked && G.m.cur) { document.querySelector('#ans').value = fmtMilli(G.m.cur.ansM, G.m.cur.dec); onCheck(); } });
      await page.waitForTimeout(420);
    }
    await page.waitForFunction(() => UI.screen === 'result' && !UI.busy, null, { timeout: 15000 });
    await page.evaluate(() => { navigate('home', { instant: true }); }); await page.waitForFunction(() => !UI.busy);
    await page.evaluate(() => { startMatch(); }); await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    const textos = [];
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => { if (G && !G.locked && G.m.cur) { document.querySelector('#ans').value = fmtMilli(G.m.cur.ansM, G.m.cur.dec); onCheck(); } });
      await page.waitForTimeout(420);
      textos.push(await page.evaluate(() => { updateGhost(); return document.querySelector('#tl').textContent; }));
    }
    await page.evaluate(() => { navigate('home', { instant: true }); });
    const ok = textos.every(x => /^Fantasma \d+\/10$/.test(x));
    return [ok, `texto ao lado da barra: ${textos.map(x => `"${x}"`).join(', ')}`];
  },
  // #33: símbolos do fundo visíveis no escuro com alto contraste
  async fundo(page, { tema, contraste }) {
    const forca = () => page.evaluate(() => { const v = [...document.querySelectorAll('#bg i')].map(e => parseFloat(getComputedStyle(e).opacity)); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; });
    const agora = await forca();
    await page.evaluate(() => { S.prefs.contrast = S.prefs.contrast === 'on' ? 'off' : 'on'; applyPrefs(); });
    const outro = await forca();
    await page.evaluate(() => { S.prefs.contrast = S.prefs.contrast === 'on' ? 'off' : 'on'; applyPrefs(); });
    const [alto, normal] = contraste === 'on' ? [agora, outro] : [outro, agora];
    const ok = alto > 0.03 && (tema === 'light' || alto >= normal * .5);
    return [ok, `força média dos símbolos do fundo: ${alto.toFixed(3)} com alto contraste, ${normal.toFixed(3)} sem`];
  },
  // #32: selo dourado com brilho na resposta mais rápida
  async dourado(page) {
    await page.waitForFunction(() => !UI.busy);
    await page.evaluate(() => { navigate('home', { instant: true }); });
    await page.waitForFunction(() => !UI.busy);
    await page.evaluate(() => demoGhost('beat'));
    await page.waitForFunction(() => UI.screen === 'result' && !UI.busy);
    const r = await page.evaluate(() => {
      const q = document.querySelector('.qtab tr.best .qn'), tm = document.querySelector('.qtab tr.best .tm');
      const s = getComputedStyle(q), st = getComputedStyle(tm);
      return { estrela: q.textContent.includes('★'), fundo: s.backgroundImage.includes('gradient'), brilho: s.boxShadow.split(/,(?![^(]*\))/).length >= 3, tempo: st.textShadow !== 'none' };
    });
    return [r.estrela && r.fundo && r.brilho && r.tempo, `selo ★ dourado${r.fundo ? '' : ' (SEM fundo dourado)'}${r.brilho ? ', com brilho' : ' (SEM brilho)'}${r.tempo ? ', tempo brilhando' : ' (tempo SEM brilho)'}`];
  },
};

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  for (const [aparelho, opcoes] of APARELHOS) for (const tema of ['dark', 'light']) for (const contraste of ['off', 'on']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
    await ctx.addInitScript(([t, c]) => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t, contrast: c, ghost: true }, introSeen: true })), [tema, contraste]);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    for (const [nome, fn] of Object.entries(VERIFICACOES)) {
      const [ok, txt] = await fn(page, { aparelho, tema, contraste });
      const certo = ok && !erros.length;
      if (!certo) falhas++;
      console.log(`${certo ? 'ok   ' : 'FALHA'} ${aparelho} (${tema}, contraste ${contraste === 'on' ? 'alto' : 'normal'}) ${nome}: ${txt}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    }
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
