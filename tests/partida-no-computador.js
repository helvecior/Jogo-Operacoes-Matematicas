// Teste: no computador, o bônus do acerto aparece inteiro, abaixo da barra do topo, e a partida fica no centro
// da altura da janela, com o painel da conta ocupando o espaço livre, sem rolar.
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

    // Partida no centro da altura: o espaço livre acima e abaixo da partida é parecido (até 40 px de diferença,
    // que é a faixa reservada para o bônus), a página não rola e o painel da conta ocupa pelo menos 40% da janela.
    const c = await page.evaluate(() => {
      const r = s => document.querySelector(s).getBoundingClientRect();
      const topo = r('.top').bottom, g = r('.game'), st = r('.stage'), ex = r('#ex'), ar = r('.ansrow');
      return { acima: Math.round(g.top - topo), abaixo: Math.round(innerHeight - g.bottom), rola: document.documentElement.scrollHeight - innerHeight,
        painel: Math.round(st.height / innerHeight * 100), meioConta: Math.round(((ex.top + ar.bottom) / 2) - (st.top + st.height / 2)) };
    });
    conferir(Math.abs(c.acima - c.abaixo) <= 40 && c.rola <= 0 && c.painel >= 40 && Math.abs(c.meioConta) <= 40,
      `${nome} partida no centro: ${c.acima}px acima e ${c.abaixo}px abaixo, rola ${c.rola}px, painel com ${c.painel}% da altura, conta a ${c.meioConta}px do meio do painel`);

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
