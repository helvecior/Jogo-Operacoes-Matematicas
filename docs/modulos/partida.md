# Partida

Uma partida reúne questões de uma operação, uma dificuldade e uma quantidade definidas pelo jogador. Uma questão termina quando o jogador informa o valor correto.

## Preparação

1. O jogador escolhe o modo de jogo. No **Clássico**, escolhe adição, subtração, multiplicação ou divisão, seleciona a dificuldade e, quando houver, a variação. Escolhe 10, 20 ou 30 questões.
2. O menu apresenta uma pré-visualização da escolha. O botão **Iniciar jogo** abre a primeira questão. [Seletores e pré-visualização](interface.md#menu-principal)
3. A partida registra a configuração efetiva e inicia a medição do tempo quando exibe a operação.

### Modos de jogo

| Modo | O jogador escolhe | Como as questões são formadas |
| --- | --- | --- |
| Clássico | Operação, dificuldade, variação e quantidade | Pelas tabelas de [Geração de operações](geracao-de-operacoes.md). |
| Corrente | Ritmo (Iniciante a Master) e quantidade | Operações misturadas. O resultado de cada questão vira o primeiro número da próxima. [Modo Corrente](geracao-de-operacoes.md#modo-corrente) |
| Foco | Operação e quantidade | Fatos da tabuada que o jogador mais erra ou nunca treinou. [Modo Foco](geracao-de-operacoes.md#modo-foco) |

As regras de digitação, tentativas, tempo e encerramento valem para os três modos. No Corrente, uma fita acima da questão mostra os resultados já encadeados.

## Digitação e conferência

| O que o jogador faz | O que a partida faz |
| --- | --- |
| Começa a digitar | Mantém a questão e o cronômetro ativos. Uma entrada parcial, como o sinal de menos isolado, pode ser completada. |
| Completa a resposta correta | Reconhece o valor automaticamente, encerra o cronômetro, registra um acerto e calcula os pontos. Após o sinal de acerto, avança uma única vez. |
| Completa um número errado do tamanho da resposta | Confere sozinho, sem **Conferir resposta**: registra uma tentativa incorreta, sinaliza o erro, limpa o campo e mantém a questão. O tamanho conta os algarismos e a vírgula da resposta certa, sem zeros à direita e sem o sinal de menos. Em 1 − 8 = −7, digitar `4` já conta. Só os algarismos certos sem o sinal (`7`, quando a resposta é `−7`) esperam no campo, porque o jogador ainda pode pôr o sinal; o **Conferir** com eles conta um erro. Um número maior que a resposta é conferido quando chega a esse tamanho. |
| Aciona **Conferir resposta** com um número incorreto | Faz o mesmo, também com um número menor que a resposta. O tempo continua correndo desde a apresentação original. |
| Apaga um número antes de completar o tamanho da resposta | Não registra nada. Parece um erro de dedo, e para chutar o jogador teria de completar o número. |
| Digita de novo um número errado que já tentou na questão | Sinaliza o erro outra vez, mas não conta outra tentativa. Cada número errado conta uma vez por questão. |
| Tenta novamente | Aceita novas tentativas quantas vezes forem necessárias. Abaixo do campo, a frase diz qual número não é a resposta, como **54 não é a resposta**, ou **Você já tentou 54**. |
| Acerta a última questão | Fecha a partida, registra o resultado e abre o resumo. |

**Teclado na tela.** Em telas de toque, a partida mostra um teclado numérico próprio, com as teclas `−` (troca o sinal), vírgula, apagar e **Conferir resposta**. Assim, o jogador digita negativos e decimais mesmo quando o teclado do sistema não oferece essas teclas. A preferência fica em [Configurações](configuracoes.md). O estilo do botão **Conferir resposta** está em [Arte](../arte/README.md#botão-conferir-resposta).

**Teclado físico.** No computador, **Enter** confere, a barra de **Espaço** pausa e retoma, e o **Escape** fecha a janela aberta. Sem janela aberta, o **Escape** volta ao menu inicial de qualquer tela; na partida, ele faz o mesmo que a casinha do topo: pausa os relógios e deixa a partida no cartão **Partida em andamento**, para **Continuar** depois. Os números digitados entram no campo de resposta mesmo com o foco em outro lugar da tela.

**Exemplo de digitação.** Em 24 ÷ 2, digitar `1` deixa o campo em edição. Ao completar `12`, o jogo avança. Se o jogador confirmar `1` antes de completá-lo, a partida registra um erro. Em 7 × 8, digitar `54` ou `64` registra um erro na hora, sem Enter; digitar `6` e apagar não registra. Em 3 − 8, o jogador pode digitar `-5` também no celular; `5` sozinho fica no campo, esperando o sinal, mas `4` conta um erro na hora, como `−4`. Em 15 ÷ 2, `7,` espera e `7,4` registra um erro.

**Números errados guardados.** Cada questão guarda os números errados, na ordem em que foram digitados. Eles aparecem no resumo e alimentam as [trocas mais comuns](estatisticas.md#trocas-mais-comuns) e o [Foco](geracao-de-operacoes.md#modo-foco).

O que o topo da partida mostra está em [Interface](interface.md#durante-a-partida). A [arte gráfica](../arte/README.md#sinais-durante-a-partida) define os sinais de acerto e erro. A [pontuação](pontuacao.md) usa o tempo total da questão, incluindo tentativas anteriores.

## Fantasma do recorde

Cada configuração tem um fantasma: o melhor tempo já registrado para aquele modo, operação, dificuldade efetiva e quantidade de questões. O jogo guarda o tempo acumulado até cada acerto dessa partida.

**Opcional, desligado por padrão.** Correr contra o próprio recorde pode distrair e deixar a sensação de ter perdido. Por isso, o fantasma só aparece quando o jogador o liga, pelo interruptor da linha do fantasma no menu principal, acima de **Iniciar jogo**, ou em **Configurações → Fantasma**. A escolha vale para todas as configurações e fica guardada. Ligado ou desligado, o jogo continua registrando os recordes e o tempo de cada acerto, de modo que nada se perde ao ligar depois.

Com o fantasma **ligado**:

- Durante a partida, uma barra mostra o progresso do jogador e um marcador tracejado mostra quantas questões o fantasma já tinha resolvido no mesmo tempo. Ao lado da barra, o texto **Fantasma 3/10** diz o mesmo em números. O jogo não mostra quantos segundos o jogador está à frente ou atrás do fantasma.
- **Cor da disputa.** O marcador do fantasma e o texto **Fantasma 3/10** mudam de cor conforme a disputa: a cor depende da distância em segundos e muda aos poucos, em degradê. No empate exato, como no começo, ficam na cor neutra de sempre. Quanto mais o jogador fica para trás, mais **vermelhos** ficam; quanto mais passa à frente, mais **verdes**; com 3 s de distância ou mais, a cor fica cheia. A distância é medida assim: no último acerto, quanto antes (ou depois) do fantasma o jogador chegou ao mesmo número de questões; enquanto ele pensa, essa vantagem diminui com o relógio e, depois que o fantasma termina a mesma questão, vira atraso e cresce a cada instante. [Arte](../arte/README.md#sinais-durante-a-partida)
- Ao concluir, o resumo já abre com a comparação: diz se o fantasma foi superado e por quanto. O botão da comparação aparece pressionado e pode escondê-la.

Com o fantasma **desligado**:

- A barra de progresso mostra só o jogador, sem o marcador do fantasma.
- O resumo não mostra a comparação. No lugar, há um botão com o desenho do fantasma, **Comparar com o fantasma**. Tocar nele mostra a mesma mensagem da comparação da partida atual com a melhor; tocar de novo a esconde. [Interface](interface.md#tela-de-resultados)

Nos dois casos:

- Só um tempo menor substitui o fantasma.
- Na primeira partida de uma configuração, não há fantasma. O tempo dela vira o primeiro, e a comparação mostra o fantasma nascendo. [Interface](interface.md#tela-de-resultados)
- O Foco não tem fantasma, porque as contas mudam a cada partida. Por isso, no Foco o resumo não tem o botão de comparação. No lugar, ele avisa que as contas da partida atualizaram o mapa da tabuada, com o fantasma ligado ou desligado.

## Sequência de primeira

Um indicador mostra quantos acertos seguidos saíram sem nenhum erro, a partir de três. Ele é apenas visual e não altera a [pontuação](pontuacao.md).

## Pausa e retomada

O botão de pausa do topo não sai da partida: ele só congela o tempo da questão e o da partida, e a tela continua no jogo.

| O que o jogador faz | O que a partida faz |
| --- | --- |
| Toca em ⏸ ou, no computador, aperta **Espaço** | Congela os dois relógios. A conta, o campo de resposta e o teclado na tela ficam transparentes, e um aviso escuro acima da conta diz **Pausado · digite ou aperte Espaço para continuar** (no celular, **Pausado · toque para continuar**). O botão vira ▶. |
| Digita um número, clica ou toca no campo de resposta, aperta **Espaço** ou toca em ▶ | Retoma os relógios de onde pararam. A transparência se desfaz em 0,25 s, sem nenhum outro movimento, e o número digitado já entra no campo. |

O **Espaço** funciona com o foco em qualquer lugar da tela, inclusive depois de clicar no fundo, fora do campo; só não age sobre outros botões e campos.

Os relógios também param sozinhos quando uma janela se abre (como a ajuda) e quando a aba ou o aplicativo fica oculto, e voltam quando eles se fecham.

**Sair da partida.** Os atalhos **Início** e a casinha do topo, o **Escape** no computador ou qualquer outra seção pausam os relógios e levam ao menu. O menu principal passa a mostrar o cartão **Partida em andamento**, com **Continuar** e **Descartar**. Nas Configurações, o botão **Voltar à partida** também retoma a partida, sem passar pelo menu. A partida em andamento fica salva no aparelho e pode ser retomada mesmo depois de fechar e reabrir o jogo. Iniciar outra partida ou tocar em **Descartar** apaga a anterior, que não entra nas estatísticas.

## Encerramento

O resultado apresenta os pontos totais, o tempo de cada questão, a precisão da partida e de cada questão e os números errados de cada questão. A precisão é `questões ÷ tentativas`: 10 questões com 12 tentativas dão 83,3%. Numa questão, 1 erro dá 50% e 2 erros dão 33,3%. O jogo não mostra mais a quantidade de erros. [Interface](interface.md#tela-de-resultados) **Repetir partida** gera uma nova sequência com o mesmo modo, operação, dificuldade, variação e quantidade. **Escolher outra partida** permite mudar a configuração. **Voltar ao menu** retorna ao menu principal. **Compartilhar resultado** usa o compartilhamento do sistema ou copia um resumo com a configuração, os pontos e o tempo.

## Como verificar

- [ ] Iniciar partidas de 10, 20 e 30 questões. Em cada uma, exibir o resultado logo após o último acerto.
- [ ] Informar duas respostas incorretas para uma questão e depois acertar. O resumo deve mostrar a precisão de 33,3% na questão, os dois números riscados embaixo da conta e o tempo desde sua primeira exibição.
- [ ] Em 1 − 8, digitar `4` sem o sinal: o erro conta na hora. Digitar `7` sem o sinal: o número fica no campo, e tocar em `−` no teclado do jogo completa o acerto.
- [ ] Em 7 × 8, digitar `54` sem apertar Enter. O erro deve contar na hora, o campo deve ficar vazio e a frase deve dizer **54 não é a resposta**. Digitar `54` de novo: a frase diz **Você já tentou 54** e o resumo mostra 50% nessa questão. Digitar `6`, apagar e depois acertar: a precisão continua 50%.
- [ ] Digitar a resposta certa com o teclado físico e com os controles por toque. A última tecla basta para avançar. Um toque adicional em conferir durante a transição conserva o total de um acerto.
- [ ] Com o fantasma ligado, jogar duas vezes a mesma configuração, a segunda mais rápida. Na segunda, o marcador do fantasma deve avançar sozinho e o resumo deve informar a vitória. Jogar uma terceira vez mais devagar e conferir que o fantasma continua o da segunda.
- [ ] Com o fantasma ligado, acertar algumas questões e conferir que, ao lado da barra de progresso, aparece só **Fantasma 3/10** (o progresso do fantasma), sem segundos à frente ou atrás.
- [ ] Com o fantasma ligado, jogar uma configuração que já tem recorde, primeiro devagar: o marcador e o texto **Fantasma n/10** vão ficando vermelhos aos poucos, e 3 s atrás já estão vermelho cheio. Acertar depressa até passar o fantasma: os dois vão ficando verdes. O teste automático `tests/telas-fixas.js` confere as cores cheias e o empate, e `tests/ajustes-3-14-1.js` confere o degradê (1 s, 2 s e 3,5 s atrás), nos dois temas, com e sem alto contraste.
- [ ] Num aparelho novo, conferir que o fantasma começa desligado. Jogar duas vezes a mesma configuração: na partida não deve haver marcador do fantasma, e o resumo deve abrir sem a comparação. Tocar em **Comparar com o fantasma** e conferir a mensagem; tocar de novo e conferir que ela some. Ligar o fantasma e conferir que o recorde das partidas jogadas com ele desligado aparece no menu.
- [ ] No computador, apertar **Escape** durante a partida. O jogo deve voltar ao menu inicial com o cartão **Partida em andamento**, e **Continuar** deve voltar à mesma questão, com o tempo parado durante a saída. Apertar **Escape** no resumo, nas estatísticas e nas configurações e conferir que todos voltam ao menu inicial. Com a ajuda aberta, o **Escape** só fecha a ajuda.
- [ ] Sair de uma partida no meio, fechar e reabrir o jogo. **Continuar** deve voltar à mesma questão, com os erros e o tempo acumulados.
- [ ] No celular, resolver `3 − 8` pelo teclado na tela, tocando `5` e depois `−`.
- [ ] No computador, apertar **Espaço** no meio de uma questão. O tempo deve parar, a conta deve ficar transparente e o aviso **Pausado** deve aparecer acima dela. Digitar um número e conferir que a partida volta com o número no campo. Clicar no fundo, fora do campo, e conferir que **Espaço** ainda pausa e retoma. No celular, tocar em ⏸ e depois no campo.
- [ ] Repetir uma partida de divisão em Intermediário 2 e verificar a mesma configuração. Escolher outra e verificar que é possível mudar operação, dificuldade e quantidade. Acionar **Voltar ao menu** e verificar o retorno ao menu.

[Voltar ao mapa dos módulos](../../README.md)
