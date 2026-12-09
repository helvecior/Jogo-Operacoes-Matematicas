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

**Na edição Pro.** A camada segue a prévia: 36 símbolos com serifa (`π ÷ Σ × √ ∞ + ∫ − θ ≠ Δ ± ≈ % φ = ∂`), distribuídos numa espiral. Eles giram, crescem até 4,6× e se concentram 78% em direção ao centro. Ao fundo, três órbitas aparecem como elipses no tema escuro e como arcos no tema claro. Os símbolos usam as quatro cores das operações e o fundo da camada é o da página. Isso vale para a abertura do jogo e para as trocas entre menus.

A duração inicial é de 3,2 s. Para comparar as duas paletas e guardar combinações de duração, densidade, escala, concentração e revelação, abra a [prévia interativa](../../assets/Previa-dos-menus.html). As preferências disponíveis no jogo estão em [Configurações](../modulos/configuracoes.md).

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
- No tema claro, os símbolos ficam 25% mais transparentes e o brilho usa tons mais escuros, para não manchar o papel.
- Com movimento reduzido no sistema, os símbolos ficam parados em posições espalhadas.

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
- [ ] Trocar de tema e verificar se as cores não são iguais ao fundo enquanto troca o fundo .
- [ ] Abrir o jogo pela primeira vez e acompanhar a queda e o toque das quatro teclas da abertura. Fechar a ajuda e conferir a espiral de símbolos.
- [ ] Deixar o menu aberto por um minuto e observar os símbolos do fundo caindo em três profundidades. Trocar a operação e conferir a mudança de cor do brilho.
- [ ] Concluir partidas nos dois temas e comparar o símbolo desfocado da caixa de pontuação.
- [ ] Acertar uma questão e conferir o verde e o sino. Confirmar uma resposta errada e conferir o buzz, o vermelho durante 350 ms e o retorno à cor normal.

## Em aberto

Não há nada em aberto na seção de Arte

[Voltar ao mapa dos módulos](../../README.md)
