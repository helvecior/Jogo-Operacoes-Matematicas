// Teste: no computador, as telas não rolam à toa e o Esc volta ao menu inicial.
// Como rodar (na pasta do repositório):  node tests/sem-rolagem-computador.js
// Precisa do Playwright com o Chromium instalado.
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const JANELAS = [[1366, 860], [1366, 657], [1280, 560], [1920, 960], [1024, 600]];

// Quanto a página rola e quanto o conteúdo passa da janela (a rolagem não pode ser maior que o conteúdo).
const medir = page => page.evaluate(() => {
  const fim = [...document.querySelectorAll('#app *, #wm')]
    .filter(e => getComputedStyle(e).display !== 'none' && getComputedStyle(e).position !== 'fixed')
    .reduce((m, e) => Math.max(m, e.getBoundingClientRect().bottom + scrollY), 0);
  return { rola: document.documentElement.scrollHeight - innerHeight, conteudo: Math.round(fim) - innerHeight };
});

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  const conferir = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };
  for (const [w, h] of JANELAS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'pt-BR' });
    await ctx.addInitScript(t => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t }, introSeen: true })); } }, tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    const nome = `${w}x${h} (${tema})`;

    // Partida: a página não rola, nem com a rodinha do mouse.
    await page.evaluate(() => { S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    const jogo = await medir(page);
    await page.mouse.move(w / 2, h / 2); await page.mouse.wheel(0, 600); await page.waitForTimeout(150);
    const rolou = await page.evaluate(() => scrollY);
    conferir(jogo.rola <= 0 && rolou === 0, `${nome} partida: sobra de rolagem ${jogo.rola}px, rodinha moveu ${rolou}px`);

    // Esc na partida: volta ao menu e a partida fica guardada para Continuar.
    await page.keyboard.press('Escape'); await page.waitForFunction(() => !UI.busy);
    const esc1 = await page.evaluate(() => ({ tela: UI.screen, guardada: !!S.active }));
    conferir(esc1.tela === 'home' && esc1.guardada, `${nome} Esc na partida: tela ${esc1.tela}, partida guardada ${esc1.guardada}`);

    // Resumo: só rola se o conteúdo for maior que a janela.
    await page.evaluate(() => demoGhost());
    await page.waitForFunction(() => UI.screen === 'result' && !UI.busy); await page.waitForTimeout(200);
    const res = await medir(page);
    conferir(res.rola <= Math.max(0, res.conteudo) + 2, `${nome} resumo: rola ${res.rola}px, conteúdo passa da janela ${Math.max(0, res.conteudo)}px`);

    // Esc no resumo e nas estatísticas: volta ao menu.
    await page.keyboard.press('Escape'); await page.waitForFunction(() => !UI.busy);
    const esc2 = await page.evaluate(() => UI.screen);
    await page.evaluate(() => navigate('stats', { instant: true })); await page.keyboard.press('Escape'); await page.waitForFunction(() => !UI.busy);
    const esc3 = await page.evaluate(() => UI.screen);
    conferir(esc2 === 'home' && esc3 === 'home' && !erros.length, `${nome} Esc no resumo: ${esc2}, nas estatísticas: ${esc3}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
