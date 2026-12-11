// Teste: no computador, o bônus do acerto aparece inteiro, abaixo da barra do topo.
// Como rodar (na pasta do repositório):  node tests/partida-no-computador.js
// Precisa do Playwright com o Chromium instalado.
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
// 1536 × 684 é a janela do navegador num notebook Full HD com a escala de 125% do Windows, aberto pelo link do Claude.
const JANELAS = [[1366, 860], [1536, 684], [1366, 657], [1280, 560], [1920, 960], [1024, 600]];

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  const conferir = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };
  for (const [w, h] of JANELAS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'pt-BR' });
    await ctx.addInitScript(t => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t }, introSeen: true })), tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    await page.evaluate(() => { S.cfg.op = 'mul'; startMatch(); });
    await page.waitForFunction(() => UI.screen === 'game' && !G.locked);
    const nome = `${w}x${h} (${tema})`;

    // Bônus do acerto: no ponto mais alto da animação, ele fica inteiro abaixo da barra do topo.
    await page.evaluate(() => { document.querySelector('#ans').value = fmtMilli(G.m.cur.ansM, G.m.cur.dec); onCheck(); });
    const b = await page.evaluate(() => {
      const f = document.querySelector('.f-hud'); f.style.animation = 'none'; f.style.transform = 'translateY(-6px)';
      return { topo: Math.round(document.querySelector('.top').getBoundingClientRect().bottom), bonus: Math.round(f.getBoundingClientRect().top) };
    });
    conferir(b.bonus >= b.topo && !erros.length, `${nome} bônus do acerto: começa em ${b.bonus}px, barra do topo termina em ${b.topo}px${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
