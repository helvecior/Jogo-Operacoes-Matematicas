# Testes automáticos

Testes que conferem o jogo sozinhos, num navegador controlado por código (Playwright). Cada pedido que muda o jogo acrescenta aqui os testes dele.

## Como rodar

Na pasta do repositório, com o Playwright e o Chromium instalados:

```
node tests/tela-cheia-celular.js
node tests/sem-rolagem-computador.js
node tests/troca-de-idioma.js
node tests/miniatura-do-link.js
node tests/link-do-site.js
```

Cada teste mostra uma linha por aparelho (ou janela) e tema, com **ok** ou **FALHA**, e no fim o total.

## Testes

| Arquivo | O que confere |
| --- | --- |
| `tela-cheia-celular.js` | No iPhone 13, iPhone SE, iPhone 15 Pro Max, Pixel 7 e Galaxy S9+, nos dois temas, a partida ocupa a altura toda da tela: o teclado termina no máximo 30 px acima da borda de baixo, a página não rola e não fica mais larga que a tela; arrastar o dedo na partida não move a página, e o toque numa tecla continua funcionando. |
| `sem-rolagem-computador.js` | No computador, em janelas de 1366 × 860, 1366 × 657, 1280 × 560, 1920 × 960 e 1024 × 600, nos dois temas: a partida não rola, nem com a rodinha do mouse; o resumo só rola o tanto que o conteúdo passa da janela; e o **Esc** volta ao menu inicial da partida (com a partida guardada para Continuar), do resumo e das estatísticas. |
| `troca-de-idioma.js` | No iPhone 13, no iPhone SE e no computador (1366 × 860), nos dois temas: a troca de idioma termina em inglês, o fundo animado continua com os mesmos símbolos em movimento, e a fusão da página inteira só é usada no computador. |
| `miniatura-do-link.js` | Sem navegador: a linha da miniatura do Claude fica nos primeiros 8 KB do jogo, o `og:image` aponta para a miniatura com o endereço completo do GitHub Pages e a imagem tem 1200 × 630 px e menos de 1 MB. |
| `link-do-site.js` | Com um servidor local que imita o GitHub Pages, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos dois temas: o endereço da raiz do site abre o jogo, guardando o que vem depois do `?` e do `#`, no menu inicial e com a versão no rodapé. Sem navegador, confere a prévia do link curto (`og:image`) e que o primeiro link do `README.md` é o do site. |
