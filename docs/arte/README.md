# Arte gráfica do jogo

Os quatro sinais aritméticos identificam o jogo desde a abertura. A malha de caderno enquadra as operações, e os painéis arredondados agrupam as escolhas do jogador. O estilo do Duolingo serve de referência para a simplicidade e o destaque das ações. O projeto usa seus próprios símbolos, cores e ilustrações.

## Abertura

![Quatro teclas ilustradas de adição, subtração, multiplicação e divisão sobre uma malha azul.](../../assets/arte/abertura.svg)

Desenho vetorial editável da ilustração de apresentação, com as formas e cores do protótipo. As quatro teclas alternam menta e azul. O traço elíptico e a grade permanecem ao fundo.

**Na edição Pro.** A ilustração abre a caixa **Como funciona o jogo?**, no primeiro acesso e quando a ajuda é reaberta. Ela conserva as cores do desenho nos dois temas. A animação acontece assim:

| Momento | Movimento |
| --- | --- |
| 0,1 a 1,1 s | A elipse tracejada surge girando e se alonga até a inclinação de −15°. |
| 0,15 a 1,3 s | As quatro teclas caem de cima, uma depois da outra, com um pequeno quique. |
| A partir de 1,2 s | Cada tecla é pressionada uma vez, em sequência (+, −, ×, ÷). A sombra encolhe como numa tecla real. |
| Depois | As teclas flutuam suavemente. A elipse gira devagar, a malha desliza e pequenos símbolos claros surgem e somem ao redor. |

Com movimento reduzido no sistema, a ilustração aparece parada, já na posição final.

## Ilustrações dos menus

O menu principal e o resumo da partida exibem uma ilustração ao lado do título. O desenho ocupa sua própria coluna, inclusive no celular. Os controles, a operação e a pontuação continuam em suas áreas originais. Cada desenho tem uma matriz SVG editável. O HTML do jogo incorpora as mesmas matrizes para funcionar offline.

| Série | Tema claro | Tema escuro |
| --- | --- | --- |
| Instrumentos e órbitas | [Transferidor e esquadro](../../assets/menus/transferidor.svg) com graduação e recorte do esquadro | [Órbitas elípticas](../../assets/menus/orbitas.svg) ao redor de Σ |
| Triângulos | [Teorema de Pitágoras](../../assets/menus/pitagoras.svg) com os quadrados sobre os lados de um triângulo 3–4–5 | [Círculo trigonométrico](../../assets/menus/circulo.svg) com o raio e suas projeções a π/4 |
| Funções | [Parábola](../../assets/menus/parabola.svg) no plano cartesiano | [Senoide](../../assets/menus/senoide.svg) com um período de 2π marcado entre máximos |

No claro, o papel marfim (`#FBF1DB`) recebe cobalto (`#2846B5`) e laranja queimado (`#BC4826`). No escuro, o fundo azul-noite (`#112633`) recebe menta (`#A4DED2`), azul e cobre. Ao alternar o tema, o jogo apresenta o desenho correspondente da mesma série. A paleta geral dos controles segue a seção **Paleta**.

### Movimento de entrada e saída

1. A camada começa transparente sobre a tela de origem. Os símbolos matemáticos crescem e se aproximam do centro enquanto a camada ganha opacidade.
2. Aos 42% da duração total, a camada cobre a tela. O jogo troca o conteúdo nesse ponto.
3. A camada perde opacidade até revelar completamente o destino. Em um percurso que liga dois menus, a mesma passagem cobre a saída de um e a entrada do outro.

**Na edição Pro.** As trocas de tela usam só um esmaecer: a tela atual some na primeira metade do tempo, o conteúdo troca e a nova tela aparece na segunda metade. Isso vale para a abertura do jogo, a entrada e a saída dos menus e o começo da partida. A explosão de pontos fica reservada para o fim da partida, na passagem do jogo para o resumo. O esmaecer dura 1 s por padrão, e a explosão dura 40% a mais: 1,4 s. Nos dois, só a área das telas muda de opacidade, e o fundo animado continua se movendo por baixo.

Na explosão de pontos, os pontos da partida saltam no centro da tela com um sinal de mais na frente, na cor principal do tema. Um anel fino se espalha a partir deles, e 34 peças de confete explodem em volta: símbolos com serifa (`+ − × ÷ = √ π ∑ % ∞`) e, a cada três peças, uma fita. Confete e fitas usam as quatro cores das operações. As peças se espalham numa elipse mais larga que alta, giram e caem como papel picado, enquanto a tela do jogo esmaece e recua um pouco. Aos 45% do tempo, o conteúdo troca; aos 52%, o resumo começa a aparecer por baixo do confete que ainda cai. A pontuação brilha no tema escuro e tem uma sombra discreta no tema claro. A camada não tem fundo próprio, então o fundo animado continua à vista. A cena é sempre a mesma, sem sorteio, para ficar equilibrada em toda partida. Com movimento reduzido no sistema, o resumo aparece na hora.

A explosão foi escolhida entre quatro alternativas, que continuam na [prévia das transições do fim da partida](../../assets/Previa-transicoes-fim-de-partida.html): **Cronômetro**, **Linha de chegada**, **Gráfico de barras** e **Explosão de pontos**. Na prévia, todas duram 1 s; no jogo, a explosão ficou 40% mais lenta. Ela substituiu a constelação de símbolos, usada no fim da partida até a versão 3.3. A animação do gráfico de barras foi aproveitada no resumo, no [gráfico de velocidade](#gráfico-de-velocidade). Para modificar e testar a explosão, siga o [tutorial da animação de transição](../tutorial-animacao-transicao.md).

No protótipo, a duração inicial é de 3,2 s. Para comparar as duas paletas e guardar combinações de duração, densidade, escala, concentração e revelação, abra a [prévia interativa](../../assets/Previa-dos-menus.html). As preferências disponíveis no jogo estão em [Configurações](../modulos/configuracoes.md).

## Pré-visualização nos dois temas

![A mesma divisão, com três incógnitas no dividendo e uma no divisor, nos painéis escuro e claro do protótipo.](../../assets/arte/previa-nos-dois-temas.svg)

As duas amostras vetoriais representam o componente de pré-visualização do protótipo na divisão Intermediário 2. A grade, a régua inferior e os sublinhados identificam a área da conta nos dois temas. A contagem de incógnitas permite comparar as dificuldades antes de começar. O segundo grupo de incógnitas dever mostrar a quantidade máxima possível de algarismos do número máximo do modo atual com a opacidade maior do que a quantidade mínima de algarismos possível do segundo fator da operação..

## Paleta

| Cor | Uso no jogo |
| --- | --- |
| `#1B1F22` · grafite | Fundo de referência da interface escura |
| `#1A1B41` · azul profundo | Contraste para áreas de realce |
| `#6290C3` · azul | Realce, bordas e marcas da pré-visualização |
| `#C2E7DA` · menta | Uso livre na paleta. O protótipo a utiliza em teclas ilustradas e ações principais |
| `#27FB6B` · verde | Números da operação após o acerto |
| `#EA371F` · vermelho | Números da operação após o erro |
| `#F5F5F5` · branco suave | Texto de referência sobre fundo escuro |

**Na edição Pro.** A edição Pro tem paleta própria. O tema escuro usa fundo `#0B0D12`, painéis `#1A212C` e destaque lima `#D7FF4A`. Até a versão 3.7, os painéis eram `#131821`, quase da cor do fundo, e as caixas se confundiam com a página; desde a 3.8, painéis, campos (`#222A37` e `#2C3646`) e contornos (11% e 20% de branco) ficaram mais claros, e cada painel ganhou um fio de luz na borda de cima. O tema claro usa papel `#F3F1EA`, painéis `#FFFEFB` e destaque grafite `#14161B` com texto lima. Cada operação tem uma cor:

| Operação | Escuro | Claro |
| --- | --- | --- |
| Adição | `#FFB547` | `#B86A00` |
| Subtração | `#5CC8FF` | `#0072B0` |
| Multiplicação | `#FF6FA8` | `#CC2C68` |
| Divisão | `#A98BFF` | `#6643DC` |

Acerto e erro usam `#3DDC97` e `#FF5A5F` no escuro, e `#0D9A5F` e `#D42F35` no claro. O ouro da resposta mais rápida é `#FFCF4D` no escuro e `#A26C00` no claro.

**No protótipo.** O tema claro usa `#F1F5F3` como fundo da página, `#192621` como texto e `#E4EFFB` como fundo da pré-visualização. Esses valores servem de amostra para a definição final do tema.

## Tipografia e movimento

- **Tipografia.** O jogo oferece quatro opções. No protótipo, os rótulos são Sistema, DM Sans, Source Sans 3, Playfair Display. Ao comparar as famílias, observe a distinção entre `1` e `7`, a vírgula decimal e o sinal de menos, inclusive em uma operação longa.
- **Abertura e navegação.** A animação acompanha a entrada e a saída do menu principal e do menu de fim da partida. No primeiro acesso, a introdução vem primeiro. As questões usam o feedback breve de resposta. Com movimento reduzido no sistema, a navegação entre telas é imediata. Na edição Pro, isso só acontece com **Animações → Seguir o sistema** ou **Desligado**; no padrão, as animações aparecem mesmo com os efeitos de animação do sistema desligados.
- **Troca de tema.** Fundo, texto, painéis e contornos passam suavemente entre as cores dos temas claro e escuro. As letras trocam de cor juntas e ficam em contraste com o fundo de cor enquanto trocam de fundo. As palavras não podem se misturar com a cor de fundo ao fazer a troca, para não desaparecem.
- **Fundo da página.** Símbolos matemáticos grandes atravessam lentamente o fundo, com baixa opacidade. Ficam atrás das questões e dos controles.

### Fundo dinâmico na edição Pro

Retoma o céu de símbolos da versão anterior, que caem devagar de cima para baixo, girando, com uma fonte de serifa. A edição Pro acrescenta profundidade e cor.

| Camada | Tamanho | Nitidez e opacidade | Queda completa |
| --- | --- | --- | --- |
| Longe | 5 a 8% da menor dimensão da tela | Desfocada, 10% | 150 a 190 s |
| Meio | 9 a 13% | Pouco desfocada, 13% | 115 a 145 s |
| Perto | 15 a 21% | Nítida, 11% | 90 a 115 s |

- No tema escuro, todos os símbolos ficam no verde-lima da marca (`#D7FF4A`), com opacidade de 16 a 21%: a opacidade da tabela vezes 1,6.
- Um brilho suave no canto superior direito acompanha a cor da operação em uso: a escolhida no menu, a da partida ou a do resumo. Um segundo brilho, no canto inferior esquerdo, completa a composição.
- No tema claro, todos os símbolos ficam em azul (`#5F9BD6`), com opacidade de 30 a 39%: a opacidade da tabela vezes 3. Assim eles se destacam do papel sem disputar atenção com o menu. O brilho usa tons mais escuros, para não manchar o papel.
- Com as animações desligadas, os símbolos ficam parados em posições espalhadas. Isso acontece com **Animações → Desligado**, ou com **Seguir o sistema** num aparelho com movimento reduzido.

### Troca de tema na edição Pro

As cores passam suavemente de um tema para o outro, em 0,55 s, como nas primeiras versões. Todas as cores do tema são variáveis registradas no CSS e só a raiz da página as anima. Assim, fundo, texto, painéis, ícones, degradês e os símbolos do fundo mudam juntos, no mesmo ritmo, inclusive os elementos redesenhados durante a troca. A curva de tempo acelera no meio, para que o instante em que texto e fundo têm tons próximos seja o mais curto possível. O fundo animado continua se movendo durante a troca. Com movimento reduzido no sistema, a troca é imediata.

### Troca de idioma na edição Pro

Os textos se fundem em 0,4 s: o texto antigo esmaece enquanto o novo aparece no mesmo lugar. Só a área das telas e a barra do topo participam; o fundo animado segue ao vivo. Em navegadores sem suporte, as duas áreas esmaecem e voltam rapidamente. Com movimento reduzido no sistema, a troca é imediata.

### Símbolo do resultado

A caixa de pontuação do resumo não tem mais o brilho colorido no canto. No lugar, aparece um símbolo matemático grande, sorteado a cada resumo, com uma leve inclinação, também sorteada.

| Tema | Tratamento |
| --- | --- |
| Escuro | Cor da operação, opacidade de 30%, desfoque de 5 px e mistura de tela (*screen*), que clareia o fundo sem criar uma mancha. |
| Claro | Cor da operação em tom mais escuro, opacidade de 26%, desfoque de 4 px e mistura de multiplicação (*multiply*), que tinge o papel sem acinzentar. |

O símbolo entra com um desfoque maior que diminui em 0,6 s. Ele fica atrás dos textos, que continuam legíveis.

### Botão Iniciar jogo

Vinte símbolos matemáticos com serifa sobem continuamente pelo fundo do botão, cada um com tamanho, velocidade e giro próprios.

| Tema | Fundo do botão | Símbolos |
| --- | --- | --- |
| Escuro | Lima `#D7FF4A` | Preto a 20%, um lima mais escuro |
| Claro | Grafite `#2A3039` | Preto a 55%, um grafite mais escuro |

O rótulo **Iniciar jogo** tem um fundo da mesma cor do botão, com borda esfumada, que encobre os símbolos quando eles passam por trás. Com movimento reduzido no sistema, os símbolos ficam parados.

### Botão Conferir resposta

Na edição Pro, o botão de conferir da partida voltou ao estilo da versão anterior: fundo verde-menta, texto verde-escuro, cantos de 12 px, peso 720 e uma borda inferior de 3 px em verde-acinzentado (`#719D89`) que dá relevo. Ao toque, o botão desce 2 px e a borda some, como uma tecla pressionada. No teclado na tela do celular, ele ocupa duas colunas; em telas de até 360 px, o texto fica um pouco menor para caber inteiro.

| Tema | Fundo | Texto |
| --- | --- | --- |
| Escuro | `#C2E7DA` | `#17382E` |
| Claro | `#B2DFCD` | `#10372A` |

### Nascimento do fantasma

Na primeira partida de uma configuração, o resumo anuncia que o fantasma nasceu com uma pequena cena. Na edição Pro, a cena começa quando a comparação com o fantasma aparece: logo ao abrir o resumo, com o fantasma ligado, ou ao tocar no botão **Comparar com o fantasma**, com ele desligado:

| Momento | Movimento |
| --- | --- |
| 0 a 0,4 s | Uma ondulação se abre no chão e o fantasma sai dele, de baixo para cima. |
| 0,4 a 1,5 s | Ele sobe e dá uma volta completa no ar, girando junto com o caminho. |
| 1,5 a 2,1 s | Ele desce e pousa no chão. |
| 2,1 a 2,6 s | Ele se achata um pouco no pouso e volta ao formato. |
| Depois | Ele levita devagar, subindo 5 px e balançando 2°. A sombra diminui quando ele sobe. |

O fantasma tem o mesmo desenho do ícone do menu: contorno com pontas arredondadas, sem preenchimento, e dois pontos como olhos. No resumo ele aparece maior, na cor verde de acerto, com um brilho verde suave e uma sombra verde no chão. O aviso ao lado tem uma onda lenta que percorre as letras da esquerda para a direita, com apenas 1,6 px de altura para não atrapalhar a leitura. Leitores de tela recebem o texto inteiro, sem a divisão em letras. Com movimento reduzido no sistema, o fantasma aparece parado no chão e o texto fica parado. Se a tela for redesenhada, por exemplo ao trocar o idioma, ou se a comparação for fechada e aberta de novo, o fantasma já aparece levitando.

No menu principal, com o fantasma ligado, o fantasma da linha acima de **Iniciar jogo** fica em repouso levitando: sobe 2,5 px e balança 4° num ciclo de 3,4 s. Com ele desligado, o ícone fica parado e apagado.

### Interruptor do fantasma

Na edição Pro, o fantasma é opcional e começa desligado. Dois controles cuidam dele:

| Controle | Onde fica | Aparência |
| --- | --- | --- |
| Interruptor | Na linha do fantasma, acima de **Iniciar jogo**, à direita do texto. | Trilho de 42 × 24 px com uma bolinha. Desligado: trilho na cor das superfícies, com contorno, e bolinha cinza à esquerda. Ligado: trilho na cor de destaque do tema (verde-lima no escuro, quase preto no claro) e bolinha à direita, na cor do fundo. A bolinha desliza em 0,22 s. A área de toque passa das bordas do trilho, para facilitar o toque no celular. |
| **Comparar com o fantasma** | No quadro de pontuação do resumo, abaixo dos números da partida. | Botão em forma de pílula com o mesmo fantasminha do menu, o texto e uma seta. Fechado: contorno e texto discretos, seta para baixo. Aberto: texto na cor principal, contorno esverdeado e seta virada para cima. A mensagem da comparação aparece logo abaixo, com uma entrada curta de 0,3 s. |

Com o fantasma desligado, a linha do menu fica com o ícone apagado e o texto avisa que os melhores tempos continuam guardados. No modo Foco, que não tem fantasma, o botão de comparação não aparece.

### Ícones dos modos

Os ícones dos modos no menu principal têm movimentos curtos, que se repetem a cada 2,6 s:

| Modo | Movimento | Duração do movimento |
| --- | --- | --- |
| Clássico | O raio dá um pequeno estalo: inclina, cresce um pouco e se acende por um instante. | 0,6 s |
| Corrente | Os dois elos se afastam levemente e se encaixam de novo. | 0,8 s |
| Foco | Os anéis do alvo se contraem um depois do outro, e o ponto central pulsa. | 1 s, com os anéis defasados em 0,12 s |

Com movimento reduzido no sistema, os ícones ficam parados.

### Gráfico de velocidade

O resumo da partida mostra as questões de dois jeitos, à escolha do jogador num seletor acima delas: **Tabela**, com os números de cada questão, e **Velocidade**, um gráfico de barras com a velocidade de cada resposta. O jogo lembra a escolha nas partidas seguintes.

| Elemento | Aparência |
| --- | --- |
| Barras | Uma por questão, na cor da operação da questão. A altura é a velocidade da resposta: o bônus de velocidade da questão, de 0 a 10 pontos. Quanto mais rápida a resposta, mais alta a barra. |
| Rótulo | Em cima de cada barra, o tempo da resposta em segundos, centralizado sobre a barra, também nas barras das pontas. O rótulo tem um fundo da cor do painel, então a linha da média passa por trás dele sem embolar com o número. |
| Mais rápida | A estrela (★) e o tempo da resposta mais rápida ficam em ouro, num selo com fundo dourado claro e um brilho que pulsa devagar. |
| Erros | Uma questão com tentativa errada ganha uma faixa vermelha no topo da barra. |
| Grade | Linhas tracejadas em 0, 5 e 10, com os valores à esquerda. |
| Média | Uma linha tracejada atrás das barras, que aparece nos vãos entre elas. O valor vai no título do gráfico, ao lado da mesma linha em miniatura. |
| Cursor | No computador, a barra sob o cursor do mouse ganha a mesma borda da barra selecionada: um contorno fino da cor do painel e, por fora, um contorno escuro de 2 px na cor do texto (preto no tema claro, branco no escuro). Numa barra com erro, a faixa vermelha do topo continua visível. |
| Área clicável | Só a parte colorida de cada barra responde ao clique, ao toque e ao cursor. O vão acima da barra conta como fora do gráfico. |
| Detalhe | Tocar numa barra mostra, abaixo do gráfico, a questão, a conta, o tempo, os erros e a velocidade. Tocar de novo na mesma barra desfaz a seleção e volta ao texto padrão. Com 20 ou 30 questões, as barras ficam finas: depois de tocar numa barra, arrastar o dedo para os lados seleciona a barra mais próxima, e só os rótulos da mais rápida e da selecionada ficam visíveis. |
| Fora das barras | Clicar ou tocar fora da parte colorida das barras desfaz a seleção, e o texto abaixo do gráfico volta a explicar a estrela e o toque nas barras. |

Ao aparecer, as barras sobem do chão em cascata, uma depois da outra, cada uma em 0,7 s. Entre uma barra e a seguinte há 70 ms numa partida de 10 questões, e menos em partidas maiores, para a última barra sempre começar a subir antes de 0,7 s. O tempo de cada barra surge logo depois que ela sobe, e a linha da média se estende da esquerda para a direita depois da última barra. Com movimento reduzido no sistema, o gráfico aparece pronto.

### Tabela do resumo

A opção **Tabela** do resumo mostra uma linha por questão.

| Coluna | Aparência |
| --- | --- |
| **#** | O número da questão num selo arredondado, com a cor da operação em fundo claro. A resposta mais rápida ganha ★ e o selo em ouro, com brilho. |
| **Questão** | A conta com o sinal da operação colorido e o resultado em negrito. |
| **Tempo** | O tempo da resposta; o da mais rápida fica em ouro. |
| **Erros** | Um traço cinza quando não houve erro; com erro, o número num selo vermelho. |
| **Bônus** | Um medidor curto, na cor da operação, cheio até a velocidade da resposta, ao lado do valor. Some em telas de até 480 px. |
| **Pontos** | Em negrito, um pouco maior. |

O cabeçalho tem fundo próprio, as linhas se alternam em dois tons, a linha da mais rápida tem um fundo dourado bem leve e o total fica numa faixa separada por um fio mais grosso. Nenhuma coluna alarga a tela do celular.

## Sinais durante a partida

| Evento | Sinal visual | Sinal sonoro |
| --- | --- | --- |
| Acerto | Os números da operação ficam verdes antes do avanço | Sino |
| Tentativa incorreta confirmada | Os números ficam vermelhos por **350 ms** e voltam à cor normal | Onda quadrada à 295 Hz |
| Bônus do acerto (edição Pro) | `+pontos` em verde e o tempo em cinza sobem 1,1 s acima do contador **Pontos** e somem | Nenhum |
| Pausa (edição Pro) | A conta, o campo e o teclado na tela ficam com 22% a 45% de opacidade; um aviso escuro e arredondado, com o ícone ⏸, aparece acima da conta | Nenhum |
| Retomada (edição Pro) | A transparência se desfaz em 0,25 s, sem outro movimento | Nenhum |

A cor é aplicada aos números da operação. O som acompanha o mesmo evento. As regras de contagem e de mudança de questão estão em [Partida](../modulos/partida.md).

## Como verificar

- [ ] Comparar a mesma operação nos dois temas. As incógnitas e os sinais devem continuar distinguíveis da grade e dos símbolos ao fundo.
- [ ] Alternar o tema e acompanhar a mudança suave de cores. Observar os símbolos na abertura e na passagem entre o menu e a partida.
- [ ] Alternar as três séries nos dois temas. Conferir as seis figuras no título do menu principal e no resumo, em largura estreita e ampla.
- [ ] Conferir a cobertura e a revelação ao iniciar, concluir e repetir a partida. Entre duas questões, observar apenas o feedback da resposta.
- [ ] Trocar de tema e verificar se as cores não são iguais ao fundo enquanto troca o fundo. Na edição Pro, conferir que textos, cartões, botões e os símbolos do fundo mudam de cor juntos e que o fundo continua se movendo.
- [ ] Abrir o jogo pela primeira vez e acompanhar a queda e o toque das quatro teclas da abertura. Fechar a ajuda e conferir o esmaecer até o menu. Concluir uma partida e conferir a explosão de pontos: a pontuação salta no centro, o confete explode nas cores das operações e cai, e o resumo aparece por baixo, com o fundo animado visível. Com a duração em 1 s, a explosão deve durar 1,4 s.
- [ ] Trocar o idioma no menu e na partida e conferir a fusão suave dos textos.
- [ ] Deixar o menu aberto por um minuto e observar os símbolos do fundo caindo em três profundidades. Trocar a operação e conferir a mudança de cor do brilho.
- [ ] Concluir partidas nos dois temas e comparar o símbolo desfocado da caixa de pontuação.
- [ ] Concluir a primeira partida de uma configuração nova e acompanhar o fantasma saindo do chão, dando a volta e pousando. Conferir que o aviso ondula sem ficar difícil de ler. No console, `demoGhost()` repete a cena.
- [ ] Com o fantasma desligado, conferir o interruptor desligado e o ícone parado no menu. Concluir uma partida, tocar em **Comparar com o fantasma** e conferir a seta virando e a mensagem aparecendo. Ligar o interruptor e conferir a bolinha deslizando e o fantasma do menu voltando a levitar, nos dois temas.
- [ ] Observar os ícones dos três modos por alguns segundos, nos dois temas.
- [ ] No resumo, escolher **Velocidade** e conferir as barras subindo em cascata, nas cores das operações, com a mais rápida marcada por ★. Tocar numa barra e conferir o detalhe abaixo do gráfico. Concluir outra partida e conferir que o resumo abre de novo no gráfico. Com 30 questões, no celular, arrastar o dedo sobre o gráfico e conferir a seleção.
- [ ] No tema escuro, conferir os símbolos do fundo em verde-lima; no tema claro, em azul. Nos dois, eles devem se destacar do fundo sem chamar mais atenção que o menu.
- [ ] Na partida, conferir o botão **Conferir resposta** em verde-menta, com a borda inferior que afunda ao toque.
- [ ] Na edição Pro, no resumo, conferir que os tempos em cima das barras não se misturam com a linha da média, que os das pontas ficam centralizados sobre as barras e que a mais rápida aparece em ouro, brilhando. Tocar numa barra, tocar de novo nela e conferir que o texto explicativo volta. Tocar numa barra e depois no vão acima de outra: nada deve ser selecionado e o texto explicativo deve voltar.
- [ ] Na edição Pro, conferir a tabela do resumo nos dois temas e num celular de 320 px: selos dos números, sinal colorido, medidores do bônus, erros em vermelho e a linha dourada da mais rápida.
- [ ] No tema escuro, conferir que as caixas se destacam bem do fundo em todas as telas.
- [ ] Na edição Pro, pausar a partida e conferir a transparência e o aviso acima da conta, nos dois temas. Retomar e conferir que a conta só volta a ficar opaca, sem crescer nem se mexer.
- [ ] Acertar uma questão e conferir o verde e o sino. Confirmar uma resposta errada e conferir o buzz, o vermelho durante 350 ms e o retorno à cor normal.

## Em aberto

Não há nada em aberto na seção de Arte

[Voltar ao mapa dos módulos](../../README.md)
