# Estatísticas

O painel **Estatísticas** do jogo deve permitir que o jogador responda a três perguntas: em quais operações e dificuldades costuma errar, quais contas da tabuada precisa revisar e com que frequência treina. Ele usa o histórico local das partidas de 10, 20 ou 30 questões e deve funcionar sem conexão.

A referência é o painel de progresso do TabuadaPro. As regras abaixo já incorporam as dificuldades, as tentativas ilimitadas e a pontuação do nosso jogo. No site, abrir **Ver Meu Progresso & Conquistas** pelo menu inicial. [TabuadaPro](https://tabuadapro.com.br/) · [Regras de cálculo no código público do site](https://tabuadapro.com.br/script.js?v=4.6.0)

## O que entra no histórico

- **Tentativa** é uma resposta numérica conferida: pelo botão **Conferir resposta** ou sozinha, quando o número digitado chega ao tamanho da resposta ([Partida](partida.md#digitação-e-conferência)). Um erro acrescenta uma tentativa incorreta e mantém a questão aberta. O mesmo número errado conta uma vez só por questão. Digitar um valor parcial, apagar um número incompleto ou tocar em conferir com o campo vazio acrescenta zero tentativas.
- **Questão resolvida** é uma questão encerrada pelo acerto. O reconhecimento automático registra esse acerto uma vez, inclusive quando o jogador também toca em conferir durante o avanço. Dois erros seguidos de um acerto produzem **três tentativas, dois erros e uma questão resolvida**.
- **Partida concluída** é a que chega ao último acerto da quantidade escolhida. Durante o treino, a partida mantém os contadores. Ao concluí-la, incorpora seu resultado ao histórico uma única vez. Uma partida em andamento ou descartada não entra nos cinco painéis. Reabrir o resumo conserva os totais.
- **Tempo da questão** vai da apresentação ao acerto, incluindo as novas tentativas. **Duração da partida** vai da apresentação da primeira questão ao último acerto. Usar o tempo de cada questão para calcular a média por questão e a duração registrada da partida para a média por partida.
- Cada partida registra também o **modo de jogo** (Clássico, Corrente ou Foco). A tabela abaixo mostra em quais painéis cada modo entra.
- Cada partida fornece operação, dificuldade escolhida, variação efetiva, quantidade de questões, duração, pontos finais e data local de conclusão. Para cada questão, guardar dados suficientes para recuperar operandos na ordem exibida, acerto, quantidade de erros, os números errados e tempo até o acerto. Partidas de antes da versão 3.13 só têm a quantidade de erros. Os pontos vêm do módulo de pontuação. [Partida](partida.md) · [Pontuação](pontuacao.md) · [Armazenamento](armazenamento.md)

| Painel | Clássico | Corrente e Foco |
| --- | --- | --- |
| 1. Estatísticas gerais | Entra | Entra |
| 2. Cartões por operação e 3. Detalhe por dificuldade | Entra | Não entra, pois a partida não tem uma única operação e dificuldade |
| Cartões **Modos novos** | — | Um cartão para cada modo |
| 4. Domínio da tabuada e desempenho dos números | Entra | Cada questão conta para a sua própria operação |
| 5. Frequência de estudo | Entra | Entra |

## 1. Estatísticas gerais

Ao abrir o painel pelo menu, apresentar o histórico das quatro operações.

| Indicador | Cálculo no grupo consultado |
| --- | --- |
| Partidas concluídas | Contagem das partidas finalizadas. |
| Questões resolvidas | Soma das questões encerradas com acerto. Uma questão contribui uma vez, independentemente dos erros anteriores. |
| Acertos, erros e tentativas | Somar os acertos e os erros confirmados. O total de tentativas é a soma dos dois. |
| Precisão | `100 × acertos / tentativas`. Somar os contadores antes de dividir, inclusive quando as partidas têm tamanhos diferentes. |
| Tempo médio por partida | Soma das durações das partidas dividida pelo número de partidas com duração registrada. |
| Pontuação acumulada | Soma das pontuações finais, já com o bônus de velocidade atribuído pelo jogo. |

Contadores e pontos acumulados começam em zero. Exibir **Sem dados** para precisão e médias sem observações e um traço para recordes ainda inexistentes. O tempo médio por questão aparece em segundos e, a partir de 60 s, em minutos. [Interface](interface.md#como-os-tempos-aparecem) Mostrar o tamanho da amostra junto ao percentual quando ele se refere a um número ou fato. Comparar proporções antes de arredondar para exibição.

## 2. Estatísticas por categoria

Exibir um cartão para **Adição**, **Subtração**, **Multiplicação** e **Divisão**. Cada cartão reúne todas as dificuldades daquela operação. Os quatro indicadores correspondem aos dos cartões do TabuadaPro, com um rótulo adaptado ao nosso sistema de novas tentativas.

| Campo do cartão | Valor |
| --- | --- |
| Precisão | Percentual de acertos entre todas as tentativas da operação. |
| Melhor tempo | Menor duração de uma partida concluída da operação. Exibir a quantidade de questões da partida ao lado do tempo. |
| Recorde de pontos | Maior pontuação final de uma única partida da operação. Identificar também a quantidade de questões. |
| Questões resolvidas | Total de questões finalizadas. O detalhe do cartão apresenta também tentativas e erros. |

Os recordes abrangem os três tamanhos de partida. Um tempo de 50 s em 10 questões aparece como **00:50 · 10 questões**. Essa identificação permite interpretar o resultado ao lado de uma partida com 30.

### Modos novos

Abaixo dos quatro cartões, um cartão para **Corrente** e outro para **Foco** mostra as partidas concluídas, a precisão, o melhor tempo com a quantidade de questões e o recorde de pontos daquele modo.

## 3. Estatísticas por operação e dificuldade

Ao selecionar um cartão, abrir o detalhe daquela operação. Mostrar por dificuldade as partidas concluídas, as questões resolvidas, as tentativas corretas e incorretas, a precisão, o melhor tempo, o recorde de pontos e os dois tempos médios. O **tempo médio por questão** é a soma dos tempos das questões resolvidas dividida pela quantidade de questões com tempo registrado.

| Operações | Dificuldades principais | Identificação no histórico |
| --- | --- | --- |
| Adição, subtração e multiplicação | Iniciante, Intermediário, Avançado, Especialista, Master e Especial | Uma partida no Especial pertence ao Especial, mesmo quando as questões alternam entre regras de outras dificuldades. |
| Divisão | Iniciante, Intermediário, Avançado, Especialista, Master e Especial | Dentro de Intermediário, distinguir **Intermediário** e **Intermediário 2**. Dentro de Especialista, distinguir **Especialista** e **Especialista 2**. Cada partida pertence a uma única linha efetiva. |

Preservar a dificuldade escolhida, inclusive quando os operandos poderiam ter sido sorteados em outro modo. Os subtotais de uma dificuldade com variações reúnem suas linhas efetivas uma única vez. Calcular as médias e a precisão do subtotal a partir dos dados que o compõem. [Dificuldades e exemplos de cada operação](geracao-de-operacoes.md)

## 4. Domínio por operação e tabuada

O jogador abre uma operação, escolhe uma tabuada de **1 a 9** e vê as nove contas daquela família. No cabeçalho da operação, mostrar o percentual de fatos dominados. No da tabuada, mostrar quantos dos nove estão dominados. Em cada conta, exibir a expressão com o resultado, o estado e, quando houver histórico, a precisão e as contagens. Permitir abrir e recolher os detalhes por toque ou teclado.

### Quais contas formam cada tabuada

Na tabela, tanto `n` (a tabuada aberta) quanto `k` (a posição na tabuada) variam de 1 a 9.

| Operação | Fato da tabuada de n | Exemplo na tabuada do 4 | Identidade do fato |
| --- | --- | --- | --- |
| Adição | `n + k` | `4 + 3 = 7` | As duas ordens das parcelas consultam o mesmo par. |
| Subtração | `(n + k) − n = k` | `7 − 4 = 3` | A chave contém o subtraendo e a diferença, nessa ordem. |
| Multiplicação | `n × k` | `4 × 3 = 12` | As duas ordens dos fatores consultam o mesmo par. |
| Divisão | `(n × k) ÷ n = k` | `12 ÷ 4 = 3` | A chave contém o divisor e o quociente, nessa ordem. |

Uma tentativa atualiza o fato uma vez. Em multiplicação, **7 × 8** e **8 × 7** apontam para o mesmo registro, visível nas tabuadas do 7 e do 8. Em **7 × 7**, há uma única atualização. Aplicar a mesma convenção às parcelas da adição.

### Quando uma conta está dominada

| Estado | Regra | Apresentação |
| --- | --- | --- |
| Não estudada | Nenhuma tentativa registrada para o fato. | Exibir o estado e deixar a precisão sem valor. |
| Revisar | Há tentativas e a precisão é inferior a 80%. | Exibir o percentual e os acertos sobre o total. |
| Dominada | Há pelo menos uma tentativa e a precisão é maior ou igual a 80%. | Exibir o percentual e os acertos sobre o total. |

Recalcular o estado após incorporar cada partida. **4 acertos em 5 tentativas** atingem o limiar. **2 em 3** dão 66,7% e indicam revisão. O histórico também pode fazer um fato voltar à revisão. Usar texto junto à cor.

A barra da operação mede **cobertura**: fatos distintos dominados divididos pelo total de fatos distintos do mapa. São **45** na adição e na multiplicação, pois os pares invertidos compartilham registro, e **81** na subtração e na divisão. Uma única ocorrência correta de `7 × 8` dá 100% de precisão àquele par, **1 de 9** em cada uma das duas tabuadas e **1 de 45** no domínio da multiplicação. Na ausência de treino, a cobertura é 0% porque o conjunto de fatos possíveis já é conhecido.

### Mapa de calor

Ao lado da lista, uma grade 9 × 9 resume a operação inteira. Cada linha é uma tabuada e cada coluna, uma posição `k`. A célula mostra o estado do fato com cor e símbolo: `·` não estudada, `!` revisar, `✓` dominada. Tocar no número de uma linha abre a tabuada correspondente, e a linha aberta fica destacada na grade. Na adição e na multiplicação, as células simétricas mostram o mesmo fato.

O modo [Foco](geracao-de-operacoes.md#modo-foco) usa esse mesmo mapa para escolher as contas da partida.

### Trocas mais comuns

Uma **troca** é um número errado digitado numa conta da tabuada, como `54` em `7 × 8`. As trocas vêm dos números errados guardados em cada questão ([Partida](partida.md#digitação-e-conferência)), das partidas concluídas dos três modos, e só das contas que pertencem ao mapa. Por isso, elas valem para as mesmas contas que o Foco usa.

- **Cartão Trocas mais comuns.** Na coluna da esquerda, abaixo do mapa de calor, mostra até seis trocas da operação aberta, da mais repetida para a menos. Cada linha tem a conta com o resultado, o número digitado riscado e quantas vezes ele foi digitado, como `7 × 8 = 56 · digitou 54 · 3×`. Sem trocas, o cartão explica que as respostas erradas das próximas partidas vão aparecer ali.
- **Detalhe de cada conta.** Ao abrir uma conta na lista da tabuada, a linha **Trocas** mostra os números digitados nela, do mais repetido para o menos, como `Trocas: 54 (3×), 58`.
- **Fatos invertidos.** Em adição e multiplicação, `7 × 8` e `8 × 7` somam as trocas no mesmo registro, como acontece com a precisão.
- **Partidas antigas.** As partidas de antes da versão 3.13 não guardavam os números errados, então não entram nas trocas. Elas continuam contando para a precisão.

### Desempenho dos números de 1 a 9

Além do mapa fixo, calcular a precisão dos números usando **todas as tentativas da operação**, inclusive as questões com mais algarismos. Em adição e multiplicação, atribuir a tentativa a cada operando inteiro entre 1 e 9, uma vez por valor distinto. Em subtração, usar o subtraendo. Em divisão, usar o divisor. Para destacar os números de melhor e pior precisão de cada operação, exigir ao menos cinco tentativas por número. Exibir todos os empatados e informar quando a amostra ainda for insuficiente.

| Questão do jogo | Efeito no histórico |
| --- | --- |
| `12 + 3` e `3 + 3` | Cada questão contribui uma vez para o número 3. A segunda também pertence ao mapa da adição. |
| `3 − 8 = −5` | Conta para subtração, sua dificuldade e o número 8. O mapa básico contém diferenças de 1 a 9. |
| `25 ÷ 8 = 3,125` | Conta para Divisão Especial e para o divisor 8. O mapa básico contém quocientes inteiros de 1 a 9. |
| `48 × 32` | Conta para multiplicação, sua dificuldade, tempos e pontos. Ambos os fatores estão fora da faixa do mapa e do painel por número. |

Os totais da operação vêm das tentativas originais. Somar os totais por número duplicaria uma tentativa que envolvesse dois números distintos da faixa.

## 5. Frequência de estudo

Exibir um calendário móvel de aproximadamente um ano, em semanas de domingo a sábado. Começar na semana que contém o dia de 364 dias atrás e terminar na semana atual. Abrir na parte mais recente. Ao selecionar um dia passado ou o dia atual, mostrar a data e se houve treino. Usar uma marca por dia, mesmo quando o jogador concluir várias partidas. Os espaços de dias futuros apenas completam a grade.

- **Dia treinado.** Registrar a data civil local em que a partida terminou. Se ela começou antes da meia-noite e terminou depois, vale o dia da conclusão.
- **Dias treinados.** Contar as datas distintas de todo o histórico, inclusive as anteriores à janela visível.
- **Sequência atual.** Se há treino hoje, contar para trás a partir de hoje. Se o último treino foi ontem, a sequência continua válida enquanto o dia de hoje está em curso. Se o último treino foi antes de ontem, mostrar zero.
- **Maior sequência.** Maior quantidade de datas consecutivas em todo o histórico. Uma lacuna encerra a sequência atual daquele período e preserva o recorde.

As datas devem continuar corretas após reabrir o jogo. Se um registro antigo carecer de data, preservar seus demais dados e deixar essa partida fora do calendário. Aplicar o mesmo princípio a tempos ou variações ausentes: aproveitar os campos conhecidos e identificar como **Sem informação** o que não puder ser recuperado. No caso de dados antigos, calcular cada taxa ou média apenas com registros que tenham os campos necessários para aquele cálculo.

## Dados e backup

No fim da tela, abaixo do conteúdo de cada uma das quatro abas, o quadro **Dados e backup** tem os botões **Exportar backup** e **Importar backup**. Ele fica logo acima de **Reiniciar as Estatísticas**, para o jogador poder guardar o histórico antes de apagá-lo. Ao importar, os números da tela se atualizam na hora. [Armazenamento](armazenamento.md#backup)

## Reiniciar as estatísticas

A ação **Reiniciar as Estatísticas** pede três confirmações sucessivas. Cancelar em qualquer etapa preserva o histórico inteiro. Após a terceira confirmação, limpar em conjunto os resultados usados pelo painel, os recordes, os fantasmas, uma partida em andamento, o domínio e as datas de treino. As preferências de tema, fonte, idioma e a informação de primeira abertura continuam disponíveis.

## Critérios de aceitação

- [ ] Concluir duas partidas de 10 questões na mesma dificuldade, com 0 e 5 erros. O detalhe deve mostrar 20 resolvidas, 25 tentativas e 80% de precisão. Se as partidas duraram 50 s e 70 s, a média é 60 s e o melhor tempo é 50 s. Se os tempos das 20 questões também somam 120 s, a média por questão é 6 s.
- [ ] Concluir uma divisão em Intermediário e outra em Intermediário 2. O subtotal contém duas partidas e cada variação contém uma. Repetir com Especialista e Especialista 2. Uma partida Especial acrescenta uma partida apenas ao Especial.
- [ ] Registrar um acerto de primeira em `7 × 8` e um acerto após um erro em `8 × 7`. Ambas as vistas exibem o mesmo fato em revisão, com 2/3. Registrar também `7 × 7` e confirmar uma tentativa para o par. Verificar a classificação de um fato com 4/5 e a distinção entre precisão e cobertura.
- [ ] Conferir as quatro linhas da tabela de exemplos por número. Uma conta válida fora do mapa atualiza a operação e sua dificuldade. Um número só participa do destaque de desempenho a partir da quinta tentativa.
- [ ] Concluir duas partidas no domingo e uma na segunda. Na terça, antes de treinar, esperar 2 dias treinados, sequência atual 2 e máxima 2. Na quarta, ainda sem novo treino, esperar 2, 0 e 2. Reabrir o painel deve produzir os mesmos valores para a mesma data.
- [ ] Concluir uma partida no Corrente com `7 + 5` e outra no Foco com `8 × 7`. As duas aumentam as partidas gerais e os cartões **Modos novos**, sem alterar os cartões por operação. No mapa, `7 + 5` atualiza o fato 5 + 7 da adição e `8 × 7` atualiza o fato 7 × 8 da multiplicação.
- [ ] No mapa de calor da multiplicação, dominar `7 × 8` e conferir o `✓` nas células (7, 8) e (8, 7). Tocar na linha 8 e conferir a tabuada do 8 aberta.
- [ ] Errar `7 × 8` digitando `54` em duas partidas e `58` em uma. No painel da tabuada da multiplicação, **Trocas mais comuns** mostra `7 × 8 = 56 · digitou 54 · 2×` antes de `digitou 58 · 1×`, e o detalhe de `7 × 8` mostra `Trocas: 54 (2×), 58`. Uma troca em `48 × 32` não aparece, porque a conta está fora do mapa.
- [ ] Rolar até o fim em cada uma das quatro abas: **Dados e backup** aparece acima de **Reiniciar as Estatísticas**. Exportar, reiniciar e importar o texto copiado: os números voltam na hora, sem sair da tela.
- [ ] Cancelar na terceira confirmação e conferir os dados ao reabrir o jogo sem internet. Depois, confirmar as três etapas e verificar os cinco painéis no estado inicial, com as preferências preservadas.

[Voltar ao mapa dos módulos](../../README.md)
