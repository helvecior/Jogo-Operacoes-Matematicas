# Interface e navegação

O menu prepara a partida, a tela de jogo recebe as respostas e o resumo permite repetir ou reconfigurar o treino. Os mesmos percursos devem funcionar por toque em telas pequenas.

## Primeiro acesso e ajuda

Na versão de desenvolvedor para todos os aparelhos, o primeiro acesso apresenta a explicação antes do menu. A caixa ocupa aproximadamente 80% da tela e descreve categorias e modos. O botão de fechar, **Entendi**, o toque fora da caixa ou a tecla **Escape** encerram a apresentação. O jogo registra a leitura ao fechar e só então anima a entrada no menu principal. Se a pessoa sair antes de fechar, a apresentação continua pendente.

Nas aberturas seguintes, a transição conduz diretamente ao menu principal. **Como funciona o jogo?** reabre a ajuda sob demanda. Fechar essa ajuda retorna à tela em uso.

**Na edição Pro.**
- **Abertura animada.** A caixa de ajuda começa com a ilustração de [abertura](../arte/README.md#abertura) animada: as quatro teclas caem no lugar e são pressionadas em sequência. A malha e a elipse tracejada se movem devagar ao fundo. A mesma ilustração aparece quando a ajuda é reaberta pelo atalho.
- **Ordem.** Ao fechar a ajuda, um esmaecer leva ao menu principal.
- **Cantos e rolagem.** Os quatro cantos da caixa são arredondados. O conteúdo rola por dentro da caixa, de modo que a barra de rolagem não deixa nenhum canto reto. A caixa abre no topo, com o título visível.
- **Fórmula.** A fórmula do bônus aparece em forma de fração, com o divisor abaixo do traço. [Pontuação](pontuacao.md#onde-os-pontos-aparecem)

### Percursos com animação

| Origem e ação | Destino | Comportamento |
| --- | --- | --- |
| Abrir o jogo após a apresentação inicial | Menu principal | Entrada com a camada de símbolos. |
| Iniciar ou continuar pelo menu principal | Partida | Saída do menu. O cronômetro começa quando a questão fica disponível para responder. |
| Sair da partida pelo atalho Início | Menu principal | O cronômetro pausa antes da saída. A partida continua disponível para retomada. |
| Confirmar o último acerto | Menu de fim da partida | O jogo salva o resultado e mostra o feedback do acerto antes da entrada no resumo. |
| Repetir pelo menu de fim da partida | Nova partida | Saída do resumo antes da primeira questão. |
| Escolher outra partida ou voltar ao menu a partir do resumo | Menu principal | Uma passagem cobre os dois menus. |
| Navegar entre um desses menus e Configurações ou Estatísticas | Tela escolhida | Uma passagem ao sair do menu ou voltar a ele. |
| Responder e avançar para outra questão, mudar uma escolha no mesmo menu ou fechar a ajuda manual | Mesma tela | Segue o fluxo habitual, sem a camada de navegação. |

A tela de destino entra quando a camada está opaca. Durante a passagem, os controles aguardam a revelação para aceitar outro comando. A preferência de movimento reduzido do sistema torna a navegação imediata. Os temas, as séries de ilustrações e a sequência visual estão em [Arte gráfica](../arte/README.md#ilustrações-dos-menus).

**Na edição Pro.** O movimento reduzido do sistema só vale quando o jogador escolhe **Animações → Seguir o sistema** em [Configurações](configuracoes.md). No padrão, as animações aparecem também em computadores com os efeitos de animação do Windows ou do macOS desligados. Todos os percursos da tabela usam um esmaecer: a tela atual some na primeira metade do tempo e a nova aparece na segunda. A única exceção é **Confirmar o último acerto**: a passagem do jogo para o resumo usa a explosão de pontos, com a pontuação da partida no centro e confete nas cores das operações. O esmaecer dura 1 s por padrão, ajustável em [Configurações](configuracoes.md), e a explosão dura 40% a mais. Só a área das telas muda de opacidade; o fundo animado continua se movendo durante as transições. [Arte](../arte/README.md#movimento-de-entrada-e-saída)

## Menu principal

| Área | Conteúdo e ação |
| --- | --- |
| Canto superior esquerdo | **Início**, com os símbolos das quatro operações e a palavra estilizada com símbolos matemáticos. Retorna ao menu a partir das demais seções. |
| Canto superior direito | Atalhos **Início** (ícone de casinha, à esquerda do atalho de tema), tema, estatísticas, configurações, idioma e **Como funciona o jogo?** |
| Centro | Operação, dificuldade e eventual variação, pré-visualização, quantidade de questões e botão **Iniciar jogo**. |
| Canto inferior direito | Marca d’água com **Helvecio Resende Chaves** a versão do programa. |

**Na edição Pro.**
- **Duas colunas.** À esquerda ficam o título **Cálculo mental em ritmo de jogo.**, os três modos de jogo (Clássico, Corrente e Foco) e três indicadores rápidos: dias seguidos, pontos no total e domínio da tabuada ×. À direita ficam a operação, a dificuldade, a quantidade, a pré-visualização, a linha do fantasma e o botão **Iniciar jogo**. No celular, as colunas se empilham e só o modo selecionado mostra sua descrição.
- **Ícones dos modos.** Cada ícone tem um movimento curto, repetido a cada 2,6 s: o raio do Clássico dá um pequeno estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem. [Arte](../arte/README.md#ícones-dos-modos)
- **Título.** A segunda linha do título usa um degradê com as cores das operações. Ela deve aparecer inteira, sem cortar a última letra nem o ponto final, em qualquer fonte e largura.
- **Botão Iniciar jogo.** No fundo do botão, símbolos matemáticos sobem devagar, em um tom mais escuro que o do próprio botão. O texto **Iniciar jogo** tem um fundo da mesma cor do botão, com borda suave, que encobre os símbolos quando eles passam atrás dele. Assim, os símbolos nunca se misturam com o texto. [Arte](../arte/README.md#botão-iniciar-jogo)
- **Atalho Início.** A casinha do topo leva ao menu principal a partir de qualquer tela e fica marcada quando o menu está aberto. Durante uma partida, ela pausa o relógio como o atalho **Início**.

### Dificuldades e variações

O seletor principal oferece **Iniciante, Intermediário, Avançado, Especialista, Master e Especial**. Na divisão, o jogador encontra as duas variações adicionais dentro de seus modos principais.

| Escolha principal na divisão | Opções dentro do modo | Exemplo da mudança |
| --- | --- | --- |
| Intermediário | Intermediário · Intermediário 2 | 24 ÷ 6 → 144 ÷ 8 |
| Especialista | Especialista · Especialista 2 | 144 ÷ 12 → 1 248 ÷ 24 |
| Iniciante, Avançado, Master e Especial | A escolha principal já determina as regras | A pré-visualização acompanha o modo selecionado |

Ao tocar em uma opção, a lista correspondente fecha imediatamente e a escolha fica visível. Para os dois modos com variação, apresente o controle de variação dentro do modo selecionado. A lista principal continua fechada. Se o jogador mudar para uma operação ou um modo que não admite aquela variação, a pré-visualização e o início da partida passam a usar a escolha válida. [Tabelas de geração](geracao-de-operacoes.md)

**Na edição Pro.** As dificuldades são botões lado a lado, sem lista suspensa. Na divisão, o botão de Intermediário ou Especialista selecionado ganha, dentro dele, as opções **1** e **2** da variação.

**No protótipo.** As oito opções de divisão aparecem no mesmo seletor. A organização acima descreve a mudança para seis modos principais com variações internas.

### Pré-visualização

Mostre a operação com incógnitas sobre um fundo contrastante com o tema. Cada grupo de incógnitas representa os algarismos de um operando. Destaque visualmente, pelo tamanho, a diferença entre os grupos. Ao mudar uma opção, a amostra se atualiza antes do início do jogo. Por exemplo, em divisão, a passagem de Intermediário para Intermediário 2 troca `?? ÷ ?` por `??? ÷ ?`.

**Na edição Pro.**
- **Clássico.** Cada `?` é uma peça. As peças obrigatórias são cheias e as opcionais ficam tracejadas e mais claras. No Especial de adição, subtração e multiplicação, a amostra percorre os cinco níveis a cada 1,5 s.
- **Corrente.** A amostra mostra uma corrente de exemplo do ritmo escolhido, como `24 × 3 → 72 ÷ 8 → 9 + 27 → 36`.
- **Foco.** A amostra lista as próximas contas e quantos fatos estão para revisar, não estudados e dominados.
- **Fantasma.** Abaixo da amostra fica a linha do fantasma, com um interruptor à direita que liga e desliga o fantasma. Ele vem desligado: a linha avisa que o fantasma está desligado e que os melhores tempos continuam guardados, e o ícone fica parado e esmaecido. Ligado, a linha mostra o fantasma da configuração, com tempo, pontos e data, ou avisa que o primeiro tempo vai criá-lo, e o ícone fica levitando devagar, em repouso. O interruptor é o mesmo de **Configurações → Fantasma**. [Partida](partida.md#fantasma-do-recorde) e [Arte](../arte/README.md#interruptor-do-fantasma)

## Durante a partida

Posicione os contadores de operações e acertos no topo à esquerda. O campo de resposta precisa permitir algarismos, sinal de menos e entrada decimal no dispositivo utilizado. Após um acerto, a transição para a próxima operação é rápida.

**Na edição Pro.**
- **Topo.** O topo mostra questão, acertos, tempo da questão, pontos e o botão de pausa (⏸, que vira ▶ durante a pausa). Abaixo dele, a barra de progresso traz o marcador do jogador. Com o [fantasma](partida.md#fantasma-do-recorde) ligado, ela traz também o marcador do fantasma e, à direita, a vantagem ou o atraso; desligado, a barra ocupa a largura toda.
- **Largura.** A tela da partida nunca fica mais larga que a do aparelho, em qualquer uma das quatro fontes. As teclas do teclado na tela dividem a largura por igual e o texto **Conferir resposta** quebra em duas linhas se não couber. A conta diminui até caber inteira, sem cortar algarismos.
- **Celular.** Em telas de toque, o teclado numérico do jogo fica abaixo da conta. O contador de acertos e o selo da configuração saem para que a partida inteira caiba na tela, até em um aparelho de 320 × 568.
- **Conferir resposta.** O botão de conferir usa o estilo da versão anterior: verde-menta, com uma borda inferior em relevo que afunda ao toque. No computador, fica ao lado do campo de resposta; no celular, ocupa duas colunas do teclado na tela. [Arte](../arte/README.md#botão-conferir-resposta)
- **Campo de resposta.** No computador, o campo fica ao lado do botão **Conferir resposta**, e os dois juntos ficam centralizados no painel. Vazio, o campo usa o mesmo tamanho de letra do texto **digite aqui**, que assim fica no centro exato da caixa, na horizontal e na vertical. O cursor só aparece quando o jogador começa a digitar, para não cortar o texto ao meio.
- **Pausa.** O botão de pausa e, no computador, a barra de **Espaço** congelam o tempo sem sair da partida. A área da conta fica transparente e um aviso escuro acima dela indica a pausa. [Partida](partida.md#pausa-e-retomada)
- **Acerto.** Os pontos ganhos e o tempo da resposta, como `+18,6  0,8 s`, sobem logo acima do contador **Pontos**, longe da conta, para não cobrir a questão seguinte. No celular, onde o topo é estreito, aparecem só os pontos, dentro do contador, ao lado do total. O comportamento de digitação e tentativas está em [Partida](partida.md). A cor, o som e a duração do sinal de erro estão em [Arte gráfica](../arte/README.md#sinais-durante-a-partida).

## Tela de resultados

Apresente o valor dos pontos abaixo do texto **Pontuação total:**. O quadro de resultados exibe o tempo individual de cada questão e a quantidade de erros. Na disposição em duas colunas, **Repetir partida** fica à esquerda, **Escolher outra partida** abaixo da repetição e **Voltar ao menu** abaixo do quadro de resultados, à direita. Em telas estreitas, distribua os controles verticalmente para que todos possam ser lidos e tocados.

**Na edição Pro.**
- **Símbolo sorteado.** No canto superior direito da caixa de pontuação aparece um símbolo matemático grande, sorteado a cada resumo entre `+ − × ÷ = √ π Σ ∞ % ∫ Δ ≠ ± θ`. Ele fica levemente desfocado e inclinado, na cor da operação, e se mistura ao fundo da caixa sem atrapalhar a leitura. A tonalidade muda com o tema. [Arte](../arte/README.md#símbolo-do-resultado)
- **Conteúdo do quadro.** A caixa mostra a base, o bônus de velocidade, o tempo total, a precisão e a média por questão. Abaixo dela fica **Compartilhar resultado**.
- **Comparação com o fantasma.** Na caixa de pontuação, um botão com o desenho do fantasma, **Comparar com o fantasma**, mostra e esconde a comparação da partida atual com a melhor da configuração: a vitória e por quanto, o atraso ou o nascimento do fantasma. Com o fantasma desligado, o resumo abre com a comparação escondida; ligado, abre com ela à vista. A seta do botão gira quando a comparação está aberta. No Foco, que não tem fantasma, o botão não aparece. [Partida](partida.md#fantasma-do-recorde)
- **Tabela ou Velocidade.** Acima do quadro das questões, um seletor oferece **Tabela** e **Velocidade**. A tabela mostra, por questão, a conta, o tempo, os erros, o bônus e os pontos. A base de cada questão saiu da tabela, porque não ajuda o jogador e alargava a tabela a ponto de a tela poder ser arrastada para os lados no celular; o total da base continua na caixa de pontuação. **Velocidade** mostra um gráfico de barras: uma barra por questão, na cor da operação, com a altura igual ao bônus de velocidade, de 0 a 10. Quanto mais alta a barra, mais rápida a resposta. Tocar numa barra mostra os dados dela abaixo do gráfico; tocar de novo na mesma barra, ou fora da parte colorida das barras, desfaz a seleção e volta ao texto que explica o gráfico. Só a parte colorida da barra é clicável. Os tempos ficam centralizados sobre as barras, inclusive nas pontas, com fundo próprio para não embolar com a linha da média, e o da resposta mais rápida fica em ouro, com ★ e um brilho leve. A tabela tem o número de cada questão num selo da cor da operação, o sinal da conta colorido, um medidor ao lado do bônus, os erros em selo vermelho e a linha da resposta mais rápida em dourado. [Arte](../arte/README.md#tabela-do-resumo) No computador, a barra sob o cursor do mouse ganha a mesma borda escura da barra selecionada no toque. A escolha fica guardada para os próximos resumos. [Arte](../arte/README.md#gráfico-de-velocidade)
- **Nascimento do fantasma.** Na primeira partida de uma configuração, a comparação traz o aviso **o fantasma nasceu**, com um fantasma desenhado como o ícone de contorno do menu, que sai do chão, dá uma volta no ar, pousa e fica levitando. O texto do aviso ondula devagar, sem comprometer a leitura. A cena começa quando a comparação fica à vista: ao abrir o resumo, se o fantasma estiver ligado, ou ao tocar no botão de comparação. Ela nunca acontece por baixo da transição. [Arte](../arte/README.md#nascimento-do-fantasma)

## Como verificar

- [ ] Na primeira abertura, fechar a introdução pelo botão. Reabri-la pelo atalho, tocar fora e verificar o fechamento. Reiniciar e confirmar que a apresentação automática já foi concluída.
- [ ] Comparar a primeira abertura com uma reabertura. A ajuda inicial deve preceder a animação e a ajuda manual deve retornar ao ponto de origem.
- [ ] Concluir uma partida, repetir e retornar ao início. Verificar uma passagem em cada troca de menu e nenhuma passagem entre as questões. Repetir o percurso com movimento reduzido.
- [ ] Na divisão, contar seis modos principais. Abrir Intermediário, escolher Intermediário 2 e observar a prévia de três algarismos no dividendo e um no divisor. Em Especialista 2, observar quatro e dois.
- [ ] No celular, tocar uma vez em cada escolha. A lista fecha e permanece fechada ao retirar o dedo. Testar também as demais listas de opções do jogo.
- [ ] Alternar de Especialista 2 da divisão para multiplicação e iniciar. Conferir que a operação, a amostra e as regras correspondem à nova configuração.
- [ ] Na primeira abertura, observar as teclas da abertura caindo e sendo pressionadas antes de fechar a ajuda. Com uma janela baixa, rolar a ajuda até o fim e conferir os quatro cantos arredondados.
- [ ] No menu, conferir a casinha à esquerda do atalho de tema e a segunda linha do título inteira, em português e inglês, nas quatro fontes.
- [ ] Na edição Pro, concluir uma partida e alternar entre **Tabela** e **Velocidade** no resumo. No gráfico, tocar em barras e conferir o detalhe. Recarregar a página, concluir outra partida e conferir que o resumo abre na última escolha.
- [ ] Observar os símbolos no fundo de **Iniciar jogo** nos dois temas. Eles devem ser mais escuros que o botão e nunca passar sobre o texto.
- [ ] Concluir três partidas e conferir que o símbolo da caixa de pontuação muda. Conferir que ele fica visível, mas discreto, no tema claro e no escuro.
- [ ] Conferir a posição dos controles em tela ampla. Em largura de iPhone, percorrer menu, partida, resultados, configurações, estatísticas e ajuda sem cortes ou perda de controles.
- [ ] Concluir a primeira partida de uma configuração nova e conferir o nascimento do fantasma e a onda do aviso, nos dois temas. Na edição Pro, com o fantasma desligado, a cena aparece ao tocar em **Comparar com o fantasma**.
- [ ] Na edição Pro, com o fantasma desligado, jogar uma partida e conferir que a barra de progresso não tem marcador do fantasma nem o texto de vantagem. No resumo, conferir o botão **Comparar com o fantasma** fechado; tocar para ver a comparação e tocar de novo para escondê-la. Ligar o fantasma no menu, jogar de novo e conferir o marcador na barra e a comparação já aberta no resumo. No modo Foco, conferir que o botão não aparece e que o aviso do mapa da tabuada continua no resumo.
- [ ] Na edição Pro, num celular de 320 px de largura e num iPhone, com cada uma das quatro fontes, tentar arrastar para os lados o menu, a partida, o resumo com a tabela, as estatísticas e as configurações. Nenhuma tela deve se mover. Conferir que a tabela do resumo não tem a coluna da base e que nenhum número fica cortado.
- [ ] Observar os ícones dos modos Clássico, Corrente e Foco no menu principal.
- [ ] Na edição Pro, no computador, passar o mouse sobre as barras do gráfico de velocidade e conferir a borda escura na barra sob o cursor, também nas barras com erro.
- [ ] Na edição Pro, no computador, conferir o texto **digite aqui** no centro da caixa de resposta. Acertar uma questão e conferir os pontos e o tempo subindo acima do contador **Pontos**, sem cobrir a conta.
- [ ] Na edição Pro, percorrer menu, partida, estatísticas e configurações e conferir o esmaecer em cada troca, com o fundo se movendo. Concluir uma partida e conferir a explosão de pontos. Conferir o fantasma levitando na linha acima de **Iniciar jogo**.

[Voltar ao mapa dos módulos](../../README.md)
