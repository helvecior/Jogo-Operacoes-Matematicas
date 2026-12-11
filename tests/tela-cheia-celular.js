// Teste: no celular, a partida ocupa a altura toda da tela, sem sobrar espaço embaixo e sem rolar.
// Como rodar (na pasta do repositório):  node tests/tela-cheia-celular.js
// Precisa do Playwright com o Chromium instalado.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = ['iPhone 13', 'iPhone SE', 'iPhone 15 Pro Max', 'Pixel 7', 'Galaxy S9+'];

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  for (const nome of APARELHOS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ ...devices[nome], locale: 'pt-BR' });
    await ctx.addInitScript(t => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t }, introSeen: true })), tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    await page.evaluate(() => { S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    const m = await page.evaluate(() => {
      const kp = document.querySelector('.kp').getBoundingClientRect();
      return { altura: innerHeight, pagina: document.documentElement.scrollHeight, largura: document.documentElement.scrollWidth,
        telaLargura: innerWidth, fimTeclado: Math.round(kp.bottom) };
    });
    const sobra = m.altura - m.fimTeclado;
    const ok = m.pagina <= m.altura && m.largura <= m.telaLargura && sobra >= 0 && sobra <= 30 && !erros.length;
    if (!ok) falhas++;
    console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome} (${tema}): tela ${m.altura}px, página ${m.pagina}px, sobra embaixo do teclado ${sobra}px${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
