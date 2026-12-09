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

**Na edição Pro.** A camada mostra uma constelação. São 12 símbolos com serifa, sorteados entre `π ÷ Σ × √ ∞ + ∫ − θ ≠ Δ ± ≈ % φ = ∂` e espalhados pela tela, cada um ligado ao vizinho mais próximo por uma linha fina. A constelação se aproxima devagar do centro (36% do caminho), gira levemente e os símbolos crescem até 1,3×. Os símbolos nunca se encostam: o jogo calcula a menor distância entre eles e, se faltar espaço, reduz todos os tamanhos. Ao fundo, três órbitas aparecem como elipses no tema escuro e como arcos no tema claro. Os símbolos usam as quatro cores das operações e o fundo da camada é o da página. Isso vale para a abertura do jogo e para as trocas entre menus. A duração padrão é de 2 s. Para modificar e testar a animação, siga o [tutorial da animação de transição](../tutorial-animacao-transicao.md).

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

**Na edição Pro.** A edição Pro tem paleta própria. O tema escuro usa fundo `#0B0D12`, painéis `#131821` e destaque lima `#D7FF4A`. O tema claro usa papel `#F3F1EA`, painéis `#FFFEFB` e destaque grafite `#14161B` com texto lima. Cada operação tem uma cor:

| Operação | Escuro | Claro |
| --- | --- | --- |
| Adição | `#FFB547` | `#B86A00` |
| Subtração | `#5CC8FF` | `#0072B0` |
| Multiplicação | `#FF6FA8` | `#CC2C68` |
| Divisão | `#A98BFF` | `#6643DC` |

Acerto e erro usam `#3DDC97` e `#FF5A5F` no escuro, e `#0D9A5F` e `#D42F35` no claro.

**No protótipo.** O tema claro usa `#F1F5F3` como fundo da página, `#192621` como texto e `#E4EFFB` como fundo da pré-visualização. Esses valores servem de amostra para a definição final do tema.

## Tipografia e movimento

- **Tipografia.** O jogo oferece quatro opções. No protótipo, os rótulos são Sistema, DM Sans, Source Sans 3, Playfair Display. Ao comparar as famílias, observe a distinção entre `1` e `7`, a vírgula decimal e o sinal de menos, inclusive em uma operação longa.
- **Abertura e navegação.** A animação acompanha a entrada e a saída do menu principal e do menu de fim da partida. No primeiro acesso, a introdução vem primeiro. As questões usam o feedback breve de resposta. Com movimento reduzido no sistema, a navegação entre telas é imediata.
- **Troca de tema.** Fundo, texto, painéis e contornos passam suavemente entre as cores dos temas claro e escuro. As letras trocam de cor juntas e ficam em contraste com o fundo de cor enquanto trocam de fundo. As palavras não podem se misturar com a cor de fundo ao fazer a troca, para não desaparecem.
- **Fundo da página.** Símbolos matemáticos grandes atravessam lentamente o fundo, com baixa opacidade. Ficam atrás das questões e dos controles.

### Fundo dinâmico na edição Pro

Retoma o céu de símbolos da versão anterior, que caem devagar de cima para baixo, girando, com uma fonte de serifa. A edição Pro acrescenta profundidade e cor.

| Camada | Tamanho | Nitidez e opacidade | Queda completa |
| --- | --- | --- | --- |
| Longe | 5 a 8% da menor dimensão da tela | Desfocada, 10% | 150 a 190 s |
| Meio | 9 a 13% | Pouco desfocada, 13% | 115 a 145 s |
| Perto | 15 a 21% | Nítida, 11% | 90 a 115 s |

- Os sinais `+ − × ÷` usam a cor da sua operação. Os demais (`Σ √ π = ∞ % ∫ Δ θ ≈`) usam a cor do texto.
- Um brilho suave no canto superior direito acompanha a cor da operação em uso: a escolhida no menu, a da partida ou a do resumo. Um segundo brilho, no canto inferior esquerdo, completa a composição.
- No tema claro, todos os símbolos ficam em azul-claro (`#74A9DE`), com opacidade de 22 a 29%. Assim eles aparecem sobre o papel sem disputar atenção com o menu. O brilho usa tons mais escuros, para não manchar o papel.
- Com movimento reduzido no sistema, os símbolos ficam parados em posições espalhadas.

### Troca de tema na edição Pro

Um círculo nasce no botão tocado e se expande até cobrir a tela, em 0,6 s. Dentro dele, tudo já está no tema novo e, fora, ainda no antigo. Em cada ponto da tela, fundo, texto, ícones e degradês mudam no mesmo instante. Por isso nenhum texto passa por um tom igual ao do fundo, como aconteceria se as cores fossem misturadas aos poucos. Com movimento reduzido no sistema, ou em navegadores sem suporte, a troca é imediata.

### Símbolo do resultado

A caixa de pontuação do resumo não tem mais o brilho colorido no canto. No lugar, aparece um símbolo matemático grande, sorteado a cada resumo, com uma leve inclinação, também sorteada.

| Tema | Tratamento |
| --- | --- |
| Escuro | Cor da operação, opacidade de 30%, desfoque de 5 px e mistura de tela (*screen*), que clareia o fundo sem criar uma mancha. |
| Claro | Cor da operação em tom mais escuro, opacidade de 26%, desfoque de 4 px e mistura de multiplicação (*multiply*), que tinge o papel sem acinzentar. |

O símbolo entra com um desfoque maior que diminui em 1,2 s. Ele fica atrás dos textos, que continuam legíveis.

### Botão Iniciar jogo

Vinte símbolos matemáticos com serifa sobem continuamente pelo fundo do botão, cada um com tamanho, velocidade e giro próprios.

| Tema | Fundo do botão | Símbolos |
| --- | --- | --- |
| Escuro | Lima `#D7FF4A` | Preto a 20%, um lima mais escuro |
| Claro | Grafite `#2A3039` | Preto a 55%, um grafite mais escuro |

O rótulo **Iniciar jogo** tem um fundo da mesma cor do botão, com borda esfumada, que encobre os símbolos quando eles passam por trás. Com movimento reduzido no sistema, os símbolos ficam parados.

### Nascimento do fantasma

Na primeira partida de uma configuração, o resumo anuncia que o fantasma nasceu com uma pequena cena, que começa quando a tela aparece:

| Momento | Movimento |
| --- | --- |
| 0 a 0,4 s | Uma ondulação se abre no chão e o fantasma sai dele, de baixo para cima. |
| 0,4 a 1,5 s | Ele sobe e dá uma volta completa no ar, girando junto com o caminho. |
| 1,5 a 2,1 s | Ele desce e pousa no chão. |
| 2,1 a 2,6 s | Ele se achata um pouco no pouso e volta ao formato. |
| Depois | Ele levita devagar, subindo 5 px e balançando 2°. A sombra diminui quando ele sobe, e os olhos piscam de vez em quando. |

O fantasma é branco com bochechas rosadas. No tema escuro tem um brilho verde ao redor. No tema claro tem contorno grafite e sombra suave. O aviso ao lado tem uma onda lenta que percorre as letras da esquerda para a direita, com apenas 1,6 px de altura para não atrapalhar a leitura. Leitores de tela recebem o texto inteiro, sem a divisão em letras. Com movimento reduzido no sistema, o fantasma aparece parado no chão e o texto fica parado. Se a tela for redesenhada, por exemplo ao trocar o idioma, o fantasma já aparece levitando.

### Ícones dos modos

Os ícones dos modos no menu principal têm movimentos curtos e espaçados:

| Modo | Movimento | Ciclo |
| --- | --- | --- |
| Clássico | O raio dá um pequeno estalo: inclina, cresce um pouco e se acende por um instante. | 4,2 s |
| Corrente | Os dois elos se afastam levemente e se encaixam de novo. | 3,8 s |
| Foco | Os anéis do alvo se contraem um depois do outro, e o ponto central pulsa. | 3,4 s |

Com movimento reduzido no sistema, os ícones ficam parados.

## Sinais durante a partida

| Evento | Sinal visual | Sinal sonoro |
| --- | --- | --- |
| Acerto | Os números da operação ficam verdes antes do avanço | Sino |
| Tentativa incorreta confirmada | Os números ficam vermelhos por **350 ms** e voltam à cor normal | Onda quadrada à 295 Hz |

A cor é aplicada aos números da operação. O som acompanha o mesmo evento. As regras de contagem e de mudança de questão estão em [Partida](../modulos/partida.md).

## Como verificar

- [ ] Comparar a mesma operação nos dois temas. As incógnitas e os sinais devem continuar distinguíveis da grade e dos símbolos ao fundo.
- [ ] Alternar o tema e acompanhar a mudança suave de cores. Observar os símbolos na abertura e na passagem entre o menu e a partida.
- [ ] Alternar as três séries nos dois temas. Conferir as seis figuras no título do menu principal e no resumo, em largura estreita e ampla.
- [ ] Conferir a cobertura e a revelação ao iniciar, concluir e repetir a partida. Entre duas questões, observar apenas o feedback da resposta.
- [ ] Trocar de tema e verificar se as cores não são iguais ao fundo enquanto troca o fundo. Na edição Pro, o círculo deve sair do botão tocado.
- [ ] Abrir o jogo pela primeira vez e acompanhar a queda e o toque das quatro teclas da abertura. Fechar a ajuda e conferir a constelação de símbolos: poucos símbolos, ligados por linhas, que se aproximam do centro sem se encostar.
- [ ] Deixar o menu aberto por um minuto e observar os símbolos do fundo caindo em três profundidades. Trocar a operação e conferir a mudança de cor do brilho.
- [ ] Concluir partidas nos dois temas e comparar o símbolo desfocado da caixa de pontuação.
- [ ] Concluir a primeira partida de uma configuração nova e acompanhar o fantasma saindo do chão, dando a volta e pousando. Conferir que o aviso ondula sem ficar difícil de ler. No console, `demoGhost()` repete a cena.
- [ ] Observar os ícones dos três modos por alguns segundos, nos dois temas.
- [ ] No tema claro, conferir que os símbolos do fundo aparecem em azul-claro sem chamar mais atenção que o menu.
- [ ] Acertar uma questão e conferir o verde e o sino. Confirmar uma resposta errada e conferir o buzz, o vermelho durante 350 ms e o retorno à cor normal.

## Em aberto

Não há nada em aberto na seção de Arte

[Voltar ao mapa dos módulos](../../README.md)
