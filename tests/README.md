# Testes automáticos

Testes que conferem o jogo sozinhos, num navegador controlado por código (Playwright). Cada pedido que muda o jogo acrescenta aqui os testes dele.

## Como rodar

Na pasta do repositório, com o Playwright e o Chromium instalados:

```
node tests/tela-cheia-celular.js
node tests/sem-rolagem-computador.js
node tests/troca-de-idioma.js
node tests/miniatura-do-link.js
node tests/partida-no-computador.js
node tests/fantasma-do-resumo.js
node tests/nomes-das-operacoes.js
node tests/link-do-site.js
node tests/fontes-dislexia.js
node tests/alto-contraste.js
node tests/ajustes-3-12-1.js
node tests/contagem-de-erros.js
node tests/telas-fixas.js
node tests/ajustes-3-14-1.js
node tests/etiquetas-dos-modulos.js
```

Cada teste mostra uma linha por aparelho (ou janela) e tema, com **ok** ou **FALHA**, e no fim o total. O teste `etiquetas-dos-modulos.js` não abre o navegador: ele confere que cada módulo de `docs/modulos/` tem a sua etiqueta em `.github/labeler.yml` e no `CLAUDE.md`.

## No GitHub Actions

O workflow [`testes.yml`](../.github/workflows/testes.yml) roda cada arquivo desta pasta sozinho, num computador do GitHub, a cada push (envio de commits) em qualquer branch. Cada arquivo vira uma linha com ✓ ou ✗ no commit e no pull request, na aba **Checks**. Um teste novo entra sozinho: basta criar o arquivo `.js` aqui. O teste falha quando o arquivo termina com erro (o `process.exit(1)` do fim). As linhas **FALHA** aparecem como avisos no resumo, sem precisar abrir o registro completo.

## Testes

| Arquivo | O que confere |
| --- | --- |
| `tela-cheia-celular.js` | No iPhone 13, iPhone SE, iPhone 15 Pro Max, Pixel 7 e Galaxy S9+, nos dois temas, a partida ocupa a altura toda da tela: o teclado termina no máximo 30 px acima da borda de baixo, a página não rola e não fica mais larga que a tela; arrastar o dedo na partida não move a página, e o toque numa tecla continua funcionando. Também simula o jogo aberto pelo ícone da Tela de Início (iPhone 13 e iPhone 15 Pro Max, com a faixa da hora e a barra de gestos) e uma sobra de 10 px, em que a tela precisa continuar parada. |
| `sem-rolagem-computador.js` | No computador, em janelas de 1366 × 860, 1366 × 657, 1280 × 560, 1920 × 960 e 1024 × 600, nos dois temas: a partida não rola, nem com a rodinha do mouse; o resumo só rola o tanto que o conteúdo passa da janela; e o **Esc** volta ao menu inicial da partida (com a partida guardada para Continuar), do resumo e das estatísticas. |
| `troca-de-idioma.js` | No iPhone 13, no iPhone SE e no computador (1366 × 860), nos dois temas: a troca de idioma termina em inglês, o fundo animado continua com os mesmos símbolos em movimento, e a fusão da página inteira só é usada no computador. |
| `miniatura-do-link.js` | Sem navegador: a linha da miniatura do Claude fica nos primeiros 8 KB do jogo, o `og:image` aponta para a miniatura com o endereço completo do GitHub Pages e a imagem tem 1200 × 630 px e menos de 1 MB. |
| `partida-no-computador.js` | No computador, em janelas de 1366 × 860, 1536 × 684, 1366 × 657, 1280 × 560, 1920 × 960 e 1024 × 600, nos dois temas: o bônus do acerto (+pontos e tempo) aparece inteiro abaixo da barra do topo, mesmo no ponto mais alto da animação; a partida fica no centro da altura da janela, sem rolar, com o painel da conta ocupando pelo menos 40% da altura e a conta no meio dele. |
| `fantasma-do-resumo.js` | No computador (1366 × 860) e no iPhone 13, nos dois temas, nos três resultados da comparação (nasceu, vencido e chegou antes): com as animações ligadas, o fantasma muda de lugar, a barra do lençol ondula, o texto ondula e o fantasma fica acima do chão; com as animações desligadas, tudo fica parado. |
| `nomes-das-operacoes.js` | No iPhone 13, no iPhone SE, em 320 px e no computador, nos dois temas, nos dois idiomas e nas cinco fontes (a Humanista simulada com uma fonte mais larga): o nome de cada operação fica inteiro dentro do botão, com letra de pelo menos 10 px. |
| `link-do-site.js` | Com um servidor local que imita o GitHub Pages, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos dois temas: o endereço da raiz do site abre o jogo, guardando o que vem depois do `?` e do `#`, no menu inicial e com a versão no rodapé. Sem navegador, confere a prévia do link curto (`og:image`) e que o primeiro link do `README.md` é o do site. |
| `fontes-dislexia.js` | Sem internet, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos dois temas: Configurações mostra as cinco fontes, sem a OpenDyslexic; a Atkinson Hyperlegible carrega de verdade (nos pesos normal e negrito), muda a largura do texto e fica guardada; e, com ela, nos dois idiomas e com o alto contraste ligado e desligado, nenhuma tela fica mais larga que o aparelho (menu, configurações, partida com a divisão Master, resumo e estatísticas) e a conta cabe no painel. Também confere que a escolha antiga da OpenDyslexic vira Atkinson Hyperlegible. |
| `alto-contraste.js` | Com um servidor local, no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos dois temas: as cores do alto contraste (texto, cores das operações, acerto, erro e ouro) têm contraste de pelo menos 7 para 1 contra o fundo e os painéis; nos dois idiomas, todos os textos visíveis do menu, das configurações, da partida (também depois de um erro), do resumo e das estatísticas também têm pelo menos 7 para 1 contra o fundo deles; o botão de Configurações liga e desliga o modo e a escolha volta ao reabrir; e, no primeiro acesso, o jogo segue o pedido de mais contraste do aparelho. |
| `ajustes-3-12-1.js` | Ajustes da versão 3.12.1, pedidos no teste em aparelho da 3.12. No computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos dois temas e com o alto contraste ligado e desligado: o selo ★ da questão mais rápida tem fundo dourado e brilho, e o tempo dela brilha em ouro; no escuro com alto contraste, os símbolos do fundo têm pelo menos metade da força que têm sem ele; e, com o fantasma ligado, a partida mostra só **Fantasma n/10**, sem segundos à frente ou atrás; e, com o teclado do jogo, a conta sem o `=` fica no centro do campo **digite aqui** (até 2 px de diferença). |
| `contagem-de-erros.js` | Contagem de erros e precisão da versão 3.13. No computador, com o jogo de verdade: um número errado do tamanho da resposta conta sozinho e limpa o campo (também quando o primeiro algarismo já está errado, numa resposta negativa, com ou sem o sinal, e numa com vírgula); o mesmo número errado não conta de novo; apagar um número incompleto não conta; **Conferir** com um número menor conta; os números errados ficam na questão, no histórico e no backup. No computador, no iPhone 13, no iPhone SE e em 320 px, nos dois temas, nos dois idiomas e com o alto contraste ligado e desligado, numa partida de 30 questões com números errados longos: coluna **Precisão** com barra e número, precisão da partida com barra, números errados riscados, cores da barra (vermelho em 0%, amarelo em 50%, verde em 100%), detalhe do gráfico com "tentativas: 54 e 58", cartão **Trocas mais comuns** e nenhuma tela mais larga que o aparelho. Sem tela: a ordem do Foco com o par da troca (6 × 9 depois de 54 em 7 × 8). |
| `ajustes-3-14-1.js` | Ajustes da versão 3.14.1, pedidos no teste da 3.14 (Issue #44). **Fantasma em degradê (#47):** no computador e no iPhone 13, nos dois temas, com e sem alto contraste, o marcador e o texto **Fantasma n/10** ficam neutros no empate exato, meio vermelhos 1 s atrás, mais vermelhos 2 s atrás, vermelho cheio 3,5 s atrás e verde cheio 4 s à frente. **Fantasma do resumo (#48):** vermelho quando chegou antes e verde quando o jogador venceu. **Resumo em janela estreita (#49):** em 926 × 850 e 760 × 700, as caixas do resumo começam e terminam na mesma linha, numa coluna no centro. **Faixa presa no pé (#50):** no resumo e no menu do celular, a faixa dos botões presos ocupa a largura toda, com fundo quase opaco e linha em cima. **Partida em janela pequena (#51):** em 390 × 560, 440 × 330 e 600 × 480, a partida ocupa a largura da janela e, a partir de 400 px, **Conferir resposta** fica numa linha. **Brilho inteiro (#59, 3.14.2):** no computador (1536 × 684 e 1366 × 860) e no iPhone 13, nos dois temas, o brilho de **Repetir partida** e de **Iniciar jogo** cabe inteiro dentro da caixa que corta o que passa da borda. **Sombra na troca de tema (#67, 3.14.3):** no meio da troca, a sombra das caixas está no meio do caminho. **Nome e versão (#68, 3.14.3):** no celular e no computador, o rodapé não aparece em nenhuma tela, e o nome e a versão ficam no fim das Configurações. **Voltar à partida (#69, 3.14.3):** com uma partida em andamento, as Configurações mostram **Voltar à partida**, que volta à mesma questão; sem partida, o botão não aparece. |
| `telas-fixas.js` | Versão 3.14. **Telas fixas:** no computador (1366 × 860, 1536 × 684, 1280 × 560 e 1024 × 600), no iPhone 13, no iPhone SE e em 320 px, nos dois temas, nenhuma tela (menu, partida, resumo com a tabela e com o gráfico, estatísticas nas quatro abas e configurações) rola a página, nem com a rodinha do mouse, e a área das telas não passa da janela; **Iniciar jogo**, **Repetir partida** e **Voltar ao menu** ficam inteiros na janela; a caixa das estatísticas e das configurações rola de verdade; no celular, a caixa do menu fica no mesmo ponto ao mudar a dificuldade e arrastar o dedo fora de uma caixa que rola não move nada; com 684 px de altura ou mais, o menu cabe sem rolar nem por dentro. **Teclado na tela no computador:** a partida cabe em seis janelas, com o teclado inteiro à vista. **Fantasma vermelho:** o marcador e o texto **Fantasma n/10** ficam vermelhos atrás, verdes à frente e neutros no empate, nos dois temas, com e sem alto contraste. **Nomes das operações:** com 2 px fixos entre as letras (imitando o negrito largo da Atkinson no GitHub), os nomes cabem no botão; nas janelas baixas do computador, sem esse espaço, cabem com letra de pelo menos 10 px. |
