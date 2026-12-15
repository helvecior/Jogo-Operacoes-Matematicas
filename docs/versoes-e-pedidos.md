# Versões e pedidos

Este documento reúne a história do jogo em três partes. A primeira resume as novidades de cada versão da edição Pro. A segunda traz os pedidos feitos ao Claude Code, copiados palavra por palavra, com o que foi feito em cada um. A terceira guarda os pedidos anteriores à edição Pro. Cada versão aponta para os pedidos que a geraram, e cada pedido aponta para a versão.

As regras de como o jogo funciona não ficam aqui: ficam nos [módulos](../README.md#onde-fazer-cada-alteração), que descrevem sempre o jogo atual.

## Índice

- **Parte 1 · [Novidades por versão](#parte-1--novidades-por-versão).** [3.14](#novidades-da-versão-314), [3.13](#novidades-da-versão-313), [3.12](#novidades-da-versão-312), [3.11](#novidades-da-versão-311), [3.10](#novidades-da-versão-310), [3.9](#novidades-da-versão-39), [3.8](#novidades-da-versão-38), [3.7](#novidades-da-versão-37), [3.6](#novidades-da-versão-36), [3.5](#novidades-da-versão-35), [3.4](#novidades-da-versão-34), [3.3](#novidades-da-versão-33), [3.2](#novidades-da-versão-32), [3.1](#novidades-da-versão-31), [3.0](#versão-30--o-que-muda-em-relação-ao-protótipo).
- **Parte 2 · [Pedidos e ações](#parte-2--pedidos-e-ações).** Tabela abaixo.
- **Parte 3 · [Antes da edição Pro](#parte-3--antes-da-edição-pro).** Pedidos e relatórios do protótipo.

| Pedido | Assunto | Versão |
| --- | --- | --- |
| 1 | [Criar a edição Pro](#pedido-1--criar-a-edição-pro) | [3.0](#versão-30--o-que-muda-em-relação-ao-protótipo) |
| 2 | [Ajustes e atualização dos módulos](#pedido-2--ajustes-e-atualização-dos-módulos) | [3.1](#novidades-da-versão-31) |
| 3 | [Constelação, fantasma, ícones e tutorial](#pedido-3--constelação-fantasma-ícones-e-tutorial) | [3.2](#novidades-da-versão-32) |
| 4 | [Transições, fantasma do menu, botão Conferir e alternativas à constelação](#pedido-4--transições-fantasma-do-menu-botão-conferir-e-alternativas-à-constelação) | [3.3](#novidades-da-versão-33) |
| 5 | [Explosão de pontos no fim da partida e gráfico de velocidade](#pedido-5--explosão-de-pontos-no-fim-da-partida-e-gráfico-de-velocidade) | [3.4](#novidades-da-versão-34) |
| 6 | [Tabela sem a base, tela sem arrastar para os lados e fantasma opcional](#pedido-6--tabela-sem-a-base-tela-sem-arrastar-para-os-lados-e-fantasma-opcional) | [3.5](#novidades-da-versão-35) |
| 7 | [Animações no computador e borda no gráfico](#pedido-7--animações-no-computador-e-borda-no-gráfico) | [3.6](#novidades-da-versão-36) |
| 8 | [Pausa, Espaço, campo de resposta e bônus do acerto](#pedido-8--pausa-espaço-campo-de-resposta-e-bônus-do-acerto) | [3.7](#novidades-da-versão-37) |
| 9 | [Escolhas da pausa e do bônus](#pedido-9--escolhas-da-pausa-e-do-bônus) | [3.7.1](#novidades-da-versão-37) |
| 10 | [Registrar os pedidos nos módulos](#pedido-10--registrar-os-pedidos-nos-módulos) | — |
| 11 | [Co-autoria no histórico e junção ao main](#pedido-11--co-autoria-no-histórico-e-junção-ao-main) | — |
| 12 | [Gráfico do resumo, tabela e tema escuro](#pedido-12--gráfico-do-resumo-tabela-e-tema-escuro) | [3.8](#novidades-da-versão-38) |
| 13 | [Um único arquivo de pedidos](#pedido-13--um-único-arquivo-de-pedidos) | — |
| 14 | [Clique nas colunas do gráfico](#pedido-14--clique-nas-colunas-do-gráfico) | [3.8.1](#novidades-da-versão-38) |
| 15 | [Releases, padrão de commits e limpeza do repositório](#pedido-15--releases-padrão-de-commits-e-limpeza-do-repositório) | — |
| 16 | [Documento único de versões e pedidos e módulos com as regras atuais](#pedido-16--documento-único-de-versões-e-pedidos-e-módulos-com-as-regras-atuais) | — |
| 17 | [Desenhos do protótipo no fundo animado](#pedido-17--desenhos-do-protótipo-no-fundo-animado) | [3.9](#novidades-da-versão-39) |
| 18 | [Escolha dos desenhos misturados](#pedido-18--escolha-dos-desenhos-misturados) | [3.9.1](#novidades-da-versão-39) |
| 19 | [Revisão das regras de trabalho](#pedido-19--revisão-das-regras-de-trabalho) | — |
| 20 | [Um branch por versão em andamento e branches de organização](#pedido-20--um-branch-por-versão-em-andamento-e-branches-de-organização) | — |
| 21 | [Miniatura para compartilhar o jogo](#pedido-21--miniatura-para-compartilhar-o-jogo) | — |
| 22 | [Apagar a versão de iPhone](#pedido-22--apagar-a-versão-de-iphone) | — |
| 23 | [Onde estão as primeiras versões](#pedido-23--onde-estão-as-primeiras-versões) | — |
| 24 | [Jogo ocupando a tela inteira do celular](#pedido-24--jogo-ocupando-a-tela-inteira-do-celular) | [3.10](#novidades-da-versão-310) |
| 25 | [Comentários prontos nas Issues de teste](#pedido-25--comentários-prontos-nas-issues-de-teste) | — |
| 26 | [Esc volta ao menu inicial](#pedido-26--esc-volta-ao-menu-inicial) | [3.10.1](#novidades-da-versão-310) |
| 27 | [Telas do computador sem rolar à toa](#pedido-27--telas-do-computador-sem-rolar-à-toa) | [3.10.1](#novidades-da-versão-310) |
| 28 | [Partida parada ao arrastar o dedo no celular](#pedido-28--partida-parada-ao-arrastar-o-dedo-no-celular) | [3.10.2](#novidades-da-versão-310) |
| 29 | [Fundo sem tranco ao trocar o idioma no celular](#pedido-29--fundo-sem-tranco-ao-trocar-o-idioma-no-celular) | [3.10.2](#novidades-da-versão-310) |
| 30 | [Miniatura do link também no GitHub Pages](#pedido-30--miniatura-do-link-também-no-github-pages) | [3.10.2](#novidades-da-versão-310) |
| 31 | [Imagens no chat só quando pedidas](#pedido-31--imagens-no-chat-só-quando-pedidas) | — |
| 32 | [Resultado dos testes contado no chat](#pedido-32--resultado-dos-testes-contado-no-chat) | — |
| 33 | [Pull request em teste fica congelado](#pedido-33--pull-request-em-teste-fica-congelado) | — |
| 34 | [Link do jogo na página do repositório](#pedido-34--link-do-jogo-na-página-do-repositório) | — |
| 35 | [Link do site e jogo anexado nas releases](#pedido-35--link-do-site-e-jogo-anexado-nas-releases) | — |
| 36 | [Partida parada no modo de app do iPhone](#pedido-36--partida-parada-no-modo-de-app-do-iphone) | [3.11](#novidades-da-versão-311) |
| 37 | [Bônus do acerto sem corte no computador](#pedido-37--bônus-do-acerto-sem-corte-no-computador) | [3.11](#novidades-da-versão-311) |
| 38 | [Partida no centro e maior no computador](#pedido-38--partida-no-centro-e-maior-no-computador) | [3.11](#novidades-da-versão-311) |
| 39 | [Fantasma do resumo em movimento e mais natural](#pedido-39--fantasma-do-resumo-em-movimento-e-mais-natural) | [3.11](#novidades-da-versão-311) |
| 40 | [Nomes das operações dentro dos botões no celular](#pedido-40--nomes-das-operações-dentro-dos-botões-no-celular) | [3.11](#novidades-da-versão-311) |
| 41 | [Painel de pendências](#pedido-41--painel-de-pendências) | — |
| 42 | [Modelo de resposta para os testes em aparelho](#pedido-42--modelo-de-resposta-para-os-testes-em-aparelho) | — |
| 43 | [Fonte para dislexia nas configurações](#pedido-43--fonte-para-dislexia-nas-configurações) | [3.12](#novidades-da-versão-312) |
| 44 | [Modo de alto contraste](#pedido-44--modo-de-alto-contraste) | [3.12](#novidades-da-versão-312) |
| 45 | [Destaque dourado da resposta mais rápida](#pedido-45--destaque-dourado-da-resposta-mais-rápida) | [3.12.1](#novidades-da-versão-312) |
| 46 | [Símbolos do fundo no escuro com alto contraste](#pedido-46--símbolos-do-fundo-no-escuro-com-alto-contraste) | [3.12.1](#novidades-da-versão-312) |
| 47 | [Sem o contador de tempo do fantasma na partida](#pedido-47--sem-o-contador-de-tempo-do-fantasma-na-partida) | [3.12.1](#novidades-da-versão-312) |
| 48 | [Escolha da fonte Atkinson Hyperlegible](#pedido-48--escolha-da-fonte-atkinson-hyperlegible) | [3.12.1](#novidades-da-versão-312) |
| 49 | [Conta no centro do campo no celular](#pedido-49--conta-no-centro-do-campo-no-celular) | [3.12.1](#novidades-da-versão-312) |
| 50 | [Texto principal das Issues de teste e tutorial de testes](#pedido-50--texto-principal-das-issues-de-teste-e-tutorial-de-testes) | — |
| 51 | [Releases e testes automáticos com o GitHub Actions](#pedido-51--releases-e-testes-automáticos-com-o-github-actions) | — |
| 52 | [Contar os erros de verdade e mostrar a precisão](#pedido-52--contar-os-erros-de-verdade-e-mostrar-a-precisão) | [3.13](#novidades-da-versão-313) |
| 53 | [Todas as telas fixas na tela do aparelho](#pedido-53--todas-as-telas-fixas-na-tela-do-aparelho) | [3.14](#novidades-da-versão-314) |
| 54 | [Fantasma vermelho quando o jogador fica para trás](#pedido-54--fantasma-vermelho-quando-o-jogador-fica-para-trás) | [3.14](#novidades-da-versão-314) |
| 55 | [Multiplication dentro do botão com a Atkinson Hyperlegible](#pedido-55--multiplication-dentro-do-botão-com-a-atkinson-hyperlegible) | [3.14](#novidades-da-versão-314) |
| 56 | [Algarismo errado sem o sinal numa resposta negativa](#pedido-56--algarismo-errado-sem-o-sinal-numa-resposta-negativa) | [3.13.1](#novidades-da-versão-313) |
| 57 | [Ajustes do teste da versão 3.14](#pedido-57--ajustes-do-teste-da-versão-314) | [3.14.1](#novidades-da-versão-314) |
| Antes da Pro | [Linha do tempo do protótipo](#linha-do-tempo-do-protótipo) | protótipo v1.0 a v1.3 |
| Antes da Pro | [Pontuação](#pontuação) | protótipo |
| Antes da Pro | [Estatísticas](#estatísticas) | protótipo |
| Antes da Pro | [Animação de abertura e transição dos menus](#animação-de-abertura-e-transição-dos-menus) | protótipo v1.2 |

## Parte 1 · Novidades por versão

A edição Pro (`game_versions/Operacoes-Pro.html`) é a versão atual do jogo, escrita do zero a partir das regras dos módulos. Ela não reaproveita o código anterior. É um único arquivo HTML que funciona offline no computador e no celular. Usa as regras dos módulos como referência e adota uma identidade visual própria, sem seguir a paleta do protótipo. A paleta da edição Pro está na [seção de arte](arte/README.md#paleta).

Cada versão traz um resumo das novidades e os pedidos que a geraram. As regras completas de cada área estão nos [módulos](../README.md#onde-fazer-cada-alteração).

### Novidades da versão 3.14

**Pedidos:** [Pedido 53](#pedido-53--todas-as-telas-fixas-na-tela-do-aparelho), [Pedido 54](#pedido-54--fantasma-vermelho-quando-o-jogador-fica-para-trás) e [Pedido 55](#pedido-55--multiplication-dentro-do-botão-com-a-atkinson-hyperlegible) (versão 3.14), [Pedido 57](#pedido-57--ajustes-do-teste-da-versão-314) (versão 3.14.1) , [#59](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/59) (versão 3.14.2), [#67](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/67), [#68](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/68) e [#69](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/69) (versão 3.14.3; pedidos registrados nas Issues). **Issues:** [#36](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/36), [#23](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/23), [#37](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/37), [#40](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/40) e, na 3.14.1, [#47](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/47) a [#51](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/51).

**Release v3.14.3** · Telas fixas e fantasma vermelho · Novidades das versões 3.14 a 3.14.3: todas as telas presas na tela do aparelho, como a partida, o resumo alinhado em janelas estreitas e o fantasma que fica vermelho aos poucos quando você fica para trás.

| Pedido | O que foi feito |
| --- | --- |
| Telas fixas | A página nunca rola nem "puxa". Cada tela ocupa o espaço entre a barra do topo e o rodapé; o que não cabe rola dentro de uma caixa da própria tela. **Iniciar jogo**, **Repetir partida** e **Voltar ao menu** ficam sempre à vista. No computador, o menu cabe inteiro numa janela de 684 px de altura. [Detalhes](modulos/interface.md#telas-fixas) |
| Teclado na tela no computador | Com o teclado na tela ligado, a partida cabe na janela, sem rolar: as teclas diminuem com a altura. [Detalhes](modulos/interface.md#durante-a-partida) |
| Fantasma vermelho | Na barra de progresso, o marcador do fantasma e o texto **Fantasma n/10** ficam vermelhos quando o jogador está atrás e verdes quando está à frente. [Detalhes](modulos/partida.md#fantasma-do-recorde) |
| Nomes das operações | O ajuste do tamanho da letra se repete até o nome caber; **Multiplication** não passa mais do botão. [Detalhes](modulos/interface.md#largura-das-telas) |
| Fantasma em degradê (3.14.1) | A cor do fantasma na partida depende da distância em segundos: vai do neutro ao vermelho (atrás) ou ao verde (à frente) aos poucos, com a cor cheia a partir de 3 s. [Detalhes](modulos/partida.md#fantasma-do-recorde) |
| Fantasma do resumo (3.14.1) | Quando o fantasma chega antes, o fantasma da comparação fica vermelho. [Detalhes](arte/README.md#fantasma-da-comparação) |
| Resumo em janela estreita (3.14.1) | As caixas do resumo ficam numa coluna no centro, todas da mesma largura, e os botões presos no pé ficam numa faixa da largura toda, com fundo próprio, também no menu do celular. [Detalhes](modulos/interface.md#tela-de-resultados) |
| Sombra na troca de tema (3.14.3) | A sombra das caixas muda devagar, junto com as outras cores, em vez de trocar de uma vez. [#67](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/67) · [Detalhes](arte/README.md#troca-de-tema) |
| Nome e versão nas Configurações (3.14.3) | O rodapé fixo com o nome e a versão saiu, e o pé da tela fica só com os botões. O nome e a versão ficam no fim das Configurações. [#68](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/68) · [Detalhes](modulos/configuracoes.md) |
| Voltar à partida (3.14.3) | Com uma partida em andamento, as Configurações mostram **Voltar à partida**, que retoma a partida sem passar pelo menu. [#69](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/69) · [Detalhes](modulos/configuracoes.md) |
| Brilho inteiro (3.14.2) | O brilho de **Repetir partida** e de **Iniciar jogo**, presos no pé da tela, ficou mais curto e ganhou espaço embaixo; não aparece mais cortado numa linha reta. [#59](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/59) · [Detalhes](modulos/interface.md#telas-fixas) |
| Partida em janela pequena (3.14.1) | Com 640 px de largura ou menos, a partida ocupa a largura da janela, e **Conferir resposta** fica numa linha. [Detalhes](modulos/interface.md#durante-a-partida) |

**Testes.** Novo `tests/telas-fixas.js`, 200 de 200: telas fixas em quatro janelas de computador e três celulares, nos dois temas; partida com o teclado na tela em seis janelas; cores do fantasma nos dois temas, com e sem alto contraste; e nomes das operações com uma letra que não encolhe na proporção. Repetidos sem mudança: 510 testes dos outros doze arquivos. No total, 710 de 710, no ambiente do Claude e no GitHub Actions. **Testes da 3.14.1.** Novo `tests/ajustes-3-14-1.js`, 28 de 28, e `tests/telas-fixas.js` com o empate exato na parte 3. Repetidos: 711 testes dos outros treze arquivos, com a contagem de erros da 3.13.1 (171). No total, 739 de 739. **Testes da 3.14.2.** `tests/ajustes-3-14-1.js` ganhou o brilho inteiro dos botões presos (12 casos), 40 de 40. No total, 751 de 751. **Testes da 3.14.3.** `tests/ajustes-3-14-1.js` ganhou a sombra na troca de tema (2 casos) o nome e a versão nas Configurações (5 casos) e o botão Voltar à partida (2 casos), 49 de 49. `tests/link-do-site.js` passou a ler a versão no fim das Configurações. No total, 760 de 760.

### Novidades da versão 3.13

**Release v3.13.1** · Erros contados de verdade e precisão · Novidades das versões 3.13 e 3.13.1: um número errado conta sozinho quando chega ao tamanho da resposta, o mesmo erro conta uma vez só, a precisão com barra colorida substitui a quantidade de erros no resumo, os números errados aparecem riscados, as trocas mais comuns entram nas estatísticas e o Foco treina as contas trocadas.

**Pedidos:** [Pedido 52](#pedido-52--contar-os-erros-de-verdade-e-mostrar-a-precisão) (versão 3.13) e [Pedido 56](#pedido-56--algarismo-errado-sem-o-sinal-numa-resposta-negativa) (versão 3.13.1). **Issues:** [#41](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/41) e [#52](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/52).

| Pedido | O que foi feito |
| --- | --- |
| Chutar passa a contar | Um número errado do tamanho da resposta conta sozinho, sem Enter, e a frase abaixo do campo diz qual número não é a resposta. Apagar um número incompleto não conta. [Detalhes](modulos/partida.md#digitação-e-conferência) |
| Mesmo erro uma vez só | O mesmo número errado, digitado de novo na mesma questão, não conta outra tentativa. [Detalhes](modulos/partida.md#digitação-e-conferência) |
| Precisão no lugar dos erros | No resumo, a coluna **Erros** virou **Precisão**, com barra e número, do vermelho (0%) ao amarelo (50%) e ao verde (100%). A precisão da partida também ganhou barra. [Detalhes](arte/README.md#barra-de-precisão) |
| Números errados à vista | Riscados embaixo da conta, na tabela do resumo, e no detalhe do gráfico de Velocidade: **tentativas: 54 e 58**. [Detalhes](arte/README.md#tabela-do-resumo) |
| Trocas mais comuns | Novo cartão no painel da tabuada, nas Estatísticas, com as respostas erradas que mais se repetem. [Detalhes](modulos/estatisticas.md#trocas-mais-comuns) |
| Foco com as trocas | O Foco treina primeiro as contas com mais trocas e, na multiplicação, também a conta trocada: quem digita 54 em 7 × 8 treina 6 × 9. [Detalhes](modulos/geracao-de-operacoes.md#modo-foco) |
| Resposta negativa (3.13.1) | Numa resposta negativa, o tamanho não conta o sinal de menos: em 1 − 8 = −7, digitar 4 já conta como erro. Digitar 7 sem o sinal espera, para o jogador pôr o sinal. [Detalhes](modulos/partida.md#digitação-e-conferência) |

**Testes.** Novo `tests/contagem-de-erros.js`: a contagem na partida de verdade, o histórico e o backup no computador; e, em quatro aparelhos, dois temas, dois idiomas e com o alto contraste ligado e desligado, o resumo, as cores da barra, o gráfico, as trocas e a largura das telas nas cinco fontes; e a ordem do Foco, 170 de 170. `tests/tela-cheia-celular.js` foi ajustado à conferência sozinha (falha do próprio teste, não do jogo), 13 de 13. Repetidos sem mudança: 327 testes dos outros dez arquivos. No total, 510 de 510.

**Testes da 3.13.1.** `tests/contagem-de-erros.js` passou a conferir as respostas negativas sem o sinal (−5 e −12), 171 de 171. Os outros arquivos rodam no GitHub Actions a cada push.

### Novidades da versão 3.12

**Release v3.12.1** · Fonte para dislexia e alto contraste · Novidades das versões 3.12 e 3.12.1: fonte Atkinson Hyperlegible para quem tem dislexia, modo de alto contraste nos dois temas, selo dourado com brilho na resposta mais rápida, partida sem o contador de tempo do fantasma e conta no centro do campo no celular.

**Pedidos:** [Pedido 43](#pedido-43--fonte-para-dislexia-nas-configurações) e [Pedido 44](#pedido-44--modo-de-alto-contraste) (versão 3.12), [Pedido 45](#pedido-45--destaque-dourado-da-resposta-mais-rápida), [Pedido 46](#pedido-46--símbolos-do-fundo-no-escuro-com-alto-contraste), [Pedido 47](#pedido-47--sem-o-contador-de-tempo-do-fantasma-na-partida), [Pedido 48](#pedido-48--escolha-da-fonte-atkinson-hyperlegible), [Pedido 49](#pedido-49--conta-no-centro-do-campo-no-celular) (versão 3.12.1).

| Pedido | O que foi feito |
| --- | --- |
| Fontes para dislexia e baixa visão | Configurações → Fonte ganhou a **OpenDyslexic** e a **Atkinson Hyperlegible**, embutidas no arquivo do jogo para funcionar sem internet. As duas ficam para o usuário testar e escolher uma. Com a OpenDyslexic, que é bem larga, as estatísticas do celular se reorganizam para nenhuma palavra ser cortada. [Detalhes](arte/README.md#tipografia) |
| Alto contraste | Novo ajuste **Alto contraste** em Configurações, separado do tema: vale no claro e no escuro, nos dois idiomas. Texto com contraste de pelo menos 7 para 1, contornos fortes e mais grossos, foco mais visível e fundo animado apagado. No primeiro acesso, segue o pedido de mais contraste do aparelho. [Detalhes](arte/README.md#alto-contraste) |
| Resposta mais rápida em ouro (3.12.1) | Na tabela do resumo, o selo ★ da questão mais rápida ficou dourado de verdade, com brilho em volta do número e da estrela, nos dois temas. [Detalhes](arte/README.md#tabela-do-resumo) |
| Fundo visível no alto contraste (3.12.1) | No tema escuro com alto contraste, os símbolos e os desenhos do fundo voltaram a aparecer, um pouco mais apagados que no escuro normal. [Detalhes](arte/README.md#alto-contraste) |
| Fantasma sem contador de tempo (3.12.1) | Na partida, com o fantasma ligado, sai o texto de segundos à frente ou atrás dele. Fica só o progresso do fantasma, como **Fantasma 3/10**. [Detalhes](modulos/partida.md#fantasma-do-recorde) |
| Só a Atkinson Hyperlegible (3.12.1) | A fonte escolhida para dislexia foi a **Atkinson Hyperlegible**. A OpenDyslexic saiu, e o arquivo do jogo voltou a ter cerca de 245 KB. [Detalhes](arte/README.md#tipografia) |
| Conta no centro do campo (3.12.1) | No celular, a conta fica no centro do campo **digite aqui**, sem contar o `=`, e o sinal da operação fica alinhado com o texto do campo. [Detalhes](modulos/interface.md#durante-a-partida) |

**Testes.** Novo `tests/fontes-dislexia.js`: as fontes novas carregam sem internet e todas as telas cabem na largura, com cada uma, em quatro larguras, dois temas, dois idiomas e com o alto contraste ligado e desligado, 80 de 80. Novo `tests/alto-contraste.js`: cores e textos das telas com pelo menos 7 para 1, a escolha guardada e o pedido do aparelho no primeiro acesso, 34 de 34. `tests/nomes-das-operacoes.js` passou a conferir as seis fontes, 96 de 96. Repetidos: `tests/tela-cheia-celular.js` (13 de 13), `tests/sem-rolagem-computador.js` (40 de 40), `tests/troca-de-idioma.js` (6 de 6), `tests/miniatura-do-link.js` (4 de 4), `tests/partida-no-computador.js` (24 de 24), `tests/fantasma-do-resumo.js` (24 de 24) e `tests/link-do-site.js` (10 de 10). No total, 331 de 331.

**Testes da 3.12.1.** Novo `tests/ajustes-3-12-1.js`: selo dourado com brilho, símbolos do fundo visíveis no escuro com alto contraste, partida sem o contador de tempo do fantasma e conta no centro do campo no celular, em quatro aparelhos, dois temas e com o alto contraste ligado e desligado, 64 de 64. `tests/fontes-dislexia.js` passou a conferir só a Atkinson e a troca da escolha antiga, 41 de 41. `tests/nomes-das-operacoes.js` com as cinco fontes, 80 de 80. `tests/alto-contraste.js` passou a ler o fundo em degradê do selo dourado (era uma falha do próprio teste, não do jogo), 34 de 34. Repetidos sem mudança: 121 testes dos outros sete arquivos. No total, 340 de 340.

### Novidades da versão 3.11

**Release v3.11** · Partida no centro, fantasma em movimento e correções · Novidades da versão 3.11: partida no centro e maior no computador, bônus do acerto sem corte, fantasma do resumo em movimento e mais natural, nomes das operações dentro dos botões no celular e partida parada no modo de app do iPhone.

**Pedidos:** [Pedido 36](#pedido-36--partida-parada-no-modo-de-app-do-iphone), [Pedido 37](#pedido-37--bônus-do-acerto-sem-corte-no-computador), [Pedido 38](#pedido-38--partida-no-centro-e-maior-no-computador), [Pedido 39](#pedido-39--fantasma-do-resumo-em-movimento-e-mais-natural) e [Pedido 40](#pedido-40--nomes-das-operações-dentro-dos-botões-no-celular).

| Pedido | O que foi feito |
| --- | --- |
| Partida parada no modo de app | Com o jogo aberto pelo ícone da Tela de Início do iPhone, a partida não rola mais um pouquinho ao arrastar o dedo. [Detalhes](modulos/interface.md#durante-a-partida) |
| Bônus do acerto inteiro | No computador, os pontos e o tempo de cada acerto aparecem inteiros acima do contador **Pontos**, sem serem cortados pela barra do topo. [Detalhes](modulos/interface.md#durante-a-partida) |
| Partida no centro e maior | No computador, a partida ocupa a altura da janela: o painel da conta cresce, a conta, o campo e o botão ficam maiores e no meio dele, e não sobra faixa vazia embaixo. [Detalhes](modulos/interface.md#durante-a-partida) |
| Fantasma do resumo em movimento | A mensagem da comparação com o fantasma tem sempre um fantasma em movimento e texto em onda, também na vitória e quando ele chega antes. O fantasma agora flutua sem tocar o chão, de um lado para o outro, com a barra do lençol ondulando e os olhos piscando, no lugar da volta completa no ar. [Detalhes](arte/README.md#fantasma-da-comparação) |
| Nomes das operações no celular | No menu do celular, os botões das operações ficam em duas linhas de dois, e **Multiplicação** não vaza mais para fora do botão, em nenhuma fonte e em nenhum idioma. [Detalhes](modulos/interface.md#menu-principal) |

**Testes.** `tests/tela-cheia-celular.js` passou a simular o modo de app: 13 de 13 passaram. Novo `tests/partida-no-computador.js`: o bônus do acerto fica abaixo da barra do topo e a partida fica no centro, em seis janelas, 24 de 24. Novo `tests/fantasma-do-resumo.js`: o fantasma se mexe e o texto ondula nos três resultados, e tudo para com as animações desligadas, 24 de 24. Novo `tests/nomes-das-operacoes.js`: os nomes das operações cabem nos botões em quatro larguras, duas línguas, quatro fontes e dois temas, 64 de 64. Repetidos: `tests/sem-rolagem-computador.js` (40 de 40), `tests/troca-de-idioma.js` (6 de 6) e `tests/miniatura-do-link.js` (4 de 4).

### Novidades da versão 3.10

**Release v3.10.2** · Tela inteira no celular e correções · Novidades das versões 3.8 a 3.10.2: gráfico do resumo e tabela novos, desenhos do protótipo no fundo, miniatura do link, partida ocupando a tela toda do celular, Esc que volta ao menu, telas sem rolar à toa e as correções do teste no iPhone.

**Pedidos:** [Pedido 24](#pedido-24--jogo-ocupando-a-tela-inteira-do-celular) (versão 3.10), [Pedido 26](#pedido-26--esc-volta-ao-menu-inicial) e [Pedido 27](#pedido-27--telas-do-computador-sem-rolar-à-toa) (versão 3.10.1), [Pedido 28](#pedido-28--partida-parada-ao-arrastar-o-dedo-no-celular), [Pedido 29](#pedido-29--fundo-sem-tranco-ao-trocar-o-idioma-no-celular) e [Pedido 30](#pedido-30--miniatura-do-link-também-no-github-pages) (versão 3.10.2).

| Pedido | O que foi feito |
| --- | --- |
| Partida ocupando a tela toda do celular | A partida ocupa a altura visível inteira do celular, sem rolar e sem espaço vazio embaixo; a conta, o campo e o teclado crescem com a altura do aparelho. [Detalhes](modulos/interface.md#durante-a-partida) |
| Tela cheia pela Tela de Início | O jogo traz o ícone, as marcações do iPhone e o manifesto do Android para abrir sem as barras do navegador quando adicionado à Tela de Início, servido de um endereço próprio. [Detalhes](distribuicao.md#tela-cheia-no-celular) |
| Testes automáticos | Criada a pasta `tests/`, com o primeiro teste guardado no repositório. [Detalhes](../tests/README.md) |
| Esc volta ao menu (3.10.1) | No computador, o **Esc** fecha a janela aberta e, sem janela, volta ao menu inicial de qualquer tela. Na partida, a saída pausa o tempo e a partida fica para **Continuar**. [Detalhes](modulos/partida.md#digitação-e-conferência) |
| Telas sem rolar à toa (3.10.1) | No computador, a partida não rola mais com a rodinha do mouse, e o resumo só rola quando o conteúdo não cabe na janela. O rodapé saiu da partida e não reserva mais espaço vazio embaixo das telas. [Detalhes](modulos/interface.md#telas-fixas) |
| Partida parada no celular (3.10.2) | Na partida, arrastar o dedo não move mais a tela no celular, nem no efeito de "puxar" do Brave e do Safari do iPhone. [Detalhes](modulos/interface.md#durante-a-partida) |
| Fundo sem tranco ao trocar o idioma (3.10.2) | No celular, a troca de idioma só esmaece as telas e a barra do topo, e os símbolos do fundo não dão mais um tranco. No computador, a fusão dos textos continua. [Detalhes](arte/README.md#troca-de-idioma) |
| Miniatura no GitHub Pages (3.10.2) | O link do GitHub Pages também mostra a miniatura escura na prévia do WhatsApp e do Telegram, em vez do ícone verde. [Detalhes](arte/README.md#miniatura-de-compartilhamento) |

**Testes.** `tests/tela-cheia-celular.js`: 10 de 10 passaram (iPhone 13, iPhone SE, iPhone 15 Pro Max, Pixel 7 e Galaxy S9+, nos dois temas). Repetidos: pausa e retomada com Espaço, bônus acima dos pontos, cliques no gráfico, largura da tabela em 320, 375 e 390 px nas fontes Sistema e Humanista, e a partida no computador (1366 × 860), que não mudou. Nenhum erro no console. Na 3.10.1, `tests/sem-rolagem-computador.js`: 40 de 40 passaram (cinco janelas, nos dois temas), e `tests/tela-cheia-celular.js` continuou com 10 de 10. Na 3.10.2, `tests/tela-cheia-celular.js` passou a conferir o arraste do dedo e o toque (10 de 10), `tests/troca-de-idioma.js` passou em 6 de 6 e `tests/miniatura-do-link.js` em 4 de 4; o `sem-rolagem-computador.js` continuou com 40 de 40.

### Novidades da versão 3.9

**Pedidos:** [Pedido 17](#pedido-17--desenhos-do-protótipo-no-fundo-animado) (versão 3.9) e [Pedido 18](#pedido-18--escolha-dos-desenhos-misturados) (versão 3.9.1).

Os desenhos do protótipo voltaram ao jogo, agora no fundo animado. A versão 3.9 trouxe opções para testar em **Configurações → Desenhos no fundo**; na 3.9.1 ficou a escolhida pelo jogador, com os desenhos misturados aos símbolos, e a opção saiu das configurações.

| Pedido | O que foi feito |
| --- | --- |
| Desenhos no fundo, como os símbolos | Círculo trigonométrico, órbitas, onda senoidal, parábola, Pitágoras e transferidor aparecem no fundo, na cor dos símbolos (verde-lima no escuro, azul no claro), cada um com um movimento lento próprio. [Detalhes](arte/README.md#desenhos-no-fundo) |
| Desenhos misturados aos símbolos | Os desenhos caem com os símbolos, dois em cada profundidade. Na 3.9 havia também **Um por tela** (um desenho grande no canto de cada tela) e **Desligados**; o jogador escolheu os misturados e as outras opções saíram na 3.9.1. |
| Desenhos na pasta de arte | Os originais saíram de `assets/menus/` e foram para `assets/arte/desenhos/`. |

**Testes.** Menu, partida, resumo, estatísticas e configurações no computador (1366 × 860) e no celular (390 × 844), nos dois temas e nas três opções; troca de opção pelas configurações, escolha guardada ao reabrir e desenhos parados com **Animações → Desligado**. Nenhum erro no console.

### Novidades da versão 3.8

**Pedidos:** [Pedido 12](#pedido-12--gráfico-do-resumo-tabela-e-tema-escuro) (versão 3.8) e [Pedido 14](#pedido-14--clique-nas-colunas-do-gráfico) (versão 3.8.1).

| Pedido | O que foi feito |
| --- | --- |
| Tempos embolando com a linha da média | Os tempos em cima das barras ganharam um fundo da cor do painel; a linha passa por trás deles. [Detalhes](arte/README.md#gráfico-de-velocidade) |
| Tempos das pontas desalinhados | Os tempos da primeira e da última barra voltaram a ficar centralizados sobre elas. |
| Melhor resultado em ouro | A estrela e o tempo da resposta mais rápida ficam em ouro, num selo que brilha de leve, no gráfico e na tabela. |
| Sair da barra selecionada | Clicar ou tocar fora das barras desfaz a seleção e volta ao texto que explica o gráfico. Na versão 3.8.1, tocar de novo na mesma barra também volta, e só a parte colorida da barra é clicável. |
| Tabela mais bonita | Selos com o número da questão na cor da operação, sinal colorido na conta, medidor do bônus, erros em selo vermelho, linhas alternadas e a linha da mais rápida em dourado. [Detalhes](arte/README.md#tabela-do-resumo) |
| Tema escuro com pouco contraste | Painéis, campos e contornos ficaram mais claros; o fundo continua quase preto. [Detalhes](arte/README.md#paleta) |

### Novidades da versão 3.7

**Pedidos:** [Pedido 8](#pedido-8--pausa-espaço-campo-de-resposta-e-bônus-do-acerto) (versão 3.7) e [Pedido 9](#pedido-9--escolhas-da-pausa-e-do-bônus) (versão 3.7.1).

A versão 3.7.1 traz os ajustes escolhidos pelo jogador depois de testar as opções da 3.7.

| Pedido | O que foi feito |
| --- | --- |
| Pausa sem sair da partida | O botão ⏸ do topo só congela o tempo da questão e o da partida. A conta, o campo e o teclado na tela ficam transparentes e um aviso acima da conta diz que a partida está pausada. O botão vira ▶. [Detalhes](modulos/partida.md#pausa-e-retomada) |
| Espaço pausa no computador | A barra de **Espaço** pausa e retoma, com o foco em qualquer lugar da tela, inclusive depois de clicar fora do campo. O **Escape** só fecha janelas. [Detalhes](modulos/partida.md#digitação-e-conferência) |
| Retomar digitando | Digitar um número, clicar ou tocar no campo, apertar **Espaço** ou tocar em ▶ retoma a partida. A transparência se desfaz em 0,25 s, sem outro movimento. [Detalhes](arte/README.md#sinais-durante-a-partida) |
| Texto **digite aqui** centralizado | O campo continua ao lado de **Conferir resposta**. Vazio, ele usa o tamanho de letra do texto **digite aqui**, que fica no centro exato da caixa, e o cursor só aparece ao digitar. [Detalhes](modulos/interface.md#durante-a-partida) |
| Bônus do acerto fora da conta | Os pontos e o tempo do acerto sobem acima do contador **Pontos**, e não mais sobre a conta. [Detalhes](modulos/pontuacao.md#onde-os-pontos-aparecem) |

### Novidades da versão 3.6

**Pedidos:** [Pedido 7](#pedido-7--animações-no-computador-e-borda-no-gráfico).

| Pedido | O que foi feito |
| --- | --- |
| Animações sumindo no computador | O jogo seguia o ajuste de movimento reduzido do sistema e, com os efeitos de animação do Windows desligados, desligava o fundo, as trocas de tela, de tema e de idioma, a constelação e a explosão. O novo ajuste **Configurações → Animações** vem em **Ligado** e mostra as animações em qualquer aparelho. **Seguir o sistema** e **Desligado** continuam disponíveis. [Detalhes](modulos/configuracoes.md) |
| Borda na barra sob o cursor | No gráfico de velocidade do resumo, a barra sob o cursor do mouse ganha a mesma borda escura da barra selecionada no toque. [Detalhes](arte/README.md#gráfico-de-velocidade) |

### Novidades da versão 3.5

**Pedidos:** [Pedido 6](#pedido-6--tabela-sem-a-base-tela-sem-arrastar-para-os-lados-e-fantasma-opcional).

| Pedido | O que foi feito |
| --- | --- |
| Tirar a coluna da base da tabela do resumo | A tabela mostra, por questão, a conta, o tempo, os erros, o bônus e os pontos. O total da base continua no quadro de pontuação. [Detalhes](modulos/pontuacao.md#onde-os-pontos-aparecem) |
| Tela sem arrastar para os lados | A página foi travada na largura do aparelho. As colunas das grades não crescem mais além da tela. Os títulos, os números grandes, a conta da partida, os botões de escolha e a tabela do resumo diminuem a letra quando não cabem. No celular, a tabela usa espaçamentos menores e a coluna **#** some em telas de até 380 px. As abas das estatísticas viraram quatro colunas iguais. O calendário das estatísticas continua rolando para os lados dentro da própria caixa, como antes, sem mover a página. |
| Fonte humanista no celular | No iPhone, a **Humanista** usa a Gill Sans. Nos pesos mais grossos (UltraBold) ela é muito mais larga e alargava a tela da partida e o resumo. A conta da partida e os números do resumo agora se ajustam à largura, as teclas do teclado na tela dividem a largura por igual e o texto **Conferir resposta** quebra em duas linhas se precisar. Os números da tabela passaram a usar o negrito comum. [Detalhes](modulos/configuracoes.md) |
| Fantasma opcional | O fantasma vem desligado. Um interruptor na linha do fantasma, acima de **Iniciar jogo**, e o ajuste **Configurações → Fantasma** ligam e desligam o mesmo ajuste. Desligado, a barra de progresso não mostra o fantasma nem a vantagem, mas os melhores tempos continuam gravados. [Detalhes](modulos/partida.md#fantasma-do-recorde) |
| Botão de comparação | No resumo, o botão **Comparar com o fantasma**, com o fantasminha do menu, mostra e esconde a mensagem da partida atual contra a melhor. Com o fantasma desligado, o resumo abre com a comparação escondida; ligado, abre com ela à vista. Na primeira partida de uma configuração, abrir a comparação mostra o nascimento do fantasma. [Detalhes](arte/README.md#interruptor-do-fantasma) |

**Testes.** A largura de cada tela (menu nos três modos, partida com as contas mais longas de cada dificuldade, resumo com tabela e gráfico, nascimento do fantasma, estatísticas, configurações e ajuda) foi medida em 320 px, iPhone SE e iPhone 13, nas quatro fontes, em português e inglês, com resumos de pior caso tirados das regras de geração (como `678 − 12 345 = −11 667` e `29 997 ÷ 8 = 3 749,625`, com 59 s e 9 erros). Para simular a Gill Sans larga do iPhone, que não existe no ambiente de testes, a **Humanista** foi trocada por uma fonte de teste alargada em até 45% nos pesos grossos. Em nenhum caso a página ficou mais larga que a tela, e nenhum texto ficou cortado; só o calendário rola dentro da própria caixa, de propósito. O fantasma foi testado desligado num estado novo e num estado antigo sem o ajuste, com o registro gravado sem aparecer na partida, o botão abrindo e fechando a comparação, o nascimento ao abrir, o interruptor do menu e o ajuste das configurações mudando o mesmo valor, a troca de idioma mantendo a comparação aberta, o Foco sem botão e o `demoGhost()` sem gravar nada. Os testes anteriores foram repetidos e continuam passando.

### Novidades da versão 3.4

**Pedidos:** [Pedido 5](#pedido-5--explosão-de-pontos-no-fim-da-partida-e-gráfico-de-velocidade).

| Pedido | O que foi feito |
| --- | --- |
| Explosão de pontos no fim da partida | A quarta alternativa da prévia substituiu a constelação na passagem do jogo para o resumo. A pontuação da partida salta no centro, um anel se espalha e 34 peças de confete (símbolos e fitas nas cores das operações) explodem, giram e caem enquanto a tela do jogo esmaece. O resumo aparece por baixo do confete. O fundo animado continua à vista. [Detalhes](arte/README.md#movimento-entre-as-telas) |
| Um pouco mais lenta | A explosão dura 40% a mais que a duração de Configurações: 1,4 s no padrão de 1 s (na prévia, 1 s). O esmaecer das outras telas continua com 1 s. O fator fica no campo `stretch` do objeto `BOOM`. |
| Gráfico de velocidade | A animação do gráfico de barras foi aproveitada no resumo. Um seletor **Tabela** e **Velocidade** fica acima das questões. Em **Velocidade**, cada barra mostra a velocidade de uma resposta, com o tempo em cima, a mais rápida marcada por ★, uma faixa vermelha nas questões com erro e uma linha tracejada com a média. As barras sobem em cascata. Tocar numa barra mostra os dados dela; com 20 ou 30 questões, arrastar o dedo sobre o gráfico seleciona a barra mais próxima. A escolha fica guardada. [Detalhes](arte/README.md#gráfico-de-velocidade) |
| Tutorial | O [tutorial da animação de transição](tutorial-animacao-transicao.md) foi reescrito para a explosão, com `testBoom()`, `boomFrame(p)` e os campos do `BOOM`, e ganhou uma seção sobre a animação do gráfico. O botão de Configurações virou **Testar explosão**. |

**Testes.** A explosão foi tocada pelo botão, pelo console e no fim de partidas reais e de exemplo. Com a duração em 1 s, ela durou cerca de 1,45 s, a troca e a revelação aconteceram depois de 45% e 52% do tempo, e ao fim não sobrou nenhuma animação nem peça na tela. Quadros congelados com `boomFrame` e gravações em câmera lenta foram conferidos nos dois temas. No gráfico de velocidade, foram conferidos a alternância com a tabela, o detalhe de cada barra pelo toque e pelo teclado, a seleção arrastando o dedo com 30 questões, a escolha guardada (um valor inválido volta para **Tabela**) e a ausência de estouro horizontal no iPhone 13 e no iPhone SE, em português e inglês. Com movimento reduzido, o resumo aparece na hora. Os testes anteriores foram repetidos e continuam passando.

### Novidades da versão 3.3

**Pedidos:** [Pedido 4](#pedido-4--transições-fantasma-do-menu-botão-conferir-e-alternativas-à-constelação).

| Pedido | O que foi feito |
| --- | --- |
| Troca de tema como antes | O círculo que crescia a partir do botão saiu. As cores voltaram a passar suavemente de um tema para o outro, em 0,55 s, agora todas no mesmo ritmo: as cores do tema são variáveis registradas no CSS e só a raiz da página as anima. [Detalhes](arte/README.md#troca-de-tema) |
| Símbolos animados mais rápidos | Os ícones dos modos repetem o movimento a cada 2,6 s (antes, 3,4 a 4,2 s), com movimentos mais curtos. O símbolo da caixa de pontuação entra em 0,6 s (antes, 1,2 s). [Detalhes](arte/README.md#ícones-dos-modos) |
| Fantasma no menu | O ícone do fantasma, na linha acima de **Iniciar jogo**, fica levitando devagar em repouso. |
| Botão Conferir | O botão de conferir voltou ao estilo da versão anterior: verde-menta, com borda inferior em relevo que afunda ao toque, e o texto **Conferir resposta**. [Detalhes](arte/README.md#botão-conferir-resposta) |
| Fantasma do resumo | O fantasma que nasce no resumo passou a ter o mesmo desenho de contorno do fantasma do menu, em tamanho maior. A cena do nascimento continua a mesma. |
| Transições | Todas as trocas de tela usam um esmaecer simples. A constelação ficou só para o fim da partida, na passagem do jogo para o resumo. As duas duram 1 s por padrão, ajustável de 0,5 a 5 s. Quem usava um padrão antigo passa para 1 s. [Detalhes](arte/README.md#movimento-entre-as-telas) |
| Fundo sem travar | As transições mudam só a opacidade da área das telas, sem cobrir a página. O fundo animado continua se movendo durante todas elas, inclusive na troca de tema. |
| Troca de idioma suave | Os textos se fundem em 0,4 s: o antigo esmaece enquanto o novo aparece. [Detalhes](arte/README.md#troca-de-idioma) |
| Contraste do fundo | Os símbolos do fundo ficaram mais visíveis. No tema escuro, todos usam o verde-lima da marca; no claro, azul. [Detalhes](arte/README.md#fundo-dinâmico) |
| Quatro alternativas à constelação | A [prévia das transições do fim da partida](../assets/Previa-transicoes-fim-de-partida.html) mostra quatro candidatas de 1 s: **Cronômetro**, **Linha de chegada**, **Gráfico de barras** e **Explosão de pontos**. Elas ainda não estão no jogo: a escolha é do autor. |

**Testes.** Na troca de tema, as cores de dez elementos (fundo da página, título, cartões dos modos e seus textos, linha do fantasma, atalhos do topo, botão Iniciar jogo e símbolos do fundo) foram lidas em 14 instantes, em câmera lenta. A maior diferença de progresso entre eles foi de 0,7%. Também foram conferidos por capturas o esmaecer, a constelação com o fundo visível, a fusão dos textos na troca de idioma, o fantasma de contorno no resumo, o botão Conferir resposta no computador, no iPhone 13 e no iPhone SE, e a migração da duração (3,2 s e 2 s viram 1 s; 8 s vira 5 s). Os testes anteriores foram repetidos e continuam passando.

### Novidades da versão 3.2

**Pedidos:** [Pedido 3](#pedido-3--constelação-fantasma-ícones-e-tutorial).

| Pedido | O que foi feito |
| --- | --- |
| Transição mais leve | A espiral de 36 símbolos virou uma constelação de 12, ligados por linhas finas. Eles se aproximam devagar do centro sem nunca se encostar: o jogo mede a menor distância entre eles e reduz os tamanhos se faltar espaço. A duração padrão caiu de 3,2 s para 2 s. [Detalhes](arte/README.md#movimento-entre-as-telas) |
| Nascimento do fantasma | Na primeira partida de uma configuração, o fantasma sai do chão, dá uma volta no ar, pousa e fica levitando. O aviso ondula devagar, letra a letra, com 1,6 px de altura. [Detalhes](arte/README.md#fantasma-da-comparação) |
| Ícones dos modos | O raio do Clássico dá um estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem. [Detalhes](arte/README.md#ícones-dos-modos) |
| Troca de tema sincronizada | Antes, alguns elementos trocavam de cor na hora e outros em 0,55 s. Os cartões dos modos, por exemplo, ficavam brancos enquanto o texto ainda estava claro. Agora o tema novo é revelado por um círculo que sai do botão tocado, e em cada ponto fundo e texto mudam juntos. [Detalhes](arte/README.md#troca-de-tema) |
| Fundo no tema claro | Os símbolos do fundo passaram para azul-claro, um pouco mais visíveis, sem competir com o menu. |
| Tutorial | O [tutorial da animação de transição](tutorial-animacao-transicao.md) ensina a testar, adicionar símbolos, mudar os componentes e o movimento. No console do navegador, `testVeil()`, `veilFrame(p)` e `demoGhost()` ajudam nos testes. |

**Testes.** Quadros congelados da constelação em computador e celular, nos dois temas. Em 1 000 constelações por tamanho de tela, de 320 × 568 a 1920 × 1080, medidas em 21 instantes da animação, a distância entre os centros de dois símbolos nunca ficou abaixo de 1,38 vez o tamanho deles. Também foram verificados o nascimento do fantasma quadro a quadro, os ícones dos modos, a troca de tema pelo círculo nos dois sentidos, a migração da duração antiga e os comandos do tutorial. Com movimento reduzido, tudo aparece parado.

### Novidades da versão 3.1

**Pedidos:** [Pedido 2](#pedido-2--ajustes-e-atualização-dos-módulos).

| Pedido | O que foi feito |
| --- | --- |
| Símbolo no resumo | O brilho verde do canto da caixa de pontuação deu lugar a um símbolo matemático sorteado a cada partida, grande, inclinado e desfocado. No tema escuro ele clareia o fundo e no claro tinge o papel. [Detalhes](arte/README.md#símbolo-do-resultado) |
| Abertura animada | A caixa **Como funciona o jogo?** voltou a abrir com a ilustração das quatro teclas, agora animada: as teclas caem, são pressionadas em sequência e flutuam. A transição com símbolos passou a seguir a prévia (`assets/Previa-dos-menus.html`), com espiral, órbitas e símbolos com serifa. [Detalhes](arte/README.md#abertura) |
| Fórmula dos pontos | A ajuda mostra `B(t) = 10 / (1 + t/5)` como fração empilhada: o 10 fica sobre a barra, e o `1 + t/5` embaixo, com `t/5` também empilhado. |
| Cantos da ajuda | A barra de rolagem ficava na própria caixa e deixava o canto direito reto. A rolagem passou para uma camada interna e a caixa manteve os quatro cantos arredondados. A ajuda também abre sempre no topo. |
| Título do menu | O fim da segunda linha do destaque era cortado pelo efeito de gradiente no texto inclinado. O texto ganhou uma folga à direita e aparece inteiro. |
| Botão Iniciar jogo | Vinte símbolos matemáticos sobem pelo fundo do botão, num tom mais escuro que ele. O rótulo tem um fundo da cor do botão que os encobre. [Detalhes](arte/README.md#botão-iniciar-jogo) |
| Fundo dinâmico | Voltaram os símbolos que caem devagar pelo fundo da página, agora em três profundidades. Os sinais das operações usam suas cores, e o brilho do fundo acompanha a operação em uso. [Detalhes](arte/README.md#fundo-dinâmico) |
| Botão Início | A barra do topo ganhou uma casinha à esquerda do botão de tema, que leva ao menu principal de qualquer tela. |

**Testes.** Capturas de tela nos dois temas da abertura animada, da fórmula, dos cantos da ajuda, do título, do botão Iniciar jogo, do fundo, da transição e do símbolo do resumo. A ajuda abre no topo, sem erros no console. Os testes anteriores foram repetidos e continuam passando.

### Versão 3.0 · O que muda em relação ao protótipo

**Pedido:** [Pedido 1](#pedido-1--criar-a-edição-pro).

| Recurso | Descrição |
| --- | --- |
| **Modo Corrente** | Mistura as quatro operações. O resultado de cada conta vira o primeiro número da próxima, como em `24 × 3 → 72 ÷ 8 → 9 + 27`. Há cinco ritmos, de Iniciante a Master. Uma fita no topo mostra a corrente formada. |
| **Modo Foco** | Monta a partida com as contas da tabuada que o jogador mais erra. Primeiro entram os fatos em **Revisar**, do menor para o maior aproveitamento, depois os **não estudados**, e só então os dominados com menos tentativas. A prévia mostra as próximas contas. |
| **Fantasma** | O melhor tempo de cada configuração (modo, operação, dificuldade efetiva e quantidade) é gravado questão a questão. É opcional e vem desligado. Ligado, um marcador tracejado corre na barra de progresso, o jogo mostra a vantagem ou o atraso a cada acerto e o resumo informa se o fantasma foi superado. Desligado, os tempos continuam gravados e o resumo oferece o botão **Comparar com o fantasma**. |
| **Mapa de calor da tabuada** | Uma grade 9 × 9 por operação. Cada célula mostra o estado do fato (não estudada, revisar ou dominada) com cor e símbolo. Tocar em uma linha abre a tabuada correspondente. |
| **Teclado numérico na tela** | Aparece automaticamente em telas de toque. Tem as teclas `−` e vírgula, para respostas negativas e decimais sem depender do teclado do sistema. Pode ser fixado em **Sempre** ou **Nunca**. |
| **Sequência de primeira** | Um indicador mostra quantos acertos seguidos saíram sem erro. É só visual e não altera a pontuação. |
| **Backup** | **Configurações → Dados e backup** exporta o histórico em JSON, como arquivo ou texto copiado. A importação aceita um arquivo ou o texto colado, valida os campos e pede confirmação. |
| **Compartilhar resultado** | Usa o compartilhamento do sistema ou copia um resumo da partida. |
| **Gráfico de velocidade** | No resumo, a opção **Velocidade** troca a tabela das questões por um gráfico de barras. Cada barra é uma questão, na cor da operação, e a altura é o bônus de velocidade, de 0 a 10: quanto mais alta, mais rápida a resposta. |

**O que do protótipo ficou de fora.**

- As três séries de ilustrações dos menus e o código ORB1 da prévia não foram portados. Nas configurações, só a duração da transição pode ser ajustada. Os demais parâmetros da explosão ficam no objeto `BOOM` do código.
- O seletor de dificuldade usa botões em vez de listas suspensas. Assim, o problema de a lista reabrir ao toque deixa de existir.

**Testes.** Automatizados com Playwright, em 1366 × 860, iPhone 13 e iPhone SE:

- Geração: milhares de questões por dificuldade, conferindo algarismos, zeros, o 1, os negativos, o resto zero e as casas decimais da divisão Especial.
- Pontuação: 5 s → 5,0, 15 s → 2,5 e 10 s → 3,3. A soma da coluna **Pontos** coincide com o total.
- Partidas completas nos modos Clássico, Corrente e Foco, com erros, pausa e retomada, fantasma criado e superado.
- Estatísticas: cancelar na terceira confirmação preserva o histórico e confirmar limpa tudo, mantendo as preferências.
- Celular: teclado na tela, resposta negativa, partida inteira sem rolagem e sem estouro horizontal.

O teste em aparelhos físicos ainda está pendente, inclusive com a Gill Sans real do iPhone.

## Parte 2 · Pedidos e ações

Os pedidos estão transcritos como foram escritos. As mudanças que descrevem o jogo foram registradas nos módulos de cada área. Aqui ficam os pedidos completos, o que foi feito e o que não pertence a nenhum módulo.

### Pedido 1 · Criar a edição Pro

**Versão do jogo:** [3.0](#versão-30--o-que-muda-em-relação-ao-protótipo).

> Pegue a ideia principal do jogo e faça uma versão em html para computador e celular.
>
> Siga os módulos como referência para fazer o jogo e faça uma versão diferente do código que foi feito pelo chat gpt.
>
> Quero uma versão com ar de produção profissional e inovador. Pode inventar uma funcionalidade nova e interessante e algum modo de jogo diferente para o jogo.
>
> Não precisa seguir a parte das cores.

#### O que foi feito

- **Jogo novo.** `game_versions/Operacoes-Pro.html` (v3.0) foi escrito do zero, sem reaproveitar `Codigo-do-jogo.html`. É um único arquivo HTML que funciona offline no computador e no celular.
- **Regras dos módulos.** Geração das questões, tentativas ilimitadas, pontuação com bônus por tempo, estatísticas, armazenamento local, temas, fontes, idiomas, sons e transição com símbolos.
- **Modos novos.** **Corrente**, em que o resultado de cada conta vira o primeiro número da próxima, e **Foco**, que monta a partida com as contas da tabuada que o jogador mais erra.
- **Funcionalidades novas.** Fantasma do recorde na barra de progresso, mapa de calor da tabuada, teclado numérico na tela, contador de acertos de primeira, backup do histórico e compartilhamento do resultado.
- **Identidade visual própria.** Fundo escuro com destaque lima e uma cor para cada operação, sem seguir a paleta do protótipo.
- **Documentação.** Criadas as [notas da edição Pro](#parte-1--novidades-por-versão) e um link no `README.md`.
- **Publicação.** O jogo foi publicado como página privada e enviado ao branch `claude/quirky-allen-mxm14t`.

### Pedido 2 · Ajustes e atualização dos módulos

**Versão do jogo:** [3.1](#novidades-da-versão-31).

> Já que houveram novas adições aos conteúdos do jogo, adeque os arquivos dos módulos que descrevem as áreas que tiveram novas adições para que eles reflitam as modificações.
>
> Pedidos de modificação:
>
> Na caixa que mostra o resultado da partida, troque a cor verde claro que está no topo dessa caixa de resultado por um sinal matemático que pode variar de acordo com um sorteamento, o símbolo deve estar levemente borrado para misturar com a tela. Atente-se para as diferenças de tonalidades entre o modo escuro e claro.
>
> Reintroduza as animações que existiam ao abrir o site pela primeira vez, elas estão descritas pasta de assets, arte e o documento da interface.
>
> Corrija a formatação da apresentação da fórmula de cálculo dos pontos deixando os números que estão dividindo na operação abaixo do símbolo de divisão, ao invés de embaixo.
>
> O retângulo da caixa de "Como funciona o jogo?" está com o canto direito reto, enquanto o canto esquerdo está com uma borda arredondada. Corrija para que ambas as bordas fiquem arredondadas.
>
> O texto em destaque no menu do jogo está com o texto da segunda linha com o final cortado, deixe o texto sem o final cortado.
>
> Tire do botão "iniciar jogo", coloque no fundo dele, com a mesma cor do fundo, símbolos matemáticos se movimentando, eles devem ser mais escuros que o fundo e não devem se misturar com o texto "Iniciar Jogo".
>
> Reintroduza o fundo dinâmico da tela de fundo que tinha na outra versão, pode fazer do seu jeito. Observe o outro modelo para ter uma referência.
>
> Adicione um botão com um símbolo de uma casinha ao lado esquerdo do botão de tema do menu que fica no topo direito da tela.
>
> Acrescente os pedidos feitos aqui dentro das áreas corretas dos módulos de acordo com a área que você detectar que o pedido pertence. O que não pertencer a nenhum modo, acrescente um documento dentro de arquivos-ia que registre os prompts feitos aqui.
>
> Escreva nesse documento o que eu pedi e as atitudes que você realizou.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Símbolo no resumo | O brilho verde do canto da caixa de pontuação foi removido. No lugar, entra um símbolo sorteado entre `+ − × ÷ = √ π Σ ∞ % ∫ Δ ≠ ± θ`, com inclinação também sorteada e na cor da operação. No escuro tem 30% de opacidade, 5 px de desfoque e mistura de tela, que clareia o fundo. No claro tem 26%, 4 px e mistura de multiplicação, que tinge o papel sem acinzentar. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Símbolo do resultado](arte/README.md#símbolo-do-resultado) |
| Animação de abertura | A ilustração das quatro teclas (`assets/arte/abertura.svg`) voltou ao topo da caixa **Como funciona o jogo?**, agora animada. As teclas caem uma a uma, são pressionadas em sequência e flutuam, a elipse gira e a malha desliza. A transição com símbolos foi refeita para seguir a prévia (`assets/Previa-dos-menus.html`): 36 símbolos com serifa numa espiral, órbitas ao fundo, ampliação de 4,6× e concentração de 78%. | [Interface · Primeiro acesso e ajuda](modulos/interface.md#primeiro-acesso-e-ajuda) e [Arte · Abertura](arte/README.md#abertura) |
| Fórmula dos pontos | A fórmula da ajuda passou a ser uma fração empilhada: o 10 sobre a barra e `1 + t/5` embaixo, com `t/5` também empilhado. Leitores de tela recebem a fórmula por extenso. | [Pontuação · Onde os pontos aparecem](modulos/pontuacao.md#onde-os-pontos-aparecem) |
| Cantos da ajuda | A barra de rolagem ficava na própria caixa e cobria o canto direito. A rolagem passou para uma camada interna e a caixa manteve os quatro cantos arredondados. A ajuda também passou a abrir sempre no topo. | [Interface · Primeiro acesso e ajuda](modulos/interface.md#primeiro-acesso-e-ajuda) |
| Título do menu | O gradiente aplicado ao texto inclinado cortava a última letra da segunda linha. O texto ganhou uma folga à direita e aparece inteiro. | [Interface · Menu principal](modulos/interface.md#menu-principal) |
| Botão Iniciar jogo | Vinte símbolos com serifa sobem continuamente pelo fundo do botão, num tom mais escuro que a cor dele: lima no escuro e grafite no claro. O rótulo tem um fundo da cor do botão, com borda esfumada, que encobre os símbolos quando eles passam por trás. | [Interface · Menu principal](modulos/interface.md#menu-principal) e [Arte · Botão Iniciar jogo](arte/README.md#botão-iniciar-jogo) |
| Fundo dinâmico | Tomando como referência o fundo de `Codigo-do-jogo.html`, voltaram os símbolos que caem devagar, girando, com serifa. Eles ficam em três profundidades, com tamanho, desfoque e velocidade próprios. Os sinais das operações usam suas cores, e o brilho do canto acompanha a operação em uso. No tema claro, tudo fica mais suave. | [Arte · Fundo dinâmico na edição Pro](arte/README.md#fundo-dinâmico) |
| Botão Início | Uma casinha foi adicionada à esquerda do botão de tema, no topo direito. Ela leva ao menu principal de qualquer tela e fica destacada quando o menu já está aberto. Em telas estreitas, o nome do jogo some para caber. | [Interface · Menu principal](modulos/interface.md#menu-principal), na tabela de posições e em **Atalho Início** |

#### Adequação dos módulos às novidades da edição Pro

Cada módulo ganhou parágrafos **Na edição Pro** e itens novos em **Como verificar**:

| Módulo | O que foi acrescentado |
| --- | --- |
| [Geração de operações](modulos/geracao-de-operacoes.md) | Seções **Modo Corrente**, com a tabela dos cinco ritmos, e **Modo Foco**, com a ordem de prioridade das contas. |
| [Partida](modulos/partida.md) | Tabela dos modos de jogo, teclado na tela e seções **Fantasma do recorde**, **Sequência de primeira** e **Pausa e retomada**. |
| [Pontuação](modulos/pontuacao.md) | Base dos modos Corrente e Foco e a fórmula em fração na ajuda. |
| [Estatísticas](modulos/estatisticas.md) | Quais painéis cada modo alimenta, os cartões dos modos novos e o mapa de calor. O exemplo da tabuada (`7 + 5` e `8 × 7`) foi corrigido. |
| [Armazenamento](modulos/armazenamento.md) | Modo, fantasmas, partida em andamento e última configuração, além da seção **Backup na edição Pro**. |
| [Configurações](modulos/configuracoes.md) | Sons, teclado na tela, dados e backup, e as fontes e a duração da transição da edição Pro. |
| [Interface](modulos/interface.md) | Abertura animada, botão Início, título, botão Iniciar jogo, seletor de dificuldade, prévia, partida no celular e símbolo do resumo. |
| [Arte](arte/README.md) | Animação da abertura, transição da edição Pro, fundo dinâmico, símbolo do resultado, botão Iniciar jogo e paleta própria. |

#### O que não pertence a nenhum módulo

- **Adequar os módulos e registrar os pedidos.** São pedidos sobre a documentação. Foram atendidos pelas tabelas acima e por este documento, criado em `arquivos-ia/prompts/`, ao lado dos outros pedidos.
- **Interpretação de "Tire do botão".** A frase admitia duas leituras. A escolhida foi manter o texto **Iniciar jogo** visível e acrescentar os símbolos ao fundo do botão, sem que passem sobre o rótulo.
- **Links quebrados.** A seção de arte apontava para `assets/arte/menus/` e `assets/arte/Previa-dos-menus.html`. Os arquivos estão em `assets/menus/` e `assets/Previa-dos-menus.html`, e os links foram corrigidos. O link da prévia em Configurações também foi corrigido.
- **Notas e README.** As [notas da edição Pro](#parte-1--novidades-por-versão) ganharam a seção **Novidades da versão 3.1**. O `README.md` passou a explicar os parágrafos **Na edição Pro** e a apontar para este documento.

#### Verificação

- **Capturas de tela.** Feitas em 1366 × 860, nos temas claro e escuro, e do menu e da ajuda no iPhone 13. Elas mostram:
  - a abertura animada;
  - a fórmula em fração;
  - os cantos da ajuda;
  - o título inteiro;
  - o botão Iniciar jogo;
  - o fundo dinâmico;
  - a transição;
  - o símbolo do resumo.
- **Comportamento.** A ajuda abre no topo, não há estouro horizontal no celular e não houve erros no console.
- **Regressão.** Os testes da versão 3.0 foram repetidos e passaram:
  - geração;
  - pontuação;
  - partidas nos três modos;
  - fantasma;
  - pausa e retomada;
  - estatísticas;
  - reinicialização;
  - backup;
  - teclado no celular.
- **Pendente.** O teste em aparelhos físicos.

### Pedido 3 · Constelação, fantasma, ícones e tutorial

**Versão do jogo:** [3.2](#novidades-da-versão-32).

> Pedidos de modificação.
>
> A animação não está legal, são muito símbolos. Preciso que:
>
> - ela tenha menos símbolos
> - que ela seja mais rápida.
> - não aglutine sobrepondo muito os símbolos, eles estão fica do embolados e isso é feio.
> - mantenha a ideia de uma constelação de símbolos que convergem lentamente uns aos outros, indo para o centro, não precisam encostar nos outros.
>
> Acrescente uma animação para o fantasma:
> Contexto: quando o fantasma for criado (quando é a primeira vez da pessoa jogando aquele modo).
> O que a animação vai fazer: o fantasma irá nascer da tela, terá como se fosse um efeito do fantasma saindo do chão e dando uma volta no ar e parando no chão quando ele descer. Apos isso, o fantasma ficará num movimento sútil do corpo, como se estivesse levitando. O texto que informa isso que o fantasma foi criado deverá ter um efeito de onda que se move lentamente, como se estivesse movimento. Cuidado para não comprometer a leitura do aviso.
>
> Adicione animações  de movimentos singelos nos símbolos dos modos:
> -clássico
> -corrente
> -foco
>
> Na troca de temas, as cores de alguns textos estão demorando para trocar de cor. Sincronize a troca das cores do texto com a troca da cor do fundo.
>
> No tema branco, coloque a cor do símbolos do  fundo para azul claro, fazendo isso para deixar os símbolos mais visíveis sem deixá-los tomar muita atenção do menu.
>
> Para eu aprender:
>
> Preciso saber como modificar e testar essa animação para eu mesmo mexer nela.
>
> Me ensine como adicionar símbolos a ela, como modificar os componentes, como modificar o movimento dela.
>
> Coloque o tutorial no repositório.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.2.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Menos símbolos | A transição passou de 36 para 12 símbolos. | [Arte · Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas) |
| Mais rápida | A duração padrão caiu de 3,2 s para 2 s. Quem estava com o padrão antigo passa para o novo automaticamente, e quem tinha escolhido outro valor o mantém. | [Configurações](modulos/configuracoes.md) |
| Sem símbolos embolados | As posições são sorteadas bem espalhadas. O jogo mede a menor distância entre dois símbolos e, se faltar espaço, reduz todos os tamanhos. O crescimento caiu de 4,6× para 1,3×. Em 5 000 constelações de teste, em cinco tamanhos de tela, nenhum par de símbolos se aproximou a menos de 1,38 vez o tamanho deles. | [Arte · Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas) |
| Constelação que converge devagar | Cada símbolo se liga ao vizinho mais próximo por uma linha fina. A constelação se aproxima 36% do centro, gira levemente e nenhum símbolo encosta em outro. | [Arte · Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas) |
| Nascimento do fantasma | Uma ondulação se abre no chão, o fantasma sai dele, dá uma volta completa no ar, desce, se achata no pouso e passa a levitar, subindo 5 px e balançando 2°. A cena só começa quando o resumo aparece. O aviso tem uma onda lenta de 1,6 px que percorre as letras, e leitores de tela recebem o texto inteiro. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados), [Arte · Nascimento do fantasma](arte/README.md#fantasma-da-comparação) e [Partida · Fantasma do recorde](modulos/partida.md#fantasma-do-recorde) |
| Ícones dos modos | O raio do Clássico dá um pequeno estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem, em ciclos de 3,4 a 4,2 s. | [Interface · Menu principal](modulos/interface.md#menu-principal) e [Arte · Ícones dos modos](arte/README.md#ícones-dos-modos) |
| Troca de tema sincronizada | Fotos quadro a quadro, com as animações desaceleradas, mostraram a causa: alguns elementos, como os botões da barra do topo (redesenhados na troca) e o fundo dos cartões dos modos, mudavam de cor na hora, enquanto os textos levavam 0,55 s. Por um instante, havia texto claro sobre cartão branco. A troca passou a ser revelada por um círculo que nasce no botão tocado. Em cada ponto da tela, fundo e texto mudam no mesmo instante. | [Arte · Troca de tema na edição Pro](arte/README.md#troca-de-tema) e [Configurações](modulos/configuracoes.md) |
| Fundo azul-claro no tema claro | Os símbolos do fundo ficaram em azul-claro (`#74A9DE`), com opacidade de 22 a 29%. | [Arte · Fundo dinâmico na edição Pro](arte/README.md#fundo-dinâmico) |

#### O que não pertence a nenhum módulo

- **Tutorial.** O [tutorial da animação de transição](tutorial-animacao-transicao.md) explica:
  - como testar pelo jogo e pelo console;
  - como adicionar símbolos, inclusive com mais de um caractere;
  - cada componente (cores, linhas, órbitas, tamanhos);
  - o movimento, com o trecho do código que calcula as posições, receitas prontas e problemas comuns.
- **Preparação do código para o tutorial.** Todos os ajustes da transição foram reunidos no objeto `VEIL`, com um comentário por linha. Foram criados três comandos de console:
  - `testVeil()` toca a animação;
  - `veilFrame(p)` congela um quadro;
  - `demoGhost()` mostra o nascimento do fantasma sem gravar nada no histórico.
- **Interpretação de "primeira vez jogando aquele modo".** O fantasma é guardado por configuração (modo, operação, dificuldade e quantidade de questões). Por isso, a cena aparece na primeira partida de cada configuração, que é o momento em que um fantasma é criado. No Foco não há fantasma, então não há cena.
- **Conflito resolvido na troca de tema.** A seção de arte já pedia que as palavras não se misturassem com o fundo durante a troca. Uma fusão gradual entre os temas faria texto e fundo passarem pelo mesmo cinza no meio do caminho. O círculo atende aos dois pedidos: sincroniza fundo e texto e nunca os mistura.

#### Verificação

- **Constelação.** Quadros congelados no computador e no iPhone 13, nos dois temas, mais a medição de espaçamento descrita acima.
- **Fantasma.** Fotos quadro a quadro, em câmera lenta, da saída do chão, da volta no ar, do pouso e da levitação, nos dois temas.
- **Ícones e troca de tema.** Quadros das animações dos ícones e da troca de tema pelo círculo, nos dois sentidos, pelo topo e por Configurações.
- **Duração.** Migração conferida: 3,2 s vira 2 s, e 5 s continua 5 s.
- **Tutorial.** Cada comando citado foi executado no navegador.
- **Movimento reduzido.** A transição não aparece, o fantasma fica parado no chão e o tema troca na hora.
- **Regressão.** Os testes anteriores passaram de novo:
  - geração;
  - pontuação;
  - partidas nos três modos;
  - fantasma;
  - pausa e retomada;
  - estatísticas;
  - backup;
  - teclado no celular.

### Pedido 4 · Transições, fantasma do menu, botão Conferir e alternativas à constelação

**Versão do jogo:** [3.3](#novidades-da-versão-33).

> Pedido de mudança:
>
> Mudar a transição da alternância do modo de tema:
> - tirar o estilo de mudança que vai crescendo um círculo para o modo que era antes.
>
> Colocar tempo menor para as transições do símbolos que estão animados
>
> Adicionar a animação do fantasma no menu principal: movimento do fantasma em idle.
>
> Mudar o botão de conferir na partida para o estilo antigo.
>
> Coloque o fantasma animado no mesmo estilo que o fantasma do menu.
>
> A animação da constelação é apenas para a transição no fim da partida. 1 segundo de duração das transições.
>
> Otimize as transições para que elas não travem os objetos do fundo movimentando.
>
> Para a troca de idioma, coloque uma transição suave da troca de textos.
>
> Para a transição na entrada da partida, entrada e saída do menu, faça apenas uma transição esmaecer a tela e ir para a outra.
>
> Aumente o constraste dos símbolos do fundo com o fundo. Aplique a cor verde que você usou para o símbolos somente no tema escuro.
>
> Fora das modificações, faça 4 animações para substituir a animação de transição em constelação atual. Pode usar outros temas para criar as animações. Me mostre ela aqui chat para que eu possa vê-las e pedir modificações caso necessário.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.3.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Troca de tema como antes | O círculo saiu e as cores voltaram a passar suavemente, em 0,55 s. Para que todas mudem juntas, as cores do tema viraram variáveis registradas no CSS (`@property`) e só a raiz da página as anima; durante a troca, os elementos ficam sem transição própria. A classe da troca sai quando as cores terminam de mudar. | [Arte · Troca de tema na edição Pro](arte/README.md#troca-de-tema) e [Configurações](modulos/configuracoes.md) |
| Tempo menor nos símbolos animados | Os ícones dos modos repetem o movimento a cada 2,6 s, com movimentos de 0,6 a 1 s. O símbolo da caixa de pontuação entra em 0,6 s, em vez de 1,2 s. | [Arte · Ícones dos modos](arte/README.md#ícones-dos-modos) e [Arte · Símbolo do resultado](arte/README.md#símbolo-do-resultado) |
| Fantasma do menu em repouso | O ícone do fantasma da linha acima de **Iniciar jogo** levita: sobe 2,5 px e balança 4° num ciclo de 3,4 s. | [Interface · Pré-visualização](modulos/interface.md#pré-visualização) e [Arte · Nascimento do fantasma](arte/README.md#fantasma-da-comparação) |
| Botão Conferir no estilo antigo | Fundo verde-menta, texto verde-escuro, cantos de 12 px e borda inferior em relevo que afunda ao toque, como em `Codigo-do-jogo.html`. O texto voltou a ser **Conferir resposta**. No iPhone SE, a fonte da tecla diminui um pouco para o texto caber. | [Arte · Botão Conferir resposta](arte/README.md#botão-conferir-resposta), [Interface](modulos/interface.md#durante-a-partida) e [Partida](modulos/partida.md) |
| Fantasma do resumo no estilo do menu | O fantasma branco com bochechas deu lugar ao mesmo desenho de contorno do ícone do menu, maior e em verde. A cena (sair do chão, volta no ar, pouso e levitação) continua igual. | [Arte · Nascimento do fantasma](arte/README.md#fantasma-da-comparação) |
| Constelação só no fim da partida, 1 s | A constelação aparece apenas na passagem do jogo para o resumo. A duração padrão das transições passou para 1 s, ajustável de 0,5 a 5 s. Quem tinha um padrão antigo (3,2 s ou 2 s) passa para 1 s; outros valores ficam, limitados a 5 s. | [Arte · Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas), [Interface · Percursos com animação](modulos/interface.md#percursos-com-animação) e [Configurações](modulos/configuracoes.md) |
| Fundo sem travar | A constelação não cobre mais a página: a camada é transparente e a tela do jogo esmaece por baixo dela. O esmaecer anima só a opacidade da área das telas, no compositor do navegador. A troca de tema não usa mais uma captura da tela, que congelava o fundo. A constelação passou a ser desenhada em no máximo 1,5× a resolução da tela. | [Arte · Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas) |
| Troca de idioma suave | Os textos se fundem em 0,4 s: o antigo esmaece enquanto o novo aparece no mesmo lugar. Só a área das telas e a barra do topo participam; o fundo segue ao vivo. | [Arte · Troca de idioma na edição Pro](arte/README.md#troca-de-idioma) e [Configurações](modulos/configuracoes.md) |
| Esmaecer nas trocas de tela | Abrir o jogo, entrar e sair dos menus e começar a partida usam um esmaecer: a tela some na primeira metade do tempo e a nova aparece na segunda. | [Interface · Percursos com animação](modulos/interface.md#percursos-com-animação) |
| Contraste e cor do fundo | No tema escuro, todos os símbolos do fundo usam o verde-lima da marca (`#D7FF4A`), com opacidade de 16 a 21% (antes, 10 a 13%). No claro, ficam em azul (`#5F9BD6`), com opacidade de 30 a 39% (antes, azul mais claro com 22 a 29%). | [Arte · Fundo dinâmico na edição Pro](arte/README.md#fundo-dinâmico) |

#### O que não pertence a nenhum módulo

- **Quatro alternativas à constelação.** A [prévia das transições do fim da partida](../assets/Previa-transicoes-fim-de-partida.html) simula a tela do jogo e o resumo, com o fundo animado, e toca quatro transições de 1 s, nos dois temas e em câmera lenta:
  - **Cronômetro:** um mostrador surge e o ponteiro dá duas voltas; a primeira varre o jogo para fora, o mostrador marca o tempo da partida e a segunda desenha o resumo;
  - **Linha de chegada:** uma faixa quadriculada cruza a tela com o fantasma correndo na frente; a primeira passada apaga o jogo e a segunda desenha o resumo;
  - **Gráfico de barras:** dez barras, uma por questão, sobem até a altura do tempo de cada resposta, cobrem a tela e descem em cascata revelando o resumo;
  - **Explosão de pontos:** a pontuação salta no centro, uma onda se espalha e confetes com símbolos explodem e caem enquanto o resumo aparece.

  As quatro foram mostradas no chat como GIFs. Nenhuma foi colocada no jogo: a constelação continua até o autor escolher.
- **Interpretação de "a cor verde que você usou para os símbolos".** Entendida como o verde-lima da marca, o mesmo do logotipo, dos ícones dos modos selecionados e do botão Iniciar jogo.
- **Interpretação de "transições dos símbolos que estão animados".** Entendida como os ícones dos modos e o símbolo da caixa de pontuação, além da própria constelação, que passou a durar 1 s.
- **Botão Conferir.** Foi aplicado o visual antigo, mas a posição atual foi mantida (ao lado do campo no computador e no teclado na tela no celular), para que a partida continue cabendo na tela do celular.
- **Troca de tema e legibilidade.** A seção de arte pede que o texto não se misture ao fundo durante a troca. Numa passagem suave, há um instante em que texto e fundo têm tons próximos. A curva de tempo escolhida acelera no meio, para que esse instante seja o mais curto possível.
- **Novos comandos de console.** `testFade()` toca o esmaecer sem trocar de tela. `VEIL.backdrop` liga a cobertura antiga da constelação. O tutorial foi atualizado.

#### Verificação

- **Troca de tema.** Em câmera lenta, as cores de dez elementos foram lidas em 14 instantes. A maior diferença de progresso entre eles foi de 0,7%. A troca foi conferida nos dois sentidos, pelo topo e por Configurações, com o foco voltando ao botão.
- **Transições.** Capturas do esmaecer, da constelação com o fundo visível e da fusão dos textos na troca de idioma, nos dois temas. Depois de cada transição, a tela fica com opacidade total e os controles voltam a responder.
- **Fantasma e botão.** Capturas do fantasma de contorno no resumo e no menu e do botão Conferir resposta no computador, no iPhone 13 e no iPhone SE, sem estouro horizontal.
- **Duração.** Migração conferida: 3,2 s (versão 1) e 2 s (versão 2) viram 1 s; 5 s e 2,5 s continuam; 8 s vira 5 s.
- **Alternativas.** As quatro animações foram capturadas quadro a quadro nos dois temas, sem erros no console.
- **Regressão.** Os testes anteriores passaram de novo: geração, pontuação, partidas nos três modos, fantasma, pausa e retomada, estatísticas, backup, teclado no celular, comandos do tutorial e movimento reduzido.

### Pedido 5 · Explosão de pontos no fim da partida e gráfico de velocidade

**Versão do jogo:** [3.4](#novidades-da-versão-34).

> Gostei da quarta animação. Ela será a animação de conclusão da partida.
>
> Modificações da animação:
> - deixar um pouco mais lenta
>
> Utilize a animação do gráfico para representar a velocidade com a qual o jogador respondeu cada pergunta.
>
> Ela será uma opção para visualizar a velocidade das respostas do usuário.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.4.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| A quarta animação conclui a partida | A explosão de pontos da prévia foi levada para o jogo e substituiu a constelação na passagem do jogo para o resumo. A pontuação da partida salta no centro, um anel se espalha e 34 peças de confete, entre símbolos e fitas nas cores das operações, explodem, giram e caem. A tela do jogo esmaece e recua; aos 45% do tempo o conteúdo troca e aos 52% o resumo começa a aparecer, por baixo do confete. O fundo animado continua à vista. O código da constelação saiu do jogo e continua no histórico do Git. | [Arte · Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas) e [Interface · Percursos com animação](modulos/interface.md#percursos-com-animação) |
| Um pouco mais lenta | A explosão dura 40% a mais que a duração de Configurações: 1,4 s no padrão de 1 s, contra 1 s na prévia. O esmaecer das outras telas não mudou. O botão de Configurações virou **Testar explosão**, e o texto da duração explica a diferença. | [Configurações](modulos/configuracoes.md) |
| O gráfico representa a velocidade de cada resposta | A animação do gráfico de barras virou um gráfico no resumo: uma barra por questão, na cor da operação, subindo do chão em cascata. A altura é o bônus de velocidade da questão, de 0 a 10. O tempo da resposta fica em cima de cada barra, a mais rápida ganha uma estrela, as questões com erro ganham uma faixa vermelha no topo e uma linha tracejada marca a média. Tocar numa barra mostra a conta, o tempo, os erros e a velocidade dela. | [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) e [Pontuação · Onde os pontos aparecem](modulos/pontuacao.md#onde-os-pontos-aparecem) |
| Uma opção para ver a velocidade | Acima das questões do resumo, um seletor oferece **Tabela** e **Velocidade**. A tabela continua como antes. A escolha fica guardada nas preferências e vale para os próximos resumos. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados), [Configurações](modulos/configuracoes.md) e [Armazenamento](modulos/armazenamento.md) |

#### O que não pertence a nenhum módulo

- **Interpretação de "velocidade".** A altura da barra é o bônus de velocidade, e não o tempo. Assim, a barra mais alta é a resposta mais rápida, como a palavra pede. Na prévia, as barras subiam até o tempo de cada resposta, ou seja, a mais alta era a mais lenta. O tempo em segundos continua visível, em cima de cada barra.
- **Interpretação de "uma opção".** Entendida como uma escolha dentro do resumo, ao lado da tabela, e não como mais uma transição. A transição do fim da partida é só a explosão.
- **Interpretação de "um pouco mais lenta".** 40% a mais, por um fator ajustável (`BOOM.stretch`), para que a explosão acompanhe a duração escolhida em Configurações. Com o máximo de 5 s, ela dura 7 s.
- **Partidas longas.** Com 20 ou 30 questões, as barras ficam finas no celular. Para não exigir toques precisos, arrastar o dedo sobre o gráfico seleciona a barra mais próxima. Só os rótulos da barra mais rápida e da selecionada ficam visíveis, e a linha de números embaixo mostra a primeira questão e as múltiplas de 5.
- **Tutorial.** O [tutorial da animação de transição](tutorial-animacao-transicao.md) foi reescrito para a explosão: testar com `testBoom()` e `boomFrame(p)`, adicionar símbolos ao confete, mudar os componentes e o movimento, com receitas prontas. Ganhou também uma seção sobre a animação do gráfico de velocidade.
- **Prévias no chat.** Duas gravações em GIF foram mostradas no chat: a explosão no fim de uma partida, nos dois temas, e o gráfico de velocidade, com as barras subindo e a seleção de barras.

#### Verificação

- **Explosão.** Tocada pelo botão, pelo console e no fim de partidas reais e de exemplo. Com a duração em 1 s, durou cerca de 1,45 s, e ao fim não sobrou nenhuma animação nem peça na tela. Quadros congelados e gravações em câmera lenta conferidos nos dois temas. Com movimento reduzido, o resumo aparece na hora.
- **Gráfico.** Alternância com a tabela, detalhe de cada barra pelo toque e pelo teclado, seleção arrastando o dedo com 30 questões, escolha guardada depois de recarregar e valor inválido corrigido para **Tabela**. Sem estouro horizontal no iPhone 13 e no iPhone SE, em português e inglês.
- **Regressão.** Os testes anteriores passaram de novo: geração, pontuação, partidas nos três modos, fantasma, pausa e retomada, estatísticas, backup, teclado no celular, troca de tema sincronizada, migração da duração e comandos do tutorial.

### Pedido 6 · Tabela sem a base, tela sem arrastar para os lados e fantasma opcional

**Versão do jogo:** [3.5](#novidades-da-versão-35).

> Modificações pedidas:
>
> Na tabela do resultado do jogo, retirar a coluna da base. Não é necessária para o jogador.
>
> Motivo: o tamanho da tabela está fazendo a tela poder ser arrastada para os lados, não quero que a tela seja arrastável para os lados para facilitar o manuseio do aplicativo.
>
> Ao aplicar a fonte humanista, a tela do jogo expande mais que a resolução do meu celular, ela deve ficar no mesmo tamanho para evitar ter que arrastar para os lados. Apenas ela está acontecendo isso.
>
> Vamos tornar a feature do fantasma uma opção escolhível (desligada por padrão). Percebi que ela me distrai e me faz senti que perdi, esse sentimento não faz a pessoa querer mais o jogo. Adicione um botão alternavel que liga o modo de visualização do progresso do fantasma na partida e nos resultados dela.
>
> Quando o modo fantasma estiver desligado, ele continua registrando o progresso, mas, não mostra na barra de progresso para não distrair e também não mostra a comparação da partida da atual com a melhor partida do fantasma. Para a comparação no final da partida, coloque um botão alternavel que mostra a comparação caso o jogador queira.  (Esse botão deve ter um fantasminha igual ao que geralmente tem, e ao apertar ele, em mostra a mensagem da comparação partida atual vs melhor, igual você fez antes).

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.5.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tirar a coluna da base | A tabela do resumo mostra a conta, o tempo, os erros, o bônus e os pontos de cada questão. O total da base continua no quadro de pontuação, ao lado do total de velocidade. | [Pontuação · Onde os pontos aparecem](modulos/pontuacao.md#onde-os-pontos-aparecem) e [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) |
| A tela não pode ser arrastada para os lados | A página foi travada na largura do aparelho. As grades do menu, do resumo, das estatísticas e das configurações deixaram de crescer além da tela. No celular, a tabela usa espaçamentos menores, a coluna da conta quebra em duas linhas quando precisa e a coluna **#** some em telas de até 380 px. Se mesmo assim a tabela não couber, a letra dela diminui. As abas das estatísticas viraram quatro colunas iguais. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) e [Configurações](modulos/configuracoes.md) |
| A fonte humanista alarga a tela | A conta da partida, os títulos, os números grandes e os botões de escolha diminuem a letra só o necessário para caber. As quatro teclas de cada linha do teclado na tela dividem a largura por igual, e **Conferir resposta** quebra em duas linhas se não couber. Os números da tabela passaram do negrito extra para o negrito comum. | [Configurações](modulos/configuracoes.md) e [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |
| Fantasma opcional, desligado por padrão | Um interruptor na linha do fantasma, acima de **Iniciar jogo**, e o ajuste **Configurações → Fantasma** ligam e desligam o fantasma. Desligado, a barra de progresso não mostra o marcador nem a vantagem ou o atraso, o ícone do menu fica parado e apagado e o texto avisa que os melhores tempos continuam guardados. O jogo continua gravando o melhor tempo de cada configuração. | [Partida · Fantasma do recorde](modulos/partida.md#fantasma-do-recorde), [Configurações](modulos/configuracoes.md) e [Armazenamento](modulos/armazenamento.md) |
| Botão para ver a comparação | No quadro de pontuação do resumo, o botão **Comparar com o fantasma**, com o mesmo fantasminha do menu e uma seta, mostra e esconde a mensagem da partida atual contra a melhor, com os mesmos textos de antes: a vitória e por quanto, o atraso ou o nascimento do fantasma. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Interruptor do fantasma](arte/README.md#interruptor-do-fantasma) |

#### O que não pertence a nenhum módulo

- **Causa provável da fonte humanista.** No iPhone, a **Humanista** usa a Gill Sans. Os textos mais grossos do jogo, como a conta da partida, pediam um peso que o iPhone atende com a Gill Sans UltraBold, que é muito mais larga que as outras fontes. A conta e os números do resumo passavam da largura da tela. Isso não aparecia nos testes porque a Gill Sans não existe no ambiente de testes, que usava no lugar uma fonte estreita.
- **Como foi testado sem o iPhone.** Para simular a Gill Sans larga, foi criada uma fonte de teste com as letras alargadas em até 45% nos pesos grossos, mais larga que a Gill Sans real. Com ela, cada tela foi medida em 320 px, iPhone SE e iPhone 13, em português e inglês. Ainda falta conferir num iPhone de verdade.
- **Problemas encontrados pelas medições.** Além da tabela, as medições acharam outras telas que já passavam da largura em celulares pequenos, em qualquer fonte: as configurações e o menu em 320 px, as abas das estatísticas e a caixa de pontuação do resumo. Todas foram corrigidas, porque o pedido era que nenhuma tela pudesse ser arrastada para os lados.
- **Calendário das estatísticas.** O calendário continua rolando para os lados dentro da própria caixa, como antes, porque mostra vários meses lado a lado. A página não se move.
- **Interpretação do botão de comparação.** O botão existe com o fantasma ligado e desligado. Desligado, o resumo abre com a comparação escondida; ligado, abre com ela à vista, e o botão pode escondê-la. Assim o jogador sempre decide se quer ver.
- **Interpretação de "botão alternável que liga o modo de visualização".** O interruptor ficou na linha do fantasma do menu, ao lado do texto sobre o fantasma, e também nas Configurações. Os dois mudam o mesmo ajuste, guardado com as outras preferências.
- **Modo Foco.** O Foco não tem fantasma, então o resumo do Foco não tem o botão de comparação. O aviso de que as contas da partida atualizaram o mapa da tabuada não é uma comparação com o fantasma, por isso continua aparecendo com o fantasma ligado ou desligado.
- **Nascimento do fantasma.** Na primeira partida de uma configuração, com o fantasma desligado, a cena do nascimento acontece quando o jogador abre a comparação. Se ele fechar e abrir de novo, o fantasma já aparece levitando. O comando `demoGhost()` do tutorial abre o resumo de exemplo com a comparação à vista, mesmo com o fantasma desligado.
- **Partidas e preferências antigas.** Quem já usava o jogo passa a ter o fantasma desligado, como pedido. Os melhores tempos já gravados continuam guardados e voltam a aparecer ao ligar o fantasma.
- **Prévias no chat.** Capturas de tela do celular foram mostradas no chat: o menu com o interruptor, o resumo com a comparação fechada e aberta, a tabela sem a base e a partida com a fonte humanista.

#### Verificação

- **Largura.** Menu nos três modos, partida com as contas mais longas de cada dificuldade, resumo com tabela e gráfico, nascimento do fantasma, estatísticas, configurações e ajuda, medidos em 320 px, iPhone SE e iPhone 13, nas quatro fontes, em português e inglês, com resumos de pior caso como `678 − 12 345 = −11 667` e `29 997 ÷ 8 = 3 749,625`, com 59 s e 9 erros. Nenhuma página ficou mais larga que a tela e nenhum texto ficou cortado, só o calendário rola dentro da própria caixa.
- **Fantasma.** Desligado num estado novo e num estado antigo sem o ajuste. Desligado, o registro é gravado sem aparecer na partida. O botão abre e fecha a comparação, e a primeira abertura mostra o nascimento. Ligado, aparecem o marcador e a vantagem, e o resumo abre com a comparação à vista. O interruptor do menu e o ajuste das configurações mudam o mesmo valor. A troca de idioma mantém a comparação aberta. O Foco não tem botão. O `demoGhost()` não grava nada.
- **Regressão.** Os testes anteriores passaram de novo: geração, pontuação, partidas nos três modos, pausa e retomada, estatísticas, backup, teclado no celular, troca de tema sincronizada, explosão, gráfico de velocidade, migração da duração e comandos do tutorial.

### Pedido 7 · Animações no computador e borda no gráfico

**Versão do jogo:** [3.6](#novidades-da-versão-36).

> Tendo em vista as diferentes demandas entre a versão de desktop e de aparelho móvel, será que não é melhor separar as versões do site para cada tipo de aparelho ? Como os programadores profissionais fazem nos seus projetos ?
>
> Dito isso, requisito as seguintes modificações que precisam ser corrigidas no desktop:
>
> No menu de partida concluída:
>
> * ao passar o cursor do mouse sobre as colunas do gráfico, a borda da coluna sobre a qual o mouse está em cima deve ficar com a borda preta (aproveite o efeito que você construiu para o mesmo efeito de borda no celular)
>
> Não estão ocorrendo:
>
> * as transições entre os diferentes menus
> * transição suave da troca de texto
> * transição do tema claro/escuro
> * a animação dos símbolos do fundo
> * a animação dos símbolos da animação da caixa de tutorial "como funciona o jogo?" (a animação de constelação)
> * a aniamação de explosão.
>
> Por quê as animações não estão aparecendo ?

Logo depois, sobre o branch:

> Lembre-se que já há uma branch para inserir essas modificações , você sabe qual é né?

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.6.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Borda preta na coluna sob o cursor | No computador (aparelhos com mouse), a barra sob o cursor ganha a mesma borda da barra selecionada no toque do celular: um contorno fino da cor do painel e, por fora, um contorno de 2 px na cor do texto, preto no tema claro. Numa barra com erro, a faixa vermelha do topo continua visível. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |
| Animações que não apareciam | **Causa:** o jogo obedecia ao aviso de "reduzir movimento" que o sistema manda aos sites. Esse aviso é ligado quando os **efeitos de animação** do Windows (Configurações › Acessibilidade › Efeitos visuais) ou o **Reduzir movimento** do macOS estão ativos. Com ele, o jogo desligava de uma vez o fundo, as trocas de tela, de texto e de tema, a constelação da ajuda e a explosão. O celular não mandava o aviso, por isso lá tudo funcionava. **Correção:** novo ajuste **Configurações → Animações**, com **Ligado** (padrão), **Seguir o sistema** e **Desligado**. As regras de CSS que dependiam do aviso do sistema passaram a depender de uma classe na raiz da página, ligada só quando o jogador escolhe desligar as animações. | [Configurações](modulos/configuracoes.md), [Interface · Percursos com animação](modulos/interface.md#percursos-com-animação), [Arte · Tipografia e movimento](arte/README.md#movimento-entre-as-telas) e [tutorial da animação](tutorial-animacao-transicao.md) |

#### O que não pertence a nenhum módulo

- **Separar as versões para computador e celular.** A pergunta foi respondida na conversa principal do projeto, e não neste pedido. O jogo continua num único arquivo, que se adapta ao aparelho.
- **Por que as animações não apareciam.** A explicação em linguagem simples, dada na conversa, está na tabela acima.
- **Branch.** O trabalho foi feito no branch `claude/quirky-allen-mxm14t`, como pedido. Um branch temporário com o mesmo commit, `claude/project-thread-nkhtgi`, ficou no GitHub porque a exclusão foi recusada; pode ser apagado.
- **Publicação.** A página privada do jogo foi atualizada no mesmo endereço.

#### Verificação

- **Causa confirmada.** Num navegador de computador simulando o movimento reduzido do sistema, a versão 3.5 ficou sem as animações do fundo; a 3.6, com **Animações** em **Ligado**, manteve as 39 animações do fundo. Com **Seguir o sistema**, a classe que desliga as animações foi aplicada; sem o aviso do sistema, não.
- **Capturas de tela.** Feitas em 1366 × 820, com o movimento reduzido simulado: o menu com o fundo animado, a explosão no meio, a borda na barra sob o cursor e o novo ajuste nas Configurações.
- **Erros.** Nenhum erro no console.

### Pedido 8 · Pausa, Espaço, campo de resposta e bônus do acerto

**Versão do jogo:** [3.7](#novidades-da-versão-37).

> Modificações para a versão de desktop:
>
> No desktop, o campo "digite aqui" (dentro de onde se dever colocar a resposta) está descentralizado (conforme print em anexo), por favor, centralize-o
>
> Coloque para que o botão espaço, na versão de desktop, pause o jogo, ao invés do esc
>
> Modificações para ambas versões:
>
> Ao apertar o botão de pausar a partida está indo de volta para o menu do jogo, ele deve apenas pausa o timer
>
> Se a pessoa pausar a partida, o timer para, se ela digitar novamente ou clicar dentro do campo para digitar, a partida deve recomeçar
>
> A partida em pausa deve causar uma transparência nos elementos que apresentam as operações na tela,  sinalizando que a partida está pausada.
>
> Ao retornar esse efeito deve desaparecer. (sugira efeitos que indiquem que a partida foi retomada)
>
> O efeito que mostra os valores do bônus e tempo de resposta após a resposta correta estão surgindo no meio das operações da vez atual, eles não devem ficar por baixo do texto ou sobrepor o texto da operação atual.
>
> Coloque num lugar diferente (me mostre opções para que eu possa escolher a melhor)

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.7. As opções pedidas ficaram em teste nas Configurações até a escolha do pedido 9.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Centralizar o campo | O campo passou para o centro do painel, embaixo da conta, com **Conferir resposta** ao lado. Esta solução foi desfeita no pedido 9. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |
| Espaço pausa no computador | **Espaço** pausa e retoma; **Esc** só fecha janelas. As dicas da partida e da ajuda passaram a mostrar **Espaço**. | [Partida · Digitação e conferência](modulos/partida.md#digitação-e-conferência) |
| Pausa só congela o timer | O botão ⏸ deixou de levar ao menu. Ele congela os dois relógios e vira ▶. | [Partida · Pausa e retomada](modulos/partida.md#pausa-e-retomada) |
| Retomar digitando ou clicando no campo | Digitar, clicar ou tocar no campo, apertar **Espaço** ou tocar em ▶ retoma a partida; o número digitado entra no campo. | [Partida · Pausa e retomada](modulos/partida.md#pausa-e-retomada) |
| Transparência na pausa | A conta, o campo e o teclado na tela ficam transparentes, e um aviso **Pausado** aparece acima da conta. | [Arte · Sinais durante a partida](arte/README.md#sinais-durante-a-partida) |
| Efeitos de retomada (opções) | Três opções para escolher em **Configurações → Efeito ao retomar**: **Foco** (a conta sai de um desfoque e cresce até o tamanho normal), **Pulso** (um anel na cor da operação se expande em volta do painel) e **Valendo!** (um selo aparece e some). | Substituídas no pedido 9 |
| Bônus fora da conta (opções) | Três posições em **Configurações → Bônus do acerto**: **Nos pontos** (acima do contador de pontos), **Ao lado** (à direita da conta) e **Embaixo** (um selo abaixo do campo). | Escolha registrada no pedido 9 |

#### O que não pertence a nenhum módulo

- **Medida do "digite aqui".** Na captura enviada, o texto estava centralizado na horizontal, mas um pouco abaixo do meio da caixa, e o cursor piscava no meio dele. A primeira leitura do pedido foi que o campo inteiro estava fora do centro da conta.
- **Prévias no chat.** Capturas do computador mostraram o campo, a pausa, as três posições do bônus e o selo **Valendo!**, e uma do celular mostrou a pausa.

#### Verificação

- **Pausa.** Em computador e celular, o tempo da questão ficou parado durante a pausa e voltou a correr ao digitar. O número digitado entrou no campo.
- **Centralização.** Os centros do painel, da conta e do campo coincidiram em 1366 px e em 390 px.
- **Erros.** Nenhum erro no console.

### Pedido 9 · Escolhas da pausa e do bônus

**Versão do jogo:** [3.7.1](#novidades-da-versão-37).

> Centralização:
>
> * Não gostei da centralização da caixa de resposta, volte a como estava antes
> * Centralize apenas o texto (digite aqui) dentro da caixa de resposta com a própria caixa em que o texto está
>
> Modelos do bônus do acerto:
>
> * Gostei do modelo de bônus acima do indicador de pontos
>
> Efeito da pausa:
>
> * Gostei da caixinha de aviso acima da operação e do efeito de transparência
>
> Efeito de retomar:
>
> * Tem um lugar que se eu clicar fora dele, o botão de pausar (espaço), não permite que eu retome a partida. (print da área falada em anexo)
> * o efeito atual está fazendo um movimento de crescer rapidamente até o tamanho atual, não é necessário.
> * apenas volte à transparência que estava quando a partida está em vigor

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.7.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Caixa de resposta como antes | O campo voltou a ficar ao lado de **Conferir resposta**, com os dois centralizados juntos. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |
| Centralizar só o texto **digite aqui** | Vazio, o campo usa o tamanho de letra do texto **digite aqui**, que fica no centro exato da caixa, também na vertical. O cursor só aparece ao digitar, para não cortar o texto ao meio. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |
| Bônus acima do indicador de pontos | Ficou só esta posição. No celular, aparecem só os pontos, dentro do contador. As opções **Ao lado** e **Embaixo** foram retiradas. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida), [Pontuação · Onde os pontos aparecem](modulos/pontuacao.md#onde-os-pontos-aparecem) e [Arte · Sinais durante a partida](arte/README.md#sinais-durante-a-partida) |
| Aviso e transparência da pausa | Mantidos como na versão 3.7. | [Partida · Pausa e retomada](modulos/partida.md#pausa-e-retomada) |
| Espaço não retomava depois de clicar fora | Ao clicar no fundo, a própria área do jogo recebia o foco e o **Espaço** só era aceito com o foco no campo ou na página. Agora ele vale com o foco em qualquer lugar, menos em outros botões e campos. A borda azul que aparecia em volta da área do jogo foi retirada. | [Partida · Pausa e retomada](modulos/partida.md#pausa-e-retomada) |
| Retomar sem movimento | Os três efeitos de retomada e o ajuste **Efeito ao retomar** foram retirados. A conta só volta da transparência, em 0,25 s. | [Arte · Sinais durante a partida](arte/README.md#sinais-durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Preferências de teste.** Os ajustes **Efeito ao retomar** e **Bônus do acerto** saíram das Configurações. Quem já os tinha guardado os perde ao abrir o jogo, sem efeito no restante.

#### Verificação

- **Espaço depois de clicar fora.** Clique no fundo, **Espaço** pausou, **Espaço** retomou; clique no fundo, **Espaço** pausou e digitar `3` retomou com `3` no campo; clique em ⏸ e **Espaço** retomou.
- **Texto centralizado.** Em 1366 px, o centro do texto **digite aqui** coincidiu com o centro da caixa nas duas direções.
- **Erros.** Nenhum erro no console.

### Pedido 10 · Registrar os pedidos nos módulos

**Versão do jogo:** não mudou.

> Cara, você se esqueceu ou não viu que no outro chat eu pedi para que todo novo pedido fosse inserir.
>
> Está numa das mensagens que mandei na seção que não está aqui nesse projeto, infelizmente não consegui colocar a seção aqui nesse projeto.
>
> Aqui está o que pedi lá, siga a estrutura do arquivo que você tinha criado lá:
>
> Já que houveram novas adições aos conteúdos do jogo, adeque os arquivos dos módulos que descrevem as áreas que tiveram novas adições para que eles reflitam as modificações.
>
> Acrescente os pedidos feitos aqui dentro das áreas corretas dos módulos de acordo com a área que você detectar que o pedido pertence. O que não pertencer a nenhum modo, acrescente um documento dentro de arquivos-ia que registre os prompts feitos aqui.
>
> Escreva nesse documento o que eu pedi e as atitudes que você realizou.
>
> Aqui foi uma das coisas que você respondeu:
>
> * Os sete módulos e a seção de arte: receberam parágrafos "Na edição Pro" com tudo o que a edição Pro trouxe, incluindo os novos modos, o fantasma e o backup. Cada ajuste deste pedido foi para o módulo da sua área.
> * Registro em `arquivos-ia`: o documento arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md traz os dois pedidos que você fez nesta conversa, palavra por palavra. Para cada pedido, ele diz o que foi feito e em qual módulo ficou registrado, e separa o que não pertence a nenhum módulo.
>
> Preciso que você me diga se você quer que eu peça as regras que a ia que memorizou algumas regras que pedi na memória dela faça um resumo para você.
>
> Faça uma orientação em texto para eu colocar para você no menu de contexto, ela deve refletir a regras e práticas que estamos fazendo aqui, para que você siga-as.
>
> Faça as atualizações que pedi nos documentos que você deixou de atualizar.

#### O que foi feito

- **Módulos.** Os pedidos 7 a 9 foram registrados em [Configurações](modulos/configuracoes.md), [Partida](modulos/partida.md), [Interface](modulos/interface.md), [Pontuação](modulos/pontuacao.md) e na [seção de arte](arte/README.md), cada um na área a que pertence, com novos itens em **Como verificar**.
- **Notas e tutorial.** As [notas da edição Pro](#parte-1--novidades-por-versão) ganharam as seções das versões 3.6 e 3.7. O [tutorial da animação](tutorial-animacao-transicao.md) explica o novo ajuste **Animações**. O `README.md` passou a citar a versão 3.7.1.
- **Este documento.** Os pedidos 7 a 10 foram acrescentados aqui, palavra por palavra, na mesma estrutura dos anteriores, em vez de criar um documento novo, porque continuam a mesma série de trabalho na edição Pro.
- **Resumo das regras da outra conversa.** Foi pedido ao jogador que trouxesse o resumo das regras memorizadas na outra conversa, para conferir se alguma ainda não está sendo seguida.
- **Orientação para as instruções do projeto.** Foi entregue na conversa um texto com as regras e práticas deste projeto, para ser colado nas instruções. As mesmas regras foram guardadas na memória do projeto.

### Pedido 11 · Co-autoria no histórico e junção ao main

**Versão do jogo:** não mudou.

> Ok, vamos colacor o documento da regras no repositorio que você achar melhor quando o documento estiver revisado e pronto.
>
> Quero que você reescreva o historico da branch mantendo as coisas como estão.
>
> Pode acrescentar a regra da versão estável, inclusive, já pode fazer a junção da versão atual com a main. (rebase é melhor né ?)
>
> Preciso de exemplos das vantagens das outras regras que você sugeriu.
>
> Preciso entender melhor como funciona essa sugestão aqui: "Usar um pedido por mensagem sempre que possível, para cada um virar um registro e um commit separados."

| Pedido | O que foi feito | Onde está registrado |
|---|---|---|
| Documento de regras no repositório quando estiver revisado | Ainda não foi enviado. O documento espera a revisão do jogador. | Arquivo de regras do projeto (fora do repositório) |
| Reescrever o histórico do branch mantendo as coisas como estão | Os sete commits que tinham o Claude como autor passaram a ter o jogador como autor. A linha de co-autoria do Claude e a linha da sessão continuaram em todos. Datas, mensagens e arquivos ficaram iguais. | Histórico do branch `claude/quirky-allen-mxm14t` |
| Regra da versão estável | Entrou no documento de regras: versão estável e aprovada é juntada ao `main` por pull request. | Arquivo de regras do projeto (fora do repositório) |
| Juntar a versão atual ao `main` (rebase?) | A versão 3.7.1 foi juntada ao `main` pelo pull request 6, com merge normal, e não com rebase. | Este documento |
| Exemplos das vantagens das regras sugeridas e explicação de "um pedido por mensagem" | Respondido na conversa. | Conversa do projeto |

#### O que não pertence a nenhum módulo

- **Histórico reescrito.** Os códigos de todos os commits do branch mudaram, porque o código de um commit depende do autor e do commit anterior. O conteúdo de cada commit foi comparado com o antigo, um a um, e é idêntico. Links antigos para commits, como os citados nas conversas, deixam de funcionar. O único código citado nos documentos atuais, no [tutorial da animação](tutorial-animacao-transicao.md), foi trocado pelo novo. Registros antigos em `arquivos-ia/relatorios` não foram alterados.
- **Cópia de segurança.** O histórico antigo foi guardado num arquivo de backup do Git (`historico-antes-coautoria.bundle`) nos arquivos do projeto, fora do repositório.
- **Por que merge e não rebase.** O merge junta o branch ao `main` sem mudar nenhum commit e deixa registrado o momento da junção, que pode ser desfeito com um único passo. O rebase reescreveria os commits de novo, e o ganho de um histórico em linha reta não compensa aqui.

#### Verificação

- `git diff` entre o histórico antigo e o novo: vazio. A árvore de arquivos de cada um dos dez commits é igual à do commit antigo correspondente.
- Os dez commits do branch têm `helvecior` como autor e as linhas `Co-Authored-By` do Claude e `Claude-Session`.
- Depois da junção, o `main` contém o último commit do branch.

### Pedido 12 · Gráfico do resumo, tabela e tema escuro

**Versão do jogo:** [3.8](#novidades-da-versão-38).

> Gostaria de corrigir um detalhe:
>
> 1. no gráfico do fim da partida:
>    1. Quando os números do valor de tempo-resposta se alinham com a linha da média, está embolando o texto com a linha. por favor faça uma solução para isso.
>    2. No gráfico do resultado, os números das colunas que ficam nos cantos não estão alinhados com sua colunas.
>    3. Coloque o texto e a estrela em ouro com o fundo brilhando um pouco do melhor resultado da partida
>    4. quando a pessoa clicar dentro da coluna do resultado, ao clicar fora ela deve conseguir sair da amostra do resultado e voltar para o texto que explica a estrela e que se pode consultar as questões de cada operação.
>
> 2. Faça um tabela bonita para os resultados da partida, ela está muito simples.
> 3. O tema escuro está muito escuro, pouco contraste entre o fundo e os componente (caixas) que tem informações.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.8.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tempo embolando com a linha da média | Cada tempo em cima das barras ganhou um fundo arredondado da cor do painel, acima da linha; a linha passa por trás do número. | [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |
| Tempos das pontas desalinhados | Os tempos da primeira e da última barra eram encostados nas bordas do gráfico, para não sair dele. Agora ficam centralizados sobre a barra, como os demais. | [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |
| Melhor resultado em ouro | A estrela e o tempo da resposta mais rápida ficam em ouro (`#FFCF4D` no escuro, `#A26C00` no claro), num selo com fundo dourado claro e um brilho que pulsa devagar. Na tabela, a mesma questão tem o número em ouro com ★ e a linha levemente dourada. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Paleta](arte/README.md#paleta) |
| Sair da barra selecionada | Clicar ou tocar em qualquer lugar fora das barras desfaz a seleção, e o texto abaixo do gráfico volta a explicar a estrela e o toque nas barras. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |
| Tabela mais bonita | Número da questão num selo da cor da operação, sinal da conta colorido, resultado em negrito, traço cinza quando não há erro e selo vermelho quando há, medidor da velocidade ao lado do bônus, linhas alternadas, cabeçalho com fundo próprio e total numa faixa separada. | [Arte · Tabela do resumo](arte/README.md#tabela-do-resumo) |
| Tema escuro com pouco contraste | Os painéis passaram de `#131821` para `#1A212C`, os campos e botões também clarearam, os contornos ficaram mais visíveis e cada painel ganhou um fio de luz na borda de cima. O fundo continua `#0B0D12`. | [Arte · Paleta](arte/README.md#paleta) |

#### O que não pertence a nenhum módulo

- **Medidor do bônus no celular.** Em telas de até 480 px, o medidor some e as colunas ficam mais justas, para a tabela não alargar a tela, regra da versão 3.5.
- **Prévias no chat.** Capturas do gráfico e da tabela nos dois temas e do menu no tema escuro.

#### Verificação

- **Clique fora.** Tocar na barra 4 mostrou a questão; clicar fora do gráfico voltou ao texto explicativo e não deixou barra selecionada.
- **Largura.** Resumo com 30 questões de pior caso (`678 − (−12 345) = 13 023`, 59 s, 9 erros) em 320, 375 e 390 px, nas fontes Sistema e Humanista: a página e a tabela não ficaram mais largas que a tela.
- **Erros.** Nenhum erro no console.

### Pedido 13 · Um único arquivo de pedidos

**Versão do jogo:** não mudou.

> Você recomenda um único arquivo do prompt da versão pro ?
>
> Então aqueles outros arquivos de prompts são desnecessários ? Pode apagar os outros documentos dentro de prompts e os relatorios também já que encontramos um modelo que junta os prompts com os relatorios e fica em um lugar só.

O pedido veio depois de uma avaliação da organização do repositório, feita na conversa, que recomendou um único arquivo de pedidos com índice no topo.

#### O que foi feito

O jogo não mudou e continua na versão 3.8.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Um único arquivo de prompts da edição Pro? | Sim. Este documento passa a ser o único registro de pedidos do projeto. Ele ganhou um índice no topo, com o número, o assunto e a versão de cada pedido. | [Índice](#índice) |
| Apagar os outros documentos de `prompts` | Os três pedidos anteriores à edição Pro (pontuação, estatísticas e animação de abertura) foram copiados palavra por palavra para a seção de histórico. Depois, os três arquivos foram apagados. | [Histórico: antes da edição Pro](#parte-3--antes-da-edição-pro) |
| Apagar os `relatorios` | O que só existia nos dois relatórios foi levado para o histórico: os recursos descartados das estatísticas e os motivos, as decisões sobre a leitura dos números e as etapas e testes da transição dos menus. O que já estava nos módulos virou link. Depois, a pasta foi apagada. | [Histórico: antes da edição Pro](#parte-3--antes-da-edição-pro) |

#### O que não pertence a nenhum módulo

- **README.** O item "Consultar pedidos anteriores" agora diz que todos os pedidos estão neste documento.
- **Links corrigidos no texto copiado.** O relatório das estatísticas apontava para `estatisticas.md` na mesma pasta, e o da transição para `assets/arte/Previa-dos-menus.html`. No histórico, os links levam a `docs/modulos/estatisticas.md` e `assets/Previa-dos-menus.html`, onde os arquivos estão.
- **Regras do projeto.** A regra sobre a pasta `arquivos-ia/relatorios` no arquivo de regras ficou sem efeito. Ela será revista junto com as outras regras.

#### Verificação

- Nenhum arquivo do repositório aponta para os arquivos apagados (busca por `relatorio`, `criando-animacao`, `modificando-estatistica` e `remodelar-pontuacao`).
- Os links do índice e do histórico levam aos títulos certos deste documento e a arquivos que existem.

### Pedido 14 · Clique nas colunas do gráfico

**Versão do jogo:** [3.8.1](#novidades-da-versão-38).

> 1. Sobre o menu de conclusão da partida:
>    1. colocar para que ao clicar na coluna, ela alterne entre mostrar os dados da questão e mostrar a informação padrão.
>    2. a área clicável da coluna corresponde a sua área de existência.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.8.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Clicar alterna entre a questão e o texto padrão | Clicar numa coluna mostra a questão dela; clicar de novo na mesma coluna volta ao texto que explica a estrela e o toque. Pelo teclado, **Enter** faz o mesmo. O texto padrão passou a dizer **Toque numa barra para ver a questão e de novo para voltar**. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |
| Área clicável igual à coluna | Antes, cada coluna ocupava a altura toda do gráfico, e clicar no vão acima dela também a selecionava. Agora só a parte colorida responde ao clique, ao toque e ao cursor; o vão acima conta como fora do gráfico e desfaz a seleção. | [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |

#### O que não pertence a nenhum módulo

- **Arrastar com 20 ou 30 questões.** A seleção arrastando o dedo continua, mas agora precisa começar numa coluna. O clique que encerra um arrasto não desfaz a seleção feita arrastando.

#### Verificação

- **Cliques.** Clicar na coluna 9 mostrou a questão; clicar de novo voltou ao texto padrão; clicar no vão acima dela não selecionou nada; com uma coluna selecionada, clicar no vão acima de outra desfez a seleção.
- **Cursor.** A borda escura aparece com o cursor sobre a parte colorida e some no vão acima dela.
- **Arrasto e teclado.** Com 30 questões, arrastar da coluna 3 até a 11 selecionou a 11. **Enter** numa coluna mostrou a questão e um segundo **Enter** voltou ao texto padrão.
- **Erros.** Nenhum erro no console.

### Pedido 15 · Releases, padrão de commits e limpeza do repositório

**Versão do jogo:** não mudou.

> Sobre as dúvidas que você respondeu:
>
> Faça:
>
> * Criar uma release: eu não sabia que funcionava assim, eu deveria fazer uma release de quais versões ? Será que nós conseguimos fazer pelo menos 6 releases ? 3 da época que usei o chatgpt (a primeira, uma do meio e última do processo) e 3 duas (a primeira, uma do meio e última do processo)...
> * Quais são os documentos que estão repetindo as novidades ?
> * Eu aceito o esquema de padronização que você ofereceu (pode ajustar isso e fazer a partir de agora).
> * Limpar arquivos duplicados, nomes com espaço ou acento e um link quebrado no README.

O pedido responde à avaliação da organização do repositório feita na conversa.

#### O que foi feito

O jogo não mudou e continua na versão 3.8.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Releases | Foram escolhidas seis versões. Do protótipo feito com o ChatGPT: a primeira (`v1.0`, commit `5a43665`, 13/11), uma do meio (`v1.2`, `1d48c86`, 24/11, a versão feita para o iPhone, que passou a ser o `Codigo-do-jogo.html`) e a última (`v1.3`, `5a25747`, 30/11, com as estatísticas novas e a transição dos menus). Da edição Pro: a primeira (`v3.0`, `6e7957e`), uma do meio (`v3.5`, `0c7a76e`) e a última (`v3.8.1`, `db03afa`). O GitHub não deixa esta sessão criar releases, então os links prontos e os textos foram entregues na conversa para o jogador criar. | Na conversa |
| Documentos que repetem as novidades | Respondido na conversa: o `README.md`, `docs/edicao-pro.md`, este registro, os módulos e as mensagens de commit. | Na conversa |
| Padrão de commits | Adotado a partir deste pedido: `feat:` para novidade no jogo, `fix:` para correção, `docs:` para documentação e `chore:` para arrumação de arquivos, com a versão no fim quando ela muda, por exemplo `feat: pausa só congela o timer (v3.7)`. | Mensagem do commit deste pedido |
| Arquivos repetidos | Apagadas as cópias `assets/abertura.svg` e `assets/previa-nos-dois-temas.svg`. As versões usadas pelos documentos ficam em `assets/arte/`. | — |
| Nomes com espaço ou acento | `assets/referências/` virou `assets/referencias/`, `legacy-files/Código do jogo executavel.html` virou `legacy-files/codigo-do-jogo-executavel.html` e `legacy-files/Documento Piloto` virou `legacy-files/documento-piloto.md`. Nenhum documento apontava para esses caminhos. | — |
| Link quebrado no README | O item "Experimentar o jogo" apontava para `game_versions/Código do jogo executavel.html`, que não existe mais. Agora se chama "Experimentar o protótipo" e leva a `game_versions/Codigo-do-jogo.html`. | [README](../README.md#trabalhar-no-projeto) |

#### O que não pertence a nenhum módulo

- **Nomes das versões do protótipo.** O protótipo não tinha números de versão constantes: a primeira página se chamava "Teste 3.0" e as de 24 e 30 de novembro mostravam "v1.2 · dev" no rodapé. As releases usam `v1.0`, `v1.2` e `v1.3` para não se confundir com a edição Pro, que começa em 3.0.
- **Última versão como pré-lançamento.** A `v3.8.1` ainda não foi juntada ao `main`, por isso a sugestão é marcá-la como pré-lançamento até ser aprovada.
- **Caminho do jogo publicado.** `game_versions/Operacoes-Pro.html` não mudou, porque é o arquivo publicado no link do jogo.

#### Verificação

- Nenhum arquivo ou pasta do repositório tem espaço ou acento no nome.
- Todos os links dos documentos `.md` levam a arquivos que existem e a títulos que existem.

### Pedido 16 · Documento único de versões e pedidos e módulos com as regras atuais

**Versão do jogo:** não mudou.

> 1. Minha ideia:
> - Por exemplo, o arquivo edicao-pro, é um resumo e descritivo das novas features de cada versão nova.
> - O arquivo que está dentro de prompts (edicao-pro-pedidos-e-acoes.md) reúne os meus pedidos e suas respostas.
> - Cada um dos dois pode ser parte de um texto maior e dentro do documento é que se redireciona para as partes desejadas do texto.
> - O readme apenas direciona para o lugar com o registro das novas features e modificações
> - Pode haver um documento só que integre as informações dos dois...
>
> 2. As novidades nos módulos têm que ter pois os módulos são os lugares onde as regras e orientações para fazer o programa devem estar registradas. (inclusive, a versão pro é uma continuação da versão antiga, apesar de ser uma repaginação total do código). Nos módulos, a versão pro não é diferente da versão antiga, ela seguiu as mesmas regras e agora está expandindo o que um dia foi sua base. Não deve haver regras antigas que não estão sendo usadas por você para escrever/manter/corrigir o código.

#### O que foi feito

O jogo não mudou e continua na versão 3.8.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Juntar as novidades e os pedidos num documento só | `docs/edicao-pro.md` e `arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md` viraram este documento, em três partes: novidades por versão, pedidos e ações e o que veio antes da edição Pro. O índice no topo leva a cada versão e a cada pedido. Cada versão diz quais pedidos a geraram e cada pedido diz em que versão entrou. Os testes de cada versão, que ficavam numa lista separada, foram para dentro da versão. A pasta `arquivos-ia` ficou vazia e saiu. | [Índice](#índice) |
| README só direciona | O README não repete mais as novidades: diz como abrir o jogo e aponta para este documento. | [README](../README.md#trabalhar-no-projeto) |
| Módulos com as regras atuais | Os parágrafos "Na edição Pro" foram integrados ao texto principal de cada módulo, que agora descreve o jogo atual, sem separar versão antiga e nova. Cada regra foi conferida no código. As que o jogo não segue mais saíram, e as histórias de versões ("até a versão 3.5…") vieram para cá. | [Módulos](../README.md#onde-fazer-cada-alteração) |

#### O que saiu dos módulos

- **Configurações.** A escolha da série de desenhos dos menus, o código de movimento ORB1, a duração de 0,5 a 10 s com padrão de 3,2 s e a seção "Ajustes da versão de desenvolvedor" (parâmetros da prévia dos menus). O jogo atual só ajusta a duração, de 0,5 a 5 s, com padrão de 1 s.
- **Interface.** A transição com uma camada de símbolos que cobre a tela, as séries de ilustrações ao lado do título e as listas suspensas que precisavam fechar ao toque. O jogo atual usa esmaecer, não tem essas ilustrações e escolhe a dificuldade com botões.
- **Arte.** As ilustrações dos menus (seis desenhos em três séries), o movimento da camada que cobre a tela aos 42% do tempo, a prévia interativa dos menus, a imagem da pré-visualização do protótipo, a paleta do protótipo (grafite, azul profundo, azul, menta, verde, vermelho e branco suave como cores gerais) e as fontes do protótipo (DM Sans, Source Sans 3 e Playfair Display). O menta continua só no botão **Conferir resposta**.
- **Partida.** A tecla **Escape** pausando e saindo da partida. No jogo atual, o **Escape** só fecha janelas.
- **Pontuação.** A seção "Partidas anteriores", sobre recalcular partidas salvas com a pontuação antiga. O jogo atual não lê o histórico do protótipo, então a regra não se aplica.
- **Geração de operações.** A seção "Em aberto": o zero já está proibido nas regras, e a exatidão da divisão Especial está resolvida com a conferência em milésimos.

#### O que entrou nos módulos

Regras que o código já seguia e que não estavam escritas: a chave única onde os dados ficam e o que acontece sem `localStorage` (Armazenamento); o sorteio do número de casas da divisão Especial e a conferência em milésimos (Geração); o aviso **Novo recorde de pontos!** (Pontuação); a posição dos botões do resumo, os relógios parando com janelas abertas e a seção "Largura das telas" (Interface e Partida).

#### O que não pertence a nenhum módulo

- **Arquivos sem uso.** Os desenhos de `assets/menus/`, `assets/Previa-dos-menus.html` e `assets/arte/previa-nos-dois-temas.svg` eram do protótipo e nenhum documento aponta mais para eles. Continuam no repositório até o jogador decidir.
- **Instruções do projeto.** O caminho do registro de pedidos mudou para `docs/versoes-e-pedidos.md`. As instruções do projeto e o arquivo de regras precisam citar o novo caminho.

#### Verificação

- Todos os links dos documentos `.md` levam a arquivos e títulos que existem.
- Nenhum módulo tem mais "Na edição Pro" nem "No protótipo".
- Cada regra que ficou nos módulos foi conferida no código de `game_versions/Operacoes-Pro.html`.

### Pedido 17 · Desenhos do protótipo no fundo animado

**Versão do jogo:** [3.9](#novidades-da-versão-39).

> 1. Sabe que eu gostaria que esses desenhos e animações fossem usados aparecendo no fundo da tela igual aos símbolos que já estão implementados ?...
>    1. Se você achar melhor, pode colocar eles na pasta de arte (se isso fizer sentido)
>
> 2. Nesse documento Versões e pedidos, tire os dois títulos 1 que estão dentro de alguns dos prompts que estão registrados, eles estão atrapalhando a ferramenta Outline.

O pedido responde à sugestão de apagar os desenhos sem uso do protótipo, feita no [Pedido 16](#pedido-16--documento-único-de-versões-e-pedidos-e-módulos-com-as-regras-atuais): o jogador preferiu reaproveitá-los.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.9.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Desenhos e animações no fundo, como os símbolos | Os seis desenhos do protótipo (círculo trigonométrico, órbitas, onda senoidal, parábola, Pitágoras e transferidor) foram redesenhados no código do jogo com um traço só, sem o fundo, as estrelas e a malha dos originais, e usam a cor e a força dos símbolos do fundo. Cada um ganhou um movimento lento: o raio gira no círculo, as órbitas giram, a onda desliza, o ponto percorre a parábola, os quadrados de Pitágoras se acendem e o transferidor balança. | [Arte · Desenhos no fundo](arte/README.md#desenhos-no-fundo) |
| Opções para testar | Em **Configurações → Desenhos no fundo**: **Misturados** (padrão), com os desenhos caindo entre os símbolos nas três profundidades; **Um por tela**, com um desenho grande no canto inferior esquerdo de cada tela; e **Desligados**. Depois da escolha do jogador, as opções não escolhidas saem. | [Configurações](modulos/configuracoes.md) e [Arte · Desenhos no fundo](arte/README.md#desenhos-no-fundo) |
| Desenhos na pasta de arte | `assets/menus/` virou `assets/arte/desenhos/`, ao lado da ilustração de abertura. Nenhum documento atual apontava para a pasta antiga, então não havia link a corrigir. | [Arte · Desenhos no fundo](arte/README.md#desenhos-no-fundo) |
| Títulos dentro dos pedidos citados | Os títulos `#` e `###` dentro das citações dos pedidos antigos de estatísticas e da animação de abertura viraram negrito, com as mesmas palavras (commit `edd2aec`). | [Parte 3](#parte-3--antes-da-edição-pro) |

#### O que não pertence a nenhum módulo

- **Prévia dos menus.** `assets/Previa-dos-menus.html` continua em `assets/`, junto da prévia das transições do fim da partida. Ela guarda a transição em espiral do protótipo e as cópias dos desenhos coloridos, e os relatos antigos apontam para ela.
- **Imagem da pré-visualização.** `assets/arte/previa-nos-dois-temas.svg` mostra a tela do protótipo e não é um desenho de fundo; continua sem uso no jogo.

#### Verificação

- **Telas.** Menu, partida, resumo, estatísticas e configurações, no computador e no celular, nos dois temas, com **Misturados** e **Um por tela**. Os desenhos ficam atrás dos painéis e não disputam a leitura.
- **Opções.** A troca em **Configurações** muda o fundo na hora e fica guardada ao reabrir. Em **Um por tela**, cada tela troca o desenho, e o menu alterna entre órbitas e Pitágoras.
- **Animações desligadas.** Com **Animações → Desligado**, os desenhos aparecem parados.
- **Erros.** Nenhum erro no console.

### Pedido 18 · Escolha dos desenhos misturados

**Versão do jogo:** [3.9.1](#novidades-da-versão-39).

> Prefiro quando estão misturados.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.9.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Desenhos misturados aos símbolos | Os desenhos ficam sempre misturados aos símbolos que caem. As opções **Um por tela** e **Desligados** e o quadro **Desenhos no fundo** saíram das configurações. A preferência guardada na 3.9 é apagada ao abrir o jogo. Os desenhos continuam seguindo a opção **Animações**: com ela desligada, ficam parados. | [Arte · Desenhos no fundo](arte/README.md#desenhos-no-fundo) e [Configurações](modulos/configuracoes.md) |

#### Verificação

- **Fundo.** Seis desenhos caem entre os símbolos em todas as telas, inclusive para quem tinha escolhido **Um por tela** na 3.9.
- **Configurações.** O quadro **Desenhos no fundo** não aparece mais.
- **Erros.** Nenhum erro no console.

### Pedido 19 · Revisão das regras de trabalho

**Versão do jogo:** não mudou (só documentos).

O pedido veio em várias mensagens, de 10 a 11 de dezembro de 2026. Três práticas sugeridas foram discutidas antes em conversas separadas, e as escolhas foram feitas em cartões de decisão.

> Vamos falar agora sobre as regras que estão no arquivo CLAUDE.md.
>
> Primeiramente vamos mudar as intruções do projeto para aquela sugestão antiga sua, algo parecido com: "consulte as regras no arquivo CLAUDE.md."
>
> 1. Agora, vamos falar sobre as regras antigas e as atuais;
>    1. Vamos procurar regras para adicionar que contribuirão com o projeto e que se baseiem em práticas que profissionais fazem, elencando  e entendendo suas as suas vantagens;
> 2. Vamos ajustar as regras depois que chegarmos a um conjunto de novas regras (se tiverem)
> 3. Faremos uma junção das regras antigas e novas, colocando as informações mais atualizadas e resolvendo conflitos caso existam
> 4. Atualizaremos as regras e postaremos no github (precisamos discutir o lugar apropriado para o documento de regras).

Resposta às sugestões (o texto entre parênteses é do usuário; o resto é a lista de sugestões do Claude):

> Legenda:
>
> * O que eu não colocar estará recusado.
> * O que eu colocar o número concordo sem modificações
> * O que eu colocar o número com texto concordo com o acréscimos das modificações:
>
> A. Regras do CLAUDE.md que estão desatualizadas
>
> 1.
> 2.
> 3.
> 4.
> 5. Duas contradições:
> • Uma regra diz "o Claude não envia este arquivo ao repositório", mas você quer o arquivo no GitHub. (se esse arquivo for a arquivo da regra, então coloque).
> • Outra diz "nenhum nome de modelo nos commits", mas a linha de co-autoria exigida traz o nome. (não de que modelo você está falando) (não entendi muito bem o que você quis dizer e onde está essa informação)
> 6. Faltam as decisões das versões 3.8 a 3.9.1 e as releases. (já não foi realizada a decisão do estilo dos desenhos do fundo e realizado o commit ?)
>
> B. Práticas profissionais que eu sugiro acrescentar
>
> 1. Uma fonte para cada assunto. O CLAUDE.md fica só com o processo: como pedir, documentar, versionar e entregar. As decisões de design (seção 8, hoje com cerca de 40 linhas) saem dele, porque já estão nos módulos.
> Vantagem: nunca há duas versões da mesma regra. (NÃO SEI COMO FUNCIONARIA, CRIE UMA THREAD PARA DISCUSSÃO DESSA FEATURE ANTES DE IMPLANTARMOS)
> 2. Checklist de "pronto" antes de cada entrega. Testes passando, módulos e `versoes-e-pedidos` atualizados, links conferidos, versão aumentada, jogo republicado e capturas. (NÃO SEI COMO FUNCIONARIA, CRIE UMA THREAD PARA DISCUSSÃO DESSA FEATURE ANTES DE IMPLANTARMOS)
> Vantagem: nada é esquecido. Os profissionais chamam isso de "Definition of Done".
> 3. Testes automáticos guardados no repositório. Hoje eu crio os testes em cada thread e eles se perdem.
> Vantagem: os mesmos testes rodam sempre, e você vê se algo antigo quebrou.(ÓTIMO)
> 4. Pendências como Issues no GitHub. Por exemplo: o teste no celular de verdade, ideias e bugs.
> Vantagem: nada se perde no chat, e cada pendência tem uma página própria. (NÃO SEI COMO FUNCIONARIA, CRIE UMA THREAD PARA DISCUSSÃO DESSA FEATURE ANTES DE IMPLANTARMOS)
> 5. Ciclo da versão aprovada. O `main` só recebe versões que você aprovou, por um PR. Em seguida, você publica a release. (SIM)
> Vantagem: o `main` sempre tem um jogo que funciona, e qualquer versão se baixa com um clique.
> 6. Um branch por versão (ex.: `versao/3.9`). Você ainda não confirmou. Vantagem: o trabalho de cada versão fica separado. Desvantagem: dá mais passos para você. Também pode ser que o ambiente do Claude não deixe enviar para nomes novos, e eu precisaria testar antes. Para um projeto de uma pessoa só, eu ficaria com um branch de trabalho e o `main` estável. (PREFIRO SEGUIR COM O ESQUEMA ATUAL, usando a branch main para guardar a versão estável e uma versão de desenvolvimento que muda constantemente mas faz o PR quando está pronta). (o que você acha?)
>
> C. Onde guardar o arquivo: `CLAUDE.md` na raiz do repositório. O Claude Code lê esse arquivo sozinho em toda sessão, e ele fica versionado junto com o jogo. O README ganha um link para ele. (SIM)

Nas conversas de discussão:

> Quero adotar com os rótulos em inglês: o resto do texto em português. Os pedidos para resolver a issue vão ficar na descrição ou eu faço o pedido mais específico aqui no projeto ?

> A terceira resposta eu cliquei sem querer, como faço para mudar minha resposta ?

> Vamos adotar a primeira opção: "uma fonte para cada assunto".

> Adicione também que eu estou começando na programação, que pode usar um pouco de jargão da área. Quero aprender sobre a área.

Escolhas nos cartões de decisão: **Adotar** (uma fonte para cada assunto) e **CLAUDE.md e modelo de PR** (checklist de pronto).

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Instruções do projeto | Agora só mandam responder em português simples e consultar o `CLAUDE.md`. | Configurações do projeto |
| A1 a A4 · Regras desatualizadas | O arquivo passou a apontar só para `docs/versoes-e-pedidos.md`, a dizer que os módulos têm só as regras atuais, a pedir um commit por item no padrão `feat:/fix:/docs:/chore:` e a explicar qual número da versão sobe. | [CLAUDE.md](../CLAUDE.md), seções 1 a 4 |
| A5 · Contradições | O arquivo agora fica no repositório. A regra do nome de modelo ficou assim: nenhum nome de modelo de IA no código nem nos documentos; a única exceção é a linha de co-autoria dos commits, que o ambiente exige para o Claude aparecer como co-autor. | [CLAUDE.md](../CLAUDE.md), seções 0 e 3 |
| A6 · Decisões das versões 3.8 a 3.9.1 | Já estavam nos módulos e no commit. Com a escolha B1, decisões de design não ficam mais no arquivo de regras. As releases entraram na seção 4. | [CLAUDE.md](../CLAUDE.md), seção 4 |
| B1 · Uma fonte para cada assunto | O `CLAUDE.md` trata só do processo. A antiga seção de decisões de design saiu; cada decisão foi conferida nos módulos, e a única que faltava (jogo num arquivo único, com código próprio, sem reaproveitar o protótipo) foi para o módulo de interface no commit `7abedb2`. No lugar entrou a regra de ler o módulo da área antes de mudar o jogo. Números que mudam sempre (versão atual, último pedido) saíram. | [CLAUDE.md](../CLAUDE.md), seções 0 e 11, e [Interface](modulos/interface.md) |
| B2 · Checklist de pronto | Lista de nove itens que o Claude mostra preenchida no fim de cada entrega, e o modelo de pull request com a mesma lista e mais "o usuário aprovou esta versão" e "release criada pelo usuário no site". | [CLAUDE.md](../CLAUDE.md), seção 8, e `.github/pull_request_template.md` |
| B3 · Testes automáticos | Os testes passam a ficar guardados no repositório. A pasta de testes ainda não existe: é o próximo trabalho de testes. | [CLAUDE.md](../CLAUDE.md), seção 6 |
| B4 · Pendências como Issues | Pendências, ideias e bugs viram Issues em português, com rótulos em inglês (`bug`, `enhancement`, `documentation`, `device-test`, `waiting-for-owner`). O usuário pede a solução no chat, como "resolva a #7". A primeira é a [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7), teste em aparelho de verdade. | [CLAUDE.md](../CLAUDE.md), seção 9 |
| B5 · Ciclo da versão aprovada | O `main` só recebe versões aprovadas, por pull request, e cada uma ganha uma release publicada pelo usuário. | [CLAUDE.md](../CLAUDE.md), seções 3 e 4 |
| B6 · Branches | Recusado o branch por versão. Fica o esquema atual: `main` estável e um branch de desenvolvimento que vira pull request quando a versão está pronta. | [CLAUDE.md](../CLAUDE.md), seção 3 |
| Jargão da área | O usuário está começando na programação e quer aprender. As respostas e os documentos podem usar termos da área, explicados em poucas palavras na primeira vez, com exemplo do projeto. A regra antiga "sem jargão: o usuário não é programador" saiu. | [CLAUDE.md](../CLAUDE.md), seções 2 e 10 |
| C · Lugar do arquivo | `CLAUDE.md` na raiz do repositório, com link no README. | [README](../README.md#trabalhar-no-projeto) |

#### O que não pertence a nenhum módulo

Todo este pedido trata do processo de trabalho, e por isso está no `CLAUDE.md`, e não nos módulos. A versão anterior das regras ficou fora do repositório, guardada só nos arquivos do projeto.

#### Verificação

- **Arquivo de regras.** `CLAUDE.md` na raiz, sem referências a `docs/edicao-pro.md` nem a `arquivos-ia/`, e sem a versão atual nem o último pedido escritos.
- **Links.** Todos os links e âncoras dos documentos alterados conferidos.
- **Issues.** Os cinco rótulos existem no repositório, e a Issue #7 está aberta com `device-test` e `waiting-for-owner`.

### Pedido 20 · Um branch por versão em andamento e branches de organização

**Versão do jogo:** não mudou (só documentos).

> Não é necessário uma branch para cada versão. No entanto, acredito que faria sentido haver uma mudança no nome da branch quando a versão muda, não é mesmo ?
>
> Outra coisa, você acha que a criação das regras, templates para PR e outras coisas que tem a ver com a organização não mereciam uma branch só para isso ?

O Claude propôs: juntar a versão ao `main` por pull request, apagar o branch antigo e criar um novo a partir do `main` com o nome da próxima versão, como `versao/3.10`; e usar branches curtos de organização, como `chore/regras-e-modelos`, a partir do próximo assunto desse tipo, porque as regras desta vez já estavam junto com a 3.9.1. Ele perguntou se podia registrar as regras e abrir o pull request da 3.9.1. Resposta:

> Sim.

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Nome do branch acompanha a versão | Um único branch de trabalho, com o nome da próxima versão. Depois do merge no `main`, o branch antigo é apagado e um novo nasce do `main` com o nome da versão seguinte. O próximo é `versao/3.10`. | [CLAUDE.md](../CLAUDE.md), seção 3 |
| Branch próprio para organização | Regras, modelos e arrumação de arquivos vão num branch curto com prefixo `chore/` e num pull request separado, a partir do próximo assunto de organização. | [CLAUDE.md](../CLAUDE.md), seção 3, e o [modelo de pull request](../.github/pull_request_template.md) |
| Links que usam o nome do branch | Nenhum link dos documentos aponta para o branch de trabalho. O nome `claude/quirky-allen-mxm14t` só aparece em registros antigos deste histórico, que ficam como estão. Daqui em diante, os links apontam para o `main`. | [CLAUDE.md](../CLAUDE.md), seção 3 |
| Pull request da 3.9.1 | Aberto do branch `claude/quirky-allen-mxm14t` para o `main`, com o modelo de pull request preenchido. O merge fica com o usuário. | Pull request no GitHub |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de trabalho e está no `CLAUDE.md`.

#### Verificação

- **Regras.** A seção 3 do `CLAUDE.md` não cita mais um nome fixo de branch de trabalho.
- **Links.** Nenhum documento tem link para `claude/quirky-allen-mxm14t`; todos os links e âncoras conferidos.

### Pedido 21 · Miniatura para compartilhar o jogo

**Versão do jogo:** não mudou. Nada muda dentro do jogo: só a imagem que aparece quando o link é compartilhado.

> Vamos criar uma thumbnail melhor para o artefato, pois estou compartilhando ele com meus primos para eles verem. Vamos abrir uma thread para isso.

Interpretação: "thumbnail" é a miniatura que aparece na prévia do link quando ele é compartilhado e na galeria de artifacts. Até aqui não havia miniatura, e a prévia era uma captura automática da primeira tela. Como é uma escolha visual, o Claude fez três opções. A regra de pôr opções em Configurações não se aplica, porque a miniatura não aparece dentro do jogo: as opções foram mostradas no chat, e a recomendada (A) foi publicada enquanto o usuário escolhia. Resposta: **A · Pôster escuro**.

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Miniatura melhor para o link | Imagem de 1200 × 630 px em `game_versions/miniatura.png`, ligada ao jogo por `<link rel="artifact-thumbnail">` e publicada no artifact ao lado do `index.html`. | [Arte → Miniatura de compartilhamento](arte/README.md#miniatura-de-compartilhamento) |
| Opções para escolher | A · pôster escuro (título do menu e a conta 7 × 8 = ?), B · teclas claras (as quatro operações como teclas coloridas e "quem faz mais pontos?") e C · tela do jogo (capturas reais do menu e da partida). O usuário escolheu a A num cartão de decisão; B e C foram apagadas. A página que gera a imagem ficou em `assets/miniaturas/`. | [Arte → Miniatura de compartilhamento](arte/README.md#miniatura-de-compartilhamento) |

#### O que não pertence a nenhum módulo

A publicação de um segundo arquivo no artifact ficou anotada no [CLAUDE.md](../CLAUDE.md), seção 5.

#### Verificação

- **Imagens.** As três opções foram geradas com 1200 × 630 px e conferidas a olho: textos em português, sem sobreposição nem cortes. A opção A tem 305 KB, abaixo do limite de 1 MB.
- **Publicação.** O artifact passou a ter dois arquivos, `index.html` e `miniatura.png`. A linha da miniatura está nos primeiros 8 KB do jogo.
- **Pendente.** Conferir a prévia num aplicativo de conversa de verdade. Alguns aplicativos guardam a prévia antiga de um link por um tempo.

### Pedido 22 · Apagar a versão de iPhone

**Versão do jogo:** não mudou (só arrumação de arquivos).

> dentro de game versions, tem o arquivos iphone version, que não faz sentido existir pois já temos uma versão que serve para todas as plataformas.

Interpretação: o arquivo é `game_versions/iphonepromptversion.htm`. Antes de apagar, o Claude abriu o arquivo: ele não é o jogo, e sim uma página do ChatGPT salva pelo navegador, só com a moldura do site ("Início", "Explorar", "Carregando perfil") e sem a conversa nem o código. A versão do jogo feita para o iPhone continua no histórico e virou o `Codigo-do-jogo.html` (veja a [linha do tempo do protótipo](#linha-do-tempo-do-protótipo)).

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Apagar a versão de iPhone | `game_versions/iphonepromptversion.htm` foi apagado. A pasta `game_versions/` ficou com o jogo (`Operacoes-Pro.html`), a miniatura e o protótipo para consulta (`Codigo-do-jogo.html`). O arquivo apagado continua no histórico do Git, no commit [`d83bc33`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/d83bc33), que o criou. | Este registro |
| Links para o arquivo | Nenhum link apontava para ele. O nome só aparece numa citação antiga, na [Parte 3](#animação-de-abertura-e-transição-dos-menus), que fica como está porque é o pedido copiado palavra por palavra. | — |

#### O que não pertence a nenhum módulo

Os módulos descrevem o jogo e não citavam o arquivo. A regra de manter uma versão única para todos os aparelhos já está no [CLAUDE.md](../CLAUDE.md), seção 6.

#### Verificação

- **Busca.** Nenhum arquivo do repositório tem link para `iphonepromptversion`.
- **Conteúdo.** O texto da página apagada foi extraído antes: só tinha os botões do site do ChatGPT.

### Pedido 23 · Onde estão as primeiras versões

**Versão do jogo:** não mudou (só documentos).

> a outra versão é uma versão antiga (feita pelo chat gpt), infelizmente, parece que ela não tem o histórico das primeiras versões do jogo (eu não sei onde es~tao ou qual arquivo tem essas informações ou versões.

Interpretação: "a outra versão" é o `game_versions/Codigo-do-jogo.html`, o protótipo feito com o ChatGPT. O pedido é saber onde estão as versões anteriores a ele e como abri-las. Elas nunca saíram do repositório: estão no histórico do Git. Parecem sumidas porque o arquivo do jogo trocou de nome e de pasta cinco vezes, e o histórico de um arquivo mostra só os commits com o nome atual. Por isso o histórico do `Codigo-do-jogo.html` começa em 24/11, e não em 13/11.

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Onde estão as primeiras versões | Nova linha do tempo do protótipo, de 13/11 a 30/11, com o commit de cada versão, o nome que o arquivo tinha e um link para abrir o arquivo como ele era naquele dia. | [Linha do tempo do protótipo](#linha-do-tempo-do-protótipo) |
| Como abrir uma versão antiga | Três jeitos: baixar o arquivo pelo link, baixar a release (quando o usuário criar as releases `v1.0`, `v1.2` e `v1.3`) ou usar o Git no computador. | [Como abrir uma versão antiga](#como-abrir-uma-versão-antiga) |
| Qual arquivo tem essas informações | Este documento, na Parte 3. O `README.md` passou a apontar para a linha do tempo. | [README](../README.md#trabalhar-no-projeto) |

#### O que não pertence a nenhum módulo

Todo o pedido trata do histórico do projeto, que fica neste documento.

#### Verificação

- **Arquivos.** As quatro versões de jogo da linha do tempo (`5a43665`, `75815f6`, `818bf7f` e `c8a2c6c`) foram tiradas do histórico e abertas no navegador: todas carregam o menu, sem erro no console.
- **Links.** Os links de commit e de arquivo da linha do tempo foram abertos e respondem.
- **Conversas com o ChatGPT.** Não estão no repositório. Só o documento piloto e os três pedidos abaixo foram guardados aqui.

### Pedido 24 · Jogo ocupando a tela inteira do celular

**Versão do jogo:** [3.10](#novidades-da-versão-310).

> Eu tenho um pedido a fazer, eu gostaria que o jogo no site ocupasse toda a tela do iphone (toda a tela de todo celular que puder) para ficar bonito.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.10.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Ocupar a tela do iPhone e dos outros celulares | Antes, a partida no celular terminava no meio da tela nos aparelhos altos (no Pixel 7 sobravam cerca de 200 px vazios embaixo) e passava um pouco da tela nos baixos, obrigando a rolar (no iPhone 13, 55 px a mais, por causa do espaço reservado embaixo para o rodapé). Agora a partida ocupa exatamente a altura visível: o painel da conta cresce, o teclado fica embaixo, acima da barra de gestos, e as teclas, o campo e a conta crescem com a altura. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |
| Esconder as barras do navegador | Uma página aberta no navegador não pode esconder as barras dele. O jogo agora traz o necessário para abrir em tela cheia quando adicionado à Tela de Início: marcações do iPhone com a barra de status transparente, o manifesto do Android em `game_versions/operacoes-pro.webmanifest` e ícones em `assets/pwa/`. | [Distribuição · Tela cheia no celular](distribuicao.md#tela-cheia-no-celular) |

#### O que não pertence a nenhum módulo

- **Interpretação.** "Toda a tela" foi lido como duas coisas: a partida preencher a altura da tela, sem sobra nem rolagem, e o jogo poder abrir sem as barras do navegador. A segunda depende de onde o jogo está publicado.
- **Link do Claude.** O jogo publicado no Claude abre dentro de uma página do Claude, que tem o próprio topo e não permite tela cheia. Para a tela cheia, o jogo precisa ser servido direto, por exemplo pelo GitHub Pages do repositório, que só o usuário pode ligar, em **Settings → Pages**.
- **Testes automáticos.** Criada a pasta `tests/`, pedida nas regras de trabalho, com o teste deste pedido e um `README.md` que explica como rodar.
- **Branch e pull request.** Trabalho feito no branch `versao/3.10`, a partir do branch da 3.9.1, porque o pull request da 3.9.1 (#8) ainda não tinha entrado no `main`. Como o usuário estava testando a 3.10 para aprovar a 3.9.1, ele escolheu juntar as duas num pull request só: a 3.10 foi levada ao branch do pull request #8, que passou a se chamar "Versão 3.10 e regras de trabalho". Um único merge leva as duas ao `main`.
- **Número do pedido.** Os pedidos 22 e 23 estão no branch `chore/versoes-antigas`, ainda não juntado; por isso este é o 24.

#### Verificação

- **Altura.** `tests/tela-cheia-celular.js`, na divisão Master: 10 de 10 passaram. Em todos, a página tem a altura da tela e o teclado termina 14 px acima da borda de baixo.
- **Largura.** A conta mais longa (`685 ÷ 137`) coube em 320 × 568 sem alargar a tela.
- **Regressão.** Pausa e retomada, bônus, cliques no gráfico, largura da tabela e a partida no computador continuam como antes.
- **Aparelho físico.** Pendente: a tela cheia pela Tela de Início só pode ser conferida num iPhone e num Android de verdade, com o jogo num endereço próprio. Registrado na Issue #7.

### Pedido 25 · Comentários prontos nas Issues de teste

**Versão do jogo:** não mudou (só documentos e modelos do GitHub).

> As issues de testes poderiam vir com comentários pré feitos para comentarios do teste do computador e do celular, com testes para o navegador brave (que eu uso).

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Comentários prontos do computador e do celular | As duas listas ficam num documento só. O Claude as copia como comentários logo depois de abrir cada Issue de teste e preenche "Novidades desta versão". O usuário marca as caixas e escreve os problemas no próprio comentário. | [Testes em aparelho de verdade](testes-em-aparelho.md) e [CLAUDE.md](../CLAUDE.md), seção 9 |
| Testes para o Brave | Cada lista começa pelo Brave: jogo abrindo com o Brave Shields ligado, dados guardados depois de fechar o navegador, backup no computador e barra de endereço que aparece e some no celular. O documento explica que o Brave do iPhone usa o motor do Safari. | [Testes em aparelho de verdade](testes-em-aparelho.md) |
| Modelo de Issue | Modelo **Teste em aparelho de verdade**, com os rótulos `device-test` e `waiting-for-owner`, a versão, o link do jogo e como usar os comentários. | `.github/ISSUE_TEMPLATE/teste-em-aparelho.md` |
| Issue #7 | A Issue passou a cobrir as versões 3.9.1 e 3.10.0, que vão juntas no pull request #8, e ganhou os dois comentários prontos. | [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7) |
| Lista de entrega | O item do teste em aparelho e o modelo de pull request citam os dois comentários. | [CLAUDE.md](../CLAUDE.md), seção 8, e `.github/pull_request_template.md` |

Trabalho feito no branch `chore/issues-de-teste`, com pull request separado, como manda a regra de organização do pedido 20.

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de teste. As regras do jogo que cada item confere continuam nos módulos.

#### Verificação

- **Modelo.** O GitHub mostra **Teste em aparelho de verdade** ao criar uma Issue nova.
- **Issue #7.** Os comentários **Teste no computador** e **Teste no celular** estão logo abaixo dos comentários anteriores, com as caixas desmarcadas.
- **Links.** Todos os links e âncoras dos documentos alterados conferidos.

### Pedido 26 · Esc volta ao menu inicial

**Versão do jogo:** [3.10.1](#novidades-da-versão-310).

Anotado pelo usuário na [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7), no comentário "Teste no computador (usando o github pages) (v.3.10.0)":

> - o esc não faz nada, ele deveria voltar para o menu inicial.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.10.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Esc voltar ao menu inicial | Antes, o **Esc** só fechava janelas. Agora, sem janela aberta, ele volta ao menu inicial do resumo, das estatísticas, das configurações e da partida. Na partida, faz o mesmo que a casinha do topo: pausa os relógios e a partida fica no cartão **Partida em andamento**, para **Continuar**. Com uma janela aberta, ele continua fechando só a janela. A ajuda (**Atalhos**) foi atualizada nos dois idiomas. | [Partida · Comandos](modulos/partida.md#digitação-e-conferência) |

#### O que não pertence a nenhum módulo

- **Interpretação.** "Voltar para o menu inicial" foi lido como valendo para todas as telas, e, na partida, como sair sem perder a partida, igual à casinha do topo. Assim um Esc sem querer não apaga a partida.
- **Onde foi feito.** Correção feita como commit novo no branch do pull request #8 (`claude/quirky-allen-mxm14t`), e o `versao/3.10` foi mantido igual a ele.
- **Número do pedido.** O pedido 25 está no branch `chore/issues-de-teste`; por isso este é o 26.

#### Verificação

- **Teste automático.** `tests/sem-rolagem-computador.js` confere o Esc na partida, no resumo e nas estatísticas em cinco tamanhos de janela, nos dois temas (veja o [Pedido 27](#pedido-27--telas-do-computador-sem-rolar-à-toa)).
- **Aparelho físico.** Pendente, no computador do usuário, pelo Brave. Registrado na Issue #7.

### Pedido 27 · Telas do computador sem rolar à toa

**Versão do jogo:** [3.10.1](#novidades-da-versão-310).

Anotado pelo usuário na [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7), no comentário "Teste no computador (usando o github pages) (v.3.10.0)":

> - a tela de conclusão da partida está com possibilidade de descer a tela sem precisar.
> - a tela de partida também pode rolar o mouse, não quero possa ser rolado o mouse e descer a tela

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Resumo sem descer a tela sem precisar | A página reservava 90 px vazios embaixo de toda tela para o rodapé, que era puxado para cima por cima do conteúdo. No resumo, isso fazia a tela descer cerca de 20 px mesmo com tudo cabendo na janela. Agora o rodapé fica logo abaixo do conteúdo, sem espaço reservado, e a tela só rola quando o conteúdo é maior que a janela. | [Interface · Telas fixas](modulos/interface.md#telas-fixas) |
| Partida sem rolar com o mouse | O rodapé não aparece mais na partida, também no computador. Em janelas baixas, como o Brave com a barra de favoritos num notebook, a partida fica mais compacta (topo, barra de progresso, conta, campo e botão) e cabe inteira na janela, até 1280 × 560. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Juntados.** Os dois itens viraram um pedido só, porque tinham a mesma causa: o espaço vazio reservado embaixo das telas para o rodapé.
- **Interpretação.** "Descer a tela sem precisar" foi lido como a tela rolar sem haver conteúdo escondido. Numa janela baixa, o resumo ainda rola, porque o gráfico e a caixa de pontuação não cabem inteiros; aí a rolagem é necessária para ver tudo.
- **Teste automático.** Criado `tests/sem-rolagem-computador.js`, que confere este pedido e o [Pedido 26](#pedido-26--esc-volta-ao-menu-inicial).

#### Verificação

- **Rolagem.** `tests/sem-rolagem-computador.js`: 40 de 40 passaram, em 1366 × 860, 1366 × 657, 1280 × 560, 1920 × 960 e 1024 × 600, nos dois temas. Antes, em 1366 × 860, o resumo descia 20 px sem nada embaixo.
- **Celular.** `tests/tela-cheia-celular.js`: 10 de 10 passaram; a partida no celular não mudou.
- **Regressão.** Pausa e retomada com Espaço, bônus acima dos pontos, cliques no gráfico e largura da tabela em 320, 375 e 390 px continuam como antes.
- **Aparelho físico.** Pendente, no computador do usuário, pelo Brave. Registrado na Issue #7.

### Pedido 28 · Partida parada ao arrastar o dedo no celular

**Versão do jogo:** [3.10.2](#novidades-da-versão-310). **Issue:** [#11](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/11).

Anotado pelo usuário na [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7), no comentário "Teste no celular", e pedido no chat com "opção 1" (corrigir antes do merge):

> - [ ] A partida ocupa a tela inteira, com o teclado do jogo embaixo, sem rolar e sem espaço vazio. Em partes: por algum motivo eu consegui, no brave, rolar para cima e para baixo, e a tela foi junto, não ficou parada igual antes.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.10.2.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tela parada ao arrastar o dedo | A partida já cabia na tela, mas o navegador do iPhone deixa a página "quicar" e esconder a barra de endereço quando o dedo arrasta, mesmo sem nada para rolar. Agora, na partida, o jogo cancela o arraste do dedo e a página não quica. Os toques nas teclas continuam normais. A fita do Corrente e as janelas abertas ainda rolam, e, se a partida não couber (celular deitado), a rolagem fica liberada. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Causa provável.** No iPhone, o Brave e o Safari usam o mesmo motor (WebKit), que deixa arrastar a página além do fim, num efeito de elástico. O ambiente de testes usa o Chromium, que não tem esse efeito; por isso a confirmação final é no aparelho.
- **Pedido.** O usuário escolheu corrigir antes do merge do pull request #8 ("opção 1"), junto com as Issues #12 e #13. `Closes #11` vai no commit.

#### Verificação

- **Teste automático.** `tests/tela-cheia-celular.js` ganhou duas medidas: o arraste do dedo na partida é cancelado e o toque numa tecla continua digitando. 10 de 10 passaram.
- **Aparelho físico.** Pendente, no iPhone do usuário, pelo Brave. Registrado na Issue #7.

### Pedido 29 · Fundo sem tranco ao trocar o idioma no celular

**Versão do jogo:** [3.10.2](#novidades-da-versão-310). **Issue:** [#12](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/12).

Anotado pelo usuário na [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7), no comentário "Teste no celular", e pedido no chat com "opção 1":

> - [ ] Troca de tema e de idioma, sem travar o fundo animado. Em partes: ao trocar a língua, os símbolos estão mexendo um pouquinho depois da troca, daí eles voltam para o lugar certo.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Símbolos parados no lugar durante a troca de idioma | A fusão dos textos usava um recurso do navegador (View Transitions) que, durante a troca, desenha a página inteira numa cópia. No iPhone, essa cópia tem o tamanho da tela com as barras do navegador escondidas, e os símbolos do fundo, que se movem em relação à altura da tela, ficavam um pouco fora do lugar até a troca terminar. Em telas de toque, a troca agora só esmaece a área das telas e a barra do topo, sem a cópia da página, e o fundo nem participa. No computador, a fusão continua igual. | [Arte · Troca de idioma](arte/README.md#troca-de-idioma) |

#### O que não pertence a nenhum módulo

- **Causa provável.** Não dá para ver o tranco no ambiente de testes, que usa o Chromium. A causa foi deduzida pelo jeito como o iPhone desenha essa transição; a confirmação é no aparelho.
- **Troca de tema.** O usuário não viu problema na troca de tema, que não usa esse recurso; ela não mudou.
- **Teste automático.** Criado `tests/troca-de-idioma.js`.

#### Verificação

- **Teste automático.** `tests/troca-de-idioma.js`: 6 de 6 passaram (iPhone 13, iPhone SE e computador, nos dois temas). O fundo continua com os mesmos símbolos em movimento, e a fusão da página só é usada no computador.
- **Aparelho físico.** Pendente, no iPhone do usuário, pelo Brave. Registrado na Issue #7.

### Pedido 30 · Miniatura do link também no GitHub Pages

**Versão do jogo:** [3.10.2](#novidades-da-versão-310). **Issue:** [#13](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/13).

Anotado pelo usuário na [Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7), no item do [Pedido 21](#pedido-21--miniatura-para-compartilhar-o-jogo) do comentário "Teste no computador", e pedido no chat com "opção 1":

> - [x] Pedido 21 · Ao colar o link do jogo numa conversa (WhatsApp Web, Telegram), a prévia mostra a miniatura escura com o título e a conta 7 × 8 = ? (isso depende do link (se for do github pages mostra um quadrado verde com símbolo matemáticos)). (no caso do compartilhamento do artefato do site pelo claude a afirmação é verdadeira)

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Miniatura escura também no link do GitHub Pages | No link do Claude, a miniatura vem do próprio Claude. No GitHub Pages, a página não dizia qual imagem usar, e o WhatsApp e o Telegram pegavam o ícone do jogo. Agora o jogo traz as marcações de prévia de link (`og:image`, título, descrição e `twitter:card`), com o endereço completo da miniatura no GitHub Pages. | [Arte · Miniatura de compartilhamento](arte/README.md#miniatura-de-compartilhamento) |

#### O que não pertence a nenhum módulo

- **Prévia guardada.** O WhatsApp e o Telegram guardam a prévia de um link por um tempo. Se o link do GitHub Pages já foi enviado antes, a prévia antiga pode continuar aparecendo; para testar, vale mandar o link com algo no fim, como `?v=3.10.2`.
- **Versão.** Ajuste pequeno, por isso fica na 3.10.2 com as outras duas correções.
- **Teste automático.** Criado `tests/miniatura-do-link.js`, que roda sem navegador.

#### Verificação

- **Teste automático.** `tests/miniatura-do-link.js`: 4 de 4 passaram.
- **Aparelho físico.** Pendente: mandar o link do GitHub Pages no WhatsApp e conferir a miniatura escura. Registrado na Issue #7.

### Pedido 31 · Imagens no chat só quando pedidas

**Versão do jogo:** não mudou (só regras).

> não é necessário me mandar imagem sempre, só quando eu pedir, estão fucando muitas imagens

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Imagens só quando o usuário pedir | A regra "cada entrega traz capturas" saiu. O Claude continua tirando capturas do computador e do celular, nos dois temas, para conferir o trabalho, mas só as manda no chat quando o usuário pede. O item 8 do checklist de pronto e o modelo de pull request mudaram junto. | [CLAUDE.md](../CLAUDE.md), seções 7 e 8, e o [modelo de pull request](../.github/pull_request_template.md) |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de trabalho e está no `CLAUDE.md`. A mudança foi junto no pull request #8, que já leva as regras de trabalho, em vez de um branch `chore/` próprio, para não abrir outro pull request só com três linhas.

#### Verificação

- **Regras.** O `CLAUDE.md` não pede mais capturas em toda entrega; o item 8 do checklist e o modelo de pull request dizem o mesmo.

### Pedido 32 · Resultado dos testes contado no chat

**Versão do jogo:** não mudou (só regras).

O coordenador perguntou se o usuário preferia continuar anotando o teste no comentário da Issue ou contar os problemas no chat para o Claude anotar. Resposta:

> Segunda opção.

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| O Claude anota o teste na Issue | O usuário conta no chat o que conferiu e os problemas. O Claude marca as caixas no comentário da Issue de teste, escreve "Em partes:" com a explicação nos itens que funcionaram só em parte e lista os problemas, cada um com a Issue que ele abriu. | [CLAUDE.md](../CLAUDE.md), seção 9 |

#### O que não pertence a nenhum módulo

- **Por que manter a Issue.** O comentário na Issue continua sendo o registro permanente do teste, ligado à versão e ao pull request. Só muda quem escreve.
- **Pull request #10.** A página `docs/testes-em-aparelho.md` e o modelo de Issue de teste, que estão no pull request #10, foram ajustados para dizer o mesmo. As listas ganharam também o Esc que volta ao menu (pedido 26) e a partida parada ao arrastar o dedo (pedido 28).

#### Verificação

- **Regras.** A seção 9 do `CLAUDE.md` diz que o usuário conta o resultado no chat e o Claude anota na Issue.

### Pedido 33 · Pull request em teste fica congelado

**Versão do jogo:** não mudou (só regras e o modelo de pull request).

O Claude explicou por que o pull request #8 não parou de crescer: começou como "3.9.1 e regras" e recebeu a miniatura, a 3.10, as correções da 3.10.1 e da 3.10.2 e mais regras, enquanto a Issue #7 testava um alvo que mudava a cada hora. A causa foi pôr cada pedido novo no pull request já aberto, em vez de esperar o merge, somada a três pull requests abertos ao mesmo tempo e a um branch repetido (`versao/3.10`). Ele propôs a regra: quando um pull request entra em teste, fica congelado; pedido novo vira Issue nova, para o próximo ciclo; só entram as correções do que o teste encontrou. E perguntou se devia registrá-la no `CLAUDE.md`. Resposta:

> Sim

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Pull request em teste fica congelado | Regra nova: o ciclo é uma Issue, um branch, um pull request, o teste e o merge. Em teste, o pull request só recebe correções do que o teste encontrou; pedido novo vira Issue para o próximo ciclo, e o Claude avisa no chat. O conteúdo de um pull request aberto não é copiado para outro. | [CLAUDE.md](../CLAUDE.md), seção 3 |
| Conferência no modelo de pull request | Nova parte **Congelado para teste**, com uma caixa para confirmar que só entraram correções e o número das Issues abertas para os pedidos novos. | `.github/pull_request_template.md` |

Os pull requests #8, #9 e #10 já estavam prontos e não foram mexidos. Este trabalho saiu do branch do #10, que já contém os outros dois, porque nenhum deles tinha entrado no `main` ainda.

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de trabalho e está no `CLAUDE.md`.

#### Verificação

- **Regra.** A seção 3 do `CLAUDE.md` tem a regra do pull request congelado, sem contradizer as regras de branch.
- **Modelo.** O modelo de pull request mostra a parte **Congelado para teste**.
- **Links.** Todos os links e âncoras dos documentos alterados conferidos.

### Pedido 34 · Link do jogo na página do repositório

> Gostaria de pedir uma feat nova: um link para o site na versão mais atual que ficasse disponível na página inicial.
>
> Na seção de releases não faria sentido ter apenas o link do site ? (cada versão do site)

**Versão do jogo:** não mudou (o arquivo do jogo não foi alterado). Issue #16.

Interpretação: "página inicial" é a página do repositório no GitHub, que mostra o `README.md`. "O site" é o GitHub Pages do repositório. A pergunta sobre as releases virou o [pedido 35](#pedido-35--link-do-site-e-jogo-anexado-nas-releases).

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Link para jogar a versão atual na página inicial | **▶ Jogar a versão mais atual** no topo do `README.md`, logo abaixo do título, apontando para o site. O item **Jogar** de "Trabalhar no projeto" também cita o site. | `README.md` e [Distribuição · Site do jogo](distribuicao.md#site-do-jogo) |
| Link curto | Nova página `index.html` na raiz do repositório, que leva direto ao jogo. O link do site fica https://helvecior.github.io/Jogo-Operacoes-Matematicas/. A página repete a prévia do link (miniatura escura), porque o WhatsApp e o Telegram não seguem o redirecionamento. | [Distribuição · Site do jogo](distribuicao.md#site-do-jogo) |
| Link na caixa About | O ambiente do Claude não pode mudar as configurações do repositório. O passo a passo foi passado ao usuário no chat. | [Distribuição · Site do jogo](distribuicao.md#site-do-jogo) |
| Site sempre na versão estável | O GitHub Pages publicava o branch `versao/3.10`, já apagado. O usuário troca para o `main` em **Settings → Pages**. | [Distribuição · Site do jogo](distribuicao.md#site-do-jogo) |

#### O que não pertence a nenhum módulo

A página `index.html` e o link no `README.md` tratam de onde o jogo é publicado, não de uma regra do jogo. Ficam no documento de [distribuição](distribuicao.md#site-do-jogo).

#### Verificação

- **Teste automático.** `tests/link-do-site.js`: a raiz do site abre o jogo no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos dois temas, e o primeiro link do `README.md` é o do site. Os testes anteriores foram repetidos e passaram.
- **Aparelho físico.** Pendente: depois do merge e da troca do Pages para o `main`, abrir o link curto no computador e no celular e mandá-lo numa conversa para ver a miniatura.
- **Links.** Todos os links e âncoras dos documentos alterados conferidos.

### Pedido 35 · Link do site e jogo anexado nas releases

> Na seção de releases não faria sentido ter apenas o link do site ? (cada versão do site)

**Versão do jogo:** não mudou (só regras). Issue #16.

O Claude explicou que o GitHub Pages publica uma versão só, a do `main`. Um link do site para cada versão exigiria guardar uma cópia inteira do jogo por versão. Ele ofereceu três opções: o link do site com o arquivo da versão anexado (a recomendada), uma cópia por versão no site, ou só o link do site atual. Escolha do usuário:

> Link do site + HTML anexado

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Link do site em cada release | Regra nova: as notas de cada release trazem o link do site, que mostra sempre a versão mais atual, e o arquivo do jogo daquela versão anexado (`Operacoes-Pro-vX.Y.Z.html`). O Claude prepara o arquivo; o usuário o arrasta para a release. | [CLAUDE.md](../CLAUDE.md), seção 4 |
| Conferência da tag | Regra nova: depois de publicada a release, o Claude confere se a tag aponta para um commit com a mesma `VERSION`. Ao conferir, a tag `v3.10.2` apontava para o commit `4267b4c`, que tem o jogo 3.7.1. O passo a passo para refazer a release foi passado ao usuário no chat. | [CLAUDE.md](../CLAUDE.md), seção 4 |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de entrega e está no `CLAUDE.md`.

#### Verificação

- **Arquivo da v3.10.2.** Tirado do `main` (`2d4cc4f`), com `VERSION = '3.10.2'`, em `/mnt/project-files/releases/v3.10.2/`.
- **Links.** Todos os links e âncoras dos documentos alterados conferidos.

### Pedido 36 · Partida parada no modo de app do iPhone

**Versão do jogo:** [3.11](#novidades-da-versão-311). **Issue:** [#14](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/14).

Anotado pelo usuário no teste da versão 3.10.2 no iPhone ([Issue #7](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/7)) e guardado na Issue #14 para a versão seguinte:

> Fazendo o teste disso, tiver que fazer isso pelo safari, a opção não apareceu pelo brave.
>
> Abri o ícone e ao jogar a partida, tinha como descer e subir, apenas um pouquinho.

#### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.11.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tela parada no modo de app | O jogo passou a medir a altura real da barra do topo, que no modo de app inclui a faixa da hora e da bateria, em vez de usar um número fixo. Assim a partida cabe certinho na tela. Além disso, uma sobra de poucos pixels não solta mais a tela: a rolagem só volta quando a partida passa mais de 48 px da janela, como no celular deitado. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Causa provável.** No modo de app, a faixa da hora e a barra de gestos mudam a altura disponível. A partida passava alguns pixels da tela, e o jogo entendia que ela não cabia e liberava a rolagem.
- **Rascunho.** A correção foi esboçada no fim da versão 3.10.2 e aplicada agora, no ciclo da 3.11, como combinado na Issue. `Closes #14` vai no commit.

#### Verificação

- **Teste automático.** `tests/tela-cheia-celular.js` ganhou três medidas: o iPhone 13 e o iPhone 15 Pro Max como app, com a faixa da hora e a barra de gestos simuladas, e uma sobra de 10 px em que a tela precisa continuar parada. 13 de 13 passaram.
- **Aparelho físico.** Pendente, no iPhone do usuário, pelo ícone da Tela de Início (Safari). Registrado na [Issue #24](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/24), a Issue de teste da versão 3.11.

### Pedido 37 · Bônus do acerto sem corte no computador

**Versão do jogo:** [3.11](#novidades-da-versão-311). **Issue:** [#18](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/18).

Enviado pelo usuário no chat do projeto, com uma captura de tela, como primeiro item de "Problemas encontrados versão PC" (link usado: o artifact do jogo):

> valor que mostra os pontos e velocidade de resposta no canto direito superior está sendo cortado pelo topo da tela. (imagem 1 em anexo)

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Bônus inteiro acima dos pontos | Na partida, no computador, a área das telas ganhou uma faixa livre de 28 a 30 px acima dos contadores. Antes, em janelas baixas, essa faixa tinha só 12 px, e o texto `+16,6  2,6 s` subia por baixo da barra do topo. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Causa.** Pela captura, a janela do usuário tem cerca de 1536 × 684 px de área útil (tela Full HD com a escala de 125% do Windows, menos a barra do Claude). Com menos de 700 px de altura, o jogo usava a partida compacta, com só 12 px acima dos contadores. O bônus sobe 3 px acima do contador e ainda mais 6 px na animação, e passava por baixo da barra do topo, que fica por cima de tudo.

#### Verificação

- **Teste automático.** Novo `tests/partida-no-computador.js`: em seis janelas, nos dois temas, o bônus fica inteiro abaixo da barra do topo, mesmo no ponto mais alto da animação. 12 de 12 passaram. Antes da correção, os 12 falhavam.
- **Aparelho físico.** Pendente, no computador do usuário, pelo link do Claude. Registrado na [Issue #24](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/24), a Issue de teste da versão 3.11.

### Pedido 38 · Partida no centro e maior no computador

**Versão do jogo:** [3.11](#novidades-da-versão-311). **Issue:** [#19](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/19).

Enviado pelo usuário no chat do projeto, com uma captura de tela, como segundo item de "Problemas encontrados versão PC":

> a caixa de operação não está centralizado na tela do computador (imagem 2), seria melhor se ocupasse mais espaço na tela também

**Interpretação.** "Caixa de operação" é o painel da partida com a conta, o campo e o botão **Conferir resposta**. Na captura, ele estava centralizado na largura, mas encostado no alto, com uma faixa vazia grande embaixo. A correção põe a partida no centro da altura e faz o painel crescer até ocupar o espaço livre.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Partida no centro da altura | No computador, a área das telas passa a ter a altura da janela abaixo da barra do topo, e a partida se estica para ocupá-la. Numa janela muito alta, a partida para em 780 px de altura e fica no meio. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |
| Painel e conta maiores | O painel da conta cresce para preencher o espaço, e a conta, o campo e o botão ficam no meio dele. A largura máxima da partida passou de 860 para 1 040 px. A conta, o campo e o botão crescem com a altura da janela. Numa janela de 1536 × 684 px, como a do usuário, a conta passou de cerca de 74 px para 103 px de altura de letra. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Teclado na tela no computador.** Com **Configurações → Teclado na tela → Ligado** num computador com a janela baixa, a partida já rolava antes desta versão, porque o teclado não cabe. Para não piorar esse caso, o painel não cresce quando o teclado na tela está ligado. O problema antigo ficou registrado na [Issue #23](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/23), para um próximo ciclo.

#### Verificação

- **Teste automático.** `tests/partida-no-computador.js` passou a conferir, em seis janelas e nos dois temas, que o espaço acima e abaixo da partida é parecido, que a página não rola, que o painel ocupa pelo menos 40% da altura e que a conta fica no meio do painel. 24 de 24 passaram. Também conferidos, sem guardar no repositório: as contas mais longas (divisão Especialista 2, Corrente Master e Foco) e a fonte Monoespaçada cabem sem cortes e sem rolar.
- **Aparelho físico.** Pendente, no computador do usuário, pelo link do Claude. Registrado na [Issue #24](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/24), a Issue de teste da versão 3.11.

### Pedido 39 · Fantasma do resumo em movimento e mais natural

**Versão do jogo:** [3.11](#novidades-da-versão-311). **Issues:** [#20](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/20) e [#22](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/22).

Enviado pelo usuário no chat do projeto. O terceiro item de "Problemas encontrados versão PC", com uma captura de tela:

> o fantasma da caixa debaixo não está mexendo, nem o texto está com o efeito em vigor

E a ideia do fim da mensagem:

> Ideia: melhore o movimento do fantasma que fala o resultado da partida da pessoa. ele não está com um movimento realista ou usual.

**Interpretação.** "Caixa debaixo" é a mensagem da comparação, abaixo do botão **Comparar com o fantasma**. Na captura, a mensagem era **O fantasma chegou 5,9 s antes**: nesse caso, o jogo mostrava só um ícone parado e o texto sem a onda, porque o movimento existia apenas no nascimento do fantasma. Os dois itens mexem no mesmo fantasma e foram juntados num pedido e num commit, com uma Issue para cada um.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Fantasma e texto em movimento em todas as mensagens | Nas três mensagens da comparação (nasceu, vencido e chegou antes), o fantasma aparece em movimento e o texto ondula. Na vitória, o troféu deu lugar ao fantasma, que agora "é você". | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Fantasma da comparação](arte/README.md#fantasma-da-comparação) |
| Entrada de cada resultado | Nasceu: sai do chão esticado, passa um pouco do ponto e assenta. Vencido: dois pulinhos de alegria. Chegou antes: entra deslizando pela direita. | [Arte · Fantasma da comparação](arte/README.md#fantasma-da-comparação) |
| Movimento mais natural | Saiu a volta completa no ar e o pouso no chão. Agora o fantasma nunca toca o chão: sobe e desce devagar, vai de um lado para o outro (os dois juntos desenham um oito deitado), inclina-se para o lado em que vai, a barra do lençol ondula e os olhos acompanham o movimento e piscam. | [Arte · Fantasma da comparação](arte/README.md#fantasma-da-comparação) |
| Tutorial da animação | A linha do fantasma ganhou os nomes das novas animações e os comandos `demoGhost('beat')` e `demoGhost('lost')`. | [Tutorial da animação](tutorial-animacao-transicao.md) |

#### O que não pertence a nenhum módulo

- **Referência do movimento.** Fantasmas de desenho animado costumam flutuar num vaivém suave, com o corpo inclinado na direção do movimento e a barra do lençol ondulando, sem encostar no chão. Girar uma volta inteira no ar e pousar lembrava mais uma bola do que um fantasma.
- **Barra do lençol.** A onda da barra é feita com uma animação do próprio desenho (SVG), calculada no jogo. Com as animações desligadas, ela não é criada.

#### Verificação

- **Teste automático.** Novo `tests/fantasma-do-resumo.js`: no computador e no iPhone 13, nos dois temas, nos três resultados, o fantasma muda de lugar, a barra e o texto ondulam e o fantasma fica acima do chão; com as animações desligadas, tudo fica parado. 24 de 24 passaram.
- **Aparelho físico.** Pendente, no computador e no celular do usuário. Registrado na [Issue #24](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/24), a Issue de teste da versão 3.11.

### Pedido 40 · Nomes das operações dentro dos botões no celular

**Versão do jogo:** [3.11](#novidades-da-versão-311). **Issue:** [#21](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/21).

Enviado pelo usuário no chat do projeto, em "Problemas encontrados versão de celular":

> * o texto da caixa de opção da multiplicação está vazando para fora da caixa
>    * em algumas fontes esse efeitos é pior
>    * corrija isso para as duas línguas e dois temas.

**Interpretação.** "Caixa de opção da multiplicação" é o botão **Multiplicação** na escolha da operação, no menu. A correção vale para os quatro botões, nas quatro fontes.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Nome inteiro dentro do botão | No celular, os botões das operações passaram de uma linha de quatro para duas linhas de dois, com o dobro da largura. De 375 px de largura para cima, o símbolo fica à esquerda do nome; abaixo disso, em cima dele. O nome ainda diminui a letra se não couber, e a menor letra medida foi de 11,6 px (Monoespaçada, em inglês, no iPhone 13). | [Interface · Menu principal](modulos/interface.md#menu-principal) e [Interface · Largura das telas](modulos/interface.md#largura-das-telas) |

#### O que não pertence a nenhum módulo

- **Causa.** O jogo já tinha uma regra para diminuir a letra quando o nome não cabe, mas, dentro do botão, a coluna crescia junto com o texto. Por isso a medida dizia que o nome cabia, e ele passava da borda. Num botão de 59 px (iPhone SE), **Multiplicação** precisava de 72 px na fonte Sistema e de 85 px na Monoespaçada. Mesmo corrigida a medida, a letra ficaria com menos de 8 px na linha de quatro botões, pequena demais para ler. Por isso os botões passaram para duas linhas.
- **Temas.** A cor não muda a largura do texto, mas o teste roda nos dois temas, como pedido.

#### Verificação

- **Teste automático.** Novo `tests/nomes-das-operacoes.js`: no iPhone 13, no iPhone SE, em 320 px e no computador, nos dois temas, nos dois idiomas e nas quatro fontes, os quatro nomes cabem nos botões com letra de pelo menos 10 px. 64 de 64 passaram. Antes da correção, 44 dos 64 falhavam.
- **Aparelho físico.** Pendente, no iPhone do usuário, nas quatro fontes. Registrado na [Issue #24](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/24), a Issue de teste da versão 3.11.

### Pedido 41 · Painel de pendências

**Versão do jogo:** não mudou (só regras do processo).

O usuário pediu, no chat do projeto, um sumário fixo do que está em andamento e do que falta resolver, atualizado sempre que algo termina ou precisa dele. O Claude propôs duas formas, e o usuário respondeu na thread "Montar o painel de pendências":

> gostaria de ver as duas opções.
>
> Também quero que seja fácil de colocar algo que eu escreva eu mesmo na lista. Coloque também dentro, links para redirecionar para os lugares que resolvem a pendência.

O Claude montou as duas: uma página privada do Claude (um artifact) e a Issue #28 "Painel" no GitHub, com as mesmas pendências e os mesmos links. Na escolha entre "Página do Claude", "Issue Painel no GitHub" e "Manter as duas", o usuário escolheu **Página do Claude**.

**Interpretação.** "Fácil de colocar algo que eu escreva" virou um campo no topo da página, com link opcional e a escolha da seção. Na Issue, seria preciso editar o texto no formato `- [ ]`, por isso o Claude recomendou a página.

#### Mudanças e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Painel fixo de pendências | Página [Painel do projeto](https://claude.ai/artifact/HiqAtur82apVj7hoPu4gqv), com as seções Com você, Com o Claude, Em discussão e Feitos. Cada item tem caixa para marcar como feito e links para onde se resolve. Os itens ficam guardados na própria página, então o que o usuário escreve continua lá na próxima visita. | [CLAUDE.md](../CLAUDE.md), seção 9 |
| Atualização do painel | Regra nova: o Claude atualiza o painel sempre que algo termina ou passa a precisar do usuário, e não apaga item escrito pelo usuário sem ele pedir. | [CLAUDE.md](../CLAUDE.md), seção 9 |
| Opção não escolhida | A Issue #28 "Painel" foi fechada como não planejada, com um comentário que aponta para a página. | [Issue #28](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/28) |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de trabalho e está no `CLAUDE.md`.

#### Verificação

- **Página.** Conferida no computador (1366 × 860, tema claro) e no celular (390 px, tema escuro), com uma lista de teste: acrescentar um item com link, marcar como feito e ver o item em Feitos, sem rolagem para os lados e sem erros.
- **Conteúdo.** As pendências e os links foram conferidos no GitHub antes de entrar no painel.

### Pedido 42 · Modelo de resposta para os testes em aparelho

**Versão do jogo:** não muda (só documentos). **Issue:** [#29](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/29).

Enviado pelo usuário no chat do projeto, depois de perguntar onde estava a lista de teste da versão 3.11:

> Vamos fazer uma estrutura que siga a ordem da lista de teste. Pc primeiro, celular depois
>
> pode colocar esse modelo no paine igual voce falu

O Claude mandou um modelo com uma linha por item da lista e o pôs no painel de pendências. Em seguida, o usuário pediu:

> Separe esse modelo do arquivo do painel, pois quero fixá-lo na visualização personalizada.
>
> O modelo pode ser mais genérico e não direcionado a um teste em específico. O meu plano é escrever apenas o que está errado ou deve ser elaborado de uma maneira diferente. O que não estiver escrito deverá ser considerado como testado e correto.

**Interpretação.** O pedido final vale mais que o primeiro: o modelo é curto e igual em toda versão, sem uma linha por item. "Elaborado de uma maneira diferente" virou a parte 🟡, para o que funciona mas deve mudar. Como o que não for escrito conta como certo, o modelo ganhou a parte "Não testei", para um item sem teste não ser marcado como correto.

#### Mudanças nos documentos

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Modelo genérico | Modelo com computador e celular, cada um com ❌ Não funcionou e 🟡 Funciona, mas deve ficar diferente, e no fim ⏭ Não testei e 💡 Ideias novas. Uma tabela diz o que o Claude faz na Issue com cada parte. | [Testes em aparelho · Modelo de resposta](testes-em-aparelho.md#modelo-de-resposta) |
| O que não for citado está certo | O Claude marca na Issue de teste as caixas dos itens que o usuário não citou. | `CLAUDE.md`, seção 9, e [Testes em aparelho](testes-em-aparelho.md) |
| Página própria | O modelo saiu do painel e ganhou a página privada [Modelo de resposta do teste](https://claude.ai/artifact/At4K3L1Pf42Hg3BzNWXpkt), com botão Copiar, para o usuário fixar. O painel tem um link para ela. | `CLAUDE.md`, seção 9 |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de teste e está em `docs/testes-em-aparelho.md` e no `CLAUDE.md`. O número 41 ficou para o pedido do painel de pendências, registrado em outro branch.

#### Verificação

- **Página.** A página do modelo foi conferida no celular (390 px), com o texto carregado e o botão Copiar.
- **Regra.** A seção 9 do `CLAUDE.md` e `docs/testes-em-aparelho.md` dizem a mesma coisa sobre o que não for citado.
- **Links.** Todos os links e âncoras dos documentos alterados conferidos.

### Pedido 43 · Fonte para dislexia nas configurações

**Versão do jogo:** [3.12](#novidades-da-versão-312). **Issue:** [#26](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/26).

Enviado pelo usuário no chat do projeto, em 12/12/2026, com o PR #25 (versão 3.11) em teste. Os dois itens viraram as Issues #26 e #27, e o usuário escolheu começar "logo depois do merge do PR #25":

> features  novas:
>
> * fonte pra dislexia 
> * alto contraste

**Interpretação.** "Fonte pra dislexia" é uma opção nova em Configurações → Fonte. Como há duas fontes conhecidas para isso, e a regra é deixar opções visuais escolhíveis no próprio jogo, entraram as duas: a OpenDyslexic, feita para dislexia, e a Atkinson Hyperlegible, feita para baixa visão e muito usada também por quem tem dislexia. Depois da escolha do usuário, a outra sai e a versão sobe o último número.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Duas fontes novas | **OpenDyslexic** e **Atkinson Hyperlegible** em Configurações → Fonte, com a mesma amostra das outras. A escolha fica guardada no aparelho e vai no backup. | [Configurações](modulos/configuracoes.md) e [Arte · Tipografia](arte/README.md#tipografia) |
| Sem internet | As duas fontes vão embutidas no arquivo do jogo, nos pesos normal e negrito. | [Arte · Tipografia](arte/README.md#tipografia) |
| Telas na largura do celular | Com a OpenDyslexic: sem espaçamento extra entre as letras, indicadores das estatísticas numa coluna e abas em duas linhas, no celular. Em qualquer fonte, o nome da operação nos botões do menu diminui a letra até caber, e o rótulo de um indicador quebra com hífen. | [Interface · Largura das telas](modulos/interface.md#largura-das-telas) |

#### O que não pertence a nenhum módulo

- **Licença.** As duas fontes têm a licença SIL Open Font License 1.1, que permite usar e distribuir junto com o jogo. A licença pede que o texto dela acompanhe a fonte: os arquivos e as licenças estão em `assets/fontes/`, e o código do jogo cita a origem de cada uma.
- **Tamanho do arquivo.** O jogo passou de cerca de 210 KB para cerca de 560 KB. Quase tudo é a OpenDyslexic (235 KB nos dois pesos), que não pode ser reduzida aos caracteres usados, porque o nome dela é reservado e uma versão modificada teria que mudar de nome. A Atkinson foi reduzida e ocupa 20 KB. Se o usuário escolher a Atkinson, o arquivo volta a ficar perto do tamanho anterior.
- **Correções encontradas pelo teste.** Com a OpenDyslexic, num celular de 320 px em inglês, o rótulo **Accumulated points** das estatísticas saía da caixa, e **Subtraction** passava 1 px da borda do botão. As duas foram corrigidas antes da entrega.

#### Verificação

- **Teste automático.** Novo `tests/fontes-dislexia.js`, 80 de 80. `tests/nomes-das-operacoes.js` passou a conferir as seis fontes, 96 de 96. Antes das correções, 8 casos do primeiro e 6 do segundo falhavam.
- **Aparelho físico.** Pendente, no computador e no iPhone do usuário, no Brave. Registrado na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30), a Issue de teste da versão 3.12.

### Pedido 44 · Modo de alto contraste

**Versão do jogo:** [3.12](#novidades-da-versão-312). **Issue:** [#27](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/27).

Segundo item da mesma mensagem do [Pedido 43](#pedido-43--fonte-para-dislexia-nas-configurações):

> * alto contraste

**Interpretação.** Um ajuste novo em Configurações, separado do tema, que funciona nos dois temas e nos dois idiomas, como combinado ao abrir a Issue. Assim existem quatro combinações: claro, escuro, claro com alto contraste e escuro com alto contraste.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Ajuste Alto contraste | Ligado ou desligado, logo abaixo de **Tema**. No primeiro acesso, segue o pedido de mais contraste do aparelho. A escolha fica guardada e vai no backup. Ligar e desligar usa a mesma passagem suave da troca de tema. | [Configurações](modulos/configuracoes.md) e [Armazenamento](modulos/armazenamento.md) |
| Cores e contornos | Paleta própria para cada tema, com texto de pelo menos 7 para 1, contornos fortes de 2 px, opção marcada invertida nos seletores, selos e ícones coloridos só com contorno, foco de 3,5 px, sem sombras, sem brilho colorido no fundo e com os símbolos do fundo apagados. | [Arte · Alto contraste](arte/README.md#alto-contraste) |

#### O que não pertence a nenhum módulo

- **Acerto e erro sem depender só da cor.** A tentativa errada já mostrava a frase "Ainda não. Tente de novo", e o acerto troca de questão. Por isso não foi preciso acrescentar ícones.
- **Contraste medido.** O menor contraste entre um texto visível e o fundo dele, em todas as telas testadas, ficou em 7,9 para 1 no claro e 8,7 para 1 no escuro. Na primeira medição, os números das questões na tabela do resumo, a linha da questão mais rápida e os ícones das operações ficavam entre 5,3 e 6,8 para 1, por causa do fundo tingido da mesma cor. Eles passaram a usar só um contorno, e as cores das operações no claro ficaram um pouco mais escuras.

#### Verificação

- **Teste automático.** Novo `tests/alto-contraste.js`, 34 de 34. Ele usa um servidor local porque, aberto como arquivo, o navegador de testes às vezes perdia a escolha guardada ao reabrir o jogo; isso era falha do teste, não do jogo.
- **Aparelho físico.** Pendente, no computador e no iPhone do usuário, no Brave. Registrado na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30), a Issue de teste da versão 3.12.

### Pedido 45 · Destaque dourado da resposta mais rápida

**Versão do jogo:** [3.12.1](#novidades-da-versão-312). **Issue:** [#32](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/32).

Enviado pelo usuário no chat do projeto, em 12/12/2026, com o resultado do teste da versão 3.12 em aparelho de verdade ([Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30)). A mensagem inteira está aqui; os Pedidos 46 a 49 citam o item de cada um. As duas ideias novas viraram as Issues [#36](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/36) e [#37](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/37), para o próximo ciclo.

> TESTE DA VERSÃO:
> Issue de teste: #30
> Tudo o que não está escrito abaixo foi testado e funcionou.
>
> ━━ COMPUTADOR ━━
> Aparelho e navegador: brave
>
> ❌ Não funcionou:
>
> * o destaque dourado na resposta mais rápida deve ficar mais dourado, colocar um efeito de brilho em volta do número e da estrela 
>
>
> 🟡 Funciona, mas deve ficar diferente:
>
> * No tema escuro com alto contraste ligado, os símbolos do fundo não aparecem. Corrija para que eles apareçam pelo menos um pouco 
> * Não quero o contador do tempo que se está atrás ou à frente do fantasma.
>
>
> Decisões:
>
> * Escolho a fonte Atkinson Hyperlegible
>
>
> ━━ CELULAR ━━
> Aparelho e navegador:
>
> ❌ Não funcionou:
>
> *  o destaque dourado na resposta mais rápida deve ficar mais dourado, colocar um efeito de brilho em volta do número e da estrela 
>
>
> 🟡 Funciona, mas deve ficar diferente:
>
> * o número da operação está descentralizado com o digite aqui do conteiner de texto. 
> * No tema escuro com alto contraste ligado, os símbolos do fundo não aparecem. Corrija para que eles apareçam pelo menos um pouco 
>
>
> ⏭ Não testei:
>
> * 
>
>
> 💡 Ideias novas:
>
> * As todas as telas do jogo devem ficar fixas na tela do aparelho em que estão. Igual o modelo da partida
> * A cor do fantasma fica vermelha quando você ficou para trás, e ver quando você ficou à frente dele na partida.

**Interpretação.** "Resposta mais rápida" é a linha da questão mais rápida na tabela do resumo, com o selo `★ 1`. "Mais dourado" vale nos dois temas e com o alto contraste. O brilho fica em volta do selo, que tem o número e a estrela.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Selo dourado com brilho | O selo da questão mais rápida passou a ter fundo dourado de verdade, o mesmo nos dois temas, com letra escura e um brilho em volta que pulsa devagar. O tempo da mesma linha brilha em ouro, e a faixa da linha ficou um pouco mais dourada. Com o alto contraste, o selo continua dourado, em vez de ficar só com o contorno. | [Arte · Tabela do resumo](arte/README.md#tabela-do-resumo) e [Arte · Alto contraste](arte/README.md#alto-contraste) |

#### O que não pertence a nenhum módulo

- **Antes.** O selo usava o ouro do tema com 18% de opacidade e um brilho fraco. No tema claro, esse ouro é um marrom-dourado (`#A26C00`), por isso o selo parecia bege.

#### Verificação

- **Teste automático.** Novo `tests/ajustes-3-12-1.js`, que reúne os ajustes da 3.12.1: confere o selo dourado, o brilho e o tempo brilhando em quatro larguras, dois temas e com o alto contraste ligado e desligado.
- **Aparelho físico.** Pendente, na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30).

### Pedido 46 · Símbolos do fundo no escuro com alto contraste

**Versão do jogo:** [3.12.1](#novidades-da-versão-312). **Issue:** [#33](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/33).

Item do teste da versão 3.12 ([Pedido 45](#pedido-45--destaque-dourado-da-resposta-mais-rápida)), citado no computador e no celular:

> * No tema escuro com alto contraste ligado, os símbolos do fundo não aparecem. Corrija para que eles apareçam pelo menos um pouco

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Símbolos visíveis | No escuro com alto contraste, a força dos símbolos e dos desenhos do fundo passou de 0,45 para 1,05 (no escuro normal é 1,6). Eles voltam a aparecer, cerca de dois terços tão fortes quanto sem o alto contraste. O tema claro com alto contraste não mudou. | [Arte · Alto contraste](arte/README.md#alto-contraste) |

#### O que não pertence a nenhum módulo

- **Antes.** Com 0,45, a força média dos símbolos ficava em 0,05, perto de invisível no fundo preto. Agora fica em 0,12 (no escuro normal, 0,18).

#### Verificação

- **Teste automático.** `tests/ajustes-3-12-1.js` mede a força média dos símbolos com e sem o alto contraste: no escuro, com ele ligado, ela precisa ser pelo menos metade da força sem ele.
- **Aparelho físico.** Pendente, na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30).

### Pedido 47 · Sem o contador de tempo do fantasma na partida

**Versão do jogo:** [3.12.1](#novidades-da-versão-312). **Issue:** [#34](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/34).

Item do teste da versão 3.12 ([Pedido 45](#pedido-45--destaque-dourado-da-resposta-mais-rápida)), citado no computador:

> * Não quero o contador do tempo que se está atrás ou à frente do fantasma.

**Interpretação.** Sai o texto que aparecia ao lado da barra de progresso depois de cada acerto, como **1,4 s à frente** ou **0,8 s atrás**. O marcador do fantasma na barra continua, e o texto passa a mostrar só o progresso dele, como **Fantasma 3/10**. A ideia de mostrar à frente ou atrás pela cor do fantasma ficou para o próximo ciclo, na [Issue #37](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/37).

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Sem segundos à frente ou atrás | Com o fantasma ligado, o texto ao lado da barra de progresso mostra sempre **Fantasma n/total**, do começo ao fim da partida. Os textos "à frente" e "atrás" saíram do jogo, nos dois idiomas. A comparação do resumo não mudou. | [Partida · Fantasma do recorde](modulos/partida.md#fantasma-do-recorde) |

#### Verificação

- **Teste automático.** `tests/ajustes-3-12-1.js` joga uma partida para gravar o recorde, começa outra igual com o fantasma ligado e confere o texto depois de três acertos.
- **Aparelho físico.** Pendente, na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30).

### Pedido 48 · Escolha da fonte Atkinson Hyperlegible

**Versão do jogo:** [3.12.1](#novidades-da-versão-312). **Issue:** [#26](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/26).

Decisão do teste da versão 3.12 ([Pedido 45](#pedido-45--destaque-dourado-da-resposta-mais-rápida)), sobre as duas fontes do [Pedido 43](#pedido-43--fonte-para-dislexia-nas-configurações):

> * Escolho a fonte Atkinson Hyperlegible

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Só a Atkinson Hyperlegible | A OpenDyslexic saiu de Configurações → Fonte e do arquivo do jogo, com os ajustes de tela que só ela usava (espaçamento entre letras, indicadores numa coluna e abas em duas linhas no celular). Ficam cinco fontes. Quem tinha escolhido a OpenDyslexic passa automaticamente para a Atkinson Hyperlegible. | [Configurações](modulos/configuracoes.md), [Arte · Tipografia](arte/README.md#tipografia) e [Interface · Largura das telas](modulos/interface.md#largura-das-telas) |

#### O que não pertence a nenhum módulo

- **Tamanho do arquivo.** O jogo voltou de cerca de 560 KB para cerca de 245 KB. Os arquivos e a licença da OpenDyslexic saíram de `assets/fontes/`.
- **O que ficou.** Duas correções feitas por causa da OpenDyslexic valem para qualquer fonte e continuam: o nome da operação nos botões do menu diminui até caber, e o rótulo de um indicador das estatísticas quebra com hífen.

#### Verificação

- **Teste automático.** `tests/fontes-dislexia.js` passou a conferir só a Atkinson Hyperlegible, as cinco fontes em Configurações e a troca da escolha antiga. `tests/nomes-das-operacoes.js` confere as cinco fontes.
- **Aparelho físico.** Pendente, na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30).

### Pedido 49 · Conta no centro do campo no celular

**Versão do jogo:** [3.12.1](#novidades-da-versão-312). **Issue:** [#35](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/35).

Item do teste da versão 3.12 ([Pedido 45](#pedido-45--destaque-dourado-da-resposta-mais-rápida)), citado no celular:

> * o número da operação está descentralizado com o digite aqui do conteiner de texto.

**Interpretação.** No celular, a conta e o texto **digite aqui** do campo de resposta não ficavam alinhados no centro. A conta e o sinal `=` eram centralizados juntos, então a conta em si ficava à esquerda do centro do campo.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Conta no centro do campo | Com o teclado do jogo, a conta fica no centro do campo sem contar o `=`, que fica à direita. Um `=` invisível à esquerda equilibra o da direita, e o ajuste que diminui a conta quando ela não cabe passou a contar esse espaço. No computador nada mudou, porque lá o campo fica ao lado do botão **Conferir resposta**. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Medida.** No iPhone 13, numa divisão Master, o sinal da operação ficava em 173 px e o centro do campo em 195 px: 22 px de diferença. Agora a diferença é 0, no iPhone 13, no iPhone SE e em 320 px.
- **Texto que faltava.** O módulo Interface ainda falava da vantagem ou do atraso do fantasma na barra do topo, que saiu no [Pedido 47](#pedido-47--sem-o-contador-de-tempo-do-fantasma-na-partida). O texto foi corrigido junto.

#### Verificação

- **Teste automático.** `tests/ajustes-3-12-1.js` mede a distância entre o centro da conta e o centro do campo numa conta curta e na mais longa, e confere que o `=` continua dentro do painel.
- **Testes repetidos.** Todos os testes do repositório, 340 de 340. Antes, `tests/alto-contraste.js` falhou 4 vezes no selo dourado do [Pedido 45](#pedido-45--destaque-dourado-da-resposta-mais-rápida): ele lia só o fundo da linha e não o degradê do próprio selo. Era uma falha do teste, não do jogo. O teste passou a usar a pior cor do degradê e o contraste do selo é de pelo menos 7 para 1.
- **Aparelho físico.** Pendente, na [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30).

### Pedido 50 · Texto principal das Issues de teste e tutorial de testes

**Versão do jogo:** não muda (só documentos e modelos).

Enviado pelo usuário no chat do projeto:

> Dúvida: Por que a thread do fonte de dilexia está gastando tantos tokens ?
>
> Vamos melhorar o primeiro comentário de cada issue de teste.
>
> Os texto estão ficando muito repetitivos. Se for para ensinar sempre como testar e falar as mesmas coisas é mais fácil colocar um tutorial para testes.
>
> Coisas que quero na mensagem principal do teste:
>
> A versão.
> O link da versão a ser testada
> As issues sendo resolvidas no teste da PR
> As PR's envolvidas com o teste
> As novidades (brevemente) comentada na mensagem principal

**Interpretação.** A primeira linha é uma pergunta, respondida no chat, e não gerou mudança. "Primeiro comentário" e "mensagem principal" são o texto principal da Issue de teste, o que vem do modelo. Os dois comentários com as listas (computador e celular) continuam, porque são as caixas que o Claude marca. O tutorial ficou num documento próprio, `docs/tutorial-de-testes.md`, e aponta para a página do modelo de resposta. Os itens do Brave e a explicação do motor do navegador saíram de `docs/testes-em-aparelho.md` e foram para o tutorial. As Issues de teste já abertas não mudaram, porque isso depende da resposta do usuário.

#### Mudanças nos documentos

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Texto principal enxuto | O modelo da Issue de teste tem só: versão, link para testar, Issues resolvidas no teste, pull requests, novidades em uma linha cada e o link do tutorial. Saíram "Como testar", a frase sobre os testes simulados e o link para as listas. | [Modelo da Issue de teste](../.github/ISSUE_TEMPLATE/teste-em-aparelho.md) e [Testes em aparelho · Texto principal da Issue](testes-em-aparelho.md#texto-principal-da-issue) |
| Tutorial de testes | Documento único, igual para toda versão: por que testar num aparelho, antes de começar (link, Brave e Shields), como testar pelas listas, como responder pelo modelo e o que acontece depois. | [Tutorial de testes](tutorial-de-testes.md) |
| Regra | A regra das Issues de teste diz o que vai no texto principal e que como testar fica só no tutorial. O `README.md` aponta para o tutorial. | `CLAUDE.md`, seção 9, e `README.md` |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de teste e está em `docs/tutorial-de-testes.md`, `docs/testes-em-aparelho.md`, no modelo da Issue e no `CLAUDE.md`. Os números 43 a 49 ficaram para os pedidos das versões 3.12 e 3.12.1. Este branch inclui os pedidos 41 (painel de pendências) e 42 (modelo de resposta), que ainda não estão no `main`, para os três não entrarem em conflito.

#### Verificação

- **Links.** Todos os links e âncoras dos documentos alterados conferidos, inclusive os do tutorial para o modelo de resposta.
- **Regra.** A seção 9 do `CLAUDE.md`, o modelo da Issue e `docs/testes-em-aparelho.md` dizem a mesma coisa sobre o texto principal.

### Pedido 51 · Releases e testes automáticos com o GitHub Actions

**Versão do jogo:** não muda (só automação e documentos). Issue [#39](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/39).

Enviado pelo usuário no chat do projeto, depois da proposta de usar o GitHub Actions para as releases:

> Com certeza, o que compensa fazer:
>
> * fazer o que você sugeriu agora ou;
> * esperar eu fazer os releases que estão pendentes ou;
> * o actions consegue fazer os releases de todas as versões até agora (isso não ficaria muitas coisas (uma bagunça talvez...)) ?

**Interpretação.** "Com certeza" aceita a proposta: o GitHub Actions cria a release de cada versão nova que entra no `main`, roda os testes de `tests/` e cria de uma vez as releases antigas que faltam. A resposta às perguntas foi dada no chat: compensa fazer agora, e o Actions cria todas as que faltam. Não vira bagunça, porque o GitHub ordena as releases pela data do commit de cada tag e só a mais nova fica marcada como Latest. A v3.10.2 já existia, mas com a tag no commit do jogo 3.7.1 e sem o arquivo anexado. Refazê-la apaga a release antiga, por isso ela só é refeita se o usuário escrever `v3.10.2` no campo **refazer** do botão.

#### Mudanças no repositório

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Release automática | Quando `game_versions/Operacoes-Pro.html` muda no `main`, o workflow lê a constante `VERSION` e, se a release não existe, cria a tag `vX.Y.Z` no commit do merge e a release marcada como Latest, com o jogo anexado como `Operacoes-Pro-vX.Y.Z.html`. Título e resumo vêm da linha `**Release vX.Y.Z** · título · resumo` da seção "Novidades da versão". Para a 3.12.1, a 3.11 e a 3.10.2, essa linha foi escrita agora. | [`release.yml`](../.github/workflows/release.yml), [`criar-release.sh`](../.github/scripts/criar-release.sh) e `CLAUDE.md`, seção 4 |
| Testes automáticos | A cada push, em qualquer branch, cada arquivo de `tests/` roda num computador do GitHub com o Playwright e o Chromium, em paralelo. O resultado aparece no commit e no pull request. | [`testes.yml`](../.github/workflows/testes.yml), [`tests/README.md`](../tests/README.md#no-github-actions) e `CLAUDE.md`, seção 6 |
| Releases antigas | Botão **Run workflow** que cria as releases que faltam da lista, sem marcar nenhuma como Latest e pulando as que já existem. O arquivo anexado sai do próprio commit da versão. | [`releases-antigas.yml`](../.github/workflows/releases-antigas.yml), [`releases-antigas.json`](../.github/releases-antigas.json) e `CLAUDE.md`, seção 4 |
| Checklist e tutorial | O modelo de pull request pede a linha da release e os testes do Actions; o tutorial de testes diz que a release sai sozinha depois do merge. | [Modelo de pull request](../.github/pull_request_template.md), [Tutorial de testes](tutorial-de-testes.md#5-o-que-acontece-depois) e `CLAUDE.md`, seção 8 |

#### O que não pertence a nenhum módulo

Todo o pedido trata do processo de entrega, e não das regras do jogo, por isso nenhum módulo mudou. A lista das releases antigas usa os mesmos títulos e textos preparados em `/mnt/project-files/releases/`. O arquivo de cada versão foi conferido byte a byte com o arquivo guardado no commit daquela versão.

#### Verificação

- **Simulação.** Os dois workflows de release rodaram no ambiente do Claude com um `gh` falso, que só anota os comandos: criaria v1.0, v1.2, v1.3, v3.0, v3.5, v3.8.1 e v3.11 sem Latest, avisaria que a tag da v3.10.2 está no commit errado e, com `v3.10.2` em **refazer**, apagaria e criaria de novo no commit `2d4cc4f`. A release automática leu a versão 3.12.1 e a linha da release, e recusou criar a tag quando ela já existia em outro commit.
- **Testes.** Os 11 arquivos de `tests/` passaram no ambiente do Claude. No GitHub Actions, 10 de 11 passaram. O `tests/nomes-das-operacoes.js` falhou em 2 dos 80 casos: no iPhone 13, com a Atkinson Hyperlegible em inglês, **Multiplication** passa 1 px do espaço dele no botão. Lá o negrito dessa fonte sai mais largo que aqui, e o ajuste do jogo (`fitText`) diminui a letra uma vez só, sem conferir de novo. É uma falha pequena do jogo, que o computador do GitHub revelou, e ficou na Issue [#40](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/40) para o próximo ciclo. A linha FALHA desse teste passou a mostrar a largura do texto e do espaço.
- **Falhas no resumo.** Cada linha FALHA de um teste aparece como aviso no resumo do commit e do pull request, sem abrir o registro completo.
- **Links.** Links e âncoras dos documentos alterados conferidos.

### Pedido 52 · Contar os erros de verdade e mostrar a precisão

**Versão do jogo:** [3.13](#novidades-da-versão-313). **Issue:** [#41](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/41).

Discutido numa thread do projeto. O Claude explicou como os erros eram contados, apontou três pontos fracos e propôs as ideias A a E. O usuário respondeu:

> Quero resolver os pontos fracos:
>
> 1. **Chutar não custa nada.**
>    1.  Isso é um problema pois a ideia é conseguir registrar os erros da pessoa para que ela possa ter uma noção dos pontos fracos e depois conseguir ir resolvê-los no modo foco. 
> 2. O mesmo número errado, digitado duas vezes, conta como dois erros. 
>    1. realmente não faz sentido considerar o mesmo erro duas vezes
> 3. O jogo não guarda qual número errado você digitou. Por isso não dá para mostrar "você respondeu 56" nem descobrir trocas comuns, como 7 × 8 = 54.
>    1. saber as trocas comuns é uma informação muito importante pois mostra os pontos fracos e isso essa informação pode ser usada para fazer um treino direcionado para o pontos fracos (modo foco) 
>    2. a ideia de mostrar qual foi o resultado errado digitado é boa, precisamos ver onde vai ficar escrito isso. 
>
> Gosto das ideias:
> A: ótimo, leva em consideração que ela escreveu um dos números corretamente, mas quando a pessoa já escreve errado, o erro aparece de cara, se ela tentar escrever o resultado por completo (qual sugestão para essa situação ?)
> B: Boa ideia (ainda tem a consideração que fiz acima para levar em conta) 
> C:Sim
> D: Não vamos cortar o bônus, não quero fazer um sistema punitivo para um assunto em que as pessoas já costumam sofrer para aprender, quero fazer um aplicativo que a pessoa tenha prazer, vontade de jogar e vontade de compartilhar com as pessoas. 
> E: Acho que para o momento não vou adicionar esse feat. 
>
> O que eu quero além das coisas acima que concordei e fiz considerações:
>
> * não deve haver mais a quantidade de erro, mas sim que isso vire um índice de precisão (o que você acha dessa ideia?). 
> * que a precisão seja representada com número ao lado de uma barra (parecido com o que está na tabela no final da partida) 
> * quanto mais próximo do valor de 100% de precisão, mais verde a barra fica
> * quanto mais próximo do valor de 0% de precisão, mais vermelha a barra fica
>
> O que me incomoda no sistema de erro ?: 
>
> * o fato de não contabilizar os valores digitados errados, afinal, como você mesmo disse, a pessoa pode ir testando um monte de vezes e "não irá errar" a não ser que pressione enter para verificar o valor. 
> * esse sistema atrapalha a ideia principal de poder verificar e facilitar o processo de localização de padrões de dificuldade e erro do aluno. (impossibilitando o funcionamento do modo foco).

Depois da proposta completa do Claude:

> Concordo com todas as propostas, aplique todas, leve minha consideração em conta. 
>
> 1. Adições para suas propostas:
>
> * na parte do texto em que o detalhe diz tentou 54 e 58 vamos substituir pelo texto falando "tentativas: 54 e 58". (você entendeu a ideia, formate do jeito que achar melhor para não ficar muito mais informações na tela)
>
> Gostei muito da seção de trocas comuns, muito boa mesmo
>
> Todos os erros de todos os modos são usados para escolher os números do modo foco né ?

**Interpretação.** A ideia A (contar quando o jogador apaga um número completo e errado) virou a conferência automática pelo tamanho: assim que o número chega ao tamanho da resposta, o jogo confere, e isso já cobre o caso em que o primeiro algarismo está errado. Apagar antes de completar não conta, porque parece erro de dedo. "Não deve haver mais a quantidade de erro" foi lido como valendo para o resumo da partida (tabela e gráfico). Nas Estatísticas, a precisão já era o número principal, e as contagens de tentativas e erros continuam como detalhe, porque mostram o tamanho da amostra. A última linha é uma pergunta, respondida no chat: sim, as partidas concluídas dos três modos alimentam o Foco, mas só as contas da tabuada (números de 1 a 9). Por isso as **Trocas mais comuns** ficaram no painel da tabuada, que usa as mesmas contas. "Fatos com trocas entram primeiro" virou desempate dentro de Revisar, além do par da troca na multiplicação.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Chutar passa a contar | Um número errado do tamanho da resposta conta sozinho, sem Enter, limpa o campo e mostra **54 não é a resposta**. O tamanho conta o sinal de menos e a vírgula. **Conferir** com um número menor continua contando. Apagar um número incompleto não conta. | [Partida · Digitação e conferência](modulos/partida.md#digitação-e-conferência) e [Estatísticas · O que entra no histórico](modulos/estatisticas.md#o-que-entra-no-histórico) |
| Mesmo erro uma vez só | O mesmo número errado, digitado de novo na mesma questão, sinaliza o erro com **Você já tentou 54**, sem contar outra tentativa. | [Partida · Digitação e conferência](modulos/partida.md#digitação-e-conferência) |
| Números errados guardados | Cada questão guarda os números errados, na ordem digitada. Eles vão para o histórico, para a partida em andamento e para o backup. | [Armazenamento](modulos/armazenamento.md) |
| Precisão no lugar dos erros | No resumo, a coluna **Erros** virou **Precisão**, com barra e número. A caixa de pontuação mostra a precisão da partida com uma barra. A barra vai do vermelho (0%) ao amarelo (50%) e ao verde (100%), com as cores do tema e do alto contraste. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) e [Arte · Barra de precisão](arte/README.md#barra-de-precisão) |
| Onde aparecem os números errados | Riscados embaixo da conta, na tabela do resumo. No detalhe do gráfico de Velocidade: **tentativas: 54 e 58** (ou **de primeira**). Na ajuda, os textos de como jogar e da pontuação explicam a conferência sozinha e a precisão. | [Arte · Tabela do resumo](arte/README.md#tabela-do-resumo) e [Arte · Gráfico de velocidade](arte/README.md#gráfico-de-velocidade) |
| Trocas mais comuns | Novo cartão no painel da tabuada, nas Estatísticas, com até seis trocas da operação; cada conta da tabuada mostra as suas trocas no detalhe. | [Estatísticas · Trocas mais comuns](modulos/estatisticas.md#trocas-mais-comuns) |
| Foco com as trocas | Em Revisar, no empate de precisão, entra antes o fato com mais trocas. Na multiplicação, o par de uma troca (6 × 9 depois de 54 em 7 × 8) entra logo depois dos fatos em Revisar. | [Geração de operações · Modo Foco](modulos/geracao-de-operacoes.md#modo-foco) |

#### O que não pertence a nenhum módulo

- **Fica de fora.** Cortar pontos por erro (ideia D), porque o jogo não deve ser punitivo, e refazer as contas erradas no fim da partida (ideia E).
- **Partidas antigas.** Elas só têm a quantidade de erros. A precisão delas continua certa, mas não há números errados para mostrar nem trocas.
- **Teste antigo ajustado.** `tests/tela-cheia-celular.js` tocava uma tecla do teclado do jogo e esperava o número no campo. Numa divisão Master de quociente com um algarismo, o toque agora vira tentativa errada e limpa o campo. Era uma suposição do teste, não uma falha do jogo: o teste passou a usar uma resposta longa.
- **Número do pedido.** O número 51 ficou para o pedido do GitHub Actions, num branch próprio.

#### Verificação

- **Teste automático.** Novo `tests/contagem-de-erros.js`: a contagem na partida de verdade (número do tamanho da resposta, mesmo número de novo, número incompleto apagado, Conferir com número menor, resposta negativa e com vírgula), o histórico e o backup; o resumo, as cores da barra, o gráfico, as trocas e a largura nas cinco fontes, em quatro aparelhos, dois temas, dois idiomas e com o alto contraste ligado e desligado; e a ordem do Foco. 170 de 170.
- **Testes repetidos.** Todos os testes do repositório: 510 de 510. `tests/tela-cheia-celular.js` falhou 9 vezes antes do ajuste descrito acima (falha do teste, não do jogo).
- **Capturas.** Conferidas pelo Claude no computador e no iPhone SE, nos dois temas: partida depois de um erro, resumo, gráfico e trocas.
- **Aparelho físico.** Pendente, na [Issue #42](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/42).

### Pedido 53 · Todas as telas fixas na tela do aparelho

**Versão do jogo:** [3.14](#novidades-da-versão-314). **Issues:** [#36](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/36) e [#23](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/23).

Ideia do usuário no teste da versão 3.12 ([Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30)), guardada na Issue #36 para o próximo ciclo:

> As todas as telas do jogo devem ficar fixas na tela do aparelho em que estão. Igual o modelo da partida

Pedido para fazer, no chat do projeto, em 14/12/2026:

> A questão da rolagem (issue#23) será resolvida pelas telas fixas.
>
> Vamos pegar as coisas  combinadas para o proximo ciclo e fazer uma PR que junte elas todas, daí eu testo depois.

**Interpretação.** "Fixas na tela do aparelho, igual o modelo da partida" foi lido assim: a página nunca rola nem "puxa", e cada tela ocupa exatamente o espaço entre a barra do topo e o rodapé. Como o menu, o resumo, as estatísticas e as configurações têm mais conteúdo do que cabe num celular, o que não cabe rola dentro de uma caixa da própria tela (uma das soluções da Issue #36), e os botões principais ficam presos, sempre à vista. No computador, as telas ficaram mais compactas em janelas baixas, para o menu e o resumo caberem sem rolar na janela do usuário (1536 × 684). As abas nas configurações, outra solução citada na Issue, não foram usadas: a caixa que rola resolveu sem mudar a organização da tela. A Issue #23 (partida com o teclado na tela no computador) foi resolvida junto, como o usuário disse: a partida agora ocupa a altura da janela e as teclas diminuem com ela.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Página parada | A página não rola em nenhuma tela, nem com a rodinha do mouse, nem ao arrastar o dedo. A barra do topo fica em cima e o rodapé, com a versão, fica embaixo. | [Interface · Telas fixas](modulos/interface.md#telas-fixas) |
| Menu | No computador, as duas colunas cabem na janela, com **Iniciar jogo** no pé do painel; em janelas de até 900 px e de até 760 px de altura, o menu fica mais compacto. No celular, o menu rola por dentro e **Iniciar jogo** fica preso embaixo. Mudar uma escolha não volta a tela para o topo. | [Interface · Menu principal](modulos/interface.md#menu-principal) |
| Resumo | **Repetir partida** e **Voltar ao menu** foram para o pé da tela, sempre à vista; **Escolher outra partida** e **Compartilhar resultado** ficaram lado a lado, abaixo da caixa de pontuação. No computador, a caixa de pontuação e a tabela rolam por dentro, cada uma na sua coluna. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) |
| Estatísticas e configurações | O título e as abas ficam parados; só o conteúdo rola, numa caixa que se apaga em degradê embaixo. | [Interface · Telas fixas](modulos/interface.md#telas-fixas) |
| Toque no celular | Arrastar o dedo só rola uma caixa que tem o que rolar; fora dela, nada se mexe. A barra de **Transições** continua deslizando. | [Interface · Telas fixas](modulos/interface.md#telas-fixas) |
| Teclado na tela no computador (Issue #23) | A partida ocupa a altura da janela, até 820 px, e as teclas vão de 58 px a 40 px conforme a altura. Numa janela de 1536 × 684, a partida passava 43 px da janela; agora cabe. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Branch empilhado.** A versão 3.13 ainda está em teste no [PR #43](https://github.com/helvecior/Jogo-Operacoes-Matematicas/pull/43). Para não haver conflito, o branch `versao/3.14` saiu do `versao/3.13`, e o pull request da 3.14 aponta para o `versao/3.13`. Assim ele mostra só as mudanças da 3.14. Quando o PR #43 entrar no `main` e o branch dele for apagado, o GitHub passa o pull request da 3.14 a apontar para o `main` sozinho.
- **Testes antigos.** `tests/sem-rolagem-computador.js` continua medindo a página; agora ela nunca rola, então a conta do resumo passa sempre.

#### Verificação

- **Teste automático.** Novo `tests/telas-fixas.js` (partes 1 e 2): em quatro janelas de computador (1366 × 860, 1536 × 684, 1280 × 560 e 1024 × 600) e três celulares (iPhone 13, iPhone SE e 320 px), nos dois temas, nenhuma tela rola a página nem a área das telas; os botões principais ficam dentro da janela; a caixa das estatísticas e das configurações rola; no celular, a caixa do menu fica no mesmo ponto ao mudar a dificuldade, e o toque fora de uma caixa que rola não move nada; com 684 px de altura ou mais, o menu cabe sem rolar nem por dentro. Com o teclado na tela, a partida cabe em seis janelas, com teclas de pelo menos 38 px.
- **Testes repetidos.** Todos os testes do repositório passaram sem mudança: 510 de 510 nos outros doze arquivos.
- **Capturas.** Conferidas pelo Claude no computador (1536 × 684, 1366 × 860 e 1024 × 600) e no celular (iPhone 13 e iPhone SE), nos dois temas: menu, resumo com a tabela e com o gráfico, estatísticas, configurações e partida com o teclado na tela.
- **Aparelho físico.** Pendente, na Issue de teste da versão 3.14.

### Pedido 54 · Fantasma vermelho quando o jogador fica para trás

**Versão do jogo:** [3.14](#novidades-da-versão-314). **Issue:** [#37](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/37).

Ideia do usuário no teste da versão 3.12 ([Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30)), guardada na Issue #37 para o próximo ciclo:

> A cor do fantasma fica vermelha quando você ficou para trás, e ver quando você ficou à frente dele na partida.

Pedido para fazer, no chat do projeto, em 14/12/2026: o mesmo do [Pedido 53](#pedido-53--todas-as-telas-fixas-na-tela-do-aparelho) ("Vamos pegar as coisas combinadas para o proximo ciclo e fazer uma PR que junte elas todas").

**Interpretação.** "Ver quando você ficou à frente" foi feito com a cor verde, a mesma do acerto, como a Issue sugeria. "Para trás" e "à frente" contam questões resolvidas: o fantasma está à frente quando já resolveu mais questões que o jogador no mesmo tempo. No empate, como no começo da partida, o fantasma fica na cor neutra de antes. O texto **Fantasma n/10** muda de cor junto com o marcador.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Fantasma vermelho | Quando o fantasma resolveu mais questões, o marcador dele fica vermelho, com contorno contínuo e um brilho leve, e o texto **Fantasma n/10** também fica vermelho. | [Partida · Fantasma do recorde](modulos/partida.md#fantasma-do-recorde) e [Arte · Sinais durante a partida](arte/README.md#sinais-durante-a-partida) |
| Fantasma verde | Quando o jogador resolveu mais, o marcador continua tracejado e fica verde, assim como o texto. | [Arte · Sinais durante a partida](arte/README.md#sinais-durante-a-partida) |

#### Verificação

- **Teste automático.** `tests/telas-fixas.js` (parte 3): no computador e no iPhone 13, nos dois temas e com o alto contraste ligado e desligado, o marcador e o texto ficam na cor do erro quando o jogador está atrás, na cor do acerto quando está à frente e neutros no empate.
- **Aparelho físico.** Pendente, na Issue de teste da versão 3.14.

### Pedido 55 · Multiplication dentro do botão com a Atkinson Hyperlegible

**Versão do jogo:** [3.14](#novidades-da-versão-314). **Issue:** [#40](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/40).

Defeito encontrado pelos testes automáticos no GitHub Actions: no iPhone 13 simulado, com a Atkinson Hyperlegible e o jogo em inglês, **Multiplication** passava 1 px do botão. Pedido para fazer, no chat do projeto, em 14/12/2026: o mesmo do [Pedido 53](#pedido-53--todas-as-telas-fixas-na-tela-do-aparelho) ("Vamos pegar as coisas combinadas para o proximo ciclo e fazer uma PR que junte elas todas").

**Interpretação.** A correção é a que a Issue descreve: o ajuste do tamanho da letra se repete até o texto caber, como já fazia a tabela do resumo.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Ajuste repetido | Os textos que diminuem para caber (nomes das operações, títulos, números grandes, seletores) medem de novo depois de diminuir e repetem o ajuste, até quatro vezes. | [Interface · Largura das telas](modulos/interface.md#largura-das-telas) |

#### O que não pertence a nenhum módulo

- **Como o teste imita o defeito.** No ambiente do Claude, a Atkinson cabe com folga, e o defeito só aparecia no computador do GitHub. O teste novo coloca 2 px fixos entre as letras, que não diminuem com a letra, como o negrito largo de lá. Com um só ajuste, **Multiplication** passava 3 px do botão no iPhone 13; com o ajuste repetido, cabe com 10,9 px de letra.
- **GitHub Actions.** Os testes automáticos do GitHub entraram no `main` pelo PR #46 e chegaram a este branch. Lá, `tests/nomes-das-operacoes.js` passou em todos os casos, com **Multiplication** dentro do botão: o defeito está corrigido.
- **Ajustes depois do GitHub.** A primeira rodada de `tests/telas-fixas.js` no GitHub teve duas falhas, causadas pelas fontes mais largas de lá. Uma era do próprio teste: com os 2 px artificiais entre as letras, os nomes cabiam, mas a letra ficava abaixo de 10 px; agora, com o espaço artificial, o teste só confere que o nome cabe, e a letra mínima de 10 px continua conferida sem esse espaço. A outra era do jogo: em 1366 × 860, com uma fonte larga, o título ocupava três linhas e a coluna da esquerda do menu passava 42 px da janela. Agora, em janelas de até 900 px de altura, o título diminui com a altura, só o modo selecionado mostra a descrição e a lista de modos fica mais junta, como já acontecia até 820 px.

#### Verificação

- **Teste automático.** `tests/telas-fixas.js` (parte 4): no iPhone 13, no iPhone SE e em 320 px, com 2 px entre as letras, e nas janelas baixas do computador (1536 × 684, 1280 × 560 e 1024 × 600), nos dois idiomas, com a fonte do sistema e com a Atkinson Hyperlegible, os nomes das operações cabem com letra de pelo menos 10 px. `tests/nomes-das-operacoes.js` repetido sem mudança.
- **Aparelho físico.** Pendente, na Issue de teste da versão 3.14.

### Pedido 56 · Algarismo errado sem o sinal numa resposta negativa

**Versão do jogo:** [3.13.1](#novidades-da-versão-313). **Issue:** [#52](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/52).

Itens 6 e 7 do teste da versão 3.13 ([Issue #42](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/42)), no computador:

> 6. imagem: testei o erro de um dígito para o resultado de um dígito na subtração e não considerou como erro.
>
> 7. imagem: quando o resultado digitado é negativo, ele percebe o erro do cálculo

**Interpretação.** Em 1 − 8 = −7, digitar `4` não contava, porque o tamanho da resposta incluía o sinal de menos (`−7` tem dois sinais). Para o usuário, um algarismo errado numa resposta de um algarismo é um erro, com ou sem o sinal. A exceção que ficou: os algarismos certos sem o sinal (`7`) esperam, porque no celular o sinal entra depois, pela tecla `−`.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tamanho sem o sinal | O tamanho da resposta não conta mais o sinal de menos, nem no número digitado. `4` em 1 − 8 conta na hora, como `−4`. `7` sem o sinal fica no campo; **Conferir** com ele conta um erro. | [Partida · Digitação e conferência](modulos/partida.md#digitação-e-conferência) |

#### O que não pertence a nenhum módulo

- **Número do pedido.** Os números 53 a 55 são da versão 3.14, feita num branch em cima deste.
- **Versão.** Ajuste pequeno, por isso 3.13 → 3.13.1. A linha da release passou para `v3.13.1`, porque a 3.13 ainda não entrou no `main`.

#### Verificação

- **Teste automático.** `tests/contagem-de-erros.js` confere `5`, `4` e `−4` em 3 − 8 = −5 e `1`, `12` e `13` em 3 − 15 = −12, 171 de 171.
- **Testes repetidos.** No GitHub Actions, a cada push.
- **Aparelho físico.** Pendente, na [Issue #42](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/42).

### Pedido 57 · Ajustes do teste da versão 3.14

**Versão do jogo:** [3.14.1](#novidades-da-versão-314). **Issues:** [#47](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/47), [#48](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/48), [#49](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/49), [#50](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/50) e [#51](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/51).

Resultado do teste em aparelho do link com as versões 3.13 e 3.14 ([Issue #42](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/42) e [Issue #44](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/44)), enviado pelo usuário no chat do projeto em 15/12/2026:

> TESTE DA VERSÃO:
> Issue de teste: #42
> Tudo o que não está escrito abaixo foi testado e funcionou.
>
> ━━ COMPUTADOR ━━
> Aparelho e navegador:
>
> ❌ Não funcionou:
>
> *
>
>
> 🟡 Funciona, mas deve ficar diferente:
>
> * a cor do fantasma mudou, só que o efeito não ficou tão exagerado assim, 3,5 segundos atrás ficou com a cor meio cinza, poderíamos fazer um gradiente das  cores combinadas
>
>
> 1. imagem
>
> * olhe o tempo que fiquei para trás, mesmo assim o fantasma não ficou vermelho
> * quando eu chego antes do fantasma ele está ficando verde (efeito certo)
>
>
> 2.  imagem: a janela do jogo está ocupando metade da tela, eu não gostei do jeito que  as caixas estão dispostas na tela quando ela não está cheia. Precisa de ser melhorada a divisão dos elementos da tela quando
>
> 3. imagem: os elementos persistentes da tela estão com efeito feio ao passar por cima de outros elementos (gráfico no exemplo)
>
> 4. e 5. imagens: a partir de um certo tamanho de janela, a caixa que contém as operações fica de um tamanho diferente do padrão usual (a proporção está diferente do comum dos outros tamanhos)
>
> 6. imagem: testei o erro de um dígito para o resultado de um dígito na subtração e não considerou como erro.
>
> 7. imagem: quando o resultado digitado é negativo, ele percebe o erro do cálculo
> ━━ CELULAR ━━
> Aparelho e navegador:
>
> ❌ Não funcionou:
> -
>
> 🟡 Funciona, mas deve ficar diferente:
> -
>
> ⏭ Não testei:
> -
>
> 💡 Ideias novas:
>
> 1. Colocar para quando o tempo passar de 60 segundos, mudar para a contagem em minutos.
> 2. retirar das configurações:
>    1. seção do tema (já tem no canto superior direito)
>    2. seção de troca de idioma das configurações (á que tem ela na parte superior direita)
>    3. seção de transições (isso era só para mim e para testar as velocidades)
>
> 3. Mover a seção de dados e backup para o fim da tela da seção de estatísticas

**Interpretação.** O usuário escreveu "Issue de teste: #42", mas o link trazia as duas versões; cada item foi anotado na Issue da versão dele. Os itens 6 e 7 são da 3.13 e viraram o [Pedido 56](#pedido-56--algarismo-errado-sem-o-sinal-numa-resposta-negativa). As ideias novas viraram as Issues [#53](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/53), [#54](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/54) e [#55](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/55), para o próximo ciclo, porque o pull request está em teste. O resto é da 3.14:

- "Gradiente das cores combinadas" foi lido como um degradê entre a cor neutra e o vermelho (ou o verde), conforme a distância em segundos, com a cor cheia a partir de 3 s, para que 3,5 s atrás já fique bem vermelho.
- Imagem 1: o fantasma da comparação no resumo também fica vermelho quando chega antes.
- Imagem 2 (frase incompleta no fim): com a janela pela metade, o resumo usa uma coluna; as caixas passam a ter a mesma largura e ficam no centro.
- Imagem 3: os "elementos persistentes" são os botões presos no pé da tela; eles ganharam uma faixa da largura toda, com fundo próprio, no resumo e no menu do celular.
- Imagens 4 e 5: em janelas de 640 px de largura ou menos, a partida encolhia até a largura do conteúdo; agora ocupa a largura da janela.

#### Mudanças no jogo e onde foram registradas

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Fantasma em degradê ([#47](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/47)) | A cor do marcador e do texto **Fantasma n/10** mistura a cor neutra com o vermelho ou o verde, na proporção da distância em segundos (0% no empate, 100% a partir de 3 s). A distância parte do último acerto e muda com o relógio enquanto o jogador pensa. | [Partida · Fantasma do recorde](modulos/partida.md#fantasma-do-recorde) e [Arte · Sinais durante a partida](arte/README.md#sinais-durante-a-partida) |
| Fantasma vermelho no resumo ([#48](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/48)) | Na mensagem "O fantasma chegou ... antes", o fantasma fica na cor do erro. | [Arte · Fantasma da comparação](arte/README.md#fantasma-da-comparação) |
| Resumo em janela estreita ([#49](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/49)) | Até 980 px de largura, as caixas do resumo têm a mesma largura, até 760 px, numa coluna no centro. | [Interface · Tela de resultados](modulos/interface.md#tela-de-resultados) |
| Faixa presa no pé ([#50](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/50)) | **Repetir partida** e **Voltar ao menu** (e **Iniciar jogo**, no menu do celular) ficam numa faixa da largura toda, com o fundo da tela quase opaco, um leve desfoque e uma linha em cima. | [Interface · Telas fixas](modulos/interface.md#telas-fixas) |
| Partida em janela pequena ([#51](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/51)) | Com 640 px de largura ou menos, sem o teclado do jogo, a partida ocupa a largura da janela, o campo cresce (pelo menos 140 px) e, a partir de 400 px, **Conferir resposta** fica numa linha. | [Interface · Durante a partida](modulos/interface.md#durante-a-partida) |

#### O que não pertence a nenhum módulo

- **Versão.** Ajustes pedidos no teste, por isso 3.14 → 3.14.1. A linha da release passou para `v3.14.1`, porque a 3.14 ainda não entrou no `main`.
- **Correção da 3.13.1.** O `versao/3.13`, com o Pedido 56, foi juntado a este branch antes destes ajustes.
- **Testes em aparelho.** As listas de `docs/testes-em-aparelho.md` mudaram para o degradê, o fantasma do resumo e as janelas estreitas e pequenas.
- **GitHub Actions.** Na primeira rodada, `tests/ajustes-3-14-1.js` falhou só em 390 × 560: com as fontes mais largas de lá, o botão ficava mais largo e o campo, com 88 px. Era um defeito do jogo, não do teste: o campo agora tem pelo menos 140 px (ou 45% da linha), e o teste exige 130 px.

#### Verificação

- **Teste automático.** Novo `tests/ajustes-3-14-1.js`, 28 de 28; ele falha em todos os casos com o código da 3.14. `tests/telas-fixas.js` (parte 3) passou a conferir o empate exato.
- **Testes repetidos.** Todos os outros treze arquivos passaram: 711 de 711, com `tests/contagem-de-erros.js` da 3.13.1 (171) e `tests/telas-fixas.js` (200). No total, 739 de 739.
- **Capturas.** Conferidas pelo Claude: resumo em 926 × 850 (com o gráfico rolado até a faixa), partida em 390 × 560, 440 × 330 e 600 × 480, menu e resumo no iPhone 13, nos dois temas.
- **Aparelho físico.** Pendente, na [Issue #44](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/44).

## Parte 3 · Antes da edição Pro

#### Linha do tempo do protótipo

O protótipo foi feito com o ChatGPT entre 13 e 30 de novembro de 2026. Cada linha abaixo é um commit, isto é, uma "foto" do repositório guardada pelo Git com data e descrição. O código curto, como `5a43665`, identifica a foto. O link do código mostra o que mudou nesse commit; o link do arquivo mostra o jogo exatamente como ele era nesse dia.

O arquivo do jogo trocou de nome várias vezes. Por isso a coluna "Nome do arquivo" muda de uma linha para outra.

| Data | Commit | Release | O que é | Nome do arquivo naquele dia |
| --- | --- | --- | --- | --- |
| 13/11 | [`b0c2503`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/b0c2503) a [`eb9d938`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/eb9d938) | — | **Documento piloto**, em oito commits ("Versão Original 01" a "03" e "Versão Reestruturada 1.0" a "2.0"). É o plano do jogo, escrito antes do código e usado como pedido ao ChatGPT. Ainda não é o jogo. A última versão é a de `legacy-files/documento-piloto.md`. | `Documento Piloto`: [primeira](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/b0c2503/Documento%20Piloto) e [última](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/eb9d938/Documento%20Piloto) |
| 13/11 | [`5a43665`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/5a43665) | `v1.0` | **Primeiro jogo em HTML.** O título da página diz "Teste 3.0". Uma cópia igual está em `legacy-files/codigo-do-jogo-executavel.html`. | `Programa/Código do jogo executavel.html`: [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/5a43665/Programa/C%C3%B3digo%20do%20jogo%20executavel.html) |
| 13/11 | [`75815f6`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/75815f6) | — | **Segunda versão.** A tela mostra "Versão de teste 2 · Windows · Linux · Mobile". | `Programa/Código do jogo executavel.html`: [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/75815f6/Programa/C%C3%B3digo%20do%20jogo%20executavel.html) |
| 23/11 | [`818bf7f`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/818bf7f) | — | **Versão feita para o iPhone**, que substituiu a anterior. Muda o visual e o título passa a ser "Treino matemático". | `game_versions/Código do jogo executavel.html`: [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/818bf7f/game_versions/C%C3%B3digo%20do%20jogo%20executavel.html) |
| 24/11 | [`1d48c86`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/1d48c86) | `v1.2` | **A mesma versão do iPhone com o nome definitivo**, e os primeiros módulos em `docs/`. | `game_versions/Codigo-do-jogo.html`: [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/1d48c86/game_versions/Codigo-do-jogo.html) |
| 30/11 | [`6fbc14d`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/6fbc14d) | — | **Abertura e transição dos menus**, com as ilustrações. | [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/6fbc14d/game_versions/Codigo-do-jogo.html) |
| 30/11 | [`c8a2c6c`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/c8a2c6c) | — | **Estatísticas novas.** Última mudança no código do protótipo: é o `Codigo-do-jogo.html` de hoje. | [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/c8a2c6c/game_versions/Codigo-do-jogo.html) |
| 30/11 | [`5a25747`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/5a25747) | `v1.3` | **Último commit do protótipo**, com o módulo de pontuação novo. O código do jogo é o mesmo de `c8a2c6c`. | [abrir o arquivo](https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/5a25747/game_versions/Codigo-do-jogo.html) |
| 08/12 | [`6e7957e`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commit/6e7957e) | `v3.0` | **Edição Pro**, escrita do zero. Não reaproveita o código do protótipo. Daqui em diante, veja a [Parte 1](#parte-1--novidades-por-versão). | `game_versions/Operacoes-Pro.html` |

A lista completa de commits fica em [Commits do repositório](https://github.com/helvecior/Jogo-Operacoes-Matematicas/commits/main). As releases ainda precisam ser criadas pelo usuário no site.

#### Como abrir uma versão antiga

O GitHub mostra um arquivo HTML como texto, sem rodar o jogo. Para jogar, o arquivo precisa ser baixado e aberto no navegador.

1. **Pelo link do arquivo.** Clique no link da tabela. Na página do arquivo, clique no botão de baixar ("Download raw file", o ícone de seta para baixo, no alto à direita do código). Abra o arquivo baixado com um clique duplo, ou arraste-o para o navegador.
2. **Pela release.** Depois que as releases `v1.0`, `v1.2` e `v1.3` forem criadas, abra a página de [Releases](https://github.com/helvecior/Jogo-Operacoes-Matematicas/releases), baixe o "Source code (zip)" da versão, descompacte e abra o arquivo do jogo dessa versão.
3. **Pelo Git no computador.** Com o repositório baixado, o comando abaixo copia o jogo de um commit para um arquivo novo, sem mexer no resto:

   ```
   git show 5a43665:"Programa/Código do jogo executavel.html" > jogo-v1.0.html
   ```

   Troque o código do commit e o nome do arquivo pelos da linha que quiser ver.

As conversas com o ChatGPT não estão no repositório: ficam na conta do ChatGPT. O que foi guardado delas aqui é o documento piloto e os três pedidos abaixo.

#### Pedidos e relatórios do protótipo

Estes pedidos foram feitos antes da edição Pro e geraram o protótipo `game_versions/Codigo-do-jogo.html` e os módulos. Até o pedido 13, cada um ficava num arquivo próprio em `arquivos-ia/prompts/`, e dois deles tinham um relatório em `arquivos-ia/relatorios/`. Os pedidos estão copiados palavra por palavra. Dos relatórios, ficou aqui o que não está em nenhum módulo.

#### Pontuação

Pedido que originou o [módulo de pontuação](modulos/pontuacao.md).

> vamos mudar o esquema de pontuacão do jogo para torná-lo mais interessante e desafiador. Atualmente, os jogadores recebem pontos apenas por completar operações matemáticas corretamente.
>
> A nova proposta é adicionar a pontuação baseada tanto tempo de resposta (aspecto de velocidade) quanto na dificuldade das operações realizadas.
>
> Organize um novo esquema de pontuação para o jogo, considerando os seguintes fornecidos.
>
> Altere o arquivo enviado parap a refletir as mudanças no esquema de pontuação.

#### Estatísticas

Pedido que originou o [módulo de estatísticas](modulos/estatisticas.md), a partir do site TabuadaPro.

> **Modificação do Módulo Estatística.**
>
> Seu papel como I.A.: programador de jogos e sites.
>
> Arquivo a ser modificado: estatísticas.md
>
> Site a ser consultado: <https://tabuadapro.com.br/>
>
> O que fazer:
>
> - Consulte a seção "ver meu progresso & conquistas"
> - Refaça o documento enviado para que ele corresponda às características consultadas no site do tabuada pro.
> - Descreva as regras que estão no site e as funcionalidades. (esse arquivo será usado como referência para o desenvolvimento do módulo estatísticas do jogo em um prompt para o chat gpt)
>
> > nota: As regras do site serão adaptadas para se adequar aos modos de jogo do nosso projeto. Basicamente estamos copiado as regras
> > e adaptando-as para o nosso contexto.
>
> O que considerar:
>
> - A seção de estatísticas por categoria
> - A seção de Estatisticas por categoria de operação e dificuldade.
> - A seção de Estatísticas gerais
> - A seção de Domínio por Operação e Tabuada
> - A seção de Frequência de estudo
>
> O que não considerar:
>
> - modos que não tem no meu jogo.
> - A seção de conquistas
> - A seção de Resumo do Modo Progressivo
> - A seção de domínio de regra tres
> - Funcionalidades que não oferecemos
>
> > Faça um relatório separado que fale o que foi descartado na apropriação.  

##### Relatório de descartes e adaptações (29 de novembro de 2026)

A consulta partiu de **Ver Meu Progresso & Conquistas**, na página inicial do TabuadaPro. Foram abertos os detalhes das quatro operações e uma tabuada de cada uma. A implementação pública do painel permitiu verificar os cálculos de domínio, os critérios para comparar tabuadas e a regra da sequência de dias. [TabuadaPro](https://tabuadapro.com.br/) · [Código público consultado, versão indicada pelo site](https://tabuadapro.com.br/script.js?v=4.6.0)

**O que ficou fora do módulo**

| Recurso da referência | O que foi descartado | Motivo |
| --- | --- | --- |
| Conquistas | Catálogo, medalhas, prévia, contagem de desbloqueios e requisitos de cada conquista. | O escopo pedido é acompanhar o treino. O domínio de uma conta é um indicador que pode subir ou cair. |
| Modo Progressivo e seus recordes | Resumo, evolução de nível, desafios de 1 e 3 minutos, Sobrevivência, vidas, sequências de acertos e recordes dessas modalidades. | As partidas do projeto terminam após resolver a quantidade escolhida. A dificuldade Especial tem regras próprias e não corresponde ao Progressivo. |
| Regra de três | Resumo, detalhes de proporção direta e inversa, níveis e estatísticas dessa categoria. | O gerador do projeto oferece quatro operações aritméticas. |
| Nível de perfil e combos | Nível atual do jogador, multiplicadores de sequência e recorde de combo. | O projeto já define os pontos por acerto e o bônus por velocidade. A sequência de **dias de estudo** permanece no calendário. |
| Tabuada Focada e formatos de resposta do site | Entrada de treino exclusivo de uma tabuada, alternativas e fatores ocultos como modalidades ou dimensões do histórico. | As configurações do jogo são operação, dificuldade, variação quando aplicável e quantidade. Abrir uma tabuada no painel serve para consultar contas. |
| Dificuldades e cronômetros do site | Rótulos Fácil, Normal e Difícil, suas faixas de números, limites de tempo e fórmulas próprias de bônus. | O gerador e o módulo de pontuação do projeto já definem esses comportamentos. O tempo medido para as estatísticas continua incluindo tentativas incorretas. |
| Bloco autônomo de recordes pessoais | Um painel extra repetindo tempos, pontos e comparações já exibidos. | Melhor tempo e pontuação ficam nos cartões e no detalhe por dificuldade. Os destaques dos números ficam no domínio. |
| Ações de limpeza do site | Dois comandos separados de limpeza e seu efeito sobre o perfil. | O arquivo enviado já define uma única ação para reiniciar estatísticas, com três confirmações. |
| Outros recursos de treino | Gráfico de velocidade do resumo da sessão e priorização de perguntas para treinos futuros. | O pedido trata do histórico. A consulta de domínio oferece dados para revisão sem modificar o gerador nem o resumo da partida. |

**Como as cinco áreas foram aproveitadas**

| Área solicitada | Regra verificada na referência | Decisão para o nosso jogo |
| --- | --- | --- |
| Estatísticas gerais | O painel reúne volume de respostas e partidas, pontos, precisão e duração média. A precisão usa respostas corretas sobre o total respondido. | Cada conferência válida é uma tentativa. O painel distingue tentativas de questões resolvidas, pois o jogador pode errar várias vezes antes de acertar. O histórico consolida partidas concluídas. |
| Categoria | Cada cartão mostra a precisão, o total de respostas, o recorde de pontos e o melhor tempo. O recorde é o maior placar final. O melhor tempo exige uma sessão que chegou à quantidade prevista de respostas. | O melhor tempo exige que o jogador resolva todas as questões. Uma nova tentativa não elimina a partida da disputa. Identificamos a quantidade de questões junto ao tempo e ao recorde de pontos. |
| Operação e dificuldade | O quadro comum observado resume cada operação. No painel consultado, os detalhes por dificuldade aparecem associados a recursos específicos, como os recordes progressivos e a regra de três. | O detalhe clássico por operação e dificuldade é uma adaptação solicitada. Contém os seis modos do projeto e distingue as variações internas da divisão. As dificuldades da referência não têm correspondência direta com as nossas. |
| Domínio | O site abre operação, tabuada e fato. Em cada operação, avalia 100 posições de 1 a 10. A partir da primeira tentativa, um fato com precisão de pelo menos 80% conta como dominado. A barra da operação mede quantas posições atingiram esse limiar. | Mantivemos o limiar e a navegação, com tabuadas de 1 a 9. O percentual da operação usa fatos distintos. Pares invertidos se referem ao mesmo histórico na soma e na multiplicação. |
| Frequência | O calendário apresenta atividade por data, total de dias distintos e sequências atual e máxima. A sequência permanece ativa se houve treino ontem. Os contadores consideram também datas que já saíram da grade anual. | A data local de conclusão marca o dia, uma vez, para qualquer operação. Datas futuras completam a semana visualmente. As estatísticas de calendário funcionam com o histórico salvo no dispositivo. |

**Decisões que afetam a leitura dos números**

- **Domínio e destaque usam critérios diferentes.** No mapa do site, um único acerto já pode dominar um fato. Para escolher a tabuada de multiplicação mais forte ou mais fraca, o site só compara números com pelo menos cinco respostas. Mantivemos esses dois critérios e estendemos a comparação por número às quatro operações. No caso de empate, o projeto mostra todos os empatados.
- **O denominador acompanha a unidade contada.** O arquivo enviado exige um registro para o par `7 × 8` e `8 × 7`. Aplicamos o mesmo princípio a `7 + 8` e `8 + 7`, que também são espelhados no site. Assim, o domínio global considera 45 fatos distintos na adição e na multiplicação e 81 na subtração e na divisão. Cada tabuada individual continua exibindo nove contas.
- **O número de referência depende da operação.** O arquivo enviado deixava a atribuição em aberto. Adotamos as parcelas e os fatores entre 1 e 9, contados uma vez por valor. Nas operações inversas, seguimos as famílias do site: o subtraendo identifica a família da subtração e o divisor identifica a da divisão. O resultado determina se há uma célula correspondente no mapa básico. Resultados negativos, quocientes decimais e operandos maiores continuam válidos nas estatísticas da partida.
- **Dados insuficientes ficam visíveis.** Na tela inicial do site, alguns indicadores sem histórico aparecem zerados. O jogo conserva zero para contagens e para a cobertura inicial do mapa. Para precisão, médias ou recordes ainda sem observação, o documento determina uma indicação de ausência de dados.

Os casos com resultados esperados estão no final do [módulo de estatísticas](modulos/estatisticas.md).

#### Animação de abertura e transição dos menus

Pedido que originou a animação de abertura e a transição dos menus do protótipo (v1.2 · dev).

> **Criando a animação de abertura do menu principal**
>
> **O que vamos criar é a animação que ocorre logo ao abrir o jogo ou menu principal (não a partida), ela sempre ocorrerá ao abrir o jogo. Vamos para suas características**
>
> - é uma transição que vai transparecendo aos poucos, até ficar invisível
> - terão símbolos matemáticos diversos em movimento
> - esse símbolos crescerão se aglitinando em direção à tela.
> - deverá ter uma duração ajustável, para que eu possa testar diferentes durações
>
> **Regras para você na entrega**
>
> - Você deverá me entregar uma versão da animação que eu possa testar, com os valores ajustáveis para que eu possa escolher a versão que mais me agrada.
> - Faça uma caixa que eu possa manipular os valores na sua resposta para que eu teste versões diferentes
> - Essa caixa deverá ter um botão de criar saves da versão que eu gostei dos valores que escolhi
> - Deverá ter obrigatoriamente, uma versão para tema escuro e outra para tema claro.
>
> **Restrições**
>
> - Você não deverá integrar a animação no meu código antes de eu aprovar a versão que você me enviar, então não faça nenhuma integração no código do projeto antes de eu aprovar a versão que você me enviar.
> - Ignore a pasta legacy-files e o iphonepromptversion.
>
> **Regras que vão ser usadas no aplicativo (para você entender o que é o aplicativo e como a animação vai se comportar)**
>
> - Essa animação deverá ser executada todas as vezes em que o usuário abre o aplicativo.
> - Não deverá ser executada antes da introdução que explica o jogo. Deverá ser executada apenas depois que esse menu for fechado. (esse menu só aparece uma vez no jogo sem que o usuário peça, que é na primeira vez que ele acessa o site).

##### Relatório da transição dos menus (30 de novembro de 2026)

**Do primeiro pedido à integração**

| Etapa da conversa | Pedido e decisão |
| --- | --- |
| Prévia isolada | Experimentar símbolos que crescem, convergem e desaparecem, regular a duração, comparar temas e salvar combinações. A primeira entrega ficou separada do jogo para avaliação. |
| Correção dos destinos | Aplicar o efeito à abertura do menu principal e ao menu de fim da partida. A introdução do primeiro acesso tem precedência. A troca entre questões conserva o feedback habitual do jogo. |
| Direção de arte | Dar identidade própria ao tema claro. A referência passou a ser uma prancha geométrica em marfim, cobalto e laranja queimado. O escuro preservou a referência às órbitas, em azul-noite e menta. |
| Pedido de integração | Implementar a entrada e a saída no código mais recente para todos os aparelhos, criar mais desenhos e entregar as pastas de arte, os módulos e este relatório. |

**Onde está o resultado.** O código está em [`game_versions/Codigo-do-jogo.html`](../game_versions/Codigo-do-jogo.html). A ordem da apresentação e os percursos com animação estão em [Interface](modulos/interface.md). A duração, o código ORB1 e os valores iniciais (3,2 s, 36 símbolos, ampliação de 4,6×, concentração de 78% e espera de 35%) estão em [Configurações](modulos/configuracoes.md). As séries de ilustrações e as fases do movimento, com a cobertura completa aos 42% da duração, estão em [Arte](arte/README.md). A [prévia](../assets/Previa-dos-menus.html) permite trocar o desenho e salvar versões. A base usada foi a revisão `0db95c6` do branch `dev-interface`.

**Verificação feita na época**

Os testes automatizados executaram o JavaScript do HTML com eventos, relógio, armazenamento e dimensões de tela simulados.

| Cenário exercitado | Resultado |
| --- | --- |
| Primeira abertura, fechamento pelo botão, toque fora ou Escape e reabertura da ajuda | A animação esperou o primeiro fechamento. A ajuda manual voltou à tela em uso. |
| Início, pausa no menu, retomada e conclusão de dez questões | As dez respostas produziram um registro no histórico. O relógio excluiu os períodos cobertos e a troca entre questões passou sem o efeito dos menus. |
| Repetir, escolher outra partida e voltar do resumo | Uma única transição por troca. Escolher outra partida devolveu o foco à operação selecionada. |
| Cliques repetidos, perda de visibilidade e preferência por movimento reduzido | A navegação terminou sem sobrepor animações e o jogo aceitou respostas após a revelação. |
| Temas, duração, série, códigos e prévia | Os desenhos mudaram por tema e série. A prévia salvou e recuperou uma combinação nomeada. O jogo aplicou um código válido e informou o erro em um código inválido. |

Foram exercitados os formatos de 320 × 640, 390 × 844 e 1366 × 768. A inspeção visual em navegador e o teste em aparelho físico ficaram pendentes.

## Arquivos alterados

- `game_versions/Operacoes-Pro.html`
- `docs/modulos/*.md` (os sete módulos; nos pedidos 7 a 10, configurações, partida, interface e pontuação; no pedido 16, todos reescritos com as regras atuais)
- `docs/arte/README.md`
- `docs/edicao-pro.md` (no pedido 16, juntado a este documento)
- `docs/tutorial-animacao-transicao.md` (criado no pedido 3, atualizado nos pedidos 10 e 11)
- `assets/Previa-transicoes-fim-de-partida.html` (criado no pedido 4)
- `README.md`
- `assets/` e `legacy-files/` (no pedido 15, cópias repetidas apagadas e nomes sem espaço nem acento)
- `arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md` (no pedido 16, juntado a este documento; no pedido 13, recebeu o histórico e os outros arquivos de `arquivos-ia/prompts/` e `arquivos-ia/relatorios/` foram apagados)
- `docs/versoes-e-pedidos.md` (este documento, criado no pedido 16)
- `CLAUDE.md` e `.github/pull_request_template.md` (criados no pedido 19)
- `game_versions/miniatura.png` e `assets/miniaturas/` (criados no pedido 21)
- `docs/testes-em-aparelho.md` e `.github/ISSUE_TEMPLATE/teste-em-aparelho.md` (criados no pedido 25)
- `game_versions/operacoes-pro.webmanifest`, `assets/pwa/` e `tests/` (criados no pedido 24)
- `docs/distribuicao.md` (pedido 24)
- `tests/sem-rolagem-computador.js` (criado no pedido 27)
- `tests/troca-de-idioma.js` (criado no pedido 29)
- `tests/miniatura-do-link.js` (criado no pedido 30)

[Voltar ao mapa dos módulos](../README.md)
