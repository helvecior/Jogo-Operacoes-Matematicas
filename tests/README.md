# Testes automáticos

Testes que conferem o jogo sozinhos, num navegador controlado por código (Playwright). Cada pedido que muda o jogo acrescenta aqui os testes dele.

## Como rodar

Na pasta do repositório, com o Playwright e o Chromium instalados:

```
node tests/tela-cheia-celular.js
```

O teste mostra uma linha por aparelho e tema, com **ok** ou **FALHA**, e no fim o total.

## Testes

| Arquivo | O que confere |
| --- | --- |
| `tela-cheia-celular.js` | No iPhone 13, iPhone SE, iPhone 15 Pro Max, Pixel 7 e Galaxy S9+, nos dois temas, a partida ocupa a altura toda da tela: o teclado termina no máximo 30 px acima da borda de baixo, a página não rola e não fica mais larga que a tela. |
