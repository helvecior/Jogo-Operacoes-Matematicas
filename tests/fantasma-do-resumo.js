// Teste: no resumo, o fantasma da comparação se mexe e o texto ondula nos três resultados
// (nasceu, vencido e chegou antes); com as animações desligadas, tudo fica parado.
// Como rodar (na pasta do repositório):  node tests/fantasma-do-resumo.js
// Precisa do Playwright com o Chromium instalado.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = [['computador', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', devices['iPhone 13']]];

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  const conferir = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };
  for (const [aparelho, opcoes] of APARELHOS) for (const tema of ['dark', 'light']) for (const motion of ['on', 'off']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
    await ctx.addInitScript(([t, mo]) => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t, motion: mo }, introSeen: true })), [tema, motion]);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    for (const tipo of ['first', 'beat', 'lost']) {
      await page.waitForFunction(() => !UI.busy);
      await page.evaluate(k => demoGhost(k), tipo);
      await page.waitForFunction(() => UI.screen === 'result' && !UI.busy && document.querySelector('.gv.go'));
      await page.waitForTimeout(2400); // depois da entrada, o fantasma só flutua
      const pos = () => page.evaluate(() => { const r = document.querySelector('.gsvg').getBoundingClientRect(); return [r.left, r.top, document.querySelector('.gsvg path').getAttribute('d')]; });
      const a = await pos(); await page.waitForTimeout(700); const b = await pos();
      const m = await page.evaluate(() => {
        const rodando = s => document.querySelector(s).getAnimations().some(x => x.playState === 'running');
        const v = document.querySelector('.gv'), st = document.querySelector('.gstage').getBoundingClientRect(), g = document.querySelector('.gsvg').getBoundingClientRect();
        return { fantasma: !!v.querySelector('.gstage'), onda: !!v.querySelector('.wave .ww > span'), barra: !!v.querySelector('.gsvg animate'),
          corpo: rodando('.gbody') && rodando('.gdrift') && rodando('.gtilt'), letras: rodando('.wave .ww > span'),
          acimaDoChao: Math.round(st.bottom - g.bottom), leitor: v.querySelector('.sr').textContent };
      });
      const mexeu = a[0] !== b[0] || a[1] !== b[1];
      const nome = `${aparelho} (${tema}, animações ${motion === 'on' ? 'ligadas' : 'desligadas'}) ${tipo === 'first' ? 'nasceu' : tipo === 'beat' ? 'vencido' : 'chegou antes'}`;
      const ok = motion === 'on'
        ? m.fantasma && m.onda && m.barra && m.corpo && m.letras && mexeu && m.acimaDoChao > 0 && m.leitor.length > 10
        : m.fantasma && !m.barra && !m.corpo && !mexeu && m.acimaDoChao > 0;
      conferir(ok && !erros.length, `${nome}: fantasma ${m.fantasma ? 'sim' : 'não'}, corpo animado ${m.corpo ? 'sim' : 'não'}, mudou de lugar ${mexeu ? 'sim' : 'não'}, barra ondulando ${m.barra ? 'sim' : 'não'}, texto em onda ${m.letras ? 'sim' : 'não'}, ${m.acimaDoChao}px acima do chão${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
      await page.evaluate(() => navigate('home', { instant: true }));
    }
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
