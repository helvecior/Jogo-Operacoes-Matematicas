# Como descrever uma tarefa para a IA

Comece pelo comportamento que uma pessoa deve observar no jogo. Indique o módulo que define a regra e forneça um caso concreto para conferir o resultado. Uma mudança na seleção de dificuldade, por exemplo, pode exigir verificar tanto a interface quanto a geração da questão.

## Modelo de pedido

```text
Objetivo
[Descreva uma mudança observável pelo jogador.]

Leia
[Indique o módulo e a seção que definem a regra. Inclua outro módulo se a mudança atravessar os dois.]

Exemplo
[Informe o estado inicial, a ação e o resultado esperado. Acrescente um caso de limite quando fizer diferença.]

Entrega e verificação
[Especifique o que deve ser entregue e como conferir que o comportamento funciona.]

Decisão em aberto
[Se o pedido depender de uma decisão pendente, escreva a pergunta que precisa ser resolvida.]
```

## Exemplo preenchido · resultados negativos no celular

> **Objetivo**  
> Permitir que o jogador resolva uma subtração cujo segundo operando seja maior que o primeiro.
>
> **Leia**  
> [Adição e subtração](modulos/geracao-de-operacoes.md#adição-e-subtração) e [Digitação e conferência](modulos/partida.md#digitação-e-conferência).
>
> **Exemplo**  
> Com 3 − 8 na tela, tocar em `−` mantém a questão em edição e o contador de erros em zero. Completar `−5` registra um único acerto e avança. Com 8 − 3 na tela, digitar `5` continua funcionando.
>
> **Entrega e verificação**  
> Atualize o jogo (`game_versions/Operacoes-Pro.html`). Confira os dois exemplos com o teclado físico e com os controles por toque. Informe os casos verificados e o resultado observado.

Ao revisar uma regra, atualize o exemplo e o critério de aceitação no módulo responsável. Uma decisão em aberto pode ser citada com um link para esse módulo até que o projeto escolha a redação definitiva.

[Voltar ao mapa dos módulos](../README.md)
