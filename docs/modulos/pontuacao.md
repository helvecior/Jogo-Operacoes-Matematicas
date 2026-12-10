# Pontuação

Cada acerto soma duas parcelas. A **base** recompensa a dificuldade da questão. O **bônus de velocidade** recompensa o tempo de resposta e vale até 10 pontos em qualquer nível. Uma tentativa incorreta vale zero. O jogador conserva os pontos já conquistados e pode tentar novamente.

## Base por dificuldade

A mesma tabela vale para adição, subtração, multiplicação e divisão. As duas variações da divisão têm valores intermediários porque acrescentam um algarismo ao dividendo dentro da mesma família.

| Dificuldade da questão | Base por acerto | Total com acerto em 5 s |
| --- | ---: | ---: |
| Iniciante | 10 | 15,0 |
| Intermediário | 15 | 20,0 |
| Intermediário 2 (divisão) | 18 | 23,0 |
| Avançado | 20 | 25,0 |
| Especialista | 25 | 30,0 |
| Especialista 2 (divisão) | 28 | 33,0 |
| Master | 30 | 35,0 |

**Especial em adição, subtração e multiplicação.** O jogo percorre Iniciante, Intermediário, Avançado, Especialista e Master. Cada questão usa a base do nível que ocupa naquela sequência. Por exemplo, um ciclo de cinco acertos em 5 s cada rende 100 pontos de base e 25 de velocidade.

**Modos Corrente e Foco.** No Corrente, toda questão vale a base do ritmo escolhido, de 10 (Iniciante) a 30 (Master), qualquer que seja a operação sorteada. No Foco, as contas são fatos da tabuada e valem a base do Iniciante, 10 pontos. O bônus de velocidade é o mesmo nos três modos.

**Especial em divisão.** A base depende das casas decimais necessárias para representar o quociente exato. Zeros extras digitados pelo jogador não alteram o valor.

| Casas decimais do quociente | Exemplo | Base por acerto |
| ---: | --- | ---: |
| 0 | 12 ÷ 3 = 4 | 20 |
| 1 | 15 ÷ 2 = 7,5 | 25 |
| 2 | 13 ÷ 4 = 3,25 | 30 |
| 3 | 17 ÷ 8 = 2,125 | 35 |

## Bônus por tempo de resposta

O tempo `t` é medido em segundos, desde que a questão está disponível para responder até o instante do acerto. O relógio continua durante as tentativas incorretas. Abrir a ajuda, sair da tela da partida, pausar a partida ou ocultar a aba pausa a contagem. Ao continuar, o jogo retoma o tempo acumulado. A animação entre questões fica fora desse intervalo.

```math
B(t) = \frac{10}{1+t/5}
```

| Tempo até o acerto | Bônus creditado |
| ---: | ---: |
| 1 s | 8,3 |
| 2 s | 7,1 |
| 5 s | 5,0 |
| 10 s | 3,3 |
| 15 s | 2,5 |
| 30 s | 1,4 |
| 45 s | 1,0 |

O jogo calcula o bônus uma vez por acerto e o arredonda para o décimo mais próximo. Em caso de empate, arredonda para cima. A base é inteira. O total da questão é a base mais o bônus arredondado. A partida soma esses totais em décimos e exibe uma casa decimal. Assim, dez acertos no Iniciante em 10 s cada rendem **133,0 pontos**.

## Onde os pontos aparecem

- A prévia da dificuldade mostra a base por acerto ou a faixa de bases do modo Especial.
- Na ajuda **Como funciona o jogo?**, a fórmula do bônus aparece escrita como fração: o 10 fica acima do traço de divisão e `1 + t/5` fica abaixo dele, com `t` sobre `5` também em forma de fração.
- Ao acertar, o jogador vê os pontos ganhos naquela questão, que sobem junto com o tempo. Na edição Pro, eles sobem acima do contador **Pontos**, no topo, e não sobre a conta. [Interface](interface.md#durante-a-partida) O resumo final mostra a base, o bônus de velocidade e os pontos de cada questão, além das duas parcelas do total. Na edição Pro, a tabela do resumo mostra por questão apenas o bônus e os pontos: a coluna da base saiu para a tabela caber na tela do celular. O total da base continua no quadro de pontuação, ao lado do total de velocidade, e a base de cada questão pode ser deduzida, pois é igual aos pontos menos o bônus.
- Na edição Pro, a opção **Velocidade** do resumo desenha o bônus de velocidade de cada questão como uma barra, de 0 a 10. Como o bônus cai com o tempo, a barra mais alta é a resposta mais rápida: uma resposta em 0 s chegaria ao topo, uma em 5 s fica na metade e uma em 15 s fica em um quarto. [Interface](interface.md#tela-de-resultados)
- Ao concluir a partida, o jogo registra o total nas estatísticas e o considera para o recorde da operação e da dificuldade.

## Partidas anteriores

O novo cálculo vale para partidas iniciadas após a atualização. Uma partida já em andamento termina pela regra original de 10 pontos de base e bônus com precisão integral. O histórico conserva os valores já registrados. Se um registro antigo contiver apenas os tempos das questões, o jogo usa a regra original para recuperar sua pontuação. O acumulado e os recordes podem incluir partidas das duas regras.

## Como verificar

- [ ] Acertar duas questões no Iniciante em 5 s e 15 s. As parcelas são 15,0 e 12,5, com total de **27,5**.
- [ ] Comparar dois acertos no mesmo nível aos 5 s. Se houve uma tentativa incorreta em um deles, ambos ainda rendem a mesma pontuação.
- [ ] Comparar Iniciante e Master aos 5 s. O bônus é 5,0 nos dois casos e os totais são **15,0** e **35,0**.
- [ ] No Especial de divisão, resolver uma questão de quociente inteiro e outra de três casas, ambas em 10 s. Elas rendem **23,3** e **38,3**.
- [ ] No Corrente Avançado, resolver duas questões aos 5 s, uma de soma e outra de divisão. Ambas rendem **25,0**.
- [ ] Abrir a ajuda e conferir a fórmula do bônus em forma de fração, com o divisor abaixo do traço.
- [ ] Somar a coluna **Pontos** no resumo. O resultado deve coincidir com **Pontuação total** e com o acréscimo nas estatísticas.
- [ ] Na edição Pro, abrir **Velocidade** no resumo e comparar cada barra com a coluna **Bônus** da tabela. Uma questão com bônus 5,0 deve ter a barra na linha do meio.

[Voltar ao mapa dos módulos](../../README.md)
