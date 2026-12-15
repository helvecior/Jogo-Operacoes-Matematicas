// Teste: o link curto do site leva ao jogo.
// Serve o repositório como o GitHub Pages serve (um servidor local, com a raiz do repositório na raiz do site)
// e abre o endereço da raiz. A página index.html precisa levar ao jogo, guardando o que vem depois do "?" e do "#",
// e o jogo precisa abrir no menu inicial, com a versão no fim das Configurações (antes da 3.14.3, ela ficava no rodapé).
// Também confere, sem navegador, a prévia do link curto (og:image) e o link "Jogar" no topo do README.
// Como rodar (na pasta do repositório):  node tests/link-do-site.js
// Precisa do Playwright com o Chromium instalado.
const { chromium, devices } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const SITE = 'https://helvecior.github.io/Jogo-Operacoes-Matematicas/';
const TIPOS = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const CASOS = [['computador 1366 × 860', { viewport: { width: 1366, height: 860 } }], ['iPhone 13', { ...devices['iPhone 13'] }],
  ['iPhone SE', { ...devices['iPhone SE'] }], ['320 px', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }]];
let falhas = 0;
const conferir = (ok, msg) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${msg}`); };

// sem navegador: prévia do link curto e link do README
const index = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const og = (index.match(/<meta property="og:image" content="([^"]+)">/) || [])[1];
conferir(og === SITE + 'game_versions/miniatura.png', `index.html: og:image com o endereço completo: ${og}`);
const readme = fs.readFileSync(path.join(RAIZ, 'README.md'), 'utf8');
const primeiroLink = (readme.match(/\]\((https?:[^)]+)\)/) || [])[1];
conferir(primeiroLink === SITE, `README: o primeiro link é o do site: ${primeiroLink}`);
const versao = (fs.readFileSync(path.join(RAIZ, 'game_versions/Operacoes-Pro.html'), 'utf8').match(/const VERSION = '([^']+)'/) || [])[1];

const servidor = http.createServer((req, res) => {
  let arquivo = path.join(RAIZ, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!arquivo.startsWith(RAIZ)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(arquivo) && fs.statSync(arquivo).isDirectory()) arquivo = path.join(arquivo, 'index.html');
  if (!fs.existsSync(arquivo)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
  fs.createReadStream(arquivo).pipe(res);
});

(async () => {
  await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
  const base = `http://127.0.0.1:${servidor.address().port}/`;
  const browser = await chromium.launch();
  for (const [nome, opcoes] of CASOS) for (const tema of ['dark', 'light']) {
    const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR', colorScheme: tema });
    await ctx.addInitScript(t => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('operacoes-pro:v1', JSON.stringify({ v: 3, prefs: { lang: 'pt', theme: t, motion: 'on' }, introSeen: true })); } }, tema);
    const page = await ctx.newPage();
    const erros = []; page.on('pageerror', e => erros.push(e.message));
    await page.goto(base + '?v=teste#x');
    await page.waitForURL(/game_versions\/Operacoes-Pro\.html/);
    await page.waitForFunction(() => typeof UI !== 'undefined' && !UI.busy && UI.screen === 'home');
    const u = new URL(page.url());
    const rodape = await page.evaluate(() => { show('settings'); const c = document.querySelector('.credit'); return c ? c.innerText : ''; });
    conferir(u.pathname === '/game_versions/Operacoes-Pro.html' && u.search === '?v=teste' && u.hash === '#x' && rodape.includes(versao) && !erros.length,
      `${nome} · ${tema}: a raiz do site abre o jogo (${u.pathname}${u.search}${u.hash}), menu inicial, versão ${versao} nas Configurações${erros.length ? ', erros: ' + erros.join('; ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  servidor.close();
  console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
  process.exit(falhas ? 1 : 0);
})();
