// Teste: ajustes da versão 3.12.1, pedidos no teste em aparelho da 3.12 (Issue #30).
// Confere no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro, com o alto
// contraste desligado e ligado:
//  - Resposta mais rápida (#32): na tabela do resumo, o selo ★ da questão mais rápida tem fundo dourado e brilho em volta,
//    e o tempo dela brilha em ouro.
// Como rodar (na pasta do repositório):  node tests/ajustes-3-12-1.js
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = [['computador', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];

const VERIFICACOES = {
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
