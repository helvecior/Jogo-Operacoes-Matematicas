# Geração de operações

O gerador recebe a operação e a dificuldade escolhidas e fornece os dois operandos e a resposta correta. A partida solicita uma questão no início e outra após cada acerto, até atingir a quantidade escolhida.

**Algarismos** medem o comprimento de um operando. O número 128 tem três algarismos. **Casas decimais** medem a parte fracionária de um resultado. O quociente 3,125 tem três casas decimais.

- A divisão nem a soma vão aceitar operações que envolvam resultados com números negativos.
- Nas partidas de multiplicação, as operações com resultados negativos não poderão exceder o total de 20% de taxa de incidência.
- Nas partidas de subtração, as operações com resultados negativos não poderão exceder o total de 40% de taxa de incidência.
- Não gerar operações com o valor 0 como fator da operação.
- Não gerar operações que tenha valor 1 como segundo fator caso a operação seja gerada no modo acima do iniciante. O valor 1 só poderá ser gerado como segundo fator na operação de adição e subtração no modo Iniciante.

## Adição e subtração

As duas operações compartilham a mesma distribuição de algarismos. As colunas da tabela indicam os tamanhos permitidos.

| Dificuldade | Algarismos de um operando | Algarismos do outro | Exemplo de adição |
| --- | --- | --- | --- |
| Iniciante | 1 | 1 | 7 + 4 |
| Intermediário | 2 | 1 ou 2 | 24 + 7 |
| Avançado | 3 | 2 ou 3 | 316 + 42 |
| Especialista | 4 | 2, 3 ou 4 | 1 245 + 67 |
| Master | 5 | 2, 3, 4 ou 5 | 12 345 + 678 |
| Especial | Alterna entre os cinco modos regulares | Conforme o modo da questão | Uma partida combina diferentes tamanhos |

## Multiplicação

Apresente primeiro o fator com mais algarismos. A ordem para quando os fatores tiverem a mesma quantidade de algarismos pode ser decidida aleatóriamente.

| Dificuldade | Algarismos do primeiro fator | Algarismos do segundo | Exemplo |
| --- | --- | --- | --- |
| Iniciante | 1 | 1 | 8 × 7 |
| Intermediário | 2 | 1 | 24 × 6 |
| Avançado | 2 | 2 | 48 × 32 |
| Especialista | 3 | 2 | 125 × 24 |
| Master | 3 | 3 | 315 × 124 |
| Especial | Alterna entre os cinco modos regulares | Conforme o modo da questão | A ordenação dos fatores vale em todos eles |

O registro de um par de fatores para a tabuada está descrito em [Estatísticas](estatisticas.md).

## Divisão regular

Gere uma divisão com divisor diferente de zero, quociente inteiro e resto zero. Se os operandos tiverem comprimentos diferentes, use o de maior comprimento como dividendo. A tabela está na ordem em que os números aparecem na expressão.

| Dificuldade | Algarismos do dividendo | Algarismos do divisor | Exemplo válido |
| --- | --- | --- | --- |
| Iniciante | 1 | 1 | 8 ÷ 4 = 2 |
| Intermediário | 2 | 1 | 24 ÷ 6 = 4 |
| Intermediário 2 | 3 | 1 | 144 ÷ 8 = 18 |
| Avançado | 2 | 2 | 96 ÷ 12 = 8 |
| Especialista | 3 | 2 | 144 ÷ 12 = 12 |
| Especialista 2 | 4 | 2 | 1 248 ÷ 24 = 52 |
| Master | 3 | 3 | 864 ÷ 108 = 8 |

## Divisão Especial

A diferença entre as quantidades de algarismos do dividendo e do divisor deve ser de um ou dois. O divisor tem um ou dois algarismos. A divisão pode ter resto na divisão inteira. Seu quociente deve admitir representação decimal exata com zero, uma, duas ou três casas. Descarte qualquer resultado que precise de arredondamento para caber nesse limite. Para cada questão, o jogo sorteia primeiro quantas casas o quociente terá, de 0 a 3, com chances iguais, e depois procura uma divisão que dê esse número de casas.

A resposta é conferida em milésimos, com números inteiros, para não haver erro de arredondamento do computador. Zeros extras digitados no fim, como `7,50`, são aceitos.

| Divisão | Resultado | Decisão |
| --- | --- | --- |
| 24 ÷ 3 | 8 | Aceitar · zero casas decimais |
| 25 ÷ 2 | 12,5 | Aceitar · uma casa |
| 25 ÷ 4 | 6,25 | Aceitar · duas casas |
| 25 ÷ 8 | 3,125 | Aceitar · três casas |
| 125 ÷ 8 | 15,625 | Aceitar · diferença de dois algarismos |
| 100 ÷ 3 | 33,333… | Descartar · dízima |
| 101 ÷ 16 | 6,3125 | Descartar · quatro casas |
| 8 ÷ 4 | 2 | Descartar no Especial · comprimentos iguais, embora seja válida no Iniciante |

## Modo Corrente

O modo Corrente mistura as quatro operações em uma única partida. A primeira questão parte de um número sorteado. A partir da segunda, o primeiro operando é sempre o resultado da questão anterior. Por exemplo: `24 × 3 = 72`, `72 ÷ 8 = 9`, `9 + 27 = 36`.

O jogador escolhe um dos cinco ritmos. O ritmo define o número inicial, o teto dos resultados e as faixas do segundo operando.

| Ritmo | Número inicial | Teto do resultado | Parcela ou subtraendo | Fator ou divisor |
| --- | --- | --- | --- | --- |
| Iniciante | 2 a 9 | 30 | 2 a 9 | 2 a 5 |
| Intermediário | 10 a 40 | 150 | 2 a 40 | 2 a 9 |
| Avançado | 40 a 300 | 999 | 11 a 199 | 2 a 12 |
| Especialista | 300 a 3 000 | 9 999 | 101 a 1 999 | 2 a 25 |
| Master | 3 000 a 30 000 | 99 999 | 1 001 a 19 999 | 2 a 99 |

- Cada passo sorteia apenas operações que mantenham o resultado inteiro, entre 2 e o teto do ritmo. A corrente não gera negativos, zero nem o resultado 1.
- A divisão só entra quando existe um divisor exato na faixa e o quociente é pelo menos 2. Ela tem peso maior no sorteio, porque costuma ter menos opções válidas.
- A operação da questão anterior tem chance reduzida de se repetir logo em seguida.
- O segundo operando nunca é 0 nem 1.
- Se nenhuma operação couber, a corrente recomeça com um novo número inicial.

## Modo Foco

O modo Foco monta a partida a partir do mapa da tabuada da operação escolhida ([Estatísticas](estatisticas.md#4-domínio-por-operação-e-tabuada)). As contas seguem o formato do fato: `n + k`, `(n + k) − n`, `n × k` e `(n × k) ÷ n`, com `n` e `k` de 1 a 9.

| Prioridade | Fatos | Ordem dentro do grupo |
| --- | --- | --- |
| 1 | Em **Revisar** | Da menor para a maior precisão. No empate, primeiro o que tem mais [trocas](estatisticas.md#trocas-mais-comuns). |
| 2 | Só na multiplicação: o **par de uma troca** de um fato em Revisar, que não esteja em Revisar | Quem digitou `54` em `7 × 8` treina também `6 × 9`, cujo resultado é 54. Um número errado que não é resultado da tabuada, como `58`, não gera par. |
| 3 | **Não estudados** | Sorteada |
| 4 | **Dominados** | Menos tentativas primeiro |

As trocas e a precisão vêm das partidas concluídas dos três modos (Clássico, Corrente e Foco), contando só as contas do mapa da tabuada. Uma partida largada no meio não conta.

A partida usa os primeiros fatos da lista, na quantidade escolhida (10, 20 ou 30), e embaralha a ordem de apresentação. Para respeitar a regra do 1 como segundo operando, o Foco deixa de fora `1 × 1` e as divisões por 1. Na multiplicação com o fator 1, o 1 aparece primeiro, como em `1 × 7`. Todas as contas do Foco pertencem à faixa do Iniciante.

## Como verificar

- [ ] Gerar questões para cada linha das tabelas, conferir os comprimentos dos operandos e recalcular o resultado.
- [ ] Na adição e na subtração avançadas, aceitar 316 e 42 e rejeitar a combinação de 316 e 4. Exercitar também os limites inferiores e superiores das demais faixas.
- [ ] Gerar 3 − 8 e aceitar −5 como resposta. Gerar 8 − 3 e aceitar 5.
- [ ] Na multiplicação, apresentar 24 × 6 e 48 × 32 na ordem indicada. No Especial de adição, subtração e multiplicação, percorrer uma partida e identificar os cinco modos regulares.
- [ ] Em cada dificuldade regular de divisão, conferir o resto zero e a posição do dividendo. No Especial, exercitar diferenças de um e dois algarismos, as quatro precisões permitidas e os descartes da tabela.
- [ ] No Corrente, percorrer 30 questões em cada ritmo. O primeiro operando de cada questão deve ser o resultado anterior. Os resultados devem ficar inteiros, entre 2 e o teto, sem negativos.
- [ ] No Foco da multiplicação, errar `7 × 8` digitando `54` até ele ficar em Revisar. A próxima partida do Foco traz `7 × 8` e também `6 × 9`, mesmo que `6 × 9` nunca tenha sido estudado.
- [ ] No Foco, com dois fatos em Revisar (60% e 75%) e o restante sem histórico, os dois aparecem na partida de 10 questões, seguidos de fatos não estudados. Nenhuma questão divide por 1.

[Voltar ao mapa dos módulos](../../README.md)
