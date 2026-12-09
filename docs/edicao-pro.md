# Edição Pro (v3.1)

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
- **Interface e configurações.** A ajuda aparece no primeiro acesso, antes da animação, com a ilustração animada da abertura. A transição com símbolos segue a prévia: 36 símbolos, ampliação de até 4,6× e concentração de 78%. Ela cobre a tela aos 42%, espera 35% do restante e revela, com duração de 0,5 a 10 s (padrão 3,2 s). Com movimento reduzido no sistema, a troca é imediata. Há tema claro e escuro com troca suave, quatro fontes do sistema, PT-BR e EN-US, sino no acerto e onda quadrada de 295 Hz no erro, com o sinal vermelho de 350 ms.

## O que ficou de fora

- As três séries de ilustrações dos menus e o código ORB1 da prévia não foram portados. A transição reproduz o visual da prévia com os valores padrão, mas só a duração pode ser ajustada.
- O seletor de dificuldade usa botões em vez de listas suspensas. Assim, o problema de a lista reabrir ao toque deixa de existir.

## Verificação

Testes automatizados com Playwright, em 1366 × 860, iPhone 13 e iPhone SE:

- Geração: milhares de questões por dificuldade, conferindo algarismos, zeros, o 1, os negativos, o resto zero e as casas decimais da divisão Especial.
- Pontuação: 5 s → 5,0, 15 s → 2,5 e 10 s → 3,3. A soma da coluna **Pontos** coincide com o total.
- Partidas completas nos modos Clássico, Corrente e Foco, com erros, pausa e retomada, fantasma criado e superado.
- Estatísticas: cancelar na terceira confirmação preserva o histórico e confirmar limpa tudo, mantendo as preferências.
- Celular: teclado na tela, resposta negativa, partida inteira sem rolagem e sem estouro horizontal.
- Versão 3.1: capturas de tela nos dois temas da abertura animada, da fórmula, dos cantos da ajuda, do título, do botão Iniciar jogo, do fundo, da transição e do símbolo do resumo. A ajuda abre no topo, sem erros no console. Os testes anteriores foram repetidos e continuam passando.

O teste em aparelhos físicos ainda está pendente.

[Voltar ao mapa dos módulos](../README.md)
