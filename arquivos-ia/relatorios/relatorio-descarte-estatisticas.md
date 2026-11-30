# Relatório de descartes e adaptações do TabuadaPro

**Projeto:** Jogo de Treinamento Matemático  
**Módulo:** Estatísticas  
**Consulta:** 29 de novembro de 2026

A consulta partiu de **Ver Meu Progresso & Conquistas**, na página inicial do TabuadaPro. Foram abertos os detalhes das quatro operações e uma tabuada de cada uma. A implementação pública do painel permitiu verificar os cálculos de domínio, os critérios para comparar tabuadas e a regra da sequência de dias. [TabuadaPro](https://tabuadapro.com.br/) · [Código público consultado, versão indicada pelo site](https://tabuadapro.com.br/script.js?v=4.6.0)

## O que ficou fora do módulo

| Recurso da referência | O que foi descartado | Motivo |
| --- | --- | --- |
| Conquistas | Catálogo, medalhas, prévia, contagem de desbloqueios e requisitos de cada conquista. | O escopo pedido é acompanhar o treino. O domínio de uma conta é um indicador que pode subir ou cair. |
| Modo Progressivo e seus recordes | Resumo, evolução de nível, desafios de 1 e 3 minutos, Sobrevivência, vidas, sequências de acertos e recordes dessas modalidades. | As partidas do projeto terminam após resolver a quantidade escolhida. A dificuldade Especial tem regras próprias e não corresponde ao Progressivo. |
| Regra de três | Resumo, detalhes de proporção direta e inversa, níveis e estatísticas dessa categoria. | O gerador do projeto oferece quatro operações aritméticas. |
| Nível de perfil e combos | Nível atual do jogador, multiplicadores de sequência e recorde de combo. | O projeto já define os pontos por acerto e o bônus por velocidade. A sequência de **dias de estudo** permanece no calendário. |
| Tabuada Focada e formatos de resposta do site | Entrada de treino exclusivo de uma tabuada, alternativas e fatores ocultos como modalidades ou dimensões do histórico. | As configurações do jogo são operação, dificuldade, variação quando aplicável e quantidade. Abrir uma tabuada no painel serve para consultar contas. |
| Dificuldades e cronômetros do site | Rótulos Fácil, Normal e Difícil, suas faixas de números, limites de tempo e fórmulas próprias de bônus. | O gerador e o módulo de pontuação do projeto já definem esses comportamentos. O tempo medido para as estatísticas continua incluindo tentativas incorretas. |
| Bloco autônomo de recordes pessoais | Um painel extra repetindo tempos, pontos e comparações já exibidos. | Melhor tempo e pontuação ficam nos cartões e no detalhe por dificuldade. Os destaques dos números ficam no domínio. |
| Ações de limpeza do site | Dois comandos separados de limpeza e seu efeito sobre o perfil. | O arquivo enviado já define uma única ação para reiniciar estatísticas, com três confirmações. |
| Outros recursos de treino | Gráfico de velocidade do resumo da sessão e priorização de perguntas para treinos futuros. | O pedido trata do histórico. A consulta de domínio oferece dados para revisão sem modificar o gerador nem o resumo da partida. |

## Como as cinco áreas foram aproveitadas

| Área solicitada | Regra verificada na referência | Decisão para o nosso jogo |
| --- | --- | --- |
| Estatísticas gerais | O painel reúne volume de respostas e partidas, pontos, precisão e duração média. A precisão usa respostas corretas sobre o total respondido. | Cada conferência válida é uma tentativa. O painel distingue tentativas de questões resolvidas, pois o jogador pode errar várias vezes antes de acertar. O histórico consolida partidas concluídas. |
| Categoria | Cada cartão mostra a precisão, o total de respostas, o recorde de pontos e o melhor tempo. O recorde é o maior placar final. O melhor tempo exige uma sessão que chegou à quantidade prevista de respostas. | O melhor tempo exige que o jogador resolva todas as questões. Uma nova tentativa não elimina a partida da disputa. Identificamos a quantidade de questões junto ao tempo e ao recorde de pontos. |
| Operação e dificuldade | O quadro comum observado resume cada operação. No painel consultado, os detalhes por dificuldade aparecem associados a recursos específicos, como os recordes progressivos e a regra de três. | O detalhe clássico por operação e dificuldade é uma adaptação solicitada. Contém os seis modos do projeto e distingue as variações internas da divisão. As dificuldades da referência não têm correspondência direta com as nossas. |
| Domínio | O site abre operação, tabuada e fato. Em cada operação, avalia 100 posições de 1 a 10. A partir da primeira tentativa, um fato com precisão de pelo menos 80% conta como dominado. A barra da operação mede quantas posições atingiram esse limiar. | Mantivemos o limiar e a navegação, com tabuadas de 1 a 9. O percentual da operação usa fatos distintos. Pares invertidos se referem ao mesmo histórico na soma e na multiplicação. |
| Frequência | O calendário apresenta atividade por data, total de dias distintos e sequências atual e máxima. A sequência permanece ativa se houve treino ontem. Os contadores consideram também datas que já saíram da grade anual. | A data local de conclusão marca o dia, uma vez, para qualquer operação. Datas futuras completam a semana visualmente. As estatísticas de calendário funcionam com o histórico salvo no dispositivo. |

## Decisões que afetam a leitura dos números

- **Domínio e destaque usam critérios diferentes.** No mapa do site, um único acerto já pode dominar um fato. Para escolher a tabuada de multiplicação mais forte ou mais fraca, o site só compara números com pelo menos cinco respostas. Mantivemos esses dois critérios e estendemos a comparação por número às quatro operações. No caso de empate, o projeto mostra todos os empatados.
- **O denominador acompanha a unidade contada.** O arquivo enviado exige um registro para o par `7 × 8` e `8 × 7`. Aplicamos o mesmo princípio a `7 + 8` e `8 + 7`, que também são espelhados no site. Assim, o domínio global considera 45 fatos distintos na adição e na multiplicação e 81 na subtração e na divisão. Cada tabuada individual continua exibindo nove contas.
- **O número de referência depende da operação.** O arquivo enviado deixava a atribuição em aberto. Adotamos as parcelas e os fatores entre 1 e 9, contados uma vez por valor. Nas operações inversas, seguimos as famílias do site: o subtraendo identifica a família da subtração e o divisor identifica a da divisão. O resultado determina se há uma célula correspondente no mapa básico. Resultados negativos, quocientes decimais e operandos maiores continuam válidos nas estatísticas da partida.
- **Dados insuficientes ficam visíveis.** Na tela inicial do site, alguns indicadores sem histórico aparecem zerados. O jogo conserva zero para contagens e para a cobertura inicial do mapa. Para precisão, médias ou recordes ainda sem observação, o documento determina uma indicação de ausência de dados.

Os casos com resultados esperados estão no final do módulo atualizado. [Estatísticas](estatisticas.md)
