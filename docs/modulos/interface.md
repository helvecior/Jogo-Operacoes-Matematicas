# Interface e navegação

O menu prepara a partida, a tela de jogo recebe as respostas e o resumo permite repetir ou reconfigurar o treino. Os mesmos percursos devem funcionar por toque em telas pequenas.

## Primeiro acesso e ajuda

Na versão de desenvolvedor para todos os aparelhos, o primeiro acesso apresenta a explicação antes do menu. A caixa ocupa aproximadamente 80% da tela e descreve categorias e modos. O botão de fechar, **Entendi**, o toque fora da caixa ou a tecla **Escape** encerram a apresentação. O jogo registra a leitura ao fechar e só então anima a entrada no menu principal. Se a pessoa sair antes de fechar, a apresentação continua pendente.

Nas aberturas seguintes, a transição conduz diretamente ao menu principal. **Como funciona o jogo?** reabre a ajuda sob demanda. Fechar essa ajuda retorna à tela em uso.

### Percursos com animação

| Origem e ação | Destino | Comportamento |
| --- | --- | --- |
| Abrir o jogo após a apresentação inicial | Menu principal | Entrada com a camada de símbolos. |
| Iniciar ou continuar pelo menu principal | Partida | Saída do menu. O cronômetro começa quando a questão fica disponível para responder. |
| Sair da partida pelo atalho Início | Menu principal | O cronômetro pausa antes da saída. A partida continua disponível para retomada. |
| Confirmar o último acerto | Menu de fim da partida | O jogo salva o resultado e mostra o feedback do acerto antes da entrada no resumo. |
| Repetir pelo menu de fim da partida | Nova partida | Saída do resumo antes da primeira questão. |
| Escolher outra partida ou voltar ao menu a partir do resumo | Menu principal | Uma passagem cobre os dois menus. |
| Navegar entre um desses menus e Configurações ou Estatísticas | Tela escolhida | Uma passagem ao sair do menu ou voltar a ele. |
| Responder e avançar para outra questão, mudar uma escolha no mesmo menu ou fechar a ajuda manual | Mesma tela | Segue o fluxo habitual, sem a camada de navegação. |

A tela de destino entra quando a camada está opaca. Durante a passagem, os controles aguardam a revelação para aceitar outro comando. A preferência de movimento reduzido do sistema torna a navegação imediata. Os temas, as séries de ilustrações e a sequência visual estão em [Arte gráfica](../arte/README.md#ilustrações-dos-menus).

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
- [ ] Comparar a primeira abertura com uma reabertura. A ajuda inicial deve preceder a animação e a ajuda manual deve retornar ao ponto de origem.
- [ ] Concluir uma partida, repetir e retornar ao início. Verificar uma passagem em cada troca de menu e nenhuma passagem entre as questões. Repetir o percurso com movimento reduzido.
- [ ] Na divisão, contar seis modos principais. Abrir Intermediário, escolher Intermediário 2 e observar a prévia de três algarismos no dividendo e um no divisor. Em Especialista 2, observar quatro e dois.
- [ ] No celular, tocar uma vez em cada escolha. A lista fecha e permanece fechada ao retirar o dedo. Testar também as demais listas de opções do jogo.
- [ ] Alternar de Especialista 2 da divisão para multiplicação e iniciar. Conferir que a operação, a amostra e as regras correspondem à nova configuração.
- [ ] Conferir a posição dos controles em tela ampla. Em largura de iPhone, percorrer menu, partida, resultados, configurações, estatísticas e ajuda sem cortes ou perda de controles.

[Voltar ao mapa dos módulos](../../README.md)
