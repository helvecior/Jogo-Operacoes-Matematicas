# Novidades por versão

Este documento resume as novidades de cada versão da edição Pro, da mais nova para a mais antiga, num lugar só. Cada versão aponta para os pedidos que a geraram e traz a linha **Release**, de onde a tarefa automática do GitHub tira o título e o resumo da release.

Os pedidos ficam nas [Issues](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=is%3Aissue+-label%3Adevice-test), cada uma com a etiqueta da área (o módulo). Os pedidos numerados de antes dessa regra (Pedido 1 a Pedido 57) ficam no [Histórico de pedidos](historico-de-pedidos.md). As regras de como o jogo funciona ficam nos [módulos](../README.md#onde-fazer-cada-alteração), que descrevem sempre o jogo atual.

**Versões:** [3.15](#novidades-da-versão-315), [3.14](#novidades-da-versão-314), [3.13](#novidades-da-versão-313), [3.12](#novidades-da-versão-312), [3.11](#novidades-da-versão-311), [3.10](#novidades-da-versão-310), [3.9](#novidades-da-versão-39), [3.8](#novidades-da-versão-38), [3.7](#novidades-da-versão-37), [3.6](#novidades-da-versão-36), [3.5](#novidades-da-versão-35), [3.4](#novidades-da-versão-34), [3.3](#novidades-da-versão-33), [3.2](#novidades-da-versão-32), [3.1](#novidades-da-versão-31), [3.0](#versão-30--o-que-muda-em-relação-ao-protótipo).

A edição Pro (`game_versions/Operacoes-Pro.html`) é a versão atual do jogo, escrita do zero a partir das regras dos módulos. Ela não reaproveita o código anterior. É um único arquivo HTML que funciona offline no computador e no celular. Usa as regras dos módulos como referência e adota uma identidade visual própria, sem seguir a paleta do protótipo. A paleta da edição Pro está na [seção de arte](arte/README.md#paleta).

Cada versão traz um resumo das novidades e os pedidos que a geraram. As regras completas de cada área estão nos [módulos](../README.md#onde-fazer-cada-alteração).

## Novidades da versão 3.15

**Pedidos:** [#53](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/53), [#54](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/54), [#55](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/55) e [#66](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/66).

**Release v3.15** · Telas mais organizadas · Novidades da versão 3.15: Configurações mais curtas, com o tema e o idioma só nos botões do topo, backup no fim das Estatísticas, tempos acima de 60 segundos em minutos e a ajuda inteira na tela do computador, sem rolar.

| Pedido | O que foi feito |
| --- | --- |
| Configurações mais curtas | Saíram o tema e o idioma, que já estão nos botões do topo, e as transições, que eram só para testar as velocidades. A transição dura 1 s para todos. O aviso de animações desligadas passou para o quadro **Animações**, e **Rever apresentação** fica no fim da tela. [#54](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/54) · [Detalhes](modulos/configuracoes.md) |
| Backup nas Estatísticas | **Dados e backup** saiu das Configurações e fica no fim das quatro abas das Estatísticas, acima de **Reiniciar as Estatísticas**. Importar atualiza os números na hora. [#55](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/55) · [Detalhes](modulos/estatisticas.md#dados-e-backup) |
| Tempos em minutos | A partir de 60 s, os tempos que apareciam em segundos passam para minutos: `1 min 16,9 s` nas frases e na média, e `1:16,9` na tabela e no gráfico. [#53](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/53) · [Detalhes](modulos/interface.md#como-os-tempos-aparecem) |
| Ajuda na tela cheia | No computador, **Como funciona o jogo?** ficou mais larga, com três colunas, e cabe inteira na janela, sem rolar. [#66](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/66) · [Detalhes](modulos/interface.md#primeiro-acesso-e-ajuda) |

**Testes.** Novo `tests/telas-organizadas.js`, 95 de 95: tempos nos dois idiomas; Configurações, botões do topo, backup e resumo com tempos longos no computador, no iPhone 13, no iPhone SE e em 320 px, nos dois temas; e a ajuda em sete janelas de computador, nas cinco fontes e nos dois idiomas. Repetidos sem mudança: 793 testes dos outros quinze arquivos. No total, 888 de 888.

## Novidades da versão 3.14

**Pedidos:** [Pedido 53](historico-de-pedidos.md#pedido-53--todas-as-telas-fixas-na-tela-do-aparelho), [Pedido 54](historico-de-pedidos.md#pedido-54--fantasma-vermelho-quando-o-jogador-fica-para-trás) e [Pedido 55](historico-de-pedidos.md#pedido-55--multiplication-dentro-do-botão-com-a-atkinson-hyperlegible) (versão 3.14), [Pedido 57](historico-de-pedidos.md#pedido-57--ajustes-do-teste-da-versão-314) (versão 3.14.1) , [#59](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/59) (versão 3.14.2), [#67](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/67), [#68](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/68) e [#69](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/69) (versão 3.14.3; pedidos registrados nas Issues). **Issues:** [#36](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/36), [#23](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/23), [#37](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/37), [#40](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/40) e, na 3.14.1, [#47](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/47) a [#51](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/51).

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

## Novidades da versão 3.13

**Release v3.13.1** · Erros contados de verdade e precisão · Novidades das versões 3.13 e 3.13.1: um número errado conta sozinho quando chega ao tamanho da resposta, o mesmo erro conta uma vez só, a precisão com barra colorida substitui a quantidade de erros no resumo, os números errados aparecem riscados, as trocas mais comuns entram nas estatísticas e o Foco treina as contas trocadas.

**Pedidos:** [Pedido 52](historico-de-pedidos.md#pedido-52--contar-os-erros-de-verdade-e-mostrar-a-precisão) (versão 3.13) e [Pedido 56](historico-de-pedidos.md#pedido-56--algarismo-errado-sem-o-sinal-numa-resposta-negativa) (versão 3.13.1). **Issues:** [#41](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/41) e [#52](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/52).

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

## Novidades da versão 3.12

**Release v3.12.1** · Fonte para dislexia e alto contraste · Novidades das versões 3.12 e 3.12.1: fonte Atkinson Hyperlegible para quem tem dislexia, modo de alto contraste nos dois temas, selo dourado com brilho na resposta mais rápida, partida sem o contador de tempo do fantasma e conta no centro do campo no celular.

**Pedidos:** [Pedido 43](historico-de-pedidos.md#pedido-43--fonte-para-dislexia-nas-configurações) e [Pedido 44](historico-de-pedidos.md#pedido-44--modo-de-alto-contraste) (versão 3.12), [Pedido 45](historico-de-pedidos.md#pedido-45--destaque-dourado-da-resposta-mais-rápida), [Pedido 46](historico-de-pedidos.md#pedido-46--símbolos-do-fundo-no-escuro-com-alto-contraste), [Pedido 47](historico-de-pedidos.md#pedido-47--sem-o-contador-de-tempo-do-fantasma-na-partida), [Pedido 48](historico-de-pedidos.md#pedido-48--escolha-da-fonte-atkinson-hyperlegible), [Pedido 49](historico-de-pedidos.md#pedido-49--conta-no-centro-do-campo-no-celular) (versão 3.12.1).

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

## Novidades da versão 3.11

**Release v3.11** · Partida no centro, fantasma em movimento e correções · Novidades da versão 3.11: partida no centro e maior no computador, bônus do acerto sem corte, fantasma do resumo em movimento e mais natural, nomes das operações dentro dos botões no celular e partida parada no modo de app do iPhone.

**Pedidos:** [Pedido 36](historico-de-pedidos.md#pedido-36--partida-parada-no-modo-de-app-do-iphone), [Pedido 37](historico-de-pedidos.md#pedido-37--bônus-do-acerto-sem-corte-no-computador), [Pedido 38](historico-de-pedidos.md#pedido-38--partida-no-centro-e-maior-no-computador), [Pedido 39](historico-de-pedidos.md#pedido-39--fantasma-do-resumo-em-movimento-e-mais-natural) e [Pedido 40](historico-de-pedidos.md#pedido-40--nomes-das-operações-dentro-dos-botões-no-celular).

| Pedido | O que foi feito |
| --- | --- |
| Partida parada no modo de app | Com o jogo aberto pelo ícone da Tela de Início do iPhone, a partida não rola mais um pouquinho ao arrastar o dedo. [Detalhes](modulos/interface.md#durante-a-partida) |
| Bônus do acerto inteiro | No computador, os pontos e o tempo de cada acerto aparecem inteiros acima do contador **Pontos**, sem serem cortados pela barra do topo. [Detalhes](modulos/interface.md#durante-a-partida) |
| Partida no centro e maior | No computador, a partida ocupa a altura da janela: o painel da conta cresce, a conta, o campo e o botão ficam maiores e no meio dele, e não sobra faixa vazia embaixo. [Detalhes](modulos/interface.md#durante-a-partida) |
| Fantasma do resumo em movimento | A mensagem da comparação com o fantasma tem sempre um fantasma em movimento e texto em onda, também na vitória e quando ele chega antes. O fantasma agora flutua sem tocar o chão, de um lado para o outro, com a barra do lençol ondulando e os olhos piscando, no lugar da volta completa no ar. [Detalhes](arte/README.md#fantasma-da-comparação) |
| Nomes das operações no celular | No menu do celular, os botões das operações ficam em duas linhas de dois, e **Multiplicação** não vaza mais para fora do botão, em nenhuma fonte e em nenhum idioma. [Detalhes](modulos/interface.md#menu-principal) |

**Testes.** `tests/tela-cheia-celular.js` passou a simular o modo de app: 13 de 13 passaram. Novo `tests/partida-no-computador.js`: o bônus do acerto fica abaixo da barra do topo e a partida fica no centro, em seis janelas, 24 de 24. Novo `tests/fantasma-do-resumo.js`: o fantasma se mexe e o texto ondula nos três resultados, e tudo para com as animações desligadas, 24 de 24. Novo `tests/nomes-das-operacoes.js`: os nomes das operações cabem nos botões em quatro larguras, duas línguas, quatro fontes e dois temas, 64 de 64. Repetidos: `tests/sem-rolagem-computador.js` (40 de 40), `tests/troca-de-idioma.js` (6 de 6) e `tests/miniatura-do-link.js` (4 de 4).

## Novidades da versão 3.10

**Release v3.10.2** · Tela inteira no celular e correções · Novidades das versões 3.8 a 3.10.2: gráfico do resumo e tabela novos, desenhos do protótipo no fundo, miniatura do link, partida ocupando a tela toda do celular, Esc que volta ao menu, telas sem rolar à toa e as correções do teste no iPhone.

**Pedidos:** [Pedido 24](historico-de-pedidos.md#pedido-24--jogo-ocupando-a-tela-inteira-do-celular) (versão 3.10), [Pedido 26](historico-de-pedidos.md#pedido-26--esc-volta-ao-menu-inicial) e [Pedido 27](historico-de-pedidos.md#pedido-27--telas-do-computador-sem-rolar-à-toa) (versão 3.10.1), [Pedido 28](historico-de-pedidos.md#pedido-28--partida-parada-ao-arrastar-o-dedo-no-celular), [Pedido 29](historico-de-pedidos.md#pedido-29--fundo-sem-tranco-ao-trocar-o-idioma-no-celular) e [Pedido 30](historico-de-pedidos.md#pedido-30--miniatura-do-link-também-no-github-pages) (versão 3.10.2).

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

## Novidades da versão 3.9

**Pedidos:** [Pedido 17](historico-de-pedidos.md#pedido-17--desenhos-do-protótipo-no-fundo-animado) (versão 3.9) e [Pedido 18](historico-de-pedidos.md#pedido-18--escolha-dos-desenhos-misturados) (versão 3.9.1).

Os desenhos do protótipo voltaram ao jogo, agora no fundo animado. A versão 3.9 trouxe opções para testar em **Configurações → Desenhos no fundo**; na 3.9.1 ficou a escolhida pelo jogador, com os desenhos misturados aos símbolos, e a opção saiu das configurações.

| Pedido | O que foi feito |
| --- | --- |
| Desenhos no fundo, como os símbolos | Círculo trigonométrico, órbitas, onda senoidal, parábola, Pitágoras e transferidor aparecem no fundo, na cor dos símbolos (verde-lima no escuro, azul no claro), cada um com um movimento lento próprio. [Detalhes](arte/README.md#desenhos-no-fundo) |
| Desenhos misturados aos símbolos | Os desenhos caem com os símbolos, dois em cada profundidade. Na 3.9 havia também **Um por tela** (um desenho grande no canto de cada tela) e **Desligados**; o jogador escolheu os misturados e as outras opções saíram na 3.9.1. |
| Desenhos na pasta de arte | Os originais saíram de `assets/menus/` e foram para `assets/arte/desenhos/`. |

**Testes.** Menu, partida, resumo, estatísticas e configurações no computador (1366 × 860) e no celular (390 × 844), nos dois temas e nas três opções; troca de opção pelas configurações, escolha guardada ao reabrir e desenhos parados com **Animações → Desligado**. Nenhum erro no console.

## Novidades da versão 3.8

**Pedidos:** [Pedido 12](historico-de-pedidos.md#pedido-12--gráfico-do-resumo-tabela-e-tema-escuro) (versão 3.8) e [Pedido 14](historico-de-pedidos.md#pedido-14--clique-nas-colunas-do-gráfico) (versão 3.8.1).

| Pedido | O que foi feito |
| --- | --- |
| Tempos embolando com a linha da média | Os tempos em cima das barras ganharam um fundo da cor do painel; a linha passa por trás deles. [Detalhes](arte/README.md#gráfico-de-velocidade) |
| Tempos das pontas desalinhados | Os tempos da primeira e da última barra voltaram a ficar centralizados sobre elas. |
| Melhor resultado em ouro | A estrela e o tempo da resposta mais rápida ficam em ouro, num selo que brilha de leve, no gráfico e na tabela. |
| Sair da barra selecionada | Clicar ou tocar fora das barras desfaz a seleção e volta ao texto que explica o gráfico. Na versão 3.8.1, tocar de novo na mesma barra também volta, e só a parte colorida da barra é clicável. |
| Tabela mais bonita | Selos com o número da questão na cor da operação, sinal colorido na conta, medidor do bônus, erros em selo vermelho, linhas alternadas e a linha da mais rápida em dourado. [Detalhes](arte/README.md#tabela-do-resumo) |
| Tema escuro com pouco contraste | Painéis, campos e contornos ficaram mais claros; o fundo continua quase preto. [Detalhes](arte/README.md#paleta) |

## Novidades da versão 3.7

**Pedidos:** [Pedido 8](historico-de-pedidos.md#pedido-8--pausa-espaço-campo-de-resposta-e-bônus-do-acerto) (versão 3.7) e [Pedido 9](historico-de-pedidos.md#pedido-9--escolhas-da-pausa-e-do-bônus) (versão 3.7.1).

A versão 3.7.1 traz os ajustes escolhidos pelo jogador depois de testar as opções da 3.7.

| Pedido | O que foi feito |
| --- | --- |
| Pausa sem sair da partida | O botão ⏸ do topo só congela o tempo da questão e o da partida. A conta, o campo e o teclado na tela ficam transparentes e um aviso acima da conta diz que a partida está pausada. O botão vira ▶. [Detalhes](modulos/partida.md#pausa-e-retomada) |
| Espaço pausa no computador | A barra de **Espaço** pausa e retoma, com o foco em qualquer lugar da tela, inclusive depois de clicar fora do campo. O **Escape** só fecha janelas. [Detalhes](modulos/partida.md#digitação-e-conferência) |
| Retomar digitando | Digitar um número, clicar ou tocar no campo, apertar **Espaço** ou tocar em ▶ retoma a partida. A transparência se desfaz em 0,25 s, sem outro movimento. [Detalhes](arte/README.md#sinais-durante-a-partida) |
| Texto **digite aqui** centralizado | O campo continua ao lado de **Conferir resposta**. Vazio, ele usa o tamanho de letra do texto **digite aqui**, que fica no centro exato da caixa, e o cursor só aparece ao digitar. [Detalhes](modulos/interface.md#durante-a-partida) |
| Bônus do acerto fora da conta | Os pontos e o tempo do acerto sobem acima do contador **Pontos**, e não mais sobre a conta. [Detalhes](modulos/pontuacao.md#onde-os-pontos-aparecem) |

## Novidades da versão 3.6

**Pedidos:** [Pedido 7](historico-de-pedidos.md#pedido-7--animações-no-computador-e-borda-no-gráfico).

| Pedido | O que foi feito |
| --- | --- |
| Animações sumindo no computador | O jogo seguia o ajuste de movimento reduzido do sistema e, com os efeitos de animação do Windows desligados, desligava o fundo, as trocas de tela, de tema e de idioma, a constelação e a explosão. O novo ajuste **Configurações → Animações** vem em **Ligado** e mostra as animações em qualquer aparelho. **Seguir o sistema** e **Desligado** continuam disponíveis. [Detalhes](modulos/configuracoes.md) |
| Borda na barra sob o cursor | No gráfico de velocidade do resumo, a barra sob o cursor do mouse ganha a mesma borda escura da barra selecionada no toque. [Detalhes](arte/README.md#gráfico-de-velocidade) |

## Novidades da versão 3.5

**Pedidos:** [Pedido 6](historico-de-pedidos.md#pedido-6--tabela-sem-a-base-tela-sem-arrastar-para-os-lados-e-fantasma-opcional).

| Pedido | O que foi feito |
| --- | --- |
| Tirar a coluna da base da tabela do resumo | A tabela mostra, por questão, a conta, o tempo, os erros, o bônus e os pontos. O total da base continua no quadro de pontuação. [Detalhes](modulos/pontuacao.md#onde-os-pontos-aparecem) |
| Tela sem arrastar para os lados | A página foi travada na largura do aparelho. As colunas das grades não crescem mais além da tela. Os títulos, os números grandes, a conta da partida, os botões de escolha e a tabela do resumo diminuem a letra quando não cabem. No celular, a tabela usa espaçamentos menores e a coluna **#** some em telas de até 380 px. As abas das estatísticas viraram quatro colunas iguais. O calendário das estatísticas continua rolando para os lados dentro da própria caixa, como antes, sem mover a página. |
| Fonte humanista no celular | No iPhone, a **Humanista** usa a Gill Sans. Nos pesos mais grossos (UltraBold) ela é muito mais larga e alargava a tela da partida e o resumo. A conta da partida e os números do resumo agora se ajustam à largura, as teclas do teclado na tela dividem a largura por igual e o texto **Conferir resposta** quebra em duas linhas se precisar. Os números da tabela passaram a usar o negrito comum. [Detalhes](modulos/configuracoes.md) |
| Fantasma opcional | O fantasma vem desligado. Um interruptor na linha do fantasma, acima de **Iniciar jogo**, e o ajuste **Configurações → Fantasma** ligam e desligam o mesmo ajuste. Desligado, a barra de progresso não mostra o fantasma nem a vantagem, mas os melhores tempos continuam gravados. [Detalhes](modulos/partida.md#fantasma-do-recorde) |
| Botão de comparação | No resumo, o botão **Comparar com o fantasma**, com o fantasminha do menu, mostra e esconde a mensagem da partida atual contra a melhor. Com o fantasma desligado, o resumo abre com a comparação escondida; ligado, abre com ela à vista. Na primeira partida de uma configuração, abrir a comparação mostra o nascimento do fantasma. [Detalhes](arte/README.md#interruptor-do-fantasma) |

**Testes.** A largura de cada tela (menu nos três modos, partida com as contas mais longas de cada dificuldade, resumo com tabela e gráfico, nascimento do fantasma, estatísticas, configurações e ajuda) foi medida em 320 px, iPhone SE e iPhone 13, nas quatro fontes, em português e inglês, com resumos de pior caso tirados das regras de geração (como `678 − 12 345 = −11 667` e `29 997 ÷ 8 = 3 749,625`, com 59 s e 9 erros). Para simular a Gill Sans larga do iPhone, que não existe no ambiente de testes, a **Humanista** foi trocada por uma fonte de teste alargada em até 45% nos pesos grossos. Em nenhum caso a página ficou mais larga que a tela, e nenhum texto ficou cortado; só o calendário rola dentro da própria caixa, de propósito. O fantasma foi testado desligado num estado novo e num estado antigo sem o ajuste, com o registro gravado sem aparecer na partida, o botão abrindo e fechando a comparação, o nascimento ao abrir, o interruptor do menu e o ajuste das configurações mudando o mesmo valor, a troca de idioma mantendo a comparação aberta, o Foco sem botão e o `demoGhost()` sem gravar nada. Os testes anteriores foram repetidos e continuam passando.

## Novidades da versão 3.4

**Pedidos:** [Pedido 5](historico-de-pedidos.md#pedido-5--explosão-de-pontos-no-fim-da-partida-e-gráfico-de-velocidade).

| Pedido | O que foi feito |
| --- | --- |
| Explosão de pontos no fim da partida | A quarta alternativa da prévia substituiu a constelação na passagem do jogo para o resumo. A pontuação da partida salta no centro, um anel se espalha e 34 peças de confete (símbolos e fitas nas cores das operações) explodem, giram e caem enquanto a tela do jogo esmaece. O resumo aparece por baixo do confete. O fundo animado continua à vista. [Detalhes](arte/README.md#movimento-entre-as-telas) |
| Um pouco mais lenta | A explosão dura 40% a mais que a duração de Configurações: 1,4 s no padrão de 1 s (na prévia, 1 s). O esmaecer das outras telas continua com 1 s. O fator fica no campo `stretch` do objeto `BOOM`. |
| Gráfico de velocidade | A animação do gráfico de barras foi aproveitada no resumo. Um seletor **Tabela** e **Velocidade** fica acima das questões. Em **Velocidade**, cada barra mostra a velocidade de uma resposta, com o tempo em cima, a mais rápida marcada por ★, uma faixa vermelha nas questões com erro e uma linha tracejada com a média. As barras sobem em cascata. Tocar numa barra mostra os dados dela; com 20 ou 30 questões, arrastar o dedo sobre o gráfico seleciona a barra mais próxima. A escolha fica guardada. [Detalhes](arte/README.md#gráfico-de-velocidade) |
| Tutorial | O [tutorial da animação de transição](tutorial-animacao-transicao.md) foi reescrito para a explosão, com `testBoom()`, `boomFrame(p)` e os campos do `BOOM`, e ganhou uma seção sobre a animação do gráfico. O botão de Configurações virou **Testar explosão**. |

**Testes.** A explosão foi tocada pelo botão, pelo console e no fim de partidas reais e de exemplo. Com a duração em 1 s, ela durou cerca de 1,45 s, a troca e a revelação aconteceram depois de 45% e 52% do tempo, e ao fim não sobrou nenhuma animação nem peça na tela. Quadros congelados com `boomFrame` e gravações em câmera lenta foram conferidos nos dois temas. No gráfico de velocidade, foram conferidos a alternância com a tabela, o detalhe de cada barra pelo toque e pelo teclado, a seleção arrastando o dedo com 30 questões, a escolha guardada (um valor inválido volta para **Tabela**) e a ausência de estouro horizontal no iPhone 13 e no iPhone SE, em português e inglês. Com movimento reduzido, o resumo aparece na hora. Os testes anteriores foram repetidos e continuam passando.

## Novidades da versão 3.3

**Pedidos:** [Pedido 4](historico-de-pedidos.md#pedido-4--transições-fantasma-do-menu-botão-conferir-e-alternativas-à-constelação).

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

## Novidades da versão 3.2

**Pedidos:** [Pedido 3](historico-de-pedidos.md#pedido-3--constelação-fantasma-ícones-e-tutorial).

| Pedido | O que foi feito |
| --- | --- |
| Transição mais leve | A espiral de 36 símbolos virou uma constelação de 12, ligados por linhas finas. Eles se aproximam devagar do centro sem nunca se encostar: o jogo mede a menor distância entre eles e reduz os tamanhos se faltar espaço. A duração padrão caiu de 3,2 s para 2 s. [Detalhes](arte/README.md#movimento-entre-as-telas) |
| Nascimento do fantasma | Na primeira partida de uma configuração, o fantasma sai do chão, dá uma volta no ar, pousa e fica levitando. O aviso ondula devagar, letra a letra, com 1,6 px de altura. [Detalhes](arte/README.md#fantasma-da-comparação) |
| Ícones dos modos | O raio do Clássico dá um estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem. [Detalhes](arte/README.md#ícones-dos-modos) |
| Troca de tema sincronizada | Antes, alguns elementos trocavam de cor na hora e outros em 0,55 s. Os cartões dos modos, por exemplo, ficavam brancos enquanto o texto ainda estava claro. Agora o tema novo é revelado por um círculo que sai do botão tocado, e em cada ponto fundo e texto mudam juntos. [Detalhes](arte/README.md#troca-de-tema) |
| Fundo no tema claro | Os símbolos do fundo passaram para azul-claro, um pouco mais visíveis, sem competir com o menu. |
| Tutorial | O [tutorial da animação de transição](tutorial-animacao-transicao.md) ensina a testar, adicionar símbolos, mudar os componentes e o movimento. No console do navegador, `testVeil()`, `veilFrame(p)` e `demoGhost()` ajudam nos testes. |

**Testes.** Quadros congelados da constelação em computador e celular, nos dois temas. Em 1 000 constelações por tamanho de tela, de 320 × 568 a 1920 × 1080, medidas em 21 instantes da animação, a distância entre os centros de dois símbolos nunca ficou abaixo de 1,38 vez o tamanho deles. Também foram verificados o nascimento do fantasma quadro a quadro, os ícones dos modos, a troca de tema pelo círculo nos dois sentidos, a migração da duração antiga e os comandos do tutorial. Com movimento reduzido, tudo aparece parado.

## Novidades da versão 3.1

**Pedidos:** [Pedido 2](historico-de-pedidos.md#pedido-2--ajustes-e-atualização-dos-módulos).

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

## Versão 3.0 · O que muda em relação ao protótipo

**Pedido:** [Pedido 1](historico-de-pedidos.md#pedido-1--criar-a-edição-pro).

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

[Voltar ao mapa dos módulos](../README.md)
