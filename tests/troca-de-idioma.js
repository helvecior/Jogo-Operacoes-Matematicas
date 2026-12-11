// Teste: a troca de idioma não mexe no fundo animado.
// No celular, a troca esmaece só a área das telas e a barra do topo, sem a fusão da página inteira (que dava um tranco
// nos símbolos do fundo no iPhone). No computador, a fusão continua. Nos dois, o fundo segue com os mesmos símbolos.
// Como rodar (na pasta do repositório):  node tests/troca-de-idioma.js
// Precisa do Playwright com o Chromium instalado.
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const CASOS = [['iPhone 13', { ...devices['iPhone 13'] }, false], ['iPhone SE', { ...devices['iPhone SE'] }, false],
  ['computador 1366 × 860', { viewport: { width: 1366, height: 860 } }, true]];

(async () => {
  const browser = await chromium.launch();
  let falhas = 0;
  for (const [nome, opcoes, fusaoEsperada] of CASOS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
    await ctx.addInitScript(t => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t, motion: 'on' }, introSeen: true })); } }, tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    const r = await page.evaluate(async () => {
      let fusao = false;
      const original = document.startViewTransition && document.startViewTransition.bind(document);
      if (original) document.startViewTransition = f => { fusao = true; return original(f); };
      const simbolo = document.querySelector('#bg i');
      setLang('en');
      await new Promise(ok => setTimeout(ok, 800));
      return { fusao, idioma: S.prefs.lang, mesmoFundo: document.querySelector('#bg i') === simbolo,
        animando: simbolo.getAnimations().length > 0, fim: !UI.langBusy && !document.documentElement.classList.contains('langfx') };
    });
    const ok = r.idioma === 'en' && r.fusao === fusaoEsperada && r.mesmoFundo && r.animando && r.fim && !erros.length;
    if (!ok) falhas++;
    console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome} (${tema}): idioma ${r.idioma}, fusão da página ${r.fusao ? 'sim' : 'não'}, fundo mantido ${r.mesmoFundo && r.animando ? 'sim' : 'não'}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
