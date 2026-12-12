// Teste: fonte para dislexia e baixa visão (Atkinson Hyperlegible).
// Confere, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro:
//  1. Configurações → Fonte mostra as cinco fontes, e tocar na Atkinson troca a fonte do jogo e a guarda.
//  2. A fonte embutida carrega de verdade, sem internet: o navegador a encontra e o texto muda de largura.
//  3. Com ela, nos dois idiomas e com o alto contraste ligado e desligado, nenhuma tela fica mais larga que a
//     do aparelho (menu, configurações, partida com a divisão Master, resumo e estatísticas), e a conta da partida cabe
//     inteira no painel.
//  4. Quem tinha escolhido a OpenDyslexic, que saiu na 3.12.1, passa para a Atkinson Hyperlegible.
// Como rodar (na pasta do repositório):  node tests/fontes-dislexia.js
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = [['computador', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];
const NOMES = { atkinson: 'Atkinson Hyperlegible' };

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  const linha = (ok, txt) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${txt}`); };
  for (const [aparelho, opcoes] of APARELHOS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR', offline: true });
    await ctx.addInitScript(t => { if (!localStorage.getItem('operacoes-pro:v1')) localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t, contrast: 'off', motion: 'off' }, introSeen: true })); }, tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    const nome = `${aparelho} (${tema})`;
    for (const fonte of ['atkinson']) {
      // 1 e 2. escolha pelas configurações e carregamento da fonte
      await page.evaluate(() => navigate('settings', { instant: true }));
      await page.waitForFunction(() => UI.screen === 'settings' && !UI.busy);
      const botoes = await page.$$eval('[data-act=setfont]', b => b.map(x => x.dataset.v));
      await page.click(`[data-act=setfont][data-v=${fonte}]`);
      const r = await page.evaluate(async ([f, n]) => {
        await document.fonts.load(`400 16px "${n}"`); await document.fonts.load(`700 16px "${n}"`); await document.fonts.ready;
        const larg = fam => { const c = document.createElement('canvas').getContext('2d'); c.font = `700 40px ${fam}`; return c.measureText('Configurações 1234567').width; };
        return { ativa: document.documentElement.dataset.font === f && S.prefs.font === f, achou: document.fonts.check(`400 16px "${n}"`) && document.fonts.check(`700 16px "${n}"`),
          muda: Math.abs(larg(`"${n}", monospace`) - larg('monospace')) > 5, guardada: JSON.parse(localStorage.getItem('operacoes-pro:v1')).prefs.font === f };
      }, [fonte, NOMES[fonte]]);
      linha(botoes.length === 5 && !botoes.includes('dyslexic') && r.ativa && r.achou && r.muda && r.guardada, `${nome}, ${NOMES[fonte]}: ${botoes.length} fontes em Configurações, escolhida${r.ativa ? '' : ' (não ativou)'}, carregada sem internet${r.achou && r.muda ? '' : ' (NÃO carregou)'}, guardada${r.guardada ? '' : ' (NÃO)'}`);

      // 3. largura das telas
      for (const contraste of ['off', 'on']) for (const idioma of ['pt', 'en']) {
        await page.evaluate(([c, l]) => { S.prefs.contrast = c; S.prefs.lang = l; applyPrefs(); renderTop(); }, [contraste, idioma]);
        const largas = [];
        for (const tela of ['home', 'settings', 'game', 'result', 'stats']) {
          await page.waitForFunction(() => !UI.busy);
          if (tela === 'game') { await page.evaluate(() => { S.cfg.mode = 'classic'; S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); }); await page.waitForFunction(() => UI.screen === 'game' && !UI.busy); }
          else if (tela === 'result') { await page.evaluate(() => navigate('home', { instant: true })); await page.waitForFunction(() => !UI.busy); await page.evaluate(() => demoGhost('lost')); await page.waitForFunction(() => UI.screen === 'result' && !UI.busy); }
          else { await page.evaluate(t => navigate(t, { instant: true }), tela); await page.waitForFunction(t => UI.screen === t && !UI.busy, tela); }
          await page.waitForTimeout(80);
          const m = await page.evaluate(() => {
            const W = document.documentElement.clientWidth, sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
            // elementos dentro de uma faixa que rola ou corta de lado (abas, faixa de questões, calendário) não contam
            const preso = e => { for (let p = e.parentElement; p && p.id !== 'app'; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
            const fora = [...document.querySelectorAll('#app *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1 || r.left < -1) && !e.closest('.sr') && !preso(e); }).length;
            let conta = true; const ex = document.querySelector('.expr'), st = document.querySelector('.stage');
            if (ex && st) { const a = ex.getBoundingClientRect(), b = st.getBoundingClientRect(); conta = a.left >= b.left - 1 && a.right <= b.right + 1 && ex.scrollWidth <= ex.clientWidth + 1; }
            return { sw, W, fora, conta };
          });
          if (m.sw > m.W + 1 || m.fora || !m.conta) largas.push(`${tela} (página ${m.sw}/${m.W} px${m.fora ? `, ${m.fora} elementos para fora` : ''}${m.conta ? '' : ', conta não cabe'})`);
        }
        linha(!largas.length && !erros.length, `${nome}, ${NOMES[fonte]}, ${idioma}, contraste ${contraste === 'on' ? 'alto' : 'normal'}: ${largas.length ? 'largas: ' + largas.join('; ') : 'todas as telas cabem na largura'}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
      }
      await page.evaluate(() => { S.prefs.contrast = 'off'; S.prefs.lang = 'pt'; applyPrefs(); renderTop(); });
    }
    await ctx.close();
  }
  // 4. quem tinha escolhido a OpenDyslexic (que saiu na 3.12.1) passa para a Atkinson Hyperlegible
  {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 860 } });
    await ctx.addInitScript(() => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: 'dark', font: 'dyslexic' }, introSeen: true })));
    const page = await ctx.newPage(); await page.goto(URL); await page.waitForFunction(() => typeof S !== 'undefined');
    const f = await page.evaluate(() => [S.prefs.font, document.documentElement.dataset.font]);
    linha(f[0] === 'atkinson' && f[1] === 'atkinson', `escolha antiga da OpenDyslexic vira ${f[0]}`);
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
