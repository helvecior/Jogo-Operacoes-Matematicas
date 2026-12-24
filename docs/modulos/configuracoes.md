# Configurações

O jogador personaliza o contraste, a fonte, as animações, os sons, o teclado e o fantasma do jogo. As preferências são salvas automaticamente no aparelho, sem botão de salvar.

- **Voltar à partida.** Com uma partida em andamento, o botão **Voltar à partida** aparece ao lado do título e retoma a partida na mesma questão, com as configurações novas, sem passar pelo menu principal. [Partida](partida.md#pausa-e-retomada)
- **Tema e idioma.** Ficam só nos botões da barra do topo, à vista em todas as telas, e não se repetem aqui. [Tema e idioma](#tema-e-idioma)
- **Rever apresentação.** O botão no fim da tela reabre a ajuda **Como funciona o jogo?**, como o botão **?** do topo.
- **Nome e versão.** O nome do autor e a versão do jogo ficam no fim da tela, rolando com as configurações. Eles não aparecem em nenhuma outra tela.

| Preferência | Opções | Efeito ao escolher |
| --- | --- | --- |
| Alto contraste | Ligado ou desligado. No primeiro acesso, segue o pedido de mais contraste do aparelho; se o aparelho não pede, fica desligado. | Vale junto com o tema: claro com alto contraste e escuro com alto contraste. Texto, números e contornos ficam mais fortes, e o fundo animado fica mais apagado. As cores passam suavemente, como na troca de tema. [Arte](../arte/README.md#alto-contraste) |
| Fonte | **Sistema** (padrão), **Humanista**, **Serifada**, **Monoespaçada** e **Atkinson Hyperlegible** | A interface passa a usar a família escolhida. Cada opção mostra a amostra `1 7 −3,25 ÷ ×`, para comparar o 1 e o 7, a vírgula e o sinal de menos. A última facilita a leitura para quem tem dislexia ou baixa visão. |
| Animações | **Ligado** (padrão), **Seguir o sistema** ou **Desligado** | Liga ou desliga o fundo animado (símbolos e desenhos), as trocas de tela, de tema e de idioma, a abertura da ajuda e a explosão de pontos. |
| Sons | Ligado (padrão) ou desligado | Liga ou silencia o sino do acerto e o zumbido do erro. Ao ligar, o jogo toca o sino como amostra. |
| Teclado na tela | **Automático** (padrão), **Sempre** ou **Nunca** | **Automático** mostra o teclado numérico do jogo em telas de toque. **Sempre** e **Nunca** fixam a escolha em qualquer aparelho. [Partida](partida.md#digitação-e-conferência) |
| Fantasma | Ligado ou desligado. O padrão é desligado. | Mostra ou esconde o fantasma do recorde na barra de progresso e a comparação aberta no resumo. Os melhores tempos são guardados nos dois casos. [Partida](partida.md#fantasma-do-recorde) |

## Tema e idioma

Os dois botões ficam na barra do topo, em todas as telas, e a escolha é salva com as demais preferências. [Interface](interface.md#menu-principal)

| Botão | Opções | Efeito ao escolher |
| --- | --- | --- |
| Tema (sol ou lua) | Claro e escuro. No primeiro acesso, segue o tema do sistema. | As cores passam suavemente de um tema para o outro, sem perder a leitura. [Arte](../arte/README.md#troca-de-tema) |
| Idioma (**PT** ou **EN**) | Português do Brasil e inglês dos Estados Unidos. No primeiro acesso, segue o idioma do navegador. | Os textos se fundem no novo idioma. A vírgula decimal vira ponto em inglês. [Arte](../arte/README.md#troca-de-idioma) |

## Detalhes de cada ajuste

- **Fontes.** **Sistema**, **Humanista**, **Serifada** e **Monoespaçada** são famílias já instaladas no sistema. **Atkinson Hyperlegible** vem embutida no próprio arquivo do jogo, para funcionar sem internet e em qualquer aparelho; o motivo está em [Arte · Tipografia](../arte/README.md#tipografia). Quem tinha escolhido a OpenDyslexic, que existiu na versão 3.12, passa automaticamente para a Atkinson Hyperlegible. Como cada aparelho tem a sua versão de cada família, a largura dos textos muda de um aparelho para outro. No iPhone, por exemplo, a **Humanista** usa a Gill Sans, que nos pesos mais grossos é bem mais larga que as outras. Por isso, nenhuma tela pode ficar mais larga que a do aparelho: os títulos, os números grandes, a conta da partida e a tabela do resumo diminuem um pouco a letra quando não cabem, e a página nunca pode ser arrastada para os lados. [Interface](interface.md#largura-das-telas)
- **Transições.** A duração é a mesma para todos e não é uma preferência: 1 s no esmaecer entre as telas e 40% a mais na explosão de pontos. Uma duração escolhida numa versão antiga é ignorada. Para mudar o valor no código e testar, siga o [tutorial da animação de transição](../tutorial-animacao-transicao.md).
- **Animações.** O padrão é **Ligado** porque muitos computadores têm os efeitos de animação do sistema desligados (no Windows, **Efeitos de animação**; no macOS, **Reduzir movimento**). Se o jogo seguisse o sistema por padrão, o fundo ficaria parado e as telas trocariam de uma vez sem o jogador saber por quê. **Seguir o sistema** obedece a esse ajuste, e **Desligado** troca tudo na hora em qualquer aparelho. Quando as animações estão desligadas por um desses dois motivos, o próprio quadro **Animações** explica o motivo.
- **Fantasma.** Este ajuste e o interruptor da linha do fantasma, acima de **Iniciar jogo**, mudam o mesmo valor. [Partida](partida.md#fantasma-do-recorde)
- **Visualização do resumo.** A escolha entre **Tabela** e **Velocidade** é feita no próprio resumo da partida, e não nesta tela. O jogo a guarda com as demais preferências e abre os próximos resumos do mesmo jeito. [Interface](interface.md#tela-de-resultados)

- **Alto contraste.** É um ajuste separado do tema, para valer nos dois. O pedido de mais contraste do aparelho (no Windows, **Temas de contraste**; no iPhone, **Aumentar contraste**; no macOS, **Aumentar contraste**) só decide o primeiro acesso. Depois vale a escolha salva, mesmo que o aparelho mude.

A posição dos atalhos está em [Interface e navegação](interface.md). As cores de cada tema estão em [Arte gráfica](../arte/README.md#paleta).

## Como verificar

- [ ] Abrir as Configurações e conferir seis quadros: **Alto contraste**, **Fonte**, **Animações**, **Sons**, **Teclado na tela** e **Fantasma**. Tema, idioma, transições e backup não aparecem. O teste automático `tests/telas-organizadas.js` confere isso.
- [ ] Pelos botões do topo, alternar entre claro e escuro nos dois sentidos. Conferir a leitura da pré-visualização e dos controles durante e depois da troca.
- [ ] Selecionar cada uma das cinco fontes. Conferir algarismos, sinais matemáticos e textos acentuados. Num celular, conferir com cada fonte o menu, a partida, o resumo, as estatísticas e as configurações: nenhuma tela deve poder ser arrastada para os lados.
- [ ] Escolher **Atkinson Hyperlegible**, sem internet. As letras devem mudar na hora, com o zero cortado e o `1` diferente do `l`, e a escolha deve continuar ao reabrir o jogo. O teste automático `tests/fontes-dislexia.js` confere o carregamento e a largura das telas.
- [ ] Ligar **Alto contraste** nos dois temas e conferir a passagem suave das cores. Desligar e conferir a volta às cores normais. Reabrir o jogo e conferir a escolha mantida. Num aparelho com **Aumentar contraste** ligado, abrir o jogo pela primeira vez (ou numa janela anônima) e conferir o modo já ligado. O teste automático `tests/alto-contraste.js` confere as cores e a escolha.
- [ ] Ligar o fantasma nas configurações e conferir o interruptor ligado no menu. Desligar pelo interruptor do menu e conferir **Desligado** nas configurações.
- [ ] Pelo botão do topo, alternar entre os dois idiomas. Conferir o menu, a ajuda, a partida e o resultado, a fusão suave dos textos e o separador decimal.
- [ ] Reabrir o jogo e conferir as preferências escolhidas.
- [ ] Com os efeitos de animação desligados no Windows (ou **Reduzir movimento** no macOS), abrir o jogo com **Animações** em **Ligado** e conferir o fundo se movendo e as trocas suaves. Escolher **Seguir o sistema** e conferir que tudo para e que o quadro **Animações** explica o motivo. Escolher **Desligado** e conferir o mesmo em qualquer aparelho.
- [ ] Desligar os sons e errar uma questão: não deve haver zumbido. Ligar de novo e ouvir o sino de amostra.
- [ ] Fixar o teclado em **Sempre** no computador e conferir o teclado na partida.

[Voltar ao mapa dos módulos](../../README.md)
