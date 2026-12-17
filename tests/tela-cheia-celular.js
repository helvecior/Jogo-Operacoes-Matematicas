// Teste: no celular, a partida ocupa a altura toda da tela, sem sobrar espaço embaixo e sem rolar,
// e fica parada ao arrastar o dedo, sem deixar de aceitar os toques no teclado.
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
    // arrastar o dedo na partida não move a página (o jogo cancela o arraste) e o toque numa tecla continua funcionando
    const parada = await page.evaluate(() => {
      const el = document.querySelector('.stage');
      const t = new Touch({ identifier: 1, target: el, clientX: 100, clientY: 300 });
      const ev = new TouchEvent('touchmove', { touches: [t], targetTouches: [t], changedTouches: [t], bubbles: true, cancelable: true });
      el.dispatchEvent(ev); return ev.defaultPrevented;
    });
    // desde a versão 3.13, um número errado do tamanho da resposta é conferido sozinho e limpa o campo; para o toque
    // ficar no campo, a resposta da questão passa a ter vários algarismos (uma divisão Master pode ter quociente de 1 algarismo)
    await page.evaluate(() => { G.m.cur.ansM = 98765000; G.m.cur.dec = 0; });
    const tecla = await page.$('.kp button'); const digito = await tecla.textContent(); await tecla.tap();
    const toque = (await page.evaluate(() => document.querySelector('#ans').value)) === digito.trim();
    const ok = m.pagina <= m.altura && m.largura <= m.telaLargura && sobra >= 0 && sobra <= 30 && parada && toque && !erros.length;
    if (!ok) falhas++;
    console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome} (${tema}): tela ${m.altura}px, página ${m.pagina}px, sobra embaixo do teclado ${sobra}px, arraste parado ${parada ? 'sim' : 'não'}, toque na tecla ${toque ? 'sim' : 'não'}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  // Jogo aberto pelo ícone da Tela de Início (modo de app): a tela inteira, com a faixa da hora em cima e a barra de gestos embaixo.
  // O ambiente de testes não tem essas faixas; elas são simuladas com espaço extra no topo e embaixo.
  // A última linha simula uma sobra de 10 px (letras mais altas no aparelho): a tela continua parada.
  for (const [nome, altura, topo, baixo, sobraExtra] of [['iPhone 13 como app', 844, 47, 34, 0], ['iPhone 15 Pro Max como app', 932, 59, 34, 0], ['iPhone 13 com 10 px a mais', 0, 0, 0, 10]]) {
    const d = devices[nome.startsWith('iPhone 15') ? 'iPhone 15 Pro Max' : 'iPhone 13'];
    const ctx = await browser.newContext({ ...d, viewport: altura ? { width: d.viewport.width, height: altura } : d.viewport, locale: 'pt-BR' });
    await ctx.addInitScript(() => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: 'dark' }, introSeen: true })));
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    if (topo) await page.addStyleTag({ content: `.top{padding-top:${topo}px!important}[data-screen=game] main{padding-bottom:${baixo}px!important}.game.haskp{min-height:calc(100dvh - var(--toph) - 14px - ${baixo}px)!important}` });
    if (sobraExtra) await page.addStyleTag({ content: `[data-screen=game] main{padding-bottom:${12 + sobraExtra}px!important}` });
    await page.evaluate(() => { S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !UI.busy);
    const m = await page.evaluate(() => {
      const el = document.querySelector('.stage');
      const t = new Touch({ identifier: 1, target: el, clientX: 100, clientY: 300 });
      const ev = new TouchEvent('touchmove', { touches: [t], targetTouches: [t], changedTouches: [t], bubbles: true, cancelable: true });
      el.dispatchEvent(ev);
      return { altura: innerHeight, pagina: document.documentElement.scrollHeight, parada: ev.defaultPrevented };
    });
    const ok = (sobraExtra || m.pagina <= m.altura) && m.parada && !erros.length;
    if (!ok) falhas++;
    console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome}: tela ${m.altura}px, página ${m.pagina}px, arraste parado ${m.parada ? 'sim' : 'não'}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
