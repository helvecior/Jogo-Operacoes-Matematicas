# Especificação do Jogo de Treinamento Matemático

**Versão da documentação:** 1.3 — reorganização modular da especificação recebida

**Documento de origem:** Especificação v1.3, enviada em 7 de novembro de 2026

**Idealizador/programador:** Helvecio Resende Chaves

**Status:** Em planejamento — requisitos ainda sujeitos a revisão

**Critério de organização:** cada requisito, regra, fluxo, elemento de interface, dado e teste é documentado no módulo a que pertence. As seções de planejamento e pendências abrangem o projeto inteiro. Os códigos RF/RNF originais foram preservados para rastreabilidade. A numeração antiga das seções foi substituída pela estrutura modular.

---


# 01 — Visão geral do projeto

## 1.1. Objetivo e público

Criar um aplicativo de treinamento individual de operações matemáticas para Windows, Linux e dispositivos móveis. O jogador poderá praticar adição, subtração, multiplicação e divisão em dificuldades progressivas, com partidas de 10, 20 ou 30 operações, acompanhamento do desempenho e salvamento automático. O funcionamento deverá ser independente de conexão à internet.

## 1.2. Escopo

- Quatro categorias de operações matemáticas.
- Modos de dificuldade definidos pelas regras específicas de cada categoria, incluindo variações extras na divisão.
- Partidas de 10, 20 ou 30 operações.
- Tentativas ilimitadas, acompanhamento de erros e tempos.
- Pontuação por acerto e bônus por velocidade.
- Estatísticas por operação, dificuldade e número.
- Temas claro e escuro, quatro fontes selecionáveis e dois idiomas.
- Salvamento local automático e persistente.
- Aplicativos para Windows e Linux, suporte móvel e protótipos HTML para testes.

## 1.3. Mapa dos módulos

| Módulo | Responsabilidade principal | Seção |
| --- | --- | --- |
| Geração das operações | Gerar problemas e validar suas restrições matemáticas | 02 |
| Execução das partidas | Seleção, respostas, fluxo e encerramento | 03 |
| Pontuação | Pontos e bônus por velocidade | 04 |
| Estatísticas | Cálculo e exibição dos indicadores | 05 |
| Armazenamento dos dados | Persistência de partidas e preferências | 06 |
| Configurações | Tema, fontes, idioma e opções | 07 |
| Interface e navegação | Telas, elementos visuais, sons e navegação | 08 |

**Convenção:** as regras gerais e os modos particulares de cada operação estão no módulo de geração. Quando um requisito envolve vários módulos, sua regra principal é definida uma vez e os demais módulos apenas a referenciam.

---


# 02 — Módulo de geração das operações

## 2.1. Responsabilidades e requisitos

- Gerar operações conforme a categoria e dificuldade escolhidas.
- Disponibilizar quatro categorias: adição, subtração, multiplicação e divisão.
- Aplicar o número de algarismos determinado pelas regras da respectiva categoria.
- Gerar uma nova operação depois de cada acerto, conforme o módulo de execução.


### Requisitos associados

| Código | Requisito |
| --- | --- |
| RF-001 | Permitir selecionar uma das quatro operações: adição, subtração, multiplicação ou divisão. |
| RF-002 | Permitir selecionar um dos seis modos de dificuldade. |
| RF-006 | Gerar operações matemáticas conforme as regras da categoria e do modo escolhidos. |


## 2.2. Convenções e dificuldades

A expressão “quantidade de casas” aplicada aos operandos significa **quantidade de algarismos**, não casas decimais. Exceção: no resultado da divisão Especial, “casas decimais” refere-se à parte fracionária do quociente.

Há cinco modos regulares em adição, subtração e multiplicação: Iniciante, Intermediário, Avançado, Especialista e Master; o sexto modo é Especial, que alterna os cinco anteriores. A divisão tem também Intermediário 2 e Especialista 2, além do modo Especial. A antiga classificação geral dos modos foi removida por repetir e conflitar com as tabelas específicas abaixo, que passam a ser a referência.

## 2.3. Adição

| Modo | Quantidade de algarismos dos números |
| --- | --- |
| Iniciante | Ambos fatores da operação possuem um algarismo |
| Intermediário | Pelo menos um do fatores da operação possui 2 algarismos, o outro pode ter OU (1,2) algarismos |
| Avançado | Pelo menos um do fatores da operação possui 3 algarismos, o outro pode ter OU (2,3) algarismos |
| Especialista | Pelo menos um do fatores da operação possui 4 algarismos, o outro pode ter OU (2,3,4) algarismos |
| Master | Pelo menos um do fatores da operação possui 5 algarismos, o outro pode ter OU (2,3,4,5) algarismos |
| Especial | Alternância entre os demais modos |

## 2.4. Subtração

| Modo | Quantidade de algarismos dos números |
| --- | --- |
| Iniciante | Ambos fatores da operação possuem um algarismo |
| Intermediário | Pelo menos um do fatores da operação possui 2 algarismos, o outro pode ter OU (1,2) algarismos |
| Avançado | Pelo menos um do fatores da operação possui 3 algarismos, o outro pode ter OU (2,3) algarismos |
| Especialista | Pelo menos um do fatores da operação possui 4 algarismos, o outro pode ter OU (2,3,4) algarismos |
| Master | Pelo menos um do fatores da operação possui 5 algarismos, o outro pode ter OU (2,3,4,5) algarismos |
| Especial | Alternância entre os demais modos |

## 2.5. Multiplicação

| Modo | Quantidade de algarismos dos fatores |
| --- | --- |
| Iniciante | Ambos os fatores com um algarismo |
| Intermediário | Um fator com um algarismo e o outro com dois |
| Avançado | Ambos os fatores com dois algarismos |
| Especialista | Um fator com dois algarismos e o outro com três |
| Master | Ambos os fatores com três algarismos |
| Especial | Alternância entre os demais modos |

- O fator com mais algarismos deve aparecer primeiro. Se ambos tiverem a mesma quantidade de algarismos, o maior valor deve aparecer primeiro.
- O agrupamento estatístico de pares de fatores é responsabilidade do módulo de estatísticas (seção 05).

## 2.6. Divisão — modos regulares

Nos modos e suas variações: Iniciante, Intermediário, Avançado, Especialista e Master:

- Não deverão ser geradas divisões com resto.
- O resultado deverá ser uma divisão exata.
- O número com mais algarismos será o dividendo
- O número com menor algarismos será o divisor

| Modo | Quantidade de algarismos dos números |
| --- | --- |
| Iniciante | Ambos os fatores com um algarismo |
| Intermediário | Um fator com um algarismo e o outro com dois |
| Intermediário 2 | Um fator com um algarismo e o outro com três |
| Avançado | Ambos os fatores com dois algarismos |
| Especialista | Um fator com dois algarismos e o outro com três |
| Especialista 2 | Um fator com dois algarismos e o outro com quatro |
| Master | Ambos os fatores com três algarismos |

**Interpretação:** o quociente dos modos regulares deverá ser inteiro e a divisão não deverá produzir resto. Em pares de comprimentos diferentes, o dividendo é o operando com mais algarismos.

## 2.7. Divisão — modo Especial

- As operações poderão apresentar resto.
- A diferença de algarismos entre o dividendo e o divisor deverá ser entre 1 e 2.
- O quociente deverá ter, no máximo, três casas decimais.
- Poderão ser gerados resultados com zero, uma, duas ou três casas decimais.
- Não deverão ser utilizados resultados com mais de três casas decimais. Quando uma divisão produzir dízima ou resultado com mais de três casas decimais, ela não deverá ser utilizada.

## 2.8. Critérios de aceitação


### Testes e critérios de aceitação

- [ ]  As operações utilizam números com a quantidade de algarismos definida nas regras específicas de cada categoria e dificuldade.
- [ ]  Na adição e na subtração, o modo Iniciante utiliza dois números de um algarismo.
- [ ]  Na adição e na subtração, o modo Intermediário utiliza pelo menos um número de dois algarismos e outro de um ou dois algarismos.
- [ ]  Na adição e na subtração, o modo Avançado utiliza pelo menos um número de três algarismos e outro de dois ou três algarismos.
- [ ]  Na adição e na subtração, o modo Especialista utiliza pelo menos um número de quatro algarismos e outro de dois, três ou quatro algarismos.
- [ ]  Na adição e na subtração, o modo Master utiliza pelo menos um número de cinco algarismos e outro de dois, três, quatro ou cinco algarismos.
- [ ]  Na multiplicação, os modos Iniciante, Intermediário, Avançado, Especialista e Master respeitam, respectivamente, os pares de quantidades de algarismos (1,1), (1,2), (2,2), (2,3) e (3,3).
- [ ]  Na multiplicação, o fator com mais algarismos é apresentado primeiro; quando os fatores têm a mesma quantidade de algarismos, o maior número é apresentado primeiro.
- [ ]  Nos modos regulares de divisão, as operações não apresentam resto e possuem quociente inteiro.
- [ ]  Os modos regulares de divisão respeitam os pares de quantidades de algarismos: Iniciante (1,1), Intermediário (1,2), Intermediário 2 (1,3), Avançado (2,2), Especialista (2,3), Especialista 2 (2,4) e Master (3,3).
- [ ]  Nas divisões regulares com quantidades diferentes de algarismos, o número com mais algarismos é utilizado como dividendo e o de menos algarismos como divisor.
- [ ]  No modo Especial de divisão, a diferença entre a quantidade de algarismos do dividendo e a do divisor é de um ou dois algarismos.
- [ ]  O quociente no modo Especial de divisão é exato em sua representação decimal e possui zero, uma, duas ou três casas decimais, sem gerar dízimas ou resultados com mais de três casas decimais.
- [ ]  Nos modos Especiais de adição, subtração e multiplicação, as operações alternam entre os cinco modos regulares, conforme as regras específicas de cada categoria.


---

# 03 — Módulo de execução das partidas

## 3.1. Responsabilidades e requisitos

- Manter o estado da partida, a quantidade de questões e os contadores de respostas.
- Aceitar tentativas ilimitadas e só avançar após um acerto.
- Medir o tempo de cada questão desde sua apresentação até a resposta correta, inclusive tentativas incorretas.
- Ao final, apresentar resultado e opções de continuidade.


### Requisitos associados

| Código | Requisito |
| --- | --- |
| RF-004 | Permitir selecionar partidas com 10, 20 ou 30 operações. |
| RF-005 | Iniciar uma partida de acordo com a operação, a dificuldade e a quantidade selecionadas. |
| RF-007 | Permitir tentativas ilimitadas para responder cada operação. |
| RF-008 | Registrar acertos e tentativas incorretas. |
| RF-009 | Medir o tempo de resposta de cada operação. |
| RF-011 | Exibir os resultados ao término da partida. |
| RF-012 | Permitir repetir a partida anterior, seguindo as mesmas configurações |
| RF-013 | Permitir iniciar outra partida com novas opções de operação, dificuldade e quantidade. |


## 3.2. Seleção e início

1. O jogador escolhe a categoria, a dificuldade e uma partida com 10, 20 ou 30 operações.
2. A pré-visualização correspondente é apresentada pelo módulo de interface.
3. Ao acionar “Iniciar jogo”, o módulo de geração fornece a primeira operação.

## 3.3. Resposta e progresso

1. Durante a partida, são exibidos os contadores de operações e acertos no topo à esquerda.
2. O jogador informa a resposta.
3. Em caso de acerto, o contador de acertos é atualizado, os dados de pontuação e estatísticas recebem o evento e a próxima operação é exibida.
4. Em caso de erro, a tentativa incorreta é contabilizada, a operação permanece na tela e o cronômetro continua. O jogador pode tentar novamente sem limite.
5. As cores e os sons de feedback são definidos exclusivamente na seção 08.

## 3.4. Encerramento e opções

Ao concluir todas as operações selecionadas, a tela de resultados apresenta: a pontuação total (calculada pelo módulo de pontuação), os tempos individuais de resposta e a quantidade de erros. Também oferece:

- Repetir outra partida com a mesma categoria, dificuldade e quantidade de operações.
- Escolher outra partida com opções diferentes.
- Voltar ao menu principal.

As posições dos controles são especificadas na seção 08.


### Testes e critérios de aceitação

- [ ]  É possível selecionar as quatro operações.
- [ ]  É possível selecionar 10, 20 ou 30 operações.
- [ ]  A pré-visualização apresenta incógnitas, possui fundo contrastante conforme o tema atual e destaca visualmente as diferenças na quantidade de algarismos.
- [ ]  É possível tentar novamente sem limite de tentativas.
- [ ]  Cada tentativa incorreta é contabilizada.
- [ ]  O tempo da operação é medido desde sua apresentação até a resposta correta, incluindo o período gasto em tentativas incorretas.
- [ ]  A partida termina após a quantidade selecionada de operações respondidas corretamente.
- [ ]  O tempo de resposta de cada operação realizada na partida é exibido.
- [ ]  A quantidade de erros cometidos durante a partida é exibida.
- [ ]  É possível repetir a partida anterior mantendo a categoria, o modo de dificuldade e a quantidade de operações selecionados.
- [ ]  É possível escolher outra partida com diferentes categorias, dificuldades e quantidades de operações.
- [ ]  É possível retornar ao menu principal.


---

# 04 — Módulo de pontuação

## 4.1. Responsabilidades e requisitos


### Requisito associado

| Código | Requisito |
| --- | --- |
| RF-010 | Calcular a pontuação por acerto e o eventual bônus por velocidade. |


## 4.2. Pontuação por acerto

Cada resposta correta vale **10 pontos**. Tentativas incorretas não reduzem a pontuação nem causam penalidade de pontos.

## 4.3. Bônus por velocidade

O bônus por acerto é calculado pela fórmula:

\[
\text{Bônus} = \frac{10}{1 + (t / 5)}
\]

Onde `t` é o tempo, em segundos, contado da exibição da operação até a resposta correta.

| Tempo de resposta | Bônus aproximado |
| --- | --- |
| 1 segundo | 8,3 pontos |
| 2 segundos | 7,1 pontos |
| 5 segundos | 5,0 pontos |
| 10 segundos | 3,3 pontos |
| 15 segundos | 2,5 pontos |
| 30 segundos | 1,4 pontos |
| 45 segundos | 1,0 ponto |

- O bônus diminui gradualmente conforme o tempo aumenta.
- É calculado somente após o acerto.
- Foi sugerida a exibição do bônus com uma casa decimal; a política de arredondamento continua pendente.
- O módulo entrega o total à tela de resultados e aos dados persistidos.


### Testes e critérios de aceitação

- [ ]  O erro não reduz a pontuação nem aplica outra penalidade de pontos.
- [ ]  Cada acerto acrescenta 10 pontos à pontuação.
- [ ]  O bônus por velocidade é calculado pela fórmula `Bônus = 10 / (1 + (t / 5))`, em que `t` é o tempo de resposta em segundos.
- [ ]  O bônus diminui gradualmente conforme aumenta o tempo de resposta e é acrescentado apenas quando o jogador acerta.
- [ ]  A pontuação total, composta pelos pontos de acerto e pelos bônus de velocidade, é exibida abaixo do texto “Pontuação total:”.


---

# 05 — Módulo de estatísticas

## 5.1. Responsabilidades e requisitos


### Requisitos associados

| Código | Requisito |
| --- | --- |
| RF-014 | Apresentar estatísticas de desempenho. |
| RF-015 | Permitir reiniciar as estatísticas, com confirmação em três etapas. |


## 5.2. Indicadores

A seção de estatísticas deverá apresentar:

1. Dados de cada operação da tabuada de 1 a 9.
2. Porcentagens de acertos das operações, com detalhamento dos números de 1 a 9 e identificação dos números com melhor desempenho.
3. Tempo médio de conclusão de partida para cada categoria e dificuldade.
4. Tempo médio para resolver cada tipo de operação, considerando o modo de dificuldade.
5. Quantidades de tentativas corretas e incorretas.

## 5.3. Agrupamento de multiplicações

Cada par de fatores é um único registro estatístico, independentemente da ordem: `7 × 8` e `8 × 7` alimentam o mesmo registro.

## 5.4. Reinicialização

A seção disponibilizará “Reiniciar as Estatísticas”, exigindo **três etapas de confirmação** antes de apagar os registros estatísticos.


### Testes e critérios de aceitação

- [ ]  As estatísticas são atualizadas com os resultados das partidas.
- [ ]  As estatísticas apresentam os dados de cada multiplicação da tabuada de 1 a 9.
- [ ]  As multiplicações `7 × 8` e `8 × 7` alimentam um mesmo registro estatístico, independentemente da ordem dos fatores.
- [ ]  São apresentadas as porcentagens de acertos com detalhamento dos números de 1 a 9, conforme as regras de estatística definidas.
- [ ]  As estatísticas identificam os números de 1 a 9 com melhor desempenho em cada operação.
- [ ]  O programa contabiliza a quantidade de tentativas corretas e incorretas.
- [ ]  É calculado o tempo médio de conclusão de partidas por categoria de operação e modo de dificuldade.
- [ ]  É calculado o tempo médio de resolução de cada tipo de operação, considerando o modo de dificuldade.
- [ ]  O campo “Reiniciar as Estatísticas” exige confirmação em três etapas antes de apagar os registros estatísticos.


---

# 06 — Módulo de armazenamento dos dados

## 6.1. Responsabilidades e requisitos


### Requisitos associados

| Código | Requisito |
| --- | --- |
| RF-020 | Salvar automaticamente os dados no computador e mantê-los após o encerramento do programa. |
| RNF-008 | O salvamento deverá ocorrer automaticamente, sem exigir ação manual do jogador. |


## 6.2. Dados persistidos

- Resultados das partidas e identificação da categoria/dificuldade utilizadas.
- Quantidade de operações por partida.
- Acertos, tentativas incorretas, tempo por questão e pontuação com bônus.
- Informações necessárias para as estatísticas por número, categoria e dificuldade.
- Preferências de fonte, tema e idioma.
- Indicador de que a apresentação inicial já foi exibida.

## 6.3. Persistência

O salvamento deverá ocorrer automaticamente, sem ação manual. Os dados deverão continuar disponíveis depois de fechar e reabrir o programa. A tecnologia de armazenamento e eventuais procedimentos de recuperação ainda não foram definidos.


### Testes e critérios de aceitação

- [ ]  O programa salva automaticamente os resultados, os tempos, a pontuação e os dados necessários às estatísticas, sem exigir salvamento manual.
- [ ]  Os dados permanecem disponíveis após fechar e reabrir o programa.
- [ ]  As preferências de fonte, tema, idioma e a informação de primeira apresentação são preservadas entre inicializações.


---

# 07 — Módulo de configurações

## 7.1. Responsabilidades e requisitos


### Requisitos associados

| Código | Requisito |
| --- | --- |
| RF-016 | Permitir alterar a fonte e o tema visual. |
| RF-017 | Permitir alternar entre Português (PT-BR) e English (EN-US). |
| RNF-005 | Deverão ser escolhidas quatro fontes: uma principal e outras três alternativas selecionáveis nas configurações. |


## 7.2. Opções

- Alternância entre tema escuro e tema claro.
- Seleção entre **quatro fontes no total**: uma principal e três alternativas. A menção antiga a duas fontes foi removida por conflitar com o requisito RNF-005 atualizado.
- Idiomas: Português (PT-BR) e English (EN-US).
- As escolhas persistem por meio do módulo de armazenamento.

## 7.3. Elementos ainda não especificados

Os nomes das quatro fontes e os detalhes dos temas claro e escuro ainda precisam ser definidos.


### Testes e critérios de aceitação

- [ ]  É possível alternar entre os temas escuro e claro.
- [ ]  É possível selecionar uma fonte principal e três alternativas.
- [ ]  É possível alternar entre Português (PT-BR) e English (EN-US).


---

# 08 — Módulo de interface e navegação

## 8.1. Responsabilidades e requisitos


### Requisitos associados

| Código | Requisito |
| --- | --- |
| RF-003 | Exibir uma pré-visualização com incógnitas que demonstre as diferenças entre os modos de dificuldade. |
| RF-018 | Apresentar uma introdução ao jogo na primeira inicialização. |
| RF-019 | Permitir abrir novamente a introdução pela opção “Como funciona o jogo?”. |
| RF-021 | Disponibilizar um botão de início/home que retorne ao menu principal a partir das demais seções. |
| RNF-003 | A interface deverá ter caixinhas com bordas arredondadas. |
| RNF-004 | A interface deverá usar como referência visual o estilo do Duolingo, sem necessidade de reproduzir sua identidade visual. |
| RNF-006 | A transição entre operações deverá ser rápida. |
| RNF-007 | A interface deverá apresentar uma transição visual com símbolos matemáticos ao abrir o programa e ao transicionar entre menu e partida.  |
| RNF-009 | A interface deverá se adaptar às telas de dispositivos móveis e permitir interação por toque. |


## 8.2. Padrão visual

- Referência ao estilo do Duolingo, sem reproduzir sua identidade visual.
- Caixas e painéis com bordas arredondadas.
- Adaptação a telas pequenas e interação por toque em dispositivos móveis.
- Transições rápidas entre operações.
- Transição visual com símbolos matemáticos ao abrir o programa e entre menu e partida. A redação antiga limitada a cores/temas foi substituída pelo requisito RNF-007 atualizado.

## 8.3. Paleta de cores

| Código HEX | Utilização indicada |
| --- | --- |
| `#1B1F22` | Fundo da interface. |
| `#1A1B41` | Contraste do realce. |
| `#6290C3` | Realce. |
| `#C2E7DA` | Uso livre. |
| `#27FB6B` | Respostas corretas. |
| `#EA371F` | Respostas erradas. |
| `#F5F5F5` | Texto. |

## 8.4. Primeira inicialização e ajuda

1. O programa apresenta uma transição visual de abertura, conforme o padrão especificado na seção 8.2.
2. Na primeira inicialização, exibe uma caixa de apresentação ocupando aproximadamente 80% da tela, explicando categorias e modos.
3. A caixa fecha por botão próprio ou clique fora dela.
4. A apresentação não reaparece automaticamente nas inicializações seguintes.
5. A opção “Como funciona o jogo?” permite reabri-la e apresenta explicações em lista com marcadores.

## 8.5. Menu principal

**Área central:** seletor de operação, seletor de dificuldade, pré-visualização com incógnitas e fundo contrastante, opções 10/20/30 e botão “Iniciar jogo”. A pré-visualização deve destacar a diferença de algarismos com tamanho visual maior.

**Canto superior esquerdo:** botão Início/home reunindo as quatro operações e a palavra “Início” estilizada com símbolos matemáticos. Retorna ao menu a partir das demais seções.

**Canto superior direito:** tema, configurações, estatísticas, idioma e “Como funciona o jogo?”.

**Canto inferior direito:** marca d’água com o nome do idealizador/programador (Helvecio Resende Chaves), a informação “criado com Inteligência Artificial da OpenAI” e a versão do programa.

## 8.6. Feedback durante a partida

- Resposta correta: números da operação verdes e som de sino.
- Resposta incorreta: números vermelhos por **0,450 segundo**, seguidos do retorno à cor normal, e som de buzz.
- Contadores de operações e acertos no topo à esquerda.

## 8.7. Tela de resultados

- Caixa com “Pontuação total:” e valor abaixo.
- Exibição da velocidade/tempo de resposta de cada operação e quantidade de erros.
- Repetir a configuração anterior em caixa à esquerda.
- Escolher outra partida abaixo da caixa de repetição.
- Voltar ao menu abaixo do retângulo de resultados à direita.


### Testes e critérios de aceitação

- [ ]  É possível selecionar os seis modos de dificuldade, incluindo os modos com variações específicas de divisão.
- [ ]  A pré-visualização corresponde à operação e ao modo selecionados.
- [ ]  Uma resposta correta é reconhecida, os números da operação ficam verdes, o som de acerto é reproduzido e o contador de acertos é atualizado.
- [ ]  Após o acerto, a próxima operação é exibida com uma transição rápida.
- [ ]  Uma resposta incorreta mantém a operação na tela, pinta os números de vermelho durante 0,450 segundos e reproduz o som de erro.
- [ ]  Depois de 0,450 segundos, a cor dos números retorna ao normal.
- [ ]  O contador de operações e o contador de acertos são exibidos no topo à esquerda durante a partida.
- [ ]  A apresentação inicial ocupa aproximadamente 80% da tela e explica as categorias e os modos de jogo.
- [ ]  A apresentação inicial aparece automaticamente somente na primeira inicialização.
- [ ]  A apresentação pode ser fechada pelo botão de fechar ou por clique fora da caixa.
- [ ]  A apresentação pode ser aberta novamente pelo campo “Como funciona o jogo?”, com explicações em lista com marcadores.
- [ ]  O botão home, no canto superior esquerdo, reúne as quatro operações e a palavra Início escrita com símbolos matemáticos, retornando ao menu principal a partir das demais seções.
- [ ]  No canto superior direito estão disponíveis as opções de tema, configurações, estatísticas, idioma e “Como funciona o jogo?”.
- [ ]  A interface utiliza caixas e painéis com bordas arredondadas e respeita a paleta de cores especificada.
- [ ]  A identificação no canto inferior direito apresenta o idealizador/programador, a menção à criação com Inteligência Artificial e a versão do programa.
- [ ]  A interface se adapta a telas menores, sem cortes de conteúdo ou perda de funcionalidades.
- [ ]  Botões, campos e demais controles podem ser utilizados por toque em dispositivos móveis.
- [ ]  A abertura e a transição entre menu e partida exibem símbolos matemáticos.


---

# 09 — Planejamento técnico e distribuição

## 9.1. Plataformas

- Windows, Linux e dispositivos móveis; funcionamento sem internet.
- O aplicativo deverá ser simples de iniciar e, no Windows e Linux, executável por dois cliques.
- Versões experimentais devem ser disponibilizadas em HTML para facilitar os testes.

### Requisitos associados

| Código | Requisito |
| --- | --- |
| RNF-001 | O programa deverá funcionar no Windows, no Linux e em dispositivos móveis. |
| RNF-002 | O programa deverá ser executável e abrir com dois cliques. |

## 9.2. Tecnologias a decidir

- Linguagem de programação.
- Framework ou ferramenta de interface gráfica.
- Empacotamento de executáveis Windows e Linux.
- Plataforma e distribuição móvel.
- Armazenamento local, reprodução dos sons e disponibilização de fontes.

## 9.3. Organização da implementação

Os sete módulos descritos nas seções 02 a 08 constituem a estrutura lógica proposta. A implementação poderá separar esses componentes em arquivos ou pacotes próprios, conforme a tecnologia escolhida. A divisão em módulos não implica, por si só, sete executáveis ou projetos independentes.

## 9.4. Critérios de aceitação multiplataforma

- [ ]  O programa funciona sem conexão à internet.
- [ ]  O programa pode ser executado no Windows e no Linux.
- [ ]  O programa funciona nos dispositivos móveis definidos para o projeto.
- [ ]  Em dispositivos móveis, os controles aceitam toque e o conteúdo não sofre cortes.
- [ ]  Versões experimentais são distribuídas em HTML.

---


# 10 — Pendências e decisões

Uma pendência não constitui aprovação de uma nova regra. Os itens abaixo conservam questões não resolvidas da especificação de origem.

| Item | Situação | Decisão necessária |
| --- | --- | --- |
| 10.1. Bônus por velocidade | Parcialmente definido | A fórmula já aparece como regra na seção 04; confirmar apresentação e arredondamento a uma casa decimal. A antiga pendência que dizia que a fórmula inteira aguardava aprovação conflita com a regra existente e foi substituída por esta ressalva. |
| 10.2. Dificuldades | Estrutura consolidada, nomenclatura a conferir | As regras específicas substituíram a classificação geral conflitante. Confirmar se os nomes e a quantidade de modos devem ser mostrados por categoria, principalmente os oito modos de divisão. |
| 10.3. Geração de números | Pendente | Definir se são permitidos operandos iguais a zero e se todos devem ser positivos. |
| 10.4. Subtração | Pendente | Definir se são permitidos resultados negativos ou se o primeiro número deverá ser maior/igual ao segundo. |
| 10.5. Divisão Especial | Pendente | Definir a verificação numérica exata da quantidade de casas decimais, evitando problemas de precisão. |
| 10.6. Estatísticas por número | Pendente | Definir como associar acertos e erros aos números 1–9 em adição, subtração e divisão. |
| 10.7. Recuperação de dados | Parcialmente definido | Escolher tecnologia de persistência e política de backup/recuperação. |
| 10.8. Plataforma e tecnologias | Pendente | Definir linguagem, framework, versões mínimas dos sistemas, plataforma móvel e distribuição. O funcionamento offline já é requisito e não fica pendente. |
| 10.9. Recursos visuais e sonoros | Parcialmente definido | Escolher quatro fontes concretas, arquivos de áudio e detalhamento dos temas. |

---

# 11 — Histórico de alterações

| Versão | Descrição |
| --- | --- |
| Versão 1 | Documento inicial com categorias, dificuldades, menu e regras gerais. |
| Versão 2 | Quantidade de operações, configurações, estatísticas, pontuação, sons e fluxo da partida. |
| Versão 3 | Algarismos, divisão Especial, tentativas ilimitadas, agrupamento estatístico de multiplicações, ausência de penalidades e salvamento. |
| Especificação 1.0 | Organização inicial em nove áreas. |
| Especificação 1.1 | Revisões das regras, critérios de aceitação e compatibilidade móvel. |
| Especificação 1.3 (reorganização modular) | Migração das regras, fluxos, requisitos, dados e critérios de aceitação para sete módulos de responsabilidade; remoção das seções redundantes; consolidação de conflitos textuais identificados, sem definição de regras matemáticas pendentes. |

## Registro da reorganização

- O antigo item **7.3 — Organização interna sugerida** foi convertido no mapa de módulos da seção 1.3 e nas seções 02–08.
- O antigo catálogo central de RF/RNF foi distribuído entre os respectivos módulos, mantendo os códigos originais.
- O capítulo geral de testes foi extinto; os testes foram posicionados em seus módulos, com testes multiplataforma na seção 09.
- As antigas listas de estatísticas, dados e fluxos repetidas em capítulos distintos foram concentradas nos módulos correspondentes.
- Foram resolvidas as repetições textuais conflitantes: **quatro fontes** em vez de duas, transição com **símbolos matemáticos** e dificuldades de geração conforme tabelas específicas. Essas escolhas refletem os requisitos mais recentes do próprio documento de origem.
- Questões que ainda dependem de decisão foram preservadas na seção 10.

---

**Fim da especificação.**

