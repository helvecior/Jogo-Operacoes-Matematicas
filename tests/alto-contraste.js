// Teste: modo de alto contraste, nos dois temas.
// Confere, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro:
//  1. As cores do modo: texto, textos secundários, cores das operações, acerto, erro e ouro têm contraste de pelo menos
//     7 para 1 contra o fundo e os painéis (nível AAA das regras de acessibilidade WCAG).
//  2. Os textos que aparecem no menu, nas configurações, na partida (inclusive depois de um erro), no resumo e nas
//     estatísticas, nos dois idiomas, também têm contraste de pelo menos 7 para 1 contra o fundo deles. Textos semitransparentes
//     de propósito (pausa, botão desligado) e textos com degradê ficam de fora.
//  3. O botão de Configurações liga e desliga o modo, a escolha volta ao reabrir o jogo e não há erros na página.
//  4. No primeiro acesso, o jogo segue o pedido de mais contraste do aparelho (prefers-contrast: more).
// Como rodar (na pasta do repositório):  node tests/alto-contraste.js
const { chromium, devices } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');
// o jogo é servido por um servidor local, como no GitHub Pages: aberto como arquivo (file://), o navegador de testes às
// vezes perde o localStorage entre uma aba e outra, e o teste de "a escolha volta ao reabrir" falharia sem culpa do jogo
const JOGO = path.resolve(__dirname, '../game_versions/Operacoes-Pro.html');
const servidor = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); fs.createReadStream(JOGO).pipe(res); });
let URL;
const APARELHOS = [['computador', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', devices['iPhone 13']], ['iPhone SE', devices['iPhone SE']],
  ['320 px', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }]];

// roda dentro da página: menor contraste entre cada texto visível e o fundo por trás dele
function medirTextos() {
  // cores calculadas vêm como rgb(0–255) ou, quando misturadas (color-mix), como color(srgb 0–1)
  const rgba = c => { const m = c.replace(/^color\(srgb/, '').match(/[\d.]+/g).map(Number), k = c.startsWith('color(') ? 255 : 1; return { r: m[0] * k, g: m[1] * k, b: m[2] * k, a: m.length > 3 ? m[3] : 1 }; };
  const cor = s => { const x = document.createElement('i'); x.style.color = s; document.body.appendChild(x); const c = getComputedStyle(x).color; x.remove(); return rgba(c); };
  const sobre = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const razao = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const fundoPagina = cor(getComputedStyle(document.documentElement).getPropertyValue('--bg'));
  const ruins = []; let menor = 99;
  for (const el of document.querySelectorAll('#app *, #topbar *, #modals *')) {
    if (el.closest('svg, .sr, #bg, .gstage, .intro-art')) continue;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const st = getComputedStyle(el); if (st.visibility !== 'visible') continue;
    let op = 1, e = el; while (e) { op *= parseFloat(getComputedStyle(e).opacity); e = e.parentElement; }
    if (op < .99) continue; // transparente de propósito (pausa, botão desligado, animação de entrada)
    const fg = rgba(st.color); if (fg.a < .5) continue; // texto com degradê (background-clip: text)
    if (st.backgroundClip === 'text' || st.webkitBackgroundClip === 'text') continue;
    const camadas = []; e = el;
    while (e) { const c = rgba(getComputedStyle(e).backgroundColor); if (c.a > 0) camadas.push(c); if (c.a >= 1) break; e = e.parentElement; }
    let fundo = fundoPagina; for (const c of camadas.reverse()) fundo = sobre(c, fundo);
    let k = razao(sobre(fg, fundo), fundo);
    // fundo em degradê no próprio elemento (como o selo dourado da questão mais rápida): vale a pior cor do degradê
    const deg = st.backgroundImage.includes('gradient') ? st.backgroundImage.match(/(rgba?|color)\([^)]*\)/g) : null;
    if (deg) k = Math.min(...deg.map(c => { const f = sobre(rgba(c), fundo); return razao(sobre(fg, f), f); }));
    menor = Math.min(menor, k);
    if (k < 7) ruins.push(`"${el.textContent.trim().slice(0, 24)}" ${k.toFixed(2)}`);
  }
  return { menor, ruins };
}

(async () => {
  await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
  URL = `http://127.0.0.1:${servidor.address().port}/`;
  const browser = await chromium.launch();
  let falhas = 0;
  const linha = (ok, txt) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${txt}`); };
  for (const [aparelho, opcoes] of APARELHOS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR' });
    await ctx.addInitScript(t => { if (!localStorage.getItem('operacoes-pro:v1')) localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t, contrast: 'off', motion: 'off' }, introSeen: true })); }, tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(URL);
    await page.waitForFunction(() => !UI.busy && UI.screen === 'home');
    const nome = `${aparelho} (${tema})`;

    // 3. liga pelo botão das configurações
    await page.evaluate(() => navigate('settings', { instant: true }));
    await page.waitForFunction(() => UI.screen === 'settings' && !UI.busy);
    await page.click('[data-act=setcontrast][data-v=on]');
    await page.waitForTimeout(700);
    const ligado = await page.evaluate(() => document.documentElement.dataset.contrast === 'high' && S.prefs.contrast === 'on');

    // 1. cores do modo
    const cores = await page.evaluate(() => {
      const rgba = c => { const m = c.replace(/^color\(srgb/, '').match(/[\d.]+/g).map(Number), k = c.startsWith('color(') ? 255 : 1; return { r: m[0] * k, g: m[1] * k, b: m[2] * k }; };
      const cor = v => { const x = document.createElement('i'); x.style.color = `var(${v})`; document.body.appendChild(x); const c = getComputedStyle(x).color; x.remove(); return rgba(c); };
      const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
      const razao = (a, b) => { const x = lum(cor(a)), y = lum(cor(b)); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const textos = ['--text', '--muted', '--faint', '--c-add', '--c-sub', '--c-mul', '--c-div', '--c-mix', '--ok', '--bad', '--gold', '--warn'];
      const res = [];
      for (const tx of textos) for (const f of ['--bg', '--surface', '--surface-2']) res.push([tx + ' / ' + f, razao(tx, f)]);
      res.push(['--on-primary / --primary', razao('--on-primary', '--primary')], ['--check-fg / --check-bg', razao('--check-fg', '--check-bg')]);
      return res;
    });
    const fracas = cores.filter(([, k]) => k < 7);
    linha(ligado && !fracas.length, `${nome}: cores do alto contraste, menor ${Math.min(...cores.map(c => c[1])).toFixed(2)}:1${fracas.length ? ' — abaixo de 7: ' + fracas.map(([n, k]) => `${n} ${k.toFixed(2)}`).join(', ') : ''}`);

    // 2. textos das telas, nos dois idiomas
    for (const idioma of ['pt', 'en']) {
      await page.evaluate(l => { S.prefs.lang = l; applyPrefs(); renderTop(); }, idioma);
      const telas = [];
      for (const tela of ['home', 'settings', 'game', 'erro', 'result', 'stats']) {
        await page.waitForFunction(() => !UI.busy);
        if (tela === 'game') { await page.evaluate(() => { S.cfg.op = 'div'; S.cfg.diff = 'mas'; startMatch(); }); await page.waitForFunction(() => UI.screen === 'game' && !UI.busy); }
        else if (tela === 'erro') { await page.evaluate(() => { document.querySelector('#ans').value = '1'; onCheck(); }); await page.waitForTimeout(60); }
        else if (tela === 'result') { await page.evaluate(() => { navigate('home', { instant: true }); }); await page.waitForFunction(() => !UI.busy); await page.evaluate(() => demoGhost('beat')); await page.waitForFunction(() => UI.screen === 'result' && !UI.busy); await page.waitForTimeout(300); }
        else { await page.evaluate(t => navigate(t, { instant: true }), tela); await page.waitForFunction(t => UI.screen === t && !UI.busy, tela); }
        telas.push([tela, await page.evaluate(medirTextos)]);
      }
      const ruins = telas.filter(([, m]) => m.ruins.length);
      linha(!ruins.length, `${nome}, ${idioma}: textos das telas, menor ${Math.min(...telas.map(([, m]) => m.menor)).toFixed(2)}:1${ruins.length ? ' — ' + ruins.map(([t, m]) => `${t}: ${m.ruins.slice(0, 4).join('; ')}`).join(' | ') : ''}`);
    }

    // 3. a escolha volta ao reabrir, e desliga pelo botão
    // reabre o jogo numa aba nova do mesmo navegador
    const aba = await ctx.newPage(); aba.on('pageerror', e => erros.push(e.message));
    await aba.goto(URL); await aba.waitForFunction(() => !UI.busy && UI.screen === 'home');
    const voltou = await aba.evaluate(() => document.documentElement.dataset.contrast === 'high');
    await aba.evaluate(() => navigate('settings', { instant: true })); await aba.waitForFunction(() => UI.screen === 'settings' && !UI.busy);
    await aba.click('[data-act=setcontrast][data-v=off]'); await aba.waitForTimeout(700);
    const desligou = await aba.evaluate(() => !('contrast' in document.documentElement.dataset) && S.prefs.contrast === 'off');
    linha(voltou && desligou && !erros.length, `${nome}: liga, volta ao reabrir e desliga pelas configurações${voltou ? '' : ' — não voltou ligado'}${desligou ? '' : ' — não desligou'}${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  // 4. primeiro acesso com o pedido de mais contraste do aparelho
  for (const pede of ['more', 'no-preference']) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 860 }, contrast: pede });
    const page = await ctx.newPage();
    await page.goto(URL); await page.waitForFunction(() => typeof S !== 'undefined');
    const v = await page.evaluate(() => S.prefs.contrast);
    linha(v === (pede === 'more' ? 'on' : 'off'), `primeiro acesso com prefers-contrast: ${pede} → alto contraste ${v === 'on' ? 'ligado' : 'desligado'}`);
    await ctx.close();
  }
  await browser.close(); servidor.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
