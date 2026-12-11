// Teste: a prévia do link mostra a miniatura escura no link do Claude e no GitHub Pages.
// Confere, no arquivo do jogo, a linha da miniatura do Claude (nos primeiros 8 KB) e as marcações da prévia
// (og:image com o endereço completo do GitHub Pages), e se a imagem existe com 1200 × 630 px.
// Como rodar (na pasta do repositório):  node tests/miniatura-do-link.js
const fs = require('fs');
const path = require('path');
const pasta = path.resolve(__dirname, '../game_versions');
const html = fs.readFileSync(path.join(pasta, 'Operacoes-Pro.html'));
const texto = html.toString('utf8');
const PAGES = 'https://helvecior.github.io/Jogo-Operacoes-Matematicas/game_versions/';
let falhas = 0;
const conferir = (ok, msg) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${msg}`); };

const pos = html.indexOf('<link rel="artifact-thumbnail" href="miniatura.png">');
conferir(pos >= 0 && pos < 8192, `miniatura do Claude nos primeiros 8 KB (posição ${pos})`);
const og = (texto.match(/<meta property="og:image" content="([^"]+)">/) || [])[1];
conferir(og === PAGES + 'miniatura.png', `og:image com o endereço completo: ${og}`);
conferir(/<meta name="twitter:card" content="summary_large_image">/.test(texto), 'prévia grande (twitter:card)');
const png = fs.readFileSync(path.join(pasta, 'miniatura.png'));
const largura = png.readUInt32BE(16), altura = png.readUInt32BE(20);
conferir(largura === 1200 && altura === 630 && png.length < 1024 * 1024, `miniatura.png com ${largura} × ${altura} px e ${Math.round(png.length / 1024)} KB`);
console.log(falhas ? `${falhas} falha(s)` : 'todos passaram');
process.exit(falhas ? 1 : 0);
