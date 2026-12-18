// Confere que cada módulo do jogo tem a sua etiqueta:
// - cada arquivo de docs/modulos/ (e a arte) tem uma entrada em .github/labeler.yml, que aponta para ele;
// - cada etiqueta de módulo do labeler.yml aparece na lista de etiquetas do CLAUDE.md (seção 9).
// Não abre navegador: só lê os arquivos do repositório.
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const ler = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const labeler = ler('.github/labeler.yml');
const regras = ler('CLAUDE.md');

// Cada bloco do labeler.yml: 'nome': seguido das linhas recuadas até o próximo bloco.
const blocos = {};
let atual = null;
for (const linha of labeler.split('\n')) {
  const m = linha.match(/^'?([^'#\s][^':]*(?::\s[^']+)?)'?:\s*$/);
  if (m && !linha.startsWith(' ')) { atual = m[1]; blocos[atual] = ''; continue; }
  if (atual && linha.startsWith(' ')) blocos[atual] += linha + '\n';
}

let ok = 0, falhas = 0;
function conferir(condicao, texto) {
  if (condicao) { ok++; console.log('ok     ' + texto); }
  else { falhas++; console.log('FALHA  ' + texto); }
}

const modulos = fs.readdirSync(path.join(raiz, 'docs/modulos'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.slice(0, -3));
modulos.push('arte');

for (const nome of modulos) {
  const etiqueta = 'modulo: ' + nome;
  const arquivo = nome === 'arte' ? 'docs/arte/' : 'docs/modulos/' + nome + '.md';
  conferir(etiqueta in blocos, `${etiqueta}: tem entrada no labeler.yml`);
  conferir((blocos[etiqueta] || '').includes(arquivo), `${etiqueta}: a entrada aponta para ${arquivo}`);
  conferir(regras.includes('`' + etiqueta + '`'), `${etiqueta}: está na lista de etiquetas do CLAUDE.md`);
}

for (const etiqueta of Object.keys(blocos)) {
  if (etiqueta.startsWith('modulo: ')) {
    const nome = etiqueta.slice(8);
    conferir(modulos.includes(nome), `${etiqueta}: o módulo existe em docs/`);
  }
}
conferir('projeto' in blocos, 'projeto: tem entrada no labeler.yml');

console.log(`\n${ok} de ${ok + falhas} conferências passaram.`);
process.exit(falhas ? 1 : 0);
