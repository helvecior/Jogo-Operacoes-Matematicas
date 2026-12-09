# Edição Pro (v3.3)

`game_versions/Operacoes-Pro.html` é uma versão nova do jogo, escrita do zero. Ela não reaproveita o código anterior. É um único arquivo HTML que funciona offline no computador e no celular. Usa as regras dos módulos como referência e adota uma identidade visual própria, sem seguir a paleta do protótipo. A paleta da edição Pro está na [seção de arte](arte/README.md#paleta).

## O que muda em relação ao protótipo

| Recurso | Descrição |
| --- | --- |
| **Modo Corrente** | Mistura as quatro operações. O resultado de cada conta vira o primeiro número da próxima, como em `24 × 3 → 72 ÷ 8 → 9 + 27`. Há cinco ritmos, de Iniciante a Master. Uma fita no topo mostra a corrente formada. |
| **Modo Foco** | Monta a partida com as contas da tabuada que o jogador mais erra. Primeiro entram os fatos em **Revisar**, do menor para o maior aproveitamento, depois os **não estudados**, e só então os dominados com menos tentativas. A prévia mostra as próximas contas. |
| **Fantasma** | O melhor tempo de cada configuração (modo, operação, dificuldade efetiva e quantidade) é gravado questão a questão. Na partida seguinte, um marcador tracejado corre na barra de progresso e o jogo mostra a vantagem ou o atraso a cada acerto. O resumo informa se o fantasma foi superado. |
| **Mapa de calor da tabuada** | Uma grade 9 × 9 por operação. Cada célula mostra o estado do fato (não estudada, revisar ou dominada) com cor e símbolo. Tocar em uma linha abre a tabuada correspondente. |
| **Teclado numérico na tela** | Aparece automaticamente em telas de toque. Tem as teclas `−` e vírgula, para respostas negativas e decimais sem depender do teclado do sistema. Pode ser fixado em **Sempre** ou **Nunca**. |
| **Sequência de primeira** | Um indicador mostra quantos acertos seguidos saíram sem erro. É só visual e não altera a pontuação. |
| **Backup** | **Configurações → Dados e backup** exporta o histórico em JSON, como arquivo ou texto copiado. A importação aceita um arquivo ou o texto colado, valida os campos e pede confirmação. |
| **Compartilhar resultado** | Usa o compartilhamento do sistema ou copia um resumo da partida. |

## Novidades da versão 3.3

| Pedido | O que foi feito |
| --- | --- |
| Troca de tema como antes | O círculo que crescia a partir do botão saiu. As cores voltaram a passar suavemente de um tema para o outro, em 0,55 s, agora todas no mesmo ritmo: as cores do tema são variáveis registradas no CSS e só a raiz da página as anima. [Detalhes](arte/README.md#troca-de-tema-na-edição-pro) |
| Símbolos animados mais rápidos | Os ícones dos modos repetem o movimento a cada 2,6 s (antes, 3,4 a 4,2 s), com movimentos mais curtos. O símbolo da caixa de pontuação entra em 0,6 s (antes, 1,2 s). [Detalhes](arte/README.md#ícones-dos-modos) |
| Fantasma no menu | O ícone do fantasma, na linha acima de **Iniciar jogo**, fica levitando devagar em repouso. |
| Botão Conferir | O botão de conferir voltou ao estilo da versão anterior: verde-menta, com borda inferior em relevo que afunda ao toque, e o texto **Conferir resposta**. [Detalhes](arte/README.md#botão-conferir-resposta) |
| Fantasma do resumo | O fantasma que nasce no resumo passou a ter o mesmo desenho de contorno do fantasma do menu, em tamanho maior. A cena do nascimento continua a mesma. |
| Transições | Todas as trocas de tela usam um esmaecer simples. A constelação ficou só para o fim da partida, na passagem do jogo para o resumo. As duas duram 1 s por padrão, ajustável de 0,5 a 5 s. Quem usava um padrão antigo passa para 1 s. [Detalhes](arte/README.md#movimento-de-entrada-e-saída) |
| Fundo sem travar | As transições mudam só a opacidade da área das telas, sem cobrir a página. O fundo animado continua se movendo durante todas elas, inclusive na troca de tema. |
| Troca de idioma suave | Os textos se fundem em 0,4 s: o antigo esmaece enquanto o novo aparece. [Detalhes](arte/README.md#troca-de-idioma-na-edição-pro) |
| Contraste do fundo | Os símbolos do fundo ficaram mais visíveis. No tema escuro, todos usam o verde-lima da marca; no claro, azul. [Detalhes](arte/README.md#fundo-dinâmico-na-edição-pro) |
| Quatro alternativas à constelação | A [prévia das transições do fim da partida](../assets/Previa-transicoes-fim-de-partida.html) mostra quatro candidatas de 1 s: **Cronômetro**, **Linha de chegada**, **Gráfico de barras** e **Explosão de pontos**. Elas ainda não estão no jogo: a escolha é do autor. |

## Novidades da versão 3.2

| Pedido | O que foi feito |
| --- | --- |
| Transição mais leve | A espiral de 36 símbolos virou uma constelação de 12, ligados por linhas finas. Eles se aproximam devagar do centro sem nunca se encostar: o jogo mede a menor distância entre eles e reduz os tamanhos se faltar espaço. A duração padrão caiu de 3,2 s para 2 s. [Detalhes](arte/README.md#movimento-de-entrada-e-saída) |
| Nascimento do fantasma | Na primeira partida de uma configuração, o fantasma sai do chão, dá uma volta no ar, pousa e fica levitando. O aviso ondula devagar, letra a letra, com 1,6 px de altura. [Detalhes](arte/README.md#nascimento-do-fantasma) |
| Ícones dos modos | O raio do Clássico dá um estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem. [Detalhes](arte/README.md#ícones-dos-modos) |
| Troca de tema sincronizada | Antes, alguns elementos trocavam de cor na hora e outros em 0,55 s. Os cartões dos modos, por exemplo, ficavam brancos enquanto o texto ainda estava claro. Agora o tema novo é revelado por um círculo que sai do botão tocado, e em cada ponto fundo e texto mudam juntos. [Detalhes](arte/README.md#troca-de-tema-na-edição-pro) |
| Fundo no tema claro | Os símbolos do fundo passaram para azul-claro, um pouco mais visíveis, sem competir com o menu. |
| Tutorial | O [tutorial da animação de transição](tutorial-animacao-transicao.md) ensina a testar, adicionar símbolos, mudar os componentes e o movimento. No console do navegador, `testVeil()`, `veilFrame(p)` e `demoGhost()` ajudam nos testes. |

## Novidades da versão 3.1

| Pedido | O que foi feito |
| --- | --- |
| Símbolo no resumo | O brilho verde do canto da caixa de pontuação deu lugar a um símbolo matemático sorteado a cada partida, grande, inclinado e desfocado. No tema escuro ele clareia o fundo e no claro tinge o papel. [Detalhes](arte/README.md#símbolo-do-resultado) |
| Abertura animada | A caixa **Como funciona o jogo?** voltou a abrir com a ilustração das quatro teclas, agora animada: as teclas caem, são pressionadas em sequência e flutuam. A transição com símbolos passou a seguir a prévia (`assets/Previa-dos-menus.html`), com espiral, órbitas e símbolos com serifa. [Detalhes](arte/README.md#abertura) |
| Fórmula dos pontos | A ajuda mostra `B(t) = 10 / (1 + t/5)` como fração empilhada: o 10 fica sobre a barra, e o `1 + t/5` embaixo, com `t/5` também empilhado. |
| Cantos da ajuda | A barra de rolagem ficava na própria caixa e deixava o canto direito reto. A rolagem passou para uma camada interna e a caixa manteve os quatro cantos arredondados. A ajuda também abre sempre no topo. |
| Título do menu | O fim da segunda linha do destaque era cortado pelo efeito de gradiente no texto inclinado. O texto ganhou uma folga à direita e aparece inteiro. |
| Botão Iniciar jogo | Vinte símbolos matemáticos sobem pelo fundo do botão, num tom mais escuro que ele. O rótulo tem um fundo da cor do botão que os encobre. [Detalhes](arte/README.md#botão-iniciar-jogo) |
| Fundo dinâmico | Voltaram os símbolos que caem devagar pelo fundo da página, agora em três profundidades. Os sinais das operações usam suas cores, e o brilho do fundo acompanha a operação em uso. [Detalhes](arte/README.md#fundo-dinâmico-na-edição-pro) |
| Botão Início | A barra do topo ganhou uma casinha à esquerda do botão de tema, que leva ao menu principal de qualquer tela. |

## Regras seguidas dos módulos

- **Geração.** Seguem as tabelas de algarismos de cada operação, incluindo Intermediário 2 e Especialista 2 da divisão, o Especial alternando os cinco níveis e a divisão Especial com quociente exato de 0 a 3 casas. O zero nunca é operando. O 1 só aparece como segundo termo na adição e na subtração do Iniciante. Resultados negativos ficam limitados a 40% da partida na subtração e a 20% na multiplicação. A adição e a divisão não geram negativos.
- **Partida.** As tentativas são ilimitadas e o acerto é reconhecido automaticamente. Conferir uma entrada parcial (vazia, `-` ou `12,`) não conta como tentativa. O relógio pausa com a ajuda aberta, ao sair para o menu e com a aba oculta. Uma partida interrompida pode ser retomada, inclusive depois de recarregar a página.
- **Pontuação.** A base vai de 10 a 30 por nível (18 e 28 nas variações 2; 20 a 35 na divisão Especial), mais o bônus `B(t) = 10 / (1 + t/5)` arredondado ao décimo, com empate para cima.
- **Estatísticas.** Inclui os indicadores gerais, os cartões por operação, o detalhe por dificuldade com os subtotais das variações, o domínio da tabuada (45 fatos na adição e multiplicação, 81 na subtração e divisão, com limiar de 80%), o desempenho dos números de 1 a 9 com mínimo de 5 tentativas, o calendário de um ano com as sequências e a reinicialização em três confirmações. Os cartões e o detalhe por dificuldade usam o modo Clássico. As questões dos modos novos também contam para a tabuada e para os números.
- **Interface e configurações.** A ajuda aparece no primeiro acesso, antes da animação, com a ilustração animada da abertura. As trocas de tela usam um esmaecer. No fim da partida, a passagem para o resumo usa uma constelação de 12 símbolos que converge para o centro sem que eles se encostem, enquanto a tela do jogo esmaece por baixo. A troca acontece aos 42%, os símbolos esperam 35% do restante e se dissolvem. As duas transições duram de 0,5 a 5 s (padrão 1 s). Com movimento reduzido no sistema, a troca é imediata. Há tema claro e escuro, com troca suave e sincronizada, quatro fontes do sistema, PT-BR e EN-US com fusão suave dos textos, sino no acerto e onda quadrada de 295 Hz no erro, com o sinal vermelho de 350 ms.

## O que ficou de fora

- As três séries de ilustrações dos menus e o código ORB1 da prévia não foram portados. Nas configurações, só a duração da transição pode ser ajustada. Os demais parâmetros ficam no objeto `VEIL` do código.
- O seletor de dificuldade usa botões em vez de listas suspensas. Assim, o problema de a lista reabrir ao toque deixa de existir.

## Verificação

Testes automatizados com Playwright, em 1366 × 860, iPhone 13 e iPhone SE:

- Geração: milhares de questões por dificuldade, conferindo algarismos, zeros, o 1, os negativos, o resto zero e as casas decimais da divisão Especial.
- Pontuação: 5 s → 5,0, 15 s → 2,5 e 10 s → 3,3. A soma da coluna **Pontos** coincide com o total.
- Partidas completas nos modos Clássico, Corrente e Foco, com erros, pausa e retomada, fantasma criado e superado.
- Estatísticas: cancelar na terceira confirmação preserva o histórico e confirmar limpa tudo, mantendo as preferências.
- Celular: teclado na tela, resposta negativa, partida inteira sem rolagem e sem estouro horizontal.
- Versão 3.1: capturas de tela nos dois temas da abertura animada, da fórmula, dos cantos da ajuda, do título, do botão Iniciar jogo, do fundo, da transição e do símbolo do resumo. A ajuda abre no topo, sem erros no console. Os testes anteriores foram repetidos e continuam passando.

- Versão 3.2: quadros congelados da constelação em computador e celular, nos dois temas. Em 1 000 constelações por tamanho de tela, de 320 × 568 a 1920 × 1080, medidas em 21 instantes da animação, a distância entre os centros de dois símbolos nunca ficou abaixo de 1,38 vez o tamanho deles. Também foram verificados o nascimento do fantasma quadro a quadro, os ícones dos modos, a troca de tema pelo círculo nos dois sentidos, a migração da duração antiga e os comandos do tutorial. Com movimento reduzido, tudo aparece parado.

- Versão 3.3: na troca de tema, as cores de dez elementos (fundo da página, título, cartões dos modos e seus textos, linha do fantasma, atalhos do topo, botão Iniciar jogo e símbolos do fundo) foram lidas em 14 instantes, em câmera lenta. A maior diferença de progresso entre eles foi de 0,7%. Também foram conferidos por capturas o esmaecer, a constelação com o fundo visível, a fusão dos textos na troca de idioma, o fantasma de contorno no resumo, o botão Conferir resposta no computador, no iPhone 13 e no iPhone SE, e a migração da duração (3,2 s e 2 s viram 1 s; 8 s vira 5 s). Os testes anteriores foram repetidos e continuam passando.

O teste em aparelhos físicos ainda está pendente.

[Voltar ao mapa dos módulos](../README.md)
