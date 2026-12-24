# Arte gráfica do jogo

Os quatro sinais aritméticos identificam o jogo. A interface tem identidade própria: no tema escuro, fundo quase preto com destaque verde-lima; no tema claro, papel claro com destaque grafite. Cada operação tem a sua cor, usada nos botões, na conta, no gráfico e no brilho do fundo. Os painéis arredondados agrupam as escolhas do jogador. O estilo do Duolingo serve de referência para a simplicidade e o destaque das ações, mas o jogo usa seus próprios símbolos, cores e ilustrações.

## Abertura

![Quatro teclas ilustradas de adição, subtração, multiplicação e divisão sobre uma malha azul.](../../assets/arte/abertura.svg)

A ilustração de apresentação tem quatro teclas que alternam menta e azul, sobre uma malha, com um traço elíptico ao fundo. O desenho vetorial editável está em `assets/arte/abertura.svg`, e o jogo recria o mesmo desenho no próprio código, para funcionar sem internet. Ela abre a caixa **Como funciona o jogo?**, no primeiro acesso e quando a ajuda é reaberta, e conserva as mesmas cores nos dois temas. A animação acontece assim:

| Momento | Movimento |
| --- | --- |
| 0,1 a 1,1 s | A elipse tracejada surge girando e se alonga até a inclinação de −15°. |
| 0,15 a 1,3 s | As quatro teclas caem de cima, uma depois da outra, com um pequeno quique. |
| A partir de 1,2 s | Cada tecla é pressionada uma vez, em sequência (+, −, ×, ÷). A sombra encolhe como numa tecla real. |
| Depois | As teclas flutuam suavemente. A elipse gira devagar, a malha desliza e pequenos símbolos claros surgem e somem ao redor. |

Com as animações desligadas, a ilustração aparece parada, já na posição final.

## Movimento entre as telas

As trocas de tela usam só um esmaecer: a tela atual some na primeira metade do tempo, o conteúdo troca e a nova tela aparece na segunda metade. Isso vale para a abertura do jogo, a entrada e a saída dos menus e o começo da partida. A explosão de pontos fica reservada para o fim da partida, na passagem do jogo para o resumo. O esmaecer dura 1 s por padrão, e a explosão dura 40% a mais: 1,4 s. Nos dois, só a área das telas muda de opacidade, e o fundo animado continua se movendo por baixo. Os percursos estão em [Interface](../modulos/interface.md#percursos-com-animação).

Na explosão de pontos, os pontos da partida saltam no centro da tela com um sinal de mais na frente, na cor principal do tema. Um anel fino se espalha a partir deles, e 34 peças de confete explodem em volta: símbolos com serifa (`+ − × ÷ = √ π ∑ % ∞`) e, a cada três peças, uma fita. Confete e fitas usam as quatro cores das operações. As peças se espalham numa elipse mais larga que alta, giram e caem como papel picado, enquanto a tela do jogo esmaece e recua um pouco. Aos 45% do tempo, o conteúdo troca; aos 52%, o resumo começa a aparecer por baixo do confete que ainda cai. A pontuação brilha no tema escuro e tem uma sombra discreta no tema claro. A camada não tem fundo próprio, então o fundo animado continua à vista. A cena é sempre a mesma, sem sorteio, para ficar equilibrada em toda partida. Com as animações desligadas, o resumo aparece na hora.

As alternativas que concorreram com a explosão (**Cronômetro**, **Linha de chegada** e **Gráfico de barras**) podem ser vistas na [prévia das transições do fim da partida](../../assets/Previa-transicoes-fim-de-partida.html), onde todas duram 1 s. Para modificar e testar a explosão, siga o [tutorial da animação de transição](../tutorial-animacao-transicao.md).

## Paleta

O tema escuro usa fundo `#0B0D12`, painéis `#1A212C`, campos `#222A37` e `#2C3646`, contornos com 11% e 20% de branco e destaque lima `#D7FF4A`. Os painéis são bem mais claros que o fundo e cada um tem um fio de luz na borda de cima, para as caixas se destacarem da página. O tema claro usa papel `#F3F1EA`, painéis `#FFFEFB` e destaque grafite `#14161B` com texto lima. Cada operação tem uma cor:

| Operação | Escuro | Claro |
| --- | --- | --- |
| Adição | `#FFB547` | `#B86A00` |
| Subtração | `#5CC8FF` | `#0072B0` |
| Multiplicação | `#FF6FA8` | `#CC2C68` |
| Divisão | `#A98BFF` | `#6643DC` |

Acerto e erro usam `#3DDC97` e `#FF5A5F` no escuro, e `#0D9A5F` e `#D42F35` no claro. O ouro da resposta mais rápida é `#FFCF4D` no escuro e `#A26C00` no claro. O verde-menta do botão **Conferir resposta** está na seção dele.

### Alto contraste

O alto contraste é ligado em Configurações e vale junto com o tema. Toda cor de texto tem contraste de pelo menos 7 para 1 contra o fundo e os painéis. Contraste é a diferença de luz entre o texto e o que está atrás dele; 7 para 1 é o nível mais alto (AAA) das regras de acessibilidade WCAG.

| Papel | Escuro com alto contraste | Claro com alto contraste |
| --- | --- | --- |
| Fundo e painéis | `#000000`, `#0F1115`, `#16191F` | `#FFFFFF`, `#FFFFFF`, `#F4F4F4` |
| Texto, secundário e apagado | `#FFFFFF`, `#E2E5EA`, `#C3C8D0` | `#000000`, `#1D2026`, `#3A3F48` |
| Adição, subtração, multiplicação, divisão | `#FFC266`, `#7DD6FF`, `#FF9CC4`, `#C7B5FF` | `#633A00`, `#004670`, `#8A1444`, `#45279F` |
| Acerto, erro e ouro | `#4DEBA6`, `#FF9093`, `#FFD966` | `#00553A`, `#921318`, `#5E3F00` |
| Destaque | lima `#E4FF70` com texto preto | preto com texto lima |

- **Contornos.** Os contornos usam 62% e 92% do branco (escuro) ou do preto (claro), e os das caixas, botões e campos ficam com 2 px.
- **Escolha marcada.** Nos seletores (como **Claro** e **Escuro**), a opção marcada fica com as cores invertidas, como os botões de dificuldade. A operação marcada no menu e nas estatísticas fica só com o contorno na cor dela, sem o fundo tingido.
- **Selos e ícones coloridos.** Os números das questões na tabela do resumo e os ícones das operações nas estatísticas perdem o fundo tingido da mesma cor, que tirava contraste, e ganham um contorno fino. Na tabela, a questão mais rápida troca a faixa dourada por um traço dourado à esquerda; o selo dourado com brilho, o ★ e o tempo em ouro continuam.
- **Foco.** O contorno do foco do teclado fica com 3,5 px, branco no escuro e azul `#0040D0` no claro.
- **Fundo.** O brilho colorido do fundo e os pontinhos da página somem. Os símbolos e os desenhos continuam caindo e visíveis, um pouco mais apagados que sem o alto contraste: cerca de dois terços da força no escuro e um quinto no claro. Os quadriculados da prévia e da partida ficam mais leves que os contornos.
- **Sombras.** As sombras das caixas saem, porque o contorno já separa as caixas do fundo.
- **Erro sem depender da cor.** A tentativa errada continua mostrando a frase abaixo do campo, além do vermelho.

## Tipografia

O jogo oferece cinco famílias. Quatro já estão instaladas no sistema: **Sistema** (a fonte padrão do aparelho), **Humanista** (Gill Sans, Seravek ou Trebuchet MS), **Serifada** (Iowan Old Style, Palatino ou Georgia) e **Monoespaçada** (SF Mono, Cascadia Mono, Menlo ou Consolas). A quinta, **Atkinson Hyperlegible**, vem embutida no arquivo do jogo, para funcionar sem internet. Ela foi feita para baixa visão e ajuda também quem tem dislexia: letras parecidas ficam bem diferentes entre si (`1`, `l` e `I`; `0` cortado e `O`). Tem a licença livre SIL Open Font License; os arquivos e a licença ficam em `assets/fontes/`. Vai reduzida aos caracteres que o jogo usa, nos pesos normal e negrito. Os sinais que faltam nela (como ★ e →) vêm da fonte do sistema. Ao comparar as famílias, observe a distinção entre `1` e `7`, a vírgula decimal e o sinal de menos, inclusive numa conta longa. Os números usam algarismos de largura igual, para não pularem enquanto mudam.

## Fundo dinâmico

Símbolos matemáticos com serifa caem devagar pelo fundo da página, de cima para baixo, girando. Eles ficam atrás das questões e dos controles, em três profundidades.

| Camada | Tamanho | Nitidez e opacidade | Queda completa |
| --- | --- | --- | --- |
| Longe | 5 a 8% da menor dimensão da tela | Desfocada, 10% | 150 a 190 s |
| Meio | 9 a 13% | Pouco desfocada, 13% | 115 a 145 s |
| Perto | 15 a 21% | Nítida, 11% | 90 a 115 s |

- No tema escuro, todos os símbolos ficam no verde-lima da marca (`#D7FF4A`), com opacidade de 16 a 21%: a opacidade da tabela vezes 1,6.
- Um brilho suave no canto superior direito acompanha a cor da operação em uso: a escolhida no menu, a da partida ou a do resumo. Um segundo brilho, no canto inferior esquerdo, completa a composição.
- No tema claro, todos os símbolos ficam em azul (`#5F9BD6`), com opacidade de 30 a 39%: a opacidade da tabela vezes 3. Assim eles se destacam do papel sem disputar atenção com o menu. O brilho usa tons mais escuros, para não manchar o papel.
- Com as animações desligadas, os símbolos ficam parados em posições espalhadas. Isso acontece com **Animações → Desligado**, ou com **Seguir o sistema** num aparelho com movimento reduzido.

### Desenhos no fundo

Seis desenhos matemáticos aparecem no fundo junto com os símbolos: **círculo trigonométrico**, **órbitas**, **onda senoidal**, **parábola**, **Pitágoras** e **transferidor**. Os originais coloridos estão em `assets/arte/desenhos/`; o jogo recria cada um no próprio código, com um traço só, sem o retângulo de fundo, as estrelas e a malha dos originais, para funcionar sem internet. Eles usam a mesma cor e a mesma força dos símbolos: verde-lima no tema escuro e azul no claro, com a opacidade multiplicada por 1,6 no escuro e por 3 no claro. As partes cheias (quadrados, transferidor, esquadro) têm só um véu de 10 a 14% da cor, para o desenho continuar leve.

Cada desenho tem um movimento próprio e lento:

| Desenho | Movimento |
| --- | --- |
| Círculo trigonométrico | O raio e o ponto dão a volta no círculo em 26 s, no sentido anti-horário. |
| Órbitas | As duas elipses giram em sentidos opostos (90 s e 120 s) e uma pequena lua percorre o círculo tracejado em 16 s. |
| Onda senoidal | A onda desliza para a esquerda, um período a cada 10 s, sem sair do eixo. |
| Parábola | O ponto vai e volta pela curva, passando pelo vértice, em 8 s. |
| Pitágoras | Os quadrados a², b² e c² se acendem um depois do outro, num ciclo de 4,5 s. |
| Transferidor | O transferidor e o esquadro balançam devagar, 6° para cada lado, em 7 s. |

Os desenhos caem misturados aos símbolos, dois em cada profundidade:

| Camada | Desenhos | Largura | Nitidez e opacidade | Queda completa |
| --- | --- | --- | --- | --- |
| Longe | Círculo e onda | 20 a 24% da menor dimensão da tela | Levemente desfocados, 10% | 170 a 200 s |
| Meio | Órbitas e parábola | 27 a 31% | Quase nítidos, 12% | 135 a 155 s |
| Perto | Pitágoras e transferidor | 34 a 38% | Nítidos, 10% | 110 a 125 s |

Eles giram menos que os símbolos, no máximo 9° na queda inteira, para as letras dos desenhos continuarem legíveis, e começam em alturas e posições espalhadas, para nunca chegarem juntos. Com as animações desligadas, os desenhos ficam parados em posições espalhadas, como os símbolos.

## Troca de tema

As cores passam suavemente de um tema para o outro, em 0,55 s. Todas as cores do tema são variáveis registradas no CSS e só a raiz da página as anima. Assim, fundo, texto, painéis, ícones, degradês, as sombras das caixas e os símbolos do fundo mudam juntos, no mesmo ritmo, inclusive os elementos redesenhados durante a troca. A sombra das caixas é montada com partes registradas (cor, deslocamento e desfoque), para também mudar aos poucos em vez de trocar de uma vez. A curva de tempo acelera no meio, para que o instante em que texto e fundo têm tons próximos seja o mais curto possível. O fundo animado continua se movendo durante a troca. Com as animações desligadas, a troca é imediata.

As letras nunca podem ficar da mesma cor do fundo durante a troca, para não desaparecerem.

## Troca de idioma

No computador, os textos se fundem em 0,4 s: o texto antigo esmaece enquanto o novo aparece no mesmo lugar. Só a área das telas e a barra do topo participam; o fundo animado segue ao vivo. Em telas de toque (celular e tablet) e em navegadores sem suporte, as duas áreas esmaecem e voltam rapidamente, sem a fusão. No celular, a fusão desenhava a página inteira numa cópia do tamanho da tela com as barras do navegador escondidas, e os símbolos do fundo davam um tranco até a troca terminar. Com as animações desligadas, a troca é imediata.

## Componentes

### Símbolo do resultado

No canto da caixa de pontuação do resumo aparece um símbolo matemático grande, sorteado a cada resumo, com uma leve inclinação, também sorteada.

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

O rótulo **Iniciar jogo** tem um fundo da mesma cor do botão, com borda esfumada, que encobre os símbolos quando eles passam por trás. Com as animações desligadas, os símbolos ficam parados.

### Botão Conferir resposta

O botão de conferir da partida tem fundo verde-menta, texto verde-escuro, cantos de 12 px, peso 720 e uma borda inferior de 3 px em verde-acinzentado (`#719D89`) que dá relevo. Ao toque, o botão desce 2 px e a borda some, como uma tecla pressionada. No teclado na tela do celular, ele ocupa duas colunas; em telas de até 360 px, o texto fica um pouco menor para caber inteiro.

| Tema | Fundo | Texto |
| --- | --- | --- |
| Escuro | `#C2E7DA` | `#17382E` |
| Claro | `#B2DFCD` | `#10372A` |

### Fantasma da comparação

No resumo, a mensagem da comparação com o fantasma tem sempre um fantasma em movimento ao lado do texto: quando ele nasce (primeira partida da configuração), quando é vencido e quando chega antes. A cena começa quando a comparação aparece: logo ao abrir o resumo, com o fantasma ligado, ou ao tocar no botão **Comparar com o fantasma**, com ele desligado. Ela nunca acontece por baixo da transição.

O fantasma tem o mesmo desenho do ícone do menu: contorno com pontas arredondadas, sem preenchimento, e dois pontos como olhos. No resumo ele aparece maior, com um brilho suave e uma sombra no chão. Quando ele nasce ou é vencido, a cor é o verde de acerto; quando chega antes, é o vermelho de erro.

**Entrada.** Cada resultado tem a sua, e depois o fantasma passa a flutuar:

| Resultado | Entrada |
| --- | --- |
| Nasceu | Uma ondulação se abre no chão e o fantasma sai dele, esticado, como se saísse da água. Ele sobe um pouco além do ponto de flutuar, desce devagar, se achata de leve e volta ao formato (2,2 s). |
| Vencido (novo recorde) | Ele aparece pequeno e dá dois pulinhos de alegria no ar, achatando-se um pouco a cada descida (1,3 s). |
| Chegou antes | Ele chega deslizando pela direita, inclinado, e para no lugar (1,1 s). |

**Flutuação.** O fantasma nunca toca o chão: fica uns 7 px acima da sombra. Três movimentos lentos e contínuos se somam e deixam o movimento parecido com o de um fantasma de desenho animado:

| Movimento | Como é |
| --- | --- |
| Sobe e desce | 5 px, num ciclo de 2,6 s. A sombra diminui e clareia quando ele sobe. |
| De um lado para o outro | 8 px, num ciclo de 5,2 s, com a sombra junto. Somado ao sobe e desce, desenha um oito deitado. |
| Inclinação | Até 6°, para o lado em que vai, mais forte no meio do caminho, onde ele anda mais rápido. |
| Barra do lençol | As pontas da barra sobem e descem uma depois da outra, numa onda que corre pela barra a cada 1,5 s. |
| Olhos | Acompanham o lado para onde ele vai e piscam a cada 4,6 s. |

O texto da mensagem tem uma onda lenta que percorre as letras da esquerda para a direita, com apenas 1,6 px de altura para não atrapalhar a leitura. Leitores de tela recebem o texto inteiro, sem a divisão em letras. Com as animações desligadas, o fantasma aparece parado acima da sombra e o texto fica parado. Se a tela for redesenhada, por exemplo ao trocar o idioma, ou se a comparação for fechada e aberta de novo, o fantasma já aparece flutuando, sem a entrada.

No menu principal, com o fantasma ligado, o fantasma da linha acima de **Iniciar jogo** fica em repouso levitando: sobe 2,5 px e balança 4° num ciclo de 3,4 s. Com ele desligado, o ícone fica parado e apagado.

### Interruptor do fantasma

O fantasma é opcional e começa desligado. Dois controles cuidam dele:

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

Com as animações desligadas, os ícones ficam parados.

### Gráfico de velocidade

O resumo da partida mostra as questões de dois jeitos, à escolha do jogador num seletor acima delas: **Tabela**, com os números de cada questão, e **Velocidade**, um gráfico de barras com a velocidade de cada resposta. O jogo lembra a escolha nas partidas seguintes.

| Elemento | Aparência |
| --- | --- |
| Barras | Uma por questão, na cor da operação da questão. A altura é a velocidade da resposta: o bônus de velocidade da questão, de 0 a 10 pontos. Quanto mais rápida a resposta, mais alta a barra. |
| Rótulo | Em cima de cada barra, o tempo da resposta em segundos (ou em minutos, como `1:16,9`, a partir de 60 s), centralizado sobre a barra, também nas barras das pontas. O rótulo tem um fundo da cor do painel, então a linha da média passa por trás dele sem embolar com o número. |
| Mais rápida | A estrela (★) e o tempo da resposta mais rápida ficam em ouro, num selo com fundo dourado claro e um brilho que pulsa devagar. |
| Erros | Uma questão com tentativa errada ganha uma faixa vermelha no topo da barra. |
| Grade | Linhas tracejadas em 0, 5 e 10, com os valores à esquerda. |
| Média | Uma linha tracejada atrás das barras, que aparece nos vãos entre elas. O valor vai no título do gráfico, ao lado da mesma linha em miniatura. |
| Cursor | No computador, a barra sob o cursor do mouse ganha a mesma borda da barra selecionada: um contorno fino da cor do painel e, por fora, um contorno escuro de 2 px na cor do texto (preto no tema claro, branco no escuro). Numa barra com erro, a faixa vermelha do topo continua visível. |
| Área clicável | Só a parte colorida de cada barra responde ao clique, ao toque e ao cursor. O vão acima da barra conta como fora do gráfico. |
| Detalhe | Tocar numa barra mostra, abaixo do gráfico, a questão, a conta, o tempo, os números errados (**tentativas: 54 e 58**, ou **de primeira**) e a velocidade. Numa partida antiga, sem os números errados guardados, aparece a precisão da questão. Tocar de novo na mesma barra desfaz a seleção e volta ao texto padrão. Com 20 ou 30 questões, as barras ficam finas: depois de tocar numa barra, arrastar o dedo para os lados seleciona a barra mais próxima, e só os rótulos da mais rápida e da selecionada ficam visíveis. |
| Fora das barras | Clicar ou tocar fora da parte colorida das barras desfaz a seleção, e o texto abaixo do gráfico volta a explicar a estrela e o toque nas barras. |

Ao aparecer, as barras sobem do chão em cascata, uma depois da outra, cada uma em 0,7 s. Entre uma barra e a seguinte há 70 ms numa partida de 10 questões, e menos em partidas maiores, para a última barra sempre começar a subir antes de 0,7 s. O tempo de cada barra surge logo depois que ela sobe, e a linha da média se estende da esquerda para a direita depois da última barra. Com as animações desligadas, o gráfico aparece pronto.

### Tabela do resumo

A opção **Tabela** do resumo mostra uma linha por questão.

| Coluna | Aparência |
| --- | --- |
| **#** | O número da questão num selo arredondado, com a cor da operação em fundo claro. A resposta mais rápida ganha ★ e um selo dourado de verdade, o mesmo nos dois temas, com letra escura e brilho em volta do número e da estrela, que pulsa devagar. |
| **Questão** | A conta com o sinal da operação colorido e o resultado em negrito. Embaixo, em letra pequena e vermelha, os números errados riscados, como ~~54~~ ~~58~~. Uma questão acertada de primeira não tem essa linha. |
| **Tempo** | O tempo da resposta; o da mais rápida fica em ouro, com brilho. |
| **Precisão** | A [barra de precisão](#barra-de-precisão) da questão: 100% sem erro, 50% com um erro, 33,3% com dois. No total, a precisão da partida. |
| **Bônus** | Um medidor curto, na cor da operação, cheio até a velocidade da resposta, ao lado do valor. Some em telas de até 480 px. |
| **Pontos** | Em negrito, um pouco maior. |

No celular (até 480 px), o número da precisão fica em cima da barra, que ocupa a largura dele.

O cabeçalho tem fundo próprio, as linhas se alternam em dois tons, a linha da mais rápida tem um fundo dourado leve e o total fica numa faixa separada por um fio mais grosso. Nenhuma coluna alarga a tela do celular.

## Miniatura de compartilhamento

A miniatura (em inglês, *thumbnail*) é a imagem que aparece quando alguém compartilha o link do jogo, por exemplo numa conversa do WhatsApp, e na galeria de artifacts do Claude. Sem ela, a prévia é uma captura automática da primeira tela, que pode sair em inglês ou cortada.

- **Arquivo.** `game_versions/miniatura.png`, com 1200 × 630 px (o formato usado pelas prévias de links) e menos de 1 MB. O jogo aponta para ela no `<head>`, logo depois do título, com `<link rel="artifact-thumbnail" href="miniatura.png">`. Essa linha precisa ficar nos primeiros 8 KB do arquivo.
- **Publicação.** A imagem é publicada no artifact junto com o jogo, como um segundo arquivo ao lado do `index.html`.
- **GitHub Pages.** Fora do Claude, quem diz qual imagem usar na prévia são as marcações `og:image` e `twitter:card`, logo depois da linha da miniatura. O WhatsApp e o Telegram só aceitam o endereço completo da imagem, por isso o `og:image` aponta para `https://helvecior.github.io/Jogo-Operacoes-Matematicas/game_versions/miniatura.png`. Sem essas marcações, a prévia mostrava o ícone verde do jogo. Se o endereço do GitHub Pages mudar, essas linhas mudam junto.
- **Imagem atual.** Pôster escuro: o símbolo do jogo e o nome **Operações**, o título **Cálculo mental em ritmo de jogo.** no mesmo degradê do menu, e a conta **7 × 8 = ?** num cartão quadriculado, cercada pelas teclas de adição, subtração e divisão nas cores das operações.
- **Fonte.** A página que gera a imagem está em `assets/miniaturas/miniaturas.html`, com uma cópia da imagem em `poster-escuro.png`. Para refazer a miniatura, abrir a página num navegador com 1200 × 630 de janela, capturar a tela e salvar como `game_versions/miniatura.png`.

### Barra de precisão

Mostra a precisão com uma barra curta e o número ao lado, no resumo: na coluna **Precisão** da tabela e na caixa de pontuação, onde o número fica em cima de uma barra da largura da caixa.

| Elemento | Aparência |
| --- | --- |
| Trilho | 42 px de largura e 6 px de altura, cantos redondos, na cor `--surface-3`. |
| Preenchimento | Cheio até a precisão. A cor vai do vermelho em 0% (`--bad`) ao amarelo em 50% (`--warn`) e ao verde em 100% (`--ok`), misturando as duas cores vizinhas aos poucos. Usa as cores do tema e do alto contraste. |
| Número | Ao lado da barra, em negrito, na cor do texto, para que quem não distingue vermelho e verde leia a precisão pelo número. |

## Sinais durante a partida

| Evento | Sinal visual | Sinal sonoro |
| --- | --- | --- |
| Acerto | Os números da operação ficam verdes antes do avanço | Sino |
| Tentativa incorreta (pelo Conferir ou ao completar o tamanho da resposta) | Os números ficam vermelhos por **350 ms** e voltam à cor normal; o campo fica vazio e a frase abaixo dele diz qual número não é a resposta | Onda quadrada de 295 Hz |
| Bônus do acerto | `+pontos` em verde e o tempo em cinza sobem 1,1 s acima do contador **Pontos** e somem | Nenhum |
| Pausa | A conta, o campo e o teclado na tela ficam com 22% a 45% de opacidade; um aviso escuro e arredondado, com o ícone ⏸, aparece acima da conta | Nenhum |
| Retomada | A transparência se desfaz em 0,25 s, sem outro movimento | Nenhum |
| Jogador atrás do fantasma | O marcador do fantasma na barra de progresso ganha contorno contínuo e vai do neutro ao vermelho (a cor do erro) conforme o atraso, com fundo avermelhado e brilho que crescem junto; o texto **Fantasma n/10** acompanha. Com 3 s de atraso, a cor fica cheia | Nenhum |
| Jogador à frente do fantasma | O mesmo degradê, do neutro ao verde (a cor do acerto), conforme a vantagem; no empate exato, os dois ficam na cor neutra, com o contorno tracejado | Nenhum |

No acerto e no erro, a cor é aplicada aos números da operação. A cor do fantasma é uma mistura da cor neutra com o vermelho ou o verde do tema, na proporção da distância (0% no empate, 100% a partir de 3 s); cada mudança leva 0,3 s, e as cores ficam mais fortes no alto contraste. O som acompanha o mesmo evento. As regras de contagem e de mudança de questão estão em [Partida](../modulos/partida.md).

## Como verificar

- [ ] Colar o link do jogo numa conversa e conferir a miniatura do pôster escuro, em português, sem cortes, tanto no link do Claude quanto no do GitHub Pages. Conferir também a imagem na galeria de artifacts do Claude. O teste automático `tests/miniatura-do-link.js` confere as marcações e a imagem.
- [ ] Comparar a mesma operação nos dois temas. As incógnitas da pré-visualização e os sinais devem continuar distinguíveis dos símbolos ao fundo.
- [ ] Conferir o esmaecer ao iniciar e repetir a partida e a explosão ao concluir. Entre duas questões, observar apenas o sinal da resposta.
- [ ] Trocar de tema e verificar que as letras não ficam da mesma cor do fundo durante a troca. Conferir que textos, cartões, botões e os símbolos do fundo mudam de cor juntos e que o fundo continua se movendo.
- [ ] Abrir o jogo pela primeira vez e acompanhar a queda e o toque das quatro teclas da abertura. Fechar a ajuda e conferir o esmaecer até o menu. Concluir uma partida e conferir a explosão de pontos: a pontuação salta no centro, o confete explode nas cores das operações e cai, e o resumo aparece por baixo, com o fundo animado visível. Com a duração em 1 s, a explosão deve durar 1,4 s.
- [ ] Trocar o idioma no menu e na partida e conferir a fusão suave dos textos. No celular, conferir que os símbolos e os desenhos do fundo continuam o movimento sem tranco durante e depois da troca. O teste automático `tests/troca-de-idioma.js` confere o fundo nos dois casos.
- [ ] Deixar o menu aberto por um minuto e observar os símbolos do fundo caindo em três profundidades. Trocar a operação e conferir a mudança de cor do brilho.
- [ ] Deixar o menu aberto e conferir os desenhos caindo entre os símbolos, cada um com seu movimento (raio girando, órbitas, onda deslizando, ponto na parábola, quadrados acendendo, transferidor balançando), nos dois temas e na mesma cor dos símbolos. Eles não devem chamar mais atenção que o menu.
- [ ] Com **Animações → Desligado**, conferir os desenhos parados entre os símbolos.
- [ ] Concluir partidas nos dois temas e comparar o símbolo desfocado da caixa de pontuação.
- [ ] Concluir a primeira partida de uma configuração nova e acompanhar o fantasma saindo do chão, esticado, e passando a flutuar sem tocar o chão, indo de um lado para o outro, com a barra do lençol ondulando e os olhos piscando. Conferir que o aviso ondula sem ficar difícil de ler. No console, `demoGhost()` repete a cena.
- [ ] Jogar de novo a mesma configuração, uma vez mais rápido e outra mais devagar. Conferir o pulinho do fantasma na vitória e a chegada deslizando quando ele chega antes, nos dois temas, e o texto ondulando nas duas mensagens. No console, `demoGhost('beat')` e `demoGhost('lost')` mostram essas cenas.
- [ ] Com o fantasma desligado, conferir o interruptor desligado e o ícone parado no menu. Concluir uma partida, tocar em **Comparar com o fantasma** e conferir a seta virando e a mensagem aparecendo. Ligar o interruptor e conferir a bolinha deslizando e o fantasma do menu voltando a levitar, nos dois temas.
- [ ] Observar os ícones dos três modos por alguns segundos, nos dois temas.
- [ ] No resumo, escolher **Velocidade** e conferir as barras subindo em cascata, nas cores das operações, com a mais rápida marcada por ★. Tocar numa barra e conferir o detalhe abaixo do gráfico. Concluir outra partida e conferir que o resumo abre de novo no gráfico. Com 30 questões, no celular, arrastar o dedo sobre o gráfico e conferir a seleção.
- [ ] No tema escuro, conferir os símbolos do fundo em verde-lima; no tema claro, em azul. Nos dois, eles devem se destacar do fundo sem chamar mais atenção que o menu.
- [ ] Na partida, conferir o botão **Conferir resposta** em verde-menta, com a borda inferior que afunda ao toque.
- [ ] no resumo, conferir que os tempos em cima das barras não se misturam com a linha da média, que os das pontas ficam centralizados sobre as barras e que a mais rápida aparece em ouro, brilhando. Tocar numa barra, tocar de novo nela e conferir que o texto explicativo volta. Tocar numa barra e depois no vão acima de outra: nada deve ser selecionado e o texto explicativo deve voltar.
- [ ] No resumo, conferir o selo `★ 1` da questão mais rápida dourado, com brilho em volta pulsando devagar, e o tempo brilhando em ouro, nos dois temas e com o alto contraste.
- [ ] conferir a tabela do resumo nos dois temas e num celular de 320 px: selos dos números, sinal colorido, medidores do bônus, barras de precisão, números errados riscados embaixo da conta e a linha dourada da mais rápida.
- [ ] Concluir uma partida com questões de 0, 1 e 2 erros e conferir as barras de precisão: verde em 100%, amarela em 50% e alaranjada em 33,3%, com o número ao lado, nos dois temas e com o alto contraste.
- [ ] No tema escuro, conferir que as caixas se destacam bem do fundo em todas as telas.
- [ ] pausar a partida e conferir a transparência e o aviso acima da conta, nos dois temas. Retomar e conferir que a conta só volta a ficar opaca, sem crescer nem se mexer.
- [ ] Com o fantasma ligado, nos dois temas e com o alto contraste ligado e desligado, ficar para trás do fantasma e conferir o marcador e o texto **Fantasma n/10** ficando vermelhos aos poucos, até o vermelho cheio com 3 s de atraso. Passar à frente e conferir os dois ficando verdes. No resumo, com `demoGhost('lost')` no console, conferir o fantasma vermelho; com `demoGhost('beat')`, verde.
- [ ] Ligar o alto contraste nos dois temas e passar pelo menu, pela partida (acertar e errar), pela pausa, pelo resumo com a tabela e o gráfico, pelas estatísticas, pelas configurações e pela ajuda. Os textos devem ficar fortes, os contornos grossos, a opção marcada dos seletores invertida e o fundo animado mais apagado, sem brilho colorido. No tema escuro, os símbolos do fundo devem continuar aparecendo.
- [ ] Acertar uma questão e conferir o verde e o sino. Confirmar uma resposta errada e conferir o buzz, o vermelho durante 350 ms e o retorno à cor normal.

[Voltar ao mapa dos módulos](../../README.md)
