# Pontuação

Cada questão resolvida rende **10 pontos pelo acerto** e um bônus por velocidade. O bônus é calculado uma vez, no instante do acerto. Uma tentativa incorreta acrescenta zero pontos e não desconta pontos já ganhos.

## Cálculo

Use `t` em segundos, medidos da exibição da questão até a resposta correta. Se houver novas tentativas, elas integram o mesmo intervalo. A função abaixo dá o bônus de uma questão resolvida.

```math
B(t) = \frac{10}{1+t/5}
```

Os pontos da questão são `10 + B(t)`. O total da partida é a soma dos pontos de todas as questões concluídas.

| Tempo até o acerto | Bônus aproximado |
| --- | --- |
| 1 s | 8,3 |
| 2 s | 7,1 |
| 5 s | 5,0 |
| 10 s | 3,3 |
| 15 s | 2,5 |
| 30 s | 1,4 |
| 45 s | 1,0 |

Os valores ilustram a curva com uma casa decimal. O arredondamento adotado na interface e na soma está em aberto.

## Como verificar

- [ ] Aos 5 s, registrar 10 pontos pelo acerto e 5 de bônus. Aos 15 s, registrar 10 e 2,5. Essas duas questões contribuem com 27,5 pontos para o total.
- [ ] Comparar dois acertos ocorridos aos 5 s. Se um deles tiver sido precedido por um erro, ambos ainda rendem 15 pontos.
- [ ] Confirmar que um acerto mais demorado gera um bônus menor. Abrir o resumo e conferir o valor abaixo de **Pontuação total:**.

## Em aberto

Definir quantas casas decimais exibir e em que momento arredondar. Um caso para decidir é uma partida com dez questões resolvidas em 10 s cada. Somar com precisão integral dá aproximadamente 133,3 pontos ao exibir uma casa decimal. Arredondar cada questão para 13,3 antes da soma dá 133,0.

[Voltar ao mapa dos módulos](../../README.md)
