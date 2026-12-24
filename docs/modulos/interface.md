# Interface e navegação

O menu prepara a partida, a tela de jogo recebe as respostas e o resumo permite repetir ou reconfigurar o treino. Os mesmos percursos funcionam com mouse e teclado no computador e por toque no celular, numa única versão que se adapta ao tamanho da tela.

O jogo é um único arquivo HTML, `game_versions/Operacoes-Pro.html`, que funciona sem internet no navegador do computador e do celular. Não há versões separadas por aparelho. O código é próprio, escrito do zero a partir destes módulos, e não reaproveita o código do protótipo feito com o ChatGPT (`game_versions/Codigo-do-jogo.html`), que fica só para consulta.

## Primeiro acesso e ajuda

No primeiro acesso, a ajuda **Como funciona o jogo?** aparece antes do menu. No computador, a caixa é larga e mostra tudo de uma vez, sem rolar; no celular, ela ocupa quase a tela inteira e rola por dentro. Ela explica como jogar, os modos, as dificuldades, a pontuação, o fantasma e os atalhos. O botão **Entendi**, o **×** do canto, o toque fora da caixa ou a tecla **Escape** fecham a ajuda. O jogo registra a leitura ao fechar e só então leva ao menu principal com um esmaecer. Se a pessoa sair antes de fechar, a ajuda aparece de novo no próximo acesso.

Nas aberturas seguintes, o jogo vai direto ao menu principal. O atalho **Como funciona o jogo?** e **Configurações → Rever apresentação** reabrem a ajuda a qualquer momento. Fechar essa ajuda volta à tela em uso. Enquanto a ajuda está aberta durante uma partida, os relógios ficam parados.

- **Abertura animada.** A caixa começa com a ilustração de [abertura](../arte/README.md#abertura) animada: as quatro teclas caem no lugar e são pressionadas em sequência. A malha e a elipse tracejada se movem devagar ao fundo. A mesma ilustração aparece quando a ajuda é reaberta.
- **Três colunas no computador.** A partir de 981 px de largura, os seis cartões ficam em três colunas da mesma altura: **Como jogar** e **Níveis**, **Modos de jogo** e **O fantasma**, **Pontuação** e **Atalhos**. A caixa cresce com a janela, até 95% da largura. Em janelas de até 900 px de altura, a ilustração e os textos ficam um pouco menores; até 820 px, a ilustração vai para o lado do título. Assim a ajuda e o botão **Entendi** cabem inteiros numa janela de 1366 × 657 ou maior, nas cinco fontes e nos dois idiomas. Numa janela mais baixa ou mais estreita, o que não couber rola por dentro.
- **Uma coluna no celular.** Os cartões seguem a ordem de leitura: como jogar, modos, níveis, pontuação, fantasma e atalhos.
- **Cantos e rolagem.** Os quatro cantos da caixa são arredondados. Quando o conteúdo rola, ele rola por dentro da caixa, de modo que a barra de rolagem não deixa nenhum canto reto. A caixa sempre abre no topo, com o título visível.
- **Fórmula.** A fórmula do bônus aparece em forma de fração, com o divisor abaixo do traço. [Pontuação](pontuacao.md#onde-os-pontos-aparecem)

### Percursos com animação

| Origem e ação | Destino | Comportamento |
| --- | --- | --- |
| Abrir o jogo, ou fechar a ajuda do primeiro acesso | Menu principal | Esmaecer. |
| Iniciar ou continuar pelo menu principal | Partida | Esmaecer. O cronômetro começa quando a questão fica disponível para responder. |
| Sair da partida pelo atalho **Início**, pela casinha ou por outra seção | Tela escolhida | O cronômetro pausa antes da saída. A partida continua disponível para retomada. |
| Confirmar o último acerto | Resumo da partida | O jogo salva o resultado e mostra o sinal do acerto. Depois, a explosão de pontos leva ao resumo. |
| Repetir pelo resumo | Nova partida | Esmaecer antes da primeira questão. |
| Escolher outra partida ou voltar ao menu a partir do resumo | Menu principal | Esmaecer. |
| Navegar entre o menu, as Estatísticas e as Configurações | Tela escolhida | Esmaecer. |
| Responder e avançar para outra questão, mudar uma escolha na mesma tela ou abrir e fechar uma janela | Mesma tela | Sem transição de tela; só o sinal da resposta ou a abertura da janela. |

No esmaecer, a tela atual some na primeira metade do tempo, o conteúdo troca e a nova tela aparece na segunda metade. Durante a passagem, os controles esperam a nova tela aparecer para aceitar outro comando. Só a área das telas muda de opacidade; o fundo animado continua se movendo.

O esmaecer dura 1 s, e a explosão de pontos dura 40% a mais. Com as animações desligadas em **Configurações → Animações**, ou com **Seguir o sistema** num aparelho com movimento reduzido, a troca de tela é imediata. A aparência das duas transições está em [Arte](../arte/README.md#movimento-entre-as-telas).

## Menu principal

| Área | Conteúdo e ação |
| --- | --- |
| Canto superior esquerdo | Marca do jogo, com os símbolos das quatro operações e o nome. Leva ao menu principal a partir das demais seções. |
| Canto superior direito | Atalhos **Início** (ícone de casinha, à esquerda do atalho de tema), tema, estatísticas, configurações, idioma (**PT** ou **EN**) e **Como funciona o jogo?** |
| Coluna da esquerda | Título **Cálculo mental em ritmo de jogo.**, cartão **Partida em andamento** (quando houver), os três modos de jogo e três indicadores rápidos: dias seguidos, pontos no total e domínio da tabuada ×. |
| Coluna da direita | Operação, dificuldade e eventual variação (ou o ritmo, no Corrente), quantidade de questões, pré-visualização, linha do fantasma e botão **Iniciar jogo**. |
| Canto inferior direito | Marca d’água com **Helvecio Resende Chaves** e a versão do programa. |

- **Tela fixa no computador.** O menu ocupa a altura da janela, sem rolar a página. Em janelas de até 900 px de altura, os botões, a prévia e os espaços ficam mais compactos, o título diminui com a altura da janela, só o modo selecionado mostra sua descrição e a quantidade de questões fica na mesma linha do rótulo **Questões**; até 760 px, o texto de apresentação some e, com uma partida em andamento, os três indicadores rápidos saem para dar lugar ao cartão dela. Assim o menu cabe inteiro numa janela de 684 px de altura, como a de um notebook com a escala de 125% do Windows. Numa janela ainda mais baixa, o que não couber rola por dentro da coluna, e **Iniciar jogo** fica sempre à vista, preso no pé do painel. [Telas fixas](#telas-fixas)
- **Celular.** As duas colunas se empilham e só o modo selecionado mostra sua descrição. O menu rola por dentro da tela, e **Iniciar jogo** fica preso embaixo, sempre à vista, numa faixa da largura da tela, com fundo próprio e uma linha em cima; o resto do menu some por baixo dela. Os botões das operações ficam em duas linhas de dois, para o nome inteiro caber em qualquer fonte e idioma. Em telas de 375 px de largura ou mais, o símbolo fica à esquerda do nome; em telas mais estreitas, como a do iPhone SE, fica em cima dele.
- **Ícones dos modos.** Cada ícone tem um movimento curto, repetido a cada 2,6 s: o raio do Clássico dá um pequeno estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem. [Arte](../arte/README.md#ícones-dos-modos)
- **Título.** A segunda linha do título usa um degradê com as cores das operações. Ela deve aparecer inteira, sem cortar a última letra nem o ponto final, em qualquer fonte e largura.
- **Botão Iniciar jogo.** No fundo do botão, símbolos matemáticos sobem devagar, num tom mais escuro que o do próprio botão. O texto **Iniciar jogo** tem um fundo da mesma cor do botão, com borda suave, que encobre os símbolos quando eles passam atrás dele. Assim, os símbolos nunca se misturam com o texto. [Arte](../arte/README.md#botão-iniciar-jogo)
- **Atalho Início.** A casinha do topo leva ao menu principal a partir de qualquer tela e fica marcada quando o menu está aberto. Durante uma partida, ela pausa o relógio antes de sair.

### Dificuldades e variações

No modo Clássico, as dificuldades **Iniciante, Intermediário, Avançado, Especialista, Master e Especial** são botões lado a lado, sem lista suspensa. Na divisão, Intermediário e Especialista têm uma variação: o botão selecionado ganha, dentro dele, as opções **1** e **2**.

| Escolha principal na divisão | Opções dentro do botão | Exemplo da mudança |
| --- | --- | --- |
| Intermediário | 1 · 2 (Intermediário 2) | 24 ÷ 6 → 144 ÷ 8 |
| Especialista | 1 · 2 (Especialista 2) | 144 ÷ 12 → 1 248 ÷ 24 |
| Iniciante, Avançado, Master e Especial | A escolha principal já determina as regras | A pré-visualização acompanha a dificuldade selecionada |

A variação só vale na divisão. Se o jogador mudar para outra operação, a pré-visualização e a partida usam a dificuldade principal, e a variação escolhida volta a valer quando ele retornar à divisão. No Corrente, os mesmos botões escolhem o ritmo, de Iniciante a Master. O Foco não tem dificuldade. [Tabelas de geração](geracao-de-operacoes.md)

### Pré-visualização

A pré-visualização mostra a operação com incógnitas antes do início do jogo e se atualiza a cada mudança de escolha. Embaixo, ela mostra a base de pontos por acerto e a quantidade de questões.

- **Clássico.** Cada `?` é uma peça e cada grupo de peças representa os algarismos de um operando. As peças obrigatórias são cheias e as opcionais ficam tracejadas e mais claras. O grupo com menos algarismos fica menor, para destacar a diferença entre os operandos. Na divisão, a passagem de Intermediário para Intermediário 2 troca `?? ÷ ?` por `??? ÷ ?`. No Especial de adição, subtração e multiplicação, a amostra percorre os cinco níveis a cada 1,5 s. Na divisão Especial, o resultado mostra a vírgula e as casas decimais possíveis.
- **Corrente.** A amostra mostra uma corrente de exemplo do ritmo escolhido, como `24 × 3 → 72 ÷ 8 → 9 + 27 → 36`.
- **Foco.** A amostra lista as próximas contas e quantos fatos estão para revisar, não estudados e dominados.
- **Fantasma.** Abaixo da amostra fica a linha do fantasma, com um interruptor à direita que liga e desliga o fantasma. Ele vem desligado: a linha avisa que o fantasma está desligado e que os melhores tempos continuam guardados, e o ícone fica parado e esmaecido. Ligado, a linha mostra o fantasma da configuração, com tempo, pontos e data, ou avisa que o primeiro tempo vai criá-lo, e o ícone fica levitando devagar. O interruptor é o mesmo de **Configurações → Fantasma**. [Partida](partida.md#fantasma-do-recorde) e [Arte](../arte/README.md#interruptor-do-fantasma)

## Durante a partida

- **Topo.** O topo mostra a questão atual, os acertos, o tempo da questão, os pontos e o botão de pausa (⏸, que vira ▶ durante a pausa), com o selo da configuração no meio. Abaixo dele, a barra de progresso traz o marcador do jogador. Com o [fantasma](partida.md#fantasma-do-recorde) ligado, ela traz também o marcador do fantasma e, à direita, o progresso dele, como **Fantasma 3/10**, sem segundos à frente ou atrás; desligado, a barra ocupa a largura toda. No Corrente, uma fita acima da conta mostra os resultados já encadeados.
- **Campo de resposta.** O campo aceita algarismos, sinal de menos e vírgula decimal. No computador, ele fica ao lado do botão **Conferir resposta**, e os dois juntos ficam centralizados no painel. Vazio, o campo usa o mesmo tamanho de letra do texto **digite aqui**, que assim fica no centro exato da caixa, na horizontal e na vertical. O cursor só aparece quando o jogador começa a digitar, para não cortar o texto ao meio.
- **Celular.** Em telas de toque, o teclado numérico do jogo fica abaixo da conta, e o botão **Conferir resposta** ocupa duas colunas dele. Como o campo ocupa a largura toda, a conta fica no centro dele sem contar o sinal `=`, que fica à direita; assim o sinal da operação fica alinhado com o texto **digite aqui**. O contador de acertos e o selo da configuração saem do topo para que a partida inteira caiba na tela, até num aparelho de 320 × 568.
- **Janela pequena no computador.** Com 640 px de largura ou menos e sem o teclado do jogo, a partida ocupa a largura da janela, como nos outros tamanhos, e o campo cresce para ocupar o espaço ao lado do botão, com pelo menos 140 px (ou 45% da linha). A partir de 400 px, **Conferir resposta** fica numa linha só.
- **Altura toda no celular.** Em telas de até 640 px de largura, a partida ocupa a altura visível inteira, do topo até a borda de baixo, sem rolar e sem sobrar espaço vazio. Arrastar o dedo não move a tela, nem no efeito de "puxar" do Safari e do Brave do iPhone, nem com o jogo aberto pelo ícone da Tela de Início; os toques nas teclas continuam normais. Só a fita do Corrente e as janelas abertas rolam. A rolagem só volta a funcionar se a partida passar bastante da janela (mais de 48 px, como no celular deitado); uma sobra de poucos pixels, causada pelas letras de cada aparelho, não solta a tela. Para caber, o jogo mede a altura real da barra do topo, que no modo de app inclui a faixa da hora e da bateria. O painel da conta cresce para preencher o meio, o teclado fica colado embaixo (acima da barra de gestos do iPhone) e as teclas, o campo e a conta crescem com a altura do aparelho: as teclas vão de 46 a 76 px, ou de 40 a 60 px em telas baixas como a do iPhone SE. Para esconder também as barras do navegador, o jogo pode ser adicionado à Tela de Início. [Distribuição](../distribuicao.md#tela-cheia-no-celular)
- **Centro da tela no computador.** A partida ocupa a altura da janela abaixo da barra do topo, sem faixa vazia embaixo. O painel da conta cresce para preencher o espaço livre, e a conta, o campo e o botão **Conferir resposta** ficam no meio dele. A partida tem até 1 040 px de largura e 780 px de altura; numa janela mais alta, ela fica no centro, com o mesmo espaço em cima e embaixo. A conta, o campo e o botão crescem com a altura da janela: a conta vai até 7,5 rem (cerca de 120 px) e o campo e o botão, de 60 a 92 px de altura.
- **Teclado na tela no computador.** Com **Configurações → Teclado na tela → Sempre** num computador, a partida também ocupa a altura da janela, até 820 px, sem rolar. O painel da conta fica com o espaço que sobra, e as teclas diminuem com a altura da janela, de 58 px até 40 px, para o teclado caber inteiro, mesmo numa janela de 1280 × 560.
- **Sem rolar no computador.** A partida nunca rola, nem com a rodinha do mouse, com ou sem o teclado na tela. Em janelas baixas (até 700 px de altura, e mais ainda até 560 px), o topo, a barra de progresso e os espaços entre eles ficam mais compactos para caber. O rodapé com o nome do autor não aparece durante a partida, no computador e no celular.
- **Conferir resposta.** Verde-menta, com uma borda inferior em relevo que afunda ao toque. [Arte](../arte/README.md#botão-conferir-resposta)
- **Pausa.** O botão de pausa e, no computador, a barra de **Espaço** congelam o tempo sem sair da partida. A área da conta fica transparente e um aviso escuro acima dela indica a pausa. [Partida](partida.md#pausa-e-retomada)
- **Acerto.** A transição para a próxima questão é rápida, cerca de 0,6 s. Os pontos ganhos e o tempo da resposta, como `+18,6  0,8 s`, sobem logo acima do contador **Pontos**, longe da conta, para não cobrir a questão seguinte. No computador, acima dos contadores fica sempre uma faixa livre, para que esse texto apareça inteiro, sem passar por baixo da barra do topo, em qualquer altura de janela. No celular, onde o topo é estreito, aparecem só os pontos, dentro do contador. O comportamento de digitação e tentativas está em [Partida](partida.md). A cor, o som e a duração dos sinais estão em [Arte gráfica](../arte/README.md#sinais-durante-a-partida).

## Tela de resultados

O valor dos pontos aparece abaixo do texto **Pontuação total:**. Na disposição em duas colunas, a coluna da esquerda tem a caixa de pontuação e, abaixo dela, **Escolher outra partida** e **Compartilhar resultado**, lado a lado. A coluna da direita tem o seletor **Tabela** ou **Velocidade** e o quadro das questões. No pé da tela, **Repetir partida** fica embaixo da coluna da esquerda e **Voltar ao menu** embaixo da coluna da direita, sempre à vista. A tela ocupa a altura da janela: se a caixa de pontuação ou a tabela não couberem, cada uma rola por dentro.

Em telas estreitas (até 980 px de largura, como uma janela pela metade da tela), tudo fica numa coluna que rola por dentro da tela: a caixa de pontuação, os botões **Escolher outra partida** e **Compartilhar resultado**, o seletor e o quadro das questões. As caixas ocupam a mesma largura, até 760 px, e a coluna fica no centro, para tudo começar e terminar na mesma linha. **Repetir partida** e **Voltar ao menu** ficam presos embaixo, lado a lado, sempre à vista, numa faixa da largura toda, com fundo próprio e uma linha em cima. Quando o texto não cabe numa linha, ele quebra em duas dentro do botão. [Telas fixas](#telas-fixas)

- **Caixa de pontuação.** Mostra a configuração, o total, as parcelas **Base** e **Velocidade**, o aviso de novo recorde de pontos (quando houver), o tempo total, a precisão e a média por questão. A precisão da partida tem o número e, embaixo dele, a [barra de precisão](../arte/README.md#barra-de-precisão).
- **Símbolo sorteado.** No canto superior direito da caixa de pontuação aparece um símbolo matemático grande, sorteado a cada resumo entre `+ − × ÷ = √ π Σ ∞ % ∫ Δ ≠ ± θ`. Ele fica levemente desfocado e inclinado, na cor da operação, e se mistura ao fundo da caixa sem atrapalhar a leitura. A tonalidade muda com o tema. [Arte](../arte/README.md#símbolo-do-resultado)
- **Comparação com o fantasma.** Na caixa de pontuação, um botão com o desenho do fantasma, **Comparar com o fantasma**, mostra e esconde a comparação da partida atual com a melhor da configuração: a vitória e por quanto, o atraso ou o nascimento do fantasma. Com o fantasma desligado, o resumo abre com a comparação escondida; ligado, abre com ela à vista. A seta do botão gira quando a comparação está aberta. No Foco, que não tem fantasma, o botão não aparece e o resumo avisa que as contas atualizaram o mapa da tabuada. [Partida](partida.md#fantasma-do-recorde)
- **Fantasma da comparação.** A mensagem da comparação tem sempre um fantasma em movimento, desenhado como o ícone de contorno do menu, e o texto ondula devagar, sem comprometer a leitura. Na primeira partida de uma configuração, o aviso é **o fantasma nasceu**, e o fantasma sai do chão; na vitória, ele dá dois pulinhos; quando chega antes, ele entra deslizando. Depois, ele flutua sem tocar o chão, indo de um lado para o outro. A cena começa quando a comparação fica à vista: ao abrir o resumo, se o fantasma estiver ligado, ou ao tocar no botão de comparação. Ela nunca acontece por baixo da transição. [Arte](../arte/README.md#fantasma-da-comparação)
- **Tabela ou Velocidade.** Acima do quadro das questões, um seletor oferece **Tabela** e **Velocidade**. A escolha fica guardada para os próximos resumos.
  - **Tabela.** Mostra, por questão, a conta, o tempo, a precisão, o bônus e os pontos. A base de cada questão não entra na tabela, porque não ajuda o jogador e alargava a tabela a ponto de a tela poder ser arrastada para os lados no celular; o total da base fica na caixa de pontuação. O número de cada questão aparece num selo da cor da operação, o sinal da conta é colorido, há um medidor ao lado do bônus, a precisão tem a barra colorida com o número, os números errados aparecem riscados embaixo da conta e a linha da resposta mais rápida fica dourada. No celular, o número da precisão fica em cima da barra, para a tabela caber na largura. A linha **Total** mostra a precisão da partida. [Arte](../arte/README.md#tabela-do-resumo)
  - **Velocidade.** Um gráfico de barras: uma barra por questão, na cor da operação, com a altura igual ao bônus de velocidade, de 0 a 10. Quanto mais alta a barra, mais rápida a resposta. Tocar numa barra mostra os dados dela abaixo do gráfico, com os números errados, como `Questão 3: 7 × 8 = 56 · 4,2 s · tentativas: 54 e 58 · velocidade 6,1 de 10` (sem erro, aparece **de primeira**); tocar de novo na mesma barra, ou fora da parte colorida das barras, desfaz a seleção e volta ao texto que explica o gráfico. Só a parte colorida da barra é clicável. No computador, a barra sob o cursor do mouse ganha a mesma borda escura da barra selecionada. Os tempos ficam centralizados sobre as barras, inclusive nas pontas, com fundo próprio para não embolar com a linha da média, e o da resposta mais rápida fica em ouro, com ★ e um brilho leve. [Arte](../arte/README.md#gráfico-de-velocidade)

## Como os tempos aparecem

Um tempo de até 60 s aparece em segundos, com um décimo, como `16,9 s`. A partir de 60 s, ele passa para minutos:

| Onde | Exemplo |
| --- | --- |
| Frases e médias: a comparação com o fantasma, a média por questão, o detalhe do gráfico e o tempo que sobe a cada acerto | `1 min 16,9 s` |
| Lugares estreitos: a coluna **Tempo** da tabela do resumo e os rótulos do gráfico de velocidade | `1:16,9` |
| Relógios e tempos de partida: o tempo da questão durante a partida, o tempo total e os recordes | `01:16,9` ou `01:17`, sempre em minutos |

No celular, um gráfico com algum tempo em minutos mostra só o rótulo da resposta mais rápida e o da barra tocada, para os números não ficarem um por cima do outro. Em inglês, a vírgula vira ponto.

## Telas fixas

Todas as telas ficam presas na tela do aparelho, como a partida. A página nunca rola, nem "puxa" ao arrastar o dedo no Safari e no Brave do iPhone. A barra do topo fica em cima e cada tela ocupa o espaço abaixo dela. Não há rodapé fixo: **Iniciar jogo** e os botões do resumo ficam sozinhos no pé da tela. O nome do autor e a versão aparecem só no fim das Configurações, rolando com elas. [Configurações](configuracoes.md)

O que não cabe rola por dentro de uma caixa da própria tela, e os botões principais ficam sempre à vista:

| Tela | Fica parado | Rola por dentro, quando não cabe |
| --- | --- | --- |
| Menu, no computador | As duas colunas e **Iniciar jogo**, no pé do painel | A coluna da esquerda ou as escolhas do painel, só em janelas muito baixas |
| Menu, no celular | **Iniciar jogo**, preso embaixo | O resto do menu |
| Partida | Tudo | Nada (só a fita do Corrente rola para os lados) |
| Resumo, no computador | **Repetir partida** e **Voltar ao menu**, no pé, e os botões abaixo da caixa de pontuação | A caixa de pontuação e a tabela, cada uma na sua coluna |
| Resumo, no celular | **Repetir partida** e **Voltar ao menu**, presos embaixo | O resto do resumo |
| Estatísticas | Título e abas | O conteúdo da aba, **Dados e backup** e **Reiniciar as Estatísticas** |
| Configurações | Título | As caixas das configurações |

- **Sinal de que há mais.** A caixa das estatísticas e das configurações se apaga em degradê na borda de baixo, sinal de que há mais conteúdo para rolar. No celular e nas janelas estreitas, os botões presos embaixo ficam numa faixa da largura toda, com o fundo da tela quase opaco, um leve desfoque e uma linha em cima; o conteúdo some por baixo dela de forma limpa, sem aparecer ao lado nem entre os botões. O brilho do botão principal preso no pé (**Repetir partida** ou **Iniciar jogo**) é mais curto que o dos outros botões principais e tem espaço embaixo, para aparecer inteiro, sem ser cortado pela borda da caixa.
- **Mesmo ponto ao redesenhar.** Ao mudar uma escolha no menu, trocar o idioma ou mudar uma configuração, a caixa continua no ponto em que estava. Ao entrar numa tela, ela começa do topo.
- **Toque no celular.** Arrastar o dedo só rola uma caixa que tem o que rolar. Fora dela (na barra do topo, num botão preso embaixo, na partida), a tela fica parada.
- **Celular deitado.** Se a tela inteira não couber de jeito nenhum, com mais de 48 px de sobra, a área das telas volta a rolar, para nenhum controle ficar fora de alcance.

## Largura das telas

Nenhuma tela pode ser arrastada para os lados no celular, em nenhuma das cinco fontes, em nenhum dos dois idiomas e com o alto contraste ligado ou desligado. A página fica travada na largura do aparelho, e as colunas das grades não crescem além dela. Os títulos, os números grandes, a conta da partida, os botões de escolha e a tabela do resumo diminuem a letra quando não cabem, sem cortar algarismos. O nome de cada operação fica sempre dentro do botão, com letra de pelo menos 10 px. Quando a letra diminui, o jogo mede de novo e repete o ajuste, até quatro vezes, porque num negrito largo o texto nem sempre encolhe na mesma proporção da letra. As teclas do teclado na tela dividem a largura por igual e o texto **Conferir resposta** quebra em duas linhas se não couber. No celular, a tabela do resumo usa espaçamentos menores, e a coluna **#** some em telas de até 380 px. A única exceção é o calendário das estatísticas, que rola dentro da própria caixa, sem mover a página.

Em qualquer fonte, um rótulo de indicador das estatísticas com uma palavra que não cabe quebra com hífen.

## Como verificar

- [ ] Na primeira abertura, fechar a ajuda pelo botão **Entendi**. Reabri-la pelo atalho, tocar fora e verificar o fechamento. Recarregar e confirmar que a ajuda não aparece sozinha de novo.
- [ ] No computador, abrir **Como funciona o jogo?** com a janela do dia a dia (por exemplo, 1536 × 684) e na tela cheia (F11): os seis cartões e o botão **Entendi** aparecem inteiros, sem rolar. O teste automático `tests/telas-organizadas.js` mede isso em sete janelas, nas cinco fontes e nos dois idiomas.
- [ ] Demorar mais de 60 s numa questão e terminar a partida: a média, a tabela, o gráfico e a comparação com o fantasma mostram o tempo em minutos.
- [ ] No celular, começar uma partida e conferir que a conta (sem o `=`) fica no centro do campo **digite aqui**, com o sinal da operação alinhado ao texto, numa conta curta e numa longa. O teste automático `tests/ajustes-3-12-1.js` mede isso.
- [ ] Na primeira abertura, observar as teclas da abertura caindo e sendo pressionadas antes de fechar a ajuda. Com uma janela baixa, rolar a ajuda até o fim e conferir os quatro cantos arredondados.
- [ ] No computador, com a janela grande e depois com a janela baixa, iniciar uma partida e girar a rodinha do mouse: a tela não deve se mexer. Terminar a partida e girar a rodinha no resumo: a página não deve descer. O teste automático `tests/sem-rolagem-computador.js` faz essa medida em cinco tamanhos de janela.
- [ ] Telas fixas no computador: na janela do dia a dia (por exemplo, 1536 × 684), o menu cabe inteiro, sem rolar, com **Iniciar jogo** à vista, também com uma partida em andamento. No resumo, **Repetir partida** e **Voltar ao menu** ficam no pé da tela, e a tabela rola por dentro. Nas estatísticas e nas configurações, o título fica parado e só a caixa de baixo rola com a rodinha. O teste automático `tests/telas-fixas.js` mede isso em quatro janelas e três celulares.
- [ ] Janela pela metade da tela no computador (cerca de 930 px de largura): no resumo, a caixa de pontuação, os botões, as abas e a tabela ou o gráfico começam e terminam na mesma linha, numa coluna no centro. Rolar até o gráfico: **Repetir partida** e **Voltar ao menu** ficam numa faixa da largura toda, e as barras do gráfico somem por baixo dela. O teste automático `tests/ajustes-3-14-1.js` mede isso.
- [ ] No resumo e no menu, conferir que o brilho em volta de **Repetir partida** e de **Iniciar jogo** termina suave embaixo, sem uma linha reta de corte, no computador e no celular. O teste automático `tests/ajustes-3-14-1.js` mede isso.
- [ ] No computador e no celular, conferir que o pé do menu e do resumo mostra só os botões, sem o nome e a versão, e que o nome e a versão aparecem no fim das Configurações, rolando com elas. O teste automático `tests/ajustes-3-14-1.js` mede isso.
- [ ] Começar uma partida, ir às Configurações e tocar em **Voltar à partida**: a partida volta na mesma questão.
- [ ] Janela pequena no computador (por exemplo, 440 × 330): iniciar uma partida e conferir que ela ocupa a largura da janela, com **Conferir resposta** numa linha só.
- [ ] Telas fixas no celular: no menu, rolar até o fim e conferir **Iniciar jogo** preso embaixo o tempo todo; mudar a dificuldade e conferir que a tela não volta ao topo. No resumo, conferir **Repetir partida** e **Voltar ao menu** presos embaixo. Arrastar o dedo na barra do topo: nada se mexe. Puxar para baixo no topo de cada tela: a página não deve "puxar".
- [ ] No computador, com **Configurações → Teclado na tela → Sempre**, iniciar uma partida numa janela baixa (por exemplo, 1536 × 684) e girar a rodinha: a partida cabe inteira, com o teclado à vista, sem rolar.
- [ ] Num celular, iniciar uma partida e conferir que ela ocupa a altura toda da tela, com o teclado embaixo, sem rolar e sem espaço vazio. Arrastar o dedo para cima e para baixo sobre a conta e o teclado: a tela deve ficar parada. Repetir num aparelho baixo (iPhone SE) e num alto (iPhone Pro Max ou Pixel). O teste automático `tests/tela-cheia-celular.js` faz essa medida em cinco aparelhos.
- [ ] No iPhone, pelo Safari, adicionar o jogo à Tela de Início, abrir pelo ícone, iniciar uma partida e arrastar o dedo para cima e para baixo: a tela deve ficar parada. O mesmo teste simula esse modo de app no iPhone 13 e no iPhone 15 Pro Max.
- [ ] Percorrer menu, partida, estatísticas e configurações e conferir o esmaecer em cada troca, com o fundo se movendo. Concluir uma partida e conferir a explosão de pontos. Verificar que não há transição de tela entre as questões. Repetir o percurso com **Animações → Desligado** e conferir as trocas imediatas.
- [ ] Na divisão, contar seis dificuldades principais. Escolher Intermediário, tocar em **2** e observar a prévia de três algarismos no dividendo e um no divisor. Em Especialista 2, observar quatro e dois.
- [ ] Passar de Especialista 2 da divisão para multiplicação e iniciar. Conferir que a operação, a amostra e as regras correspondem à nova configuração.
- [ ] No menu, conferir a casinha à esquerda do atalho de tema e a segunda linha do título inteira, em português e inglês, nas cinco fontes.
- [ ] Observar os símbolos no fundo de **Iniciar jogo** nos dois temas. Eles devem ser mais escuros que o botão e nunca passar sobre o texto.
- [ ] Observar os ícones dos modos Clássico, Corrente e Foco no menu principal. Conferir o fantasma levitando na linha acima de **Iniciar jogo** quando ligado.
- [ ] No computador, conferir o texto **digite aqui** no centro da caixa de resposta. Acertar uma questão e conferir os pontos e o tempo subindo acima do contador **Pontos**, sem cobrir a conta.
- [ ] No computador, com a janela baixa (por exemplo, um notebook com a escala de 125% do Windows, pelo link do Claude), acertar uma questão e conferir os pontos e o tempo inteiros acima do contador **Pontos**, sem cortes no alto. O teste automático `tests/partida-no-computador.js` mede isso em seis tamanhos de janela.
- [ ] No computador, iniciar uma partida e conferir que ela ocupa a altura da janela, com o painel da conta grande e a conta, o campo e o botão no meio dele, sem faixa vazia embaixo. Repetir com a janela baixa e com a janela alta. O mesmo teste confere o centro e o tamanho do painel.
- [ ] Concluir uma partida com erros e conferir na tabela a coluna **Precisão**, com barra e número, os números errados riscados embaixo da conta e a precisão da partida na caixa de pontuação. No celular de 320 px, a tabela não deve passar da largura.
- [ ] Concluir uma partida e alternar entre **Tabela** e **Velocidade** no resumo. No gráfico, tocar em barras e conferir o detalhe. Recarregar a página, concluir outra partida e conferir que o resumo abre na última escolha.
- [ ] No computador, passar o mouse sobre as barras do gráfico de velocidade e conferir a borda escura na barra sob o cursor, também nas barras com erro.
- [ ] Concluir três partidas e conferir que o símbolo da caixa de pontuação muda. Conferir que ele fica visível, mas discreto, no tema claro e no escuro.
- [ ] Concluir a primeira partida de uma configuração nova e conferir o nascimento do fantasma e a onda do aviso, nos dois temas. Com o fantasma desligado, a cena aparece ao tocar em **Comparar com o fantasma**.
- [ ] Jogar de novo a mesma configuração, uma vez mais rápido e outra mais devagar. Nas duas mensagens da comparação, conferir o fantasma em movimento e o texto ondulando, nos dois temas.
- [ ] Com o fantasma desligado, jogar uma partida e conferir que a barra de progresso não tem marcador do fantasma nem o texto de vantagem. No resumo, conferir o botão **Comparar com o fantasma** fechado; tocar para ver a comparação e tocar de novo para escondê-la. Ligar o fantasma no menu, jogar de novo e conferir o marcador na barra e a comparação já aberta no resumo. No modo Foco, conferir que o botão não aparece e que o aviso do mapa da tabuada continua no resumo.
- [ ] Num iPhone e num celular de 320 px, nas cinco fontes, nos dois idiomas e nos dois temas, conferir que **Multiplicação** (**Multiplication**) e os outros nomes de operação ficam inteiros dentro dos botões. O teste automático `tests/nomes-das-operacoes.js` confere isso no iPhone 13, no iPhone SE, em 320 px e no computador.
- [ ] Num celular de 320 px de largura e num iPhone, com a **Atkinson Hyperlegible**, passar por todas as telas nos dois idiomas: nenhuma palavra cortada no meio. O teste automático `tests/fontes-dislexia.js` confere a largura de todas as telas com ela.
- [ ] Num celular de 320 px de largura e num iPhone, com cada uma das cinco fontes, tentar arrastar para os lados o menu, a partida, o resumo com a tabela, as estatísticas e as configurações. Nenhuma tela deve se mover. Conferir que nenhum número fica cortado.
- [ ] Conferir a posição dos controles em tela ampla. Em largura de iPhone, percorrer menu, partida, resultados, configurações, estatísticas e ajuda sem cortes ou perda de controles.

[Voltar ao mapa dos módulos](../../README.md)
