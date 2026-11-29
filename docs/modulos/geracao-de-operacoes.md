# Geração de operações

O gerador recebe a operação e a dificuldade escolhidas e fornece os dois operandos e a resposta correta. A partida solicita uma questão no início e outra após cada acerto, até atingir a quantidade escolhida.

**Algarismos** medem o comprimento de um operando. O número 128 tem três algarismos. **Casas decimais** medem a parte fracionária de um resultado. O quociente 3,125 tem três casas decimais.

- A divisão nem a soma vão aceitar operações que envolvam resultados com números negativos.
- Nas partidas de multiplicação, as operações com resultados negativos não poderão exceder o total de 20% de taxa de incidência.
- Nas partidas de subtração, as operações com resultados negativos não poderão exceder o total de 40% de taxa de incidência.

## Adição e subtração

As duas operações compartilham a mesma distribuição de algarismos. As colunas da tabela indicam os tamanhos permitidos. A subtração admite resultados negativos em todas as dificuldades. O segundo operando pode ser maior que o primeiro. Tanto 8 − 3 = 5 quanto 3 − 8 = −5 são questões válidas.

| Dificuldade | Algarismos de um operando | Algarismos do outro | Exemplo de adição |
| --- | --- | --- | --- |
| Iniciante | 1 | 1 | 7 + 4 |
| Intermediário | 2 | 1 ou 2 | 24 + 7 |
| Avançado | 3 | 2 ou 3 | 316 + 42 |
| Especialista | 4 | 2, 3 ou 4 | 1 245 + 67 |
| Master | 5 | 2, 3, 4 ou 5 | 12 345 + 678 |
| Especial | Alterna entre os cinco modos regulares | Conforme o modo da questão | Uma partida combina diferentes tamanhos |

**No protótipo.** O HTML ordena os operandos da subtração para produzir resultados maiores ou iguais a zero. Gerar também resultados negativos é uma mudança prevista para o jogo.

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

A diferença entre as quantidades de algarismos do dividendo e do divisor deve ser de um ou dois. A divisão pode ter resto na divisão inteira. Seu quociente deve admitir representação decimal exata com zero, uma, duas ou três casas. Descarte qualquer resultado que precise de arredondamento para caber nesse limite.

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

## Como verificar

- [ ] Gerar questões para cada linha das tabelas, conferir os comprimentos dos operandos e recalcular o resultado.
- [ ] Na adição e na subtração avançadas, aceitar 316 e 42 e rejeitar a combinação de 316 e 4. Exercitar também os limites inferiores e superiores das demais faixas.
- [ ] Gerar 3 − 8 e aceitar −5 como resposta. Gerar 8 − 3 e aceitar 5.
- [ ] Na multiplicação, apresentar 24 × 6 e 48 × 32 na ordem indicada. No Especial de adição, subtração e multiplicação, percorrer uma partida e identificar os cinco modos regulares.
- [ ] Em cada dificuldade regular de divisão, conferir o resto zero e a posição do dividendo. No Especial, exercitar diferenças de um e dois algarismos, as quatro precisões permitidas e os descartes da tabela.

## Em aberto

- **Valores dos operandos.** Definir em quais operações o zero pode ser sorteado e se haverá operandos negativos. O divisor é sempre diferente de zero.
- **Precisão da divisão Especial.** Escolher o método de verificação numérica que garanta exatidão em cada plataforma. Os exemplos da tabela fixam o comportamento esperado.

[Voltar ao mapa dos módulos](../../README.md)
