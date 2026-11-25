# Partida

Uma partida reúne questões de uma operação, uma dificuldade e uma quantidade definidas pelo jogador. Uma questão termina quando o jogador informa o valor correto.

## Preparação

1. O jogador escolhe adição, subtração, multiplicação ou divisão, seleciona o modo e, quando houver, a variação. Escolhe 10, 20 ou 30 questões.
2. O menu apresenta uma pré-visualização da escolha. O botão **Iniciar jogo** abre a primeira questão. [Seletores e pré-visualização](interface.md#menu-principal)
3. A partida registra a configuração efetiva e inicia a medição do tempo quando exibe a operação.

## Digitação e conferência

| O que o jogador faz | O que a partida faz |
| --- | --- |
| Começa a digitar | Mantém a questão e o cronômetro ativos. Uma entrada parcial, como o sinal de menos isolado, pode ser completada. |
| Completa a resposta correta | Reconhece o valor automaticamente, encerra o cronômetro, registra um acerto e calcula os pontos. Após o sinal de acerto, avança uma única vez. |
| Aciona **Conferir resposta** com um número incorreto | Registra uma tentativa incorreta, sinaliza o erro e mantém a questão. O tempo continua correndo desde a apresentação original. |
| Tenta novamente | Aceita novas tentativas quantas vezes forem necessárias. |
| Acerta a última questão | Fecha a partida, registra o resultado e abre o resumo. |

**Exemplo de digitação.** Em 24 ÷ 2, digitar `1` deixa o campo em edição. Ao completar `12`, o jogo avança. Se o jogador confirmar `1` antes de completá-lo, a partida registra um erro. Em 3 − 8, o jogador pode digitar `-5` também no celular.

Durante o treino, os contadores de operações e acertos ficam visíveis. A [arte gráfica](../arte/README.md) define os sinais de acerto e erro. A [pontuação](pontuacao.md) usa o tempo total da questão, incluindo tentativas anteriores.

## Encerramento

O resultado apresenta os pontos totais, o tempo de cada questão e a quantidade de erros. **Repetir partida** gera uma nova sequência com a mesma operação, dificuldade, variação e quantidade. **Escolher outra partida** permite mudar a configuração. **Início** retorna ao menu principal.

## Como verificar

- [ ] Iniciar partidas de 10, 20 e 30 questões. Em cada uma, exibir o resultado logo após o último acerto.
- [ ] Informar duas respostas incorretas para uma questão e depois acertar. O resumo deve mostrar dois erros, um único acerto para a questão e o tempo desde sua primeira exibição.
- [ ] Digitar a resposta certa com o teclado físico e com os controles por toque. A última tecla basta para avançar. Um toque adicional em conferir durante a transição conserva o total de um acerto.
- [ ] Repetir uma partida de divisão em Intermediário 2 e verificar a mesma configuração. Escolher outra e verificar que é possível mudar operação, dificuldade e quantidade. Acionar Início e verificar o retorno ao menu.

[Voltar ao mapa dos módulos](../../README.md)
