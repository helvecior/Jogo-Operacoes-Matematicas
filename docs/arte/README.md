# Arte gráfica do jogo

Os quatro sinais aritméticos identificam o jogo desde a abertura. A malha de caderno enquadra as operações, e os painéis arredondados agrupam as escolhas do jogador. O estilo do Duolingo serve de referência para a simplicidade e o destaque das ações. O projeto usa seus próprios símbolos, cores e ilustrações.

## Abertura

![Quatro teclas ilustradas de adição, subtração, multiplicação e divisão sobre uma malha azul.](../../assets/arte/abertura.svg)

Desenho vetorial editável da ilustração de apresentação, com as formas e cores do protótipo. As quatro teclas alternam menta e azul. O traço elíptico e a grade permanecem ao fundo.

## Ilustrações dos menus

O menu principal e o resumo da partida exibem uma ilustração ao lado do título. O desenho ocupa sua própria coluna, inclusive no celular. Os controles, a operação e a pontuação continuam em suas áreas originais. Cada desenho tem uma matriz SVG editável. O HTML do jogo incorpora as mesmas matrizes para funcionar offline.

| Série | Tema claro | Tema escuro |
| --- | --- | --- |
| Instrumentos e órbitas | [Transferidor e esquadro](../../assets/arte/menus/transferidor.svg) com graduação e recorte do esquadro | [Órbitas elípticas](../../assets/arte/menus/orbitas.svg) ao redor de Σ |
| Triângulos | [Teorema de Pitágoras](../../assets/arte/menus/pitagoras.svg) com os quadrados sobre os lados de um triângulo 3–4–5 | [Círculo trigonométrico](../../assets/arte/menus/circulo.svg) com o raio e suas projeções a π/4 |
| Funções | [Parábola](../../assets/arte/menus/parabola.svg) no plano cartesiano | [Senoide](../../assets/arte/menus/senoide.svg) com um período de 2π marcado entre máximos |

No claro, o papel marfim (`#FBF1DB`) recebe cobalto (`#2846B5`) e laranja queimado (`#BC4826`). No escuro, o fundo azul-noite (`#112633`) recebe menta (`#A4DED2`), azul e cobre. Ao alternar o tema, o jogo apresenta o desenho correspondente da mesma série. A paleta geral dos controles segue a seção **Paleta**.

### Movimento de entrada e saída

1. A camada começa transparente sobre a tela de origem. Os símbolos matemáticos crescem e se aproximam do centro enquanto a camada ganha opacidade.
2. Aos 42% da duração total, a camada cobre a tela. O jogo troca o conteúdo nesse ponto.
3. A camada perde opacidade até revelar completamente o destino. Em um percurso que liga dois menus, a mesma passagem cobre a saída de um e a entrada do outro.

A duração inicial é de 3,2 s. Para comparar as duas paletas e guardar combinações de duração, densidade, escala, concentração e revelação, abra a [prévia interativa](../../assets/arte/Previa-dos-menus.html). As preferências disponíveis no jogo estão em [Configurações](../modulos/configuracoes.md).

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

**No protótipo.** O tema claro usa `#F1F5F3` como fundo da página, `#192621` como texto e `#E4EFFB` como fundo da pré-visualização. Esses valores servem de amostra para a definição final do tema.

## Tipografia e movimento

- **Tipografia.** O jogo oferece quatro opções. No protótipo, os rótulos são Sistema, DM Sans, Source Sans 3, Playfair Display. Ao comparar as famílias, observe a distinção entre `1` e `7`, a vírgula decimal e o sinal de menos, inclusive em uma operação longa.
- **Abertura e navegação.** A animação acompanha a entrada e a saída do menu principal e do menu de fim da partida. No primeiro acesso, a introdução vem primeiro. As questões usam o feedback breve de resposta. Com movimento reduzido no sistema, a navegação entre telas é imediata.
- **Troca de tema.** Fundo, texto, painéis e contornos passam suavemente entre as cores dos temas claro e escuro. As letras trocam de cor juntas e ficam em contraste com o fundo de cor enquanto trocam de fundo. As palavras não podem se misturar com a cor de fundo ao fazer a troca, para não desaparecem.
- **Fundo da página.** Símbolos matemáticos grandes atravessam lentamente o fundo, com baixa opacidade. Ficam atrás das questões e dos controles.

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
- [ ] Acertar uma questão e conferir o verde e o sino. Confirmar uma resposta errada e conferir o buzz, o vermelho durante 350 ms e o retorno à cor normal.

## Em aberto

Não há nada em aberto na seção de Arte

[Voltar ao mapa dos módulos](../../README.md)
