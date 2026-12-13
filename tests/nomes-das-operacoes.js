// Teste: no menu, o nome de cada operação (Adição, Subtração, Multiplicação, Divisão) cabe inteiro dentro do botão,
// com letra de pelo menos 10 px, nas cinco fontes (inclusive a Atkinson Hyperlegible), nos dois idiomas e nos dois temas.
// Como rodar (na pasta do repositório):  node tests/nomes-das-operacoes.js
// Precisa do Playwright com o Chromium instalado.
// A fonte Humanista usa a Gill Sans do iPhone, que não existe no ambiente de testes; ela é simulada com a DejaVu Sans,
// que é mais larga, para o teste ficar do lado seguro.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const APARELHOS = [['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }], ['computador', { viewport: { width: 1366, height: 860 } }]];

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  for (const [aparelho, opcoes] of APARELHOS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
    await ctx.addInitScript(t => localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t }, introSeen: true })), tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    await page.addStyleTag({ content: '[data-font=humanist]{--font:"DejaVu Sans",sans-serif}' });
    for (const idioma of ['pt', 'en']) for (const fonte of ['system', 'humanist', 'serif', 'mono', 'atkinson']) {
      const r = await page.evaluate(async ([l, f]) => {
        S.prefs.lang = l; S.prefs.font = f; applyPrefs(); await document.fonts.ready; show('home');
        // Espera a fonte nova carregar e o jogo reajustar os nomes (o fitText que roda quando uma fonte termina de
        // carregar). Sem isso, num computador mais lento, como o do GitHub Actions, a medida saía com a fonte reserva.
        document.body.offsetWidth; await document.fonts.ready;
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const diag = el => { const c = document.createElement('canvas').getContext('2d'), e = getComputedStyle(el);
          const w = fam => { c.font = `${e.fontWeight} ${e.fontSize} ${fam}`; return c.measureText(el.textContent).width.toFixed(1); };
          return `peso ${e.fontWeight}, dpr ${devicePixelRatio}, canvas atkinson ${w('"Atkinson Hyperlegible"')} reserva ${w('sans-serif')} dejavu ${w('"DejaVu Sans"')} serif ${w('serif')} 400 ${(c.font = `400 ${e.fontSize} "Atkinson Hyperlegible"`, c.measureText(el.textContent).width.toFixed(1))} check ${document.fonts.check(`650 ${e.fontSize} "Atkinson Hyperlegible"`)}, letra ${e.letterSpacing}`; };
        return [...document.querySelectorAll('.opt')].map(o => {
          const sm = o.querySelector('small'), b = o.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(sm);
          const tx = g.getBoundingClientRect(), estilo = getComputedStyle(o);
          const dentro = tx.left >= b.left + parseFloat(estilo.paddingLeft) - 1 && tx.right <= b.right - parseFloat(estilo.paddingRight) + 1;
          return { nome: sm.textContent, dentro: dentro && sm.scrollWidth <= sm.clientWidth, letra: parseFloat(getComputedStyle(sm).fontSize),
            medidas: `texto ${tx.width.toFixed(1)}px, espaço ${(b.width - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight)).toFixed(1)}px, scroll ${sm.scrollWidth}/${sm.clientWidth}, fontes ${[...document.fonts].map(x => x.status).join('/')}, ${diag(sm)}` };
        });
      }, [idioma, fonte]);
      const ruins = r.filter(x => !x.dentro || x.letra < 10);
      const menor = r.reduce((m, x) => Math.min(m, x.letra), 99);
      const ok = !ruins.length && !erros.length;
      if (!ok) falhas++;
      console.log(`${ok ? 'ok   ' : 'FALHA'} ${aparelho} (${tema}, ${idioma}, ${fonte}): ${ruins.length ? 'vazando: ' + ruins.map(x => `${x.nome} (${x.medidas})`).join(', ') : 'os quatro nomes cabem'}, menor letra ${menor.toFixed(1)}px${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    }
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
