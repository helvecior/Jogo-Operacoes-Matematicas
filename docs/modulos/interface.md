# Interface e navegação

O menu prepara a partida, a tela de jogo recebe as respostas e o resumo permite repetir ou reconfigurar o treino. Os mesmos percursos devem funcionar por toque em telas pequenas.

## Primeiro acesso e ajuda

Ao abrir o aplicativo, haverá uma transição que vai transparecendo aos poucos, nessa animação, terão símbolos matemáticos diversos em movimento, crescendo em direção à tela.

No primeiro acesso, exiba uma caixa de apresentação com aproximadamente 80% da tela e uma explicação sobre categorias e modos. O jogador pode fechá-la pelo botão próprio ou tocando fora da caixa. Nas aberturas seguintes, o menu aparece diretamente após a transição. O atalho **Como funciona o jogo?** reabre a apresentação com as orientações em lista.

## Menu principal

| Área | Conteúdo e ação |
| --- | --- |
| Canto superior esquerdo | **Início**, com os símbolos das quatro operações e a palavra estilizada com símbolos matemáticos. Retorna ao menu a partir das demais seções. |
| Canto superior direito | Atalhos de tema, configurações, estatísticas, idioma e **Como funciona o jogo?** |
| Centro | Operação, dificuldade e eventual variação, pré-visualização, quantidade de questões e botão **Iniciar jogo**. |
| Canto inferior direito | Marca d’água com **Helvecio Resende Chaves** a versão do programa. |

### Dificuldades e variações

O seletor principal oferece **Iniciante, Intermediário, Avançado, Especialista, Master e Especial**. Na divisão, o jogador encontra as duas variações adicionais dentro de seus modos principais.

| Escolha principal na divisão | Opções dentro do modo | Exemplo da mudança |
| --- | --- | --- |
| Intermediário | Intermediário · Intermediário 2 | 24 ÷ 6 → 144 ÷ 8 |
| Especialista | Especialista · Especialista 2 | 144 ÷ 12 → 1 248 ÷ 24 |
| Iniciante, Avançado, Master e Especial | A escolha principal já determina as regras | A pré-visualização acompanha o modo selecionado |

Ao tocar em uma opção, a lista correspondente fecha imediatamente e a escolha fica visível. Para os dois modos com variação, apresente o controle de variação dentro do modo selecionado. A lista principal continua fechada. Se o jogador mudar para uma operação ou um modo que não admite aquela variação, a pré-visualização e o início da partida passam a usar a escolha válida. [Tabelas de geração](geracao-de-operacoes.md)

**No protótipo.** As oito opções de divisão aparecem no mesmo seletor. A organização acima descreve a mudança para seis modos principais com variações internas.

### Pré-visualização

Mostre a operação com incógnitas sobre um fundo contrastante com o tema. Cada grupo de incógnitas representa os algarismos de um operando. Destaque visualmente, pelo tamanho, a diferença entre os grupos. Ao mudar uma opção, a amostra se atualiza antes do início do jogo. Por exemplo, em divisão, a passagem de Intermediário para Intermediário 2 troca `?? ÷ ?` por `??? ÷ ?`.

## Durante a partida

Posicione os contadores de operações e acertos no topo à esquerda. O campo de resposta precisa permitir algarismos, sinal de menos e entrada decimal no dispositivo utilizado. Após um acerto, a transição para a próxima operação é rápida. O comportamento de digitação e tentativas está em [Partida](partida.md). A cor, o som e a duração do sinal de erro estão em [Arte gráfica](../arte/README.md#sinais-durante-a-partida).

## Tela de resultados

Apresente o valor dos pontos abaixo do texto **Pontuação total:**. O quadro de resultados exibe o tempo individual de cada questão e a quantidade de erros. Na disposição em duas colunas, **Repetir partida** fica à esquerda, **Escolher outra partida** abaixo da repetição e **Voltar ao menu** abaixo do quadro de resultados, à direita. Em telas estreitas, distribua os controles verticalmente para que todos possam ser lidos e tocados.

## Como verificar

- [ ] Na primeira abertura, fechar a introdução pelo botão. Reabri-la pelo atalho, tocar fora e verificar o fechamento. Reiniciar e confirmar que a apresentação automática já foi concluída.
- [ ] Na divisão, contar seis modos principais. Abrir Intermediário, escolher Intermediário 2 e observar a prévia de três algarismos no dividendo e um no divisor. Em Especialista 2, observar quatro e dois.
- [ ] No celular, tocar uma vez em cada escolha. A lista fecha e permanece fechada ao retirar o dedo. Testar também as demais listas de opções do jogo.
- [ ] Alternar de Especialista 2 da divisão para multiplicação e iniciar. Conferir que a operação, a amostra e as regras correspondem à nova configuração.
- [ ] Conferir a posição dos controles em tela ampla. Em largura de iPhone, percorrer menu, partida, resultados, configurações, estatísticas e ajuda sem cortes ou perda de controles.

[Voltar ao mapa dos módulos](../../README.md)
