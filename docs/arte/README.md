# Arte gráfica do jogo

Os quatro sinais aritméticos identificam o jogo desde a abertura. A malha de caderno enquadra as operações, e os painéis arredondados agrupam as escolhas do jogador. O estilo do Duolingo serve de referência para a simplicidade e o destaque das ações. O projeto usa seus próprios símbolos, cores e ilustrações.

## Abertura

![Quatro teclas ilustradas de adição, subtração, multiplicação e divisão sobre uma malha azul.](../../assets/arte/abertura.svg)

Desenho vetorial editável da ilustração de apresentação, com as formas e cores do protótipo. As quatro teclas alternam menta e azul. O traço elíptico e a grade permanecem ao fundo.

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
- **Abertura e navegação.** Símbolos matemáticos acompanham a abertura do jogo e a passagem entre o menu e a partida. A troca de questão é rápida para manter o ritmo do treino.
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
- [ ] Trocar de tema e verificar se as cores não são iguais ao fundo enquanto troca o fundo .
- [ ] Acertar uma questão e conferir o verde e o sino. Confirmar uma resposta errada e conferir o buzz, o vermelho durante 350 ms e o retorno à cor normal.

## Em aberto

Não há nada em aberto na seção de Arte

[Voltar ao mapa dos módulos](../../README.md)
