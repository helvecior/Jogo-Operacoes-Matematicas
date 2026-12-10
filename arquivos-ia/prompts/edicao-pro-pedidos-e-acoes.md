# Edição Pro: pedidos e ações

**9 e 10 de dezembro de 2026 · Jogo Operações Matemáticas · `game_versions/Operacoes-Pro.html`**

Este documento é o único registro de pedidos do projeto. Ele traz os pedidos feitos ao Claude Code na criação da edição Pro e o que foi feito em cada um, e no fim, o histórico dos pedidos anteriores à edição Pro. Os pedidos estão transcritos como foram escritos. As mudanças que descrevem o jogo foram registradas nos módulos de cada área. Aqui ficam os pedidos completos e o que não pertence a nenhum módulo.

## Índice

A versão é a do jogo depois do pedido. Um traço indica que o pedido não mudou o jogo.

| Pedido | Assunto | Versão |
| --- | --- | --- |
| 1 | [Criar a edição Pro](#pedido-1--criar-a-edição-pro) | 3.0 |
| 2 | [Ajustes e atualização dos módulos](#pedido-2--ajustes-e-atualização-dos-módulos) | 3.1 |
| 3 | [Constelação, fantasma, ícones e tutorial](#pedido-3--constelação-fantasma-ícones-e-tutorial) | 3.2 |
| 4 | [Transições, fantasma do menu, botão Conferir e alternativas à constelação](#pedido-4--transições-fantasma-do-menu-botão-conferir-e-alternativas-à-constelação) | 3.3 |
| 5 | [Explosão de pontos no fim da partida e gráfico de velocidade](#pedido-5--explosão-de-pontos-no-fim-da-partida-e-gráfico-de-velocidade) | 3.4 |
| 6 | [Tabela sem a base, tela sem arrastar para os lados e fantasma opcional](#pedido-6--tabela-sem-a-base-tela-sem-arrastar-para-os-lados-e-fantasma-opcional) | 3.5 |
| 7 | [Animações no computador e borda no gráfico](#pedido-7--animações-no-computador-e-borda-no-gráfico) | 3.6 |
| 8 | [Pausa, Espaço, campo de resposta e bônus do acerto](#pedido-8--pausa-espaço-campo-de-resposta-e-bônus-do-acerto) | 3.7 |
| 9 | [Escolhas da pausa e do bônus](#pedido-9--escolhas-da-pausa-e-do-bônus) | 3.7.1 |
| 10 | [Registrar os pedidos nos módulos](#pedido-10--registrar-os-pedidos-nos-módulos) | — |
| 11 | [Co-autoria no histórico e junção ao main](#pedido-11--co-autoria-no-histórico-e-junção-ao-main) | — |
| 12 | [Gráfico do resumo, tabela e tema escuro](#pedido-12--gráfico-do-resumo-tabela-e-tema-escuro) | 3.8 |
| 13 | [Um único arquivo de pedidos](#pedido-13--um-único-arquivo-de-pedidos) | — |
| 14 | [Clique nas colunas do gráfico](#pedido-14--clique-nas-colunas-do-gráfico) | 3.8.1 |
| 15 | [Releases, padrão de commits e limpeza do repositório](#pedido-15--releases-padrão-de-commits-e-limpeza-do-repositório) | — |
| Antes da Pro | [Pontuação](#pontuação) | protótipo |
| Antes da Pro | [Estatísticas](#estatísticas) | protótipo |
| Antes da Pro | [Animação de abertura e transição dos menus](#animação-de-abertura-e-transição-dos-menus) | protótipo v1.2 |

## Pedido 1 · Criar a edição Pro

> Pegue a ideia principal do jogo e faça uma versão em html para computador e celular.
>
> Siga os módulos como referência para fazer o jogo e faça uma versão diferente do código que foi feito pelo chat gpt.
>
> Quero uma versão com ar de produção profissional e inovador. Pode inventar uma funcionalidade nova e interessante e algum modo de jogo diferente para o jogo.
>
> Não precisa seguir a parte das cores.

### O que foi feito

- **Jogo novo.** `game_versions/Operacoes-Pro.html` (v3.0) foi escrito do zero, sem reaproveitar `Codigo-do-jogo.html`. É um único arquivo HTML que funciona offline no computador e no celular.
- **Regras dos módulos.** Geração das questões, tentativas ilimitadas, pontuação com bônus por tempo, estatísticas, armazenamento local, temas, fontes, idiomas, sons e transição com símbolos.
- **Modos novos.** **Corrente**, em que o resultado de cada conta vira o primeiro número da próxima, e **Foco**, que monta a partida com as contas da tabuada que o jogador mais erra.
- **Funcionalidades novas.** Fantasma do recorde na barra de progresso, mapa de calor da tabuada, teclado numérico na tela, contador de acertos de primeira, backup do histórico e compartilhamento do resultado.
- **Identidade visual própria.** Fundo escuro com destaque lima e uma cor para cada operação, sem seguir a paleta do protótipo.
- **Documentação.** Criadas as [notas da edição Pro](../../docs/edicao-pro.md) e um link no `README.md`.
- **Publicação.** O jogo foi publicado como página privada e enviado ao branch `claude/quirky-allen-mxm14t`.

## Pedido 2 · Ajustes e atualização dos módulos

> Já que houveram novas adições aos conteúdos do jogo, adeque os arquivos dos módulos que descrevem as áreas que tiveram novas adições para que eles reflitam as modificações.
>
> Pedidos de modificação:
>
> Na caixa que mostra o resultado da partida, troque a cor verde claro que está no topo dessa caixa de resultado por um sinal matemático que pode variar de acordo com um sorteamento, o símbolo deve estar levemente borrado para misturar com a tela. Atente-se para as diferenças de tonalidades entre o modo escuro e claro.
>
> Reintroduza as animações que existiam ao abrir o site pela primeira vez, elas estão descritas pasta de assets, arte e o documento da interface.
>
> Corrija a formatação da apresentação da fórmula de cálculo dos pontos deixando os números que estão dividindo na operação abaixo do símbolo de divisão, ao invés de embaixo.
>
> O retângulo da caixa de "Como funciona o jogo?" está com o canto direito reto, enquanto o canto esquerdo está com uma borda arredondada. Corrija para que ambas as bordas fiquem arredondadas.
>
> O texto em destaque no menu do jogo está com o texto da segunda linha com o final cortado, deixe o texto sem o final cortado.
>
> Tire do botão "iniciar jogo", coloque no fundo dele, com a mesma cor do fundo, símbolos matemáticos se movimentando, eles devem ser mais escuros que o fundo e não devem se misturar com o texto "Iniciar Jogo".
>
> Reintroduza o fundo dinâmico da tela de fundo que tinha na outra versão, pode fazer do seu jeito. Observe o outro modelo para ter uma referência.
>
> Adicione um botão com um símbolo de uma casinha ao lado esquerdo do botão de tema do menu que fica no topo direito da tela.
>
> Acrescente os pedidos feitos aqui dentro das áreas corretas dos módulos de acordo com a área que você detectar que o pedido pertence. O que não pertencer a nenhum modo, acrescente um documento dentro de arquivos-ia que registre os prompts feitos aqui.
>
> Escreva nesse documento o que eu pedi e as atitudes que você realizou.

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Símbolo no resumo | O brilho verde do canto da caixa de pontuação foi removido. No lugar, entra um símbolo sorteado entre `+ − × ÷ = √ π Σ ∞ % ∫ Δ ≠ ± θ`, com inclinação também sorteada e na cor da operação. No escuro tem 30% de opacidade, 5 px de desfoque e mistura de tela, que clareia o fundo. No claro tem 26%, 4 px e mistura de multiplicação, que tinge o papel sem acinzentar. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) e [Arte · Símbolo do resultado](../../docs/arte/README.md#símbolo-do-resultado) |
| Animação de abertura | A ilustração das quatro teclas (`assets/arte/abertura.svg`) voltou ao topo da caixa **Como funciona o jogo?**, agora animada. As teclas caem uma a uma, são pressionadas em sequência e flutuam, a elipse gira e a malha desliza. A transição com símbolos foi refeita para seguir a prévia (`assets/Previa-dos-menus.html`): 36 símbolos com serifa numa espiral, órbitas ao fundo, ampliação de 4,6× e concentração de 78%. | [Interface · Primeiro acesso e ajuda](../../docs/modulos/interface.md#primeiro-acesso-e-ajuda) e [Arte · Abertura](../../docs/arte/README.md#abertura) |
| Fórmula dos pontos | A fórmula da ajuda passou a ser uma fração empilhada: o 10 sobre a barra e `1 + t/5` embaixo, com `t/5` também empilhado. Leitores de tela recebem a fórmula por extenso. | [Pontuação · Onde os pontos aparecem](../../docs/modulos/pontuacao.md#onde-os-pontos-aparecem) |
| Cantos da ajuda | A barra de rolagem ficava na própria caixa e cobria o canto direito. A rolagem passou para uma camada interna e a caixa manteve os quatro cantos arredondados. A ajuda também passou a abrir sempre no topo. | [Interface · Primeiro acesso e ajuda](../../docs/modulos/interface.md#primeiro-acesso-e-ajuda) |
| Título do menu | O gradiente aplicado ao texto inclinado cortava a última letra da segunda linha. O texto ganhou uma folga à direita e aparece inteiro. | [Interface · Menu principal](../../docs/modulos/interface.md#menu-principal) |
| Botão Iniciar jogo | Vinte símbolos com serifa sobem continuamente pelo fundo do botão, num tom mais escuro que a cor dele: lima no escuro e grafite no claro. O rótulo tem um fundo da cor do botão, com borda esfumada, que encobre os símbolos quando eles passam por trás. | [Interface · Menu principal](../../docs/modulos/interface.md#menu-principal) e [Arte · Botão Iniciar jogo](../../docs/arte/README.md#botão-iniciar-jogo) |
| Fundo dinâmico | Tomando como referência o fundo de `Codigo-do-jogo.html`, voltaram os símbolos que caem devagar, girando, com serifa. Eles ficam em três profundidades, com tamanho, desfoque e velocidade próprios. Os sinais das operações usam suas cores, e o brilho do canto acompanha a operação em uso. No tema claro, tudo fica mais suave. | [Arte · Fundo dinâmico na edição Pro](../../docs/arte/README.md#fundo-dinâmico-na-edição-pro) |
| Botão Início | Uma casinha foi adicionada à esquerda do botão de tema, no topo direito. Ela leva ao menu principal de qualquer tela e fica destacada quando o menu já está aberto. Em telas estreitas, o nome do jogo some para caber. | [Interface · Menu principal](../../docs/modulos/interface.md#menu-principal), na tabela de posições e em **Atalho Início** |

### Adequação dos módulos às novidades da edição Pro

Cada módulo ganhou parágrafos **Na edição Pro** e itens novos em **Como verificar**:

| Módulo | O que foi acrescentado |
| --- | --- |
| [Geração de operações](../../docs/modulos/geracao-de-operacoes.md) | Seções **Modo Corrente**, com a tabela dos cinco ritmos, e **Modo Foco**, com a ordem de prioridade das contas. |
| [Partida](../../docs/modulos/partida.md) | Tabela dos modos de jogo, teclado na tela e seções **Fantasma do recorde**, **Sequência de primeira** e **Pausa e retomada**. |
| [Pontuação](../../docs/modulos/pontuacao.md) | Base dos modos Corrente e Foco e a fórmula em fração na ajuda. |
| [Estatísticas](../../docs/modulos/estatisticas.md) | Quais painéis cada modo alimenta, os cartões dos modos novos e o mapa de calor. O exemplo da tabuada (`7 + 5` e `8 × 7`) foi corrigido. |
| [Armazenamento](../../docs/modulos/armazenamento.md) | Modo, fantasmas, partida em andamento e última configuração, além da seção **Backup na edição Pro**. |
| [Configurações](../../docs/modulos/configuracoes.md) | Sons, teclado na tela, dados e backup, e as fontes e a duração da transição da edição Pro. |
| [Interface](../../docs/modulos/interface.md) | Abertura animada, botão Início, título, botão Iniciar jogo, seletor de dificuldade, prévia, partida no celular e símbolo do resumo. |
| [Arte](../../docs/arte/README.md) | Animação da abertura, transição da edição Pro, fundo dinâmico, símbolo do resultado, botão Iniciar jogo e paleta própria. |

### O que não pertence a nenhum módulo

- **Adequar os módulos e registrar os pedidos.** São pedidos sobre a documentação. Foram atendidos pelas tabelas acima e por este documento, criado em `arquivos-ia/prompts/`, ao lado dos outros pedidos.
- **Interpretação de "Tire do botão".** A frase admitia duas leituras. A escolhida foi manter o texto **Iniciar jogo** visível e acrescentar os símbolos ao fundo do botão, sem que passem sobre o rótulo.
- **Links quebrados.** A seção de arte apontava para `assets/arte/menus/` e `assets/arte/Previa-dos-menus.html`. Os arquivos estão em `assets/menus/` e `assets/Previa-dos-menus.html`, e os links foram corrigidos. O link da prévia em Configurações também foi corrigido.
- **Notas e README.** As [notas da edição Pro](../../docs/edicao-pro.md) ganharam a seção **Novidades da versão 3.1**. O `README.md` passou a explicar os parágrafos **Na edição Pro** e a apontar para este documento.

### Verificação

- **Capturas de tela.** Feitas em 1366 × 860, nos temas claro e escuro, e do menu e da ajuda no iPhone 13. Elas mostram:
  - a abertura animada;
  - a fórmula em fração;
  - os cantos da ajuda;
  - o título inteiro;
  - o botão Iniciar jogo;
  - o fundo dinâmico;
  - a transição;
  - o símbolo do resumo.
- **Comportamento.** A ajuda abre no topo, não há estouro horizontal no celular e não houve erros no console.
- **Regressão.** Os testes da versão 3.0 foram repetidos e passaram:
  - geração;
  - pontuação;
  - partidas nos três modos;
  - fantasma;
  - pausa e retomada;
  - estatísticas;
  - reinicialização;
  - backup;
  - teclado no celular.
- **Pendente.** O teste em aparelhos físicos.

## Pedido 3 · Constelação, fantasma, ícones e tutorial

> Pedidos de modificação.
>
> A animação não está legal, são muito símbolos. Preciso que:
>
> - ela tenha menos símbolos
> - que ela seja mais rápida.
> - não aglutine sobrepondo muito os símbolos, eles estão fica do embolados e isso é feio.
> - mantenha a ideia de uma constelação de símbolos que convergem lentamente uns aos outros, indo para o centro, não precisam encostar nos outros.
>
> Acrescente uma animação para o fantasma:
> Contexto: quando o fantasma for criado (quando é a primeira vez da pessoa jogando aquele modo).
> O que a animação vai fazer: o fantasma irá nascer da tela, terá como se fosse um efeito do fantasma saindo do chão e dando uma volta no ar e parando no chão quando ele descer. Apos isso, o fantasma ficará num movimento sútil do corpo, como se estivesse levitando. O texto que informa isso que o fantasma foi criado deverá ter um efeito de onda que se move lentamente, como se estivesse movimento. Cuidado para não comprometer a leitura do aviso.
>
> Adicione animações  de movimentos singelos nos símbolos dos modos:
> -clássico
> -corrente
> -foco
>
> Na troca de temas, as cores de alguns textos estão demorando para trocar de cor. Sincronize a troca das cores do texto com a troca da cor do fundo.
>
> No tema branco, coloque a cor do símbolos do  fundo para azul claro, fazendo isso para deixar os símbolos mais visíveis sem deixá-los tomar muita atenção do menu.
>
> Para eu aprender:
>
> Preciso saber como modificar e testar essa animação para eu mesmo mexer nela.
>
> Me ensine como adicionar símbolos a ela, como modificar os componentes, como modificar o movimento dela.
>
> Coloque o tutorial no repositório.

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.2.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Menos símbolos | A transição passou de 36 para 12 símbolos. | [Arte · Movimento de entrada e saída](../../docs/arte/README.md#movimento-de-entrada-e-saída) |
| Mais rápida | A duração padrão caiu de 3,2 s para 2 s. Quem estava com o padrão antigo passa para o novo automaticamente, e quem tinha escolhido outro valor o mantém. | [Configurações](../../docs/modulos/configuracoes.md) |
| Sem símbolos embolados | As posições são sorteadas bem espalhadas. O jogo mede a menor distância entre dois símbolos e, se faltar espaço, reduz todos os tamanhos. O crescimento caiu de 4,6× para 1,3×. Em 5 000 constelações de teste, em cinco tamanhos de tela, nenhum par de símbolos se aproximou a menos de 1,38 vez o tamanho deles. | [Arte · Movimento de entrada e saída](../../docs/arte/README.md#movimento-de-entrada-e-saída) |
| Constelação que converge devagar | Cada símbolo se liga ao vizinho mais próximo por uma linha fina. A constelação se aproxima 36% do centro, gira levemente e nenhum símbolo encosta em outro. | [Arte · Movimento de entrada e saída](../../docs/arte/README.md#movimento-de-entrada-e-saída) |
| Nascimento do fantasma | Uma ondulação se abre no chão, o fantasma sai dele, dá uma volta completa no ar, desce, se achata no pouso e passa a levitar, subindo 5 px e balançando 2°. A cena só começa quando o resumo aparece. O aviso tem uma onda lenta de 1,6 px que percorre as letras, e leitores de tela recebem o texto inteiro. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados), [Arte · Nascimento do fantasma](../../docs/arte/README.md#nascimento-do-fantasma) e [Partida · Fantasma do recorde](../../docs/modulos/partida.md#fantasma-do-recorde) |
| Ícones dos modos | O raio do Clássico dá um pequeno estalo, os elos da Corrente se soltam e se encaixam, e os anéis do Foco se contraem, em ciclos de 3,4 a 4,2 s. | [Interface · Menu principal](../../docs/modulos/interface.md#menu-principal) e [Arte · Ícones dos modos](../../docs/arte/README.md#ícones-dos-modos) |
| Troca de tema sincronizada | Fotos quadro a quadro, com as animações desaceleradas, mostraram a causa: alguns elementos, como os botões da barra do topo (redesenhados na troca) e o fundo dos cartões dos modos, mudavam de cor na hora, enquanto os textos levavam 0,55 s. Por um instante, havia texto claro sobre cartão branco. A troca passou a ser revelada por um círculo que nasce no botão tocado. Em cada ponto da tela, fundo e texto mudam no mesmo instante. | [Arte · Troca de tema na edição Pro](../../docs/arte/README.md#troca-de-tema-na-edição-pro) e [Configurações](../../docs/modulos/configuracoes.md) |
| Fundo azul-claro no tema claro | Os símbolos do fundo ficaram em azul-claro (`#74A9DE`), com opacidade de 22 a 29%. | [Arte · Fundo dinâmico na edição Pro](../../docs/arte/README.md#fundo-dinâmico-na-edição-pro) |

### O que não pertence a nenhum módulo

- **Tutorial.** O [tutorial da animação de transição](../../docs/tutorial-animacao-transicao.md) explica:
  - como testar pelo jogo e pelo console;
  - como adicionar símbolos, inclusive com mais de um caractere;
  - cada componente (cores, linhas, órbitas, tamanhos);
  - o movimento, com o trecho do código que calcula as posições, receitas prontas e problemas comuns.
- **Preparação do código para o tutorial.** Todos os ajustes da transição foram reunidos no objeto `VEIL`, com um comentário por linha. Foram criados três comandos de console:
  - `testVeil()` toca a animação;
  - `veilFrame(p)` congela um quadro;
  - `demoGhost()` mostra o nascimento do fantasma sem gravar nada no histórico.
- **Interpretação de "primeira vez jogando aquele modo".** O fantasma é guardado por configuração (modo, operação, dificuldade e quantidade de questões). Por isso, a cena aparece na primeira partida de cada configuração, que é o momento em que um fantasma é criado. No Foco não há fantasma, então não há cena.
- **Conflito resolvido na troca de tema.** A seção de arte já pedia que as palavras não se misturassem com o fundo durante a troca. Uma fusão gradual entre os temas faria texto e fundo passarem pelo mesmo cinza no meio do caminho. O círculo atende aos dois pedidos: sincroniza fundo e texto e nunca os mistura.

### Verificação

- **Constelação.** Quadros congelados no computador e no iPhone 13, nos dois temas, mais a medição de espaçamento descrita acima.
- **Fantasma.** Fotos quadro a quadro, em câmera lenta, da saída do chão, da volta no ar, do pouso e da levitação, nos dois temas.
- **Ícones e troca de tema.** Quadros das animações dos ícones e da troca de tema pelo círculo, nos dois sentidos, pelo topo e por Configurações.
- **Duração.** Migração conferida: 3,2 s vira 2 s, e 5 s continua 5 s.
- **Tutorial.** Cada comando citado foi executado no navegador.
- **Movimento reduzido.** A transição não aparece, o fantasma fica parado no chão e o tema troca na hora.
- **Regressão.** Os testes anteriores passaram de novo:
  - geração;
  - pontuação;
  - partidas nos três modos;
  - fantasma;
  - pausa e retomada;
  - estatísticas;
  - backup;
  - teclado no celular.

## Pedido 4 · Transições, fantasma do menu, botão Conferir e alternativas à constelação

> Pedido de mudança:
>
> Mudar a transição da alternância do modo de tema:
> - tirar o estilo de mudança que vai crescendo um círculo para o modo que era antes.
>
> Colocar tempo menor para as transições do símbolos que estão animados
>
> Adicionar a animação do fantasma no menu principal: movimento do fantasma em idle.
>
> Mudar o botão de conferir na partida para o estilo antigo.
>
> Coloque o fantasma animado no mesmo estilo que o fantasma do menu.
>
> A animação da constelação é apenas para a transição no fim da partida. 1 segundo de duração das transições.
>
> Otimize as transições para que elas não travem os objetos do fundo movimentando.
>
> Para a troca de idioma, coloque uma transição suave da troca de textos.
>
> Para a transição na entrada da partida, entrada e saída do menu, faça apenas uma transição esmaecer a tela e ir para a outra.
>
> Aumente o constraste dos símbolos do fundo com o fundo. Aplique a cor verde que você usou para o símbolos somente no tema escuro.
>
> Fora das modificações, faça 4 animações para substituir a animação de transição em constelação atual. Pode usar outros temas para criar as animações. Me mostre ela aqui chat para que eu possa vê-las e pedir modificações caso necessário.

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.3.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Troca de tema como antes | O círculo saiu e as cores voltaram a passar suavemente, em 0,55 s. Para que todas mudem juntas, as cores do tema viraram variáveis registradas no CSS (`@property`) e só a raiz da página as anima; durante a troca, os elementos ficam sem transição própria. A classe da troca sai quando as cores terminam de mudar. | [Arte · Troca de tema na edição Pro](../../docs/arte/README.md#troca-de-tema-na-edição-pro) e [Configurações](../../docs/modulos/configuracoes.md) |
| Tempo menor nos símbolos animados | Os ícones dos modos repetem o movimento a cada 2,6 s, com movimentos de 0,6 a 1 s. O símbolo da caixa de pontuação entra em 0,6 s, em vez de 1,2 s. | [Arte · Ícones dos modos](../../docs/arte/README.md#ícones-dos-modos) e [Arte · Símbolo do resultado](../../docs/arte/README.md#símbolo-do-resultado) |
| Fantasma do menu em repouso | O ícone do fantasma da linha acima de **Iniciar jogo** levita: sobe 2,5 px e balança 4° num ciclo de 3,4 s. | [Interface · Pré-visualização](../../docs/modulos/interface.md#pré-visualização) e [Arte · Nascimento do fantasma](../../docs/arte/README.md#nascimento-do-fantasma) |
| Botão Conferir no estilo antigo | Fundo verde-menta, texto verde-escuro, cantos de 12 px e borda inferior em relevo que afunda ao toque, como em `Codigo-do-jogo.html`. O texto voltou a ser **Conferir resposta**. No iPhone SE, a fonte da tecla diminui um pouco para o texto caber. | [Arte · Botão Conferir resposta](../../docs/arte/README.md#botão-conferir-resposta), [Interface](../../docs/modulos/interface.md#durante-a-partida) e [Partida](../../docs/modulos/partida.md) |
| Fantasma do resumo no estilo do menu | O fantasma branco com bochechas deu lugar ao mesmo desenho de contorno do ícone do menu, maior e em verde. A cena (sair do chão, volta no ar, pouso e levitação) continua igual. | [Arte · Nascimento do fantasma](../../docs/arte/README.md#nascimento-do-fantasma) |
| Constelação só no fim da partida, 1 s | A constelação aparece apenas na passagem do jogo para o resumo. A duração padrão das transições passou para 1 s, ajustável de 0,5 a 5 s. Quem tinha um padrão antigo (3,2 s ou 2 s) passa para 1 s; outros valores ficam, limitados a 5 s. | [Arte · Movimento de entrada e saída](../../docs/arte/README.md#movimento-de-entrada-e-saída), [Interface · Percursos com animação](../../docs/modulos/interface.md#percursos-com-animação) e [Configurações](../../docs/modulos/configuracoes.md) |
| Fundo sem travar | A constelação não cobre mais a página: a camada é transparente e a tela do jogo esmaece por baixo dela. O esmaecer anima só a opacidade da área das telas, no compositor do navegador. A troca de tema não usa mais uma captura da tela, que congelava o fundo. A constelação passou a ser desenhada em no máximo 1,5× a resolução da tela. | [Arte · Movimento de entrada e saída](../../docs/arte/README.md#movimento-de-entrada-e-saída) |
| Troca de idioma suave | Os textos se fundem em 0,4 s: o antigo esmaece enquanto o novo aparece no mesmo lugar. Só a área das telas e a barra do topo participam; o fundo segue ao vivo. | [Arte · Troca de idioma na edição Pro](../../docs/arte/README.md#troca-de-idioma-na-edição-pro) e [Configurações](../../docs/modulos/configuracoes.md) |
| Esmaecer nas trocas de tela | Abrir o jogo, entrar e sair dos menus e começar a partida usam um esmaecer: a tela some na primeira metade do tempo e a nova aparece na segunda. | [Interface · Percursos com animação](../../docs/modulos/interface.md#percursos-com-animação) |
| Contraste e cor do fundo | No tema escuro, todos os símbolos do fundo usam o verde-lima da marca (`#D7FF4A`), com opacidade de 16 a 21% (antes, 10 a 13%). No claro, ficam em azul (`#5F9BD6`), com opacidade de 30 a 39% (antes, azul mais claro com 22 a 29%). | [Arte · Fundo dinâmico na edição Pro](../../docs/arte/README.md#fundo-dinâmico-na-edição-pro) |

### O que não pertence a nenhum módulo

- **Quatro alternativas à constelação.** A [prévia das transições do fim da partida](../../assets/Previa-transicoes-fim-de-partida.html) simula a tela do jogo e o resumo, com o fundo animado, e toca quatro transições de 1 s, nos dois temas e em câmera lenta:
  - **Cronômetro:** um mostrador surge e o ponteiro dá duas voltas; a primeira varre o jogo para fora, o mostrador marca o tempo da partida e a segunda desenha o resumo;
  - **Linha de chegada:** uma faixa quadriculada cruza a tela com o fantasma correndo na frente; a primeira passada apaga o jogo e a segunda desenha o resumo;
  - **Gráfico de barras:** dez barras, uma por questão, sobem até a altura do tempo de cada resposta, cobrem a tela e descem em cascata revelando o resumo;
  - **Explosão de pontos:** a pontuação salta no centro, uma onda se espalha e confetes com símbolos explodem e caem enquanto o resumo aparece.

  As quatro foram mostradas no chat como GIFs. Nenhuma foi colocada no jogo: a constelação continua até o autor escolher.
- **Interpretação de "a cor verde que você usou para os símbolos".** Entendida como o verde-lima da marca, o mesmo do logotipo, dos ícones dos modos selecionados e do botão Iniciar jogo.
- **Interpretação de "transições dos símbolos que estão animados".** Entendida como os ícones dos modos e o símbolo da caixa de pontuação, além da própria constelação, que passou a durar 1 s.
- **Botão Conferir.** Foi aplicado o visual antigo, mas a posição atual foi mantida (ao lado do campo no computador e no teclado na tela no celular), para que a partida continue cabendo na tela do celular.
- **Troca de tema e legibilidade.** A seção de arte pede que o texto não se misture ao fundo durante a troca. Numa passagem suave, há um instante em que texto e fundo têm tons próximos. A curva de tempo escolhida acelera no meio, para que esse instante seja o mais curto possível.
- **Novos comandos de console.** `testFade()` toca o esmaecer sem trocar de tela. `VEIL.backdrop` liga a cobertura antiga da constelação. O tutorial foi atualizado.

### Verificação

- **Troca de tema.** Em câmera lenta, as cores de dez elementos foram lidas em 14 instantes. A maior diferença de progresso entre eles foi de 0,7%. A troca foi conferida nos dois sentidos, pelo topo e por Configurações, com o foco voltando ao botão.
- **Transições.** Capturas do esmaecer, da constelação com o fundo visível e da fusão dos textos na troca de idioma, nos dois temas. Depois de cada transição, a tela fica com opacidade total e os controles voltam a responder.
- **Fantasma e botão.** Capturas do fantasma de contorno no resumo e no menu e do botão Conferir resposta no computador, no iPhone 13 e no iPhone SE, sem estouro horizontal.
- **Duração.** Migração conferida: 3,2 s (versão 1) e 2 s (versão 2) viram 1 s; 5 s e 2,5 s continuam; 8 s vira 5 s.
- **Alternativas.** As quatro animações foram capturadas quadro a quadro nos dois temas, sem erros no console.
- **Regressão.** Os testes anteriores passaram de novo: geração, pontuação, partidas nos três modos, fantasma, pausa e retomada, estatísticas, backup, teclado no celular, comandos do tutorial e movimento reduzido.

## Pedido 5 · Explosão de pontos no fim da partida e gráfico de velocidade

> Gostei da quarta animação. Ela será a animação de conclusão da partida.
>
> Modificações da animação:
> - deixar um pouco mais lenta
>
> Utilize a animação do gráfico para representar a velocidade com a qual o jogador respondeu cada pergunta.
>
> Ela será uma opção para visualizar a velocidade das respostas do usuário.

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.4.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| A quarta animação conclui a partida | A explosão de pontos da prévia foi levada para o jogo e substituiu a constelação na passagem do jogo para o resumo. A pontuação da partida salta no centro, um anel se espalha e 34 peças de confete, entre símbolos e fitas nas cores das operações, explodem, giram e caem. A tela do jogo esmaece e recua; aos 45% do tempo o conteúdo troca e aos 52% o resumo começa a aparecer, por baixo do confete. O fundo animado continua à vista. O código da constelação saiu do jogo e continua no histórico do Git. | [Arte · Movimento de entrada e saída](../../docs/arte/README.md#movimento-de-entrada-e-saída) e [Interface · Percursos com animação](../../docs/modulos/interface.md#percursos-com-animação) |
| Um pouco mais lenta | A explosão dura 40% a mais que a duração de Configurações: 1,4 s no padrão de 1 s, contra 1 s na prévia. O esmaecer das outras telas não mudou. O botão de Configurações virou **Testar explosão**, e o texto da duração explica a diferença. | [Configurações](../../docs/modulos/configuracoes.md) |
| O gráfico representa a velocidade de cada resposta | A animação do gráfico de barras virou um gráfico no resumo: uma barra por questão, na cor da operação, subindo do chão em cascata. A altura é o bônus de velocidade da questão, de 0 a 10. O tempo da resposta fica em cima de cada barra, a mais rápida ganha uma estrela, as questões com erro ganham uma faixa vermelha no topo e uma linha tracejada marca a média. Tocar numa barra mostra a conta, o tempo, os erros e a velocidade dela. | [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) e [Pontuação · Onde os pontos aparecem](../../docs/modulos/pontuacao.md#onde-os-pontos-aparecem) |
| Uma opção para ver a velocidade | Acima das questões do resumo, um seletor oferece **Tabela** e **Velocidade**. A tabela continua como antes. A escolha fica guardada nas preferências e vale para os próximos resumos. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados), [Configurações](../../docs/modulos/configuracoes.md) e [Armazenamento](../../docs/modulos/armazenamento.md) |

### O que não pertence a nenhum módulo

- **Interpretação de "velocidade".** A altura da barra é o bônus de velocidade, e não o tempo. Assim, a barra mais alta é a resposta mais rápida, como a palavra pede. Na prévia, as barras subiam até o tempo de cada resposta, ou seja, a mais alta era a mais lenta. O tempo em segundos continua visível, em cima de cada barra.
- **Interpretação de "uma opção".** Entendida como uma escolha dentro do resumo, ao lado da tabela, e não como mais uma transição. A transição do fim da partida é só a explosão.
- **Interpretação de "um pouco mais lenta".** 40% a mais, por um fator ajustável (`BOOM.stretch`), para que a explosão acompanhe a duração escolhida em Configurações. Com o máximo de 5 s, ela dura 7 s.
- **Partidas longas.** Com 20 ou 30 questões, as barras ficam finas no celular. Para não exigir toques precisos, arrastar o dedo sobre o gráfico seleciona a barra mais próxima. Só os rótulos da barra mais rápida e da selecionada ficam visíveis, e a linha de números embaixo mostra a primeira questão e as múltiplas de 5.
- **Tutorial.** O [tutorial da animação de transição](../../docs/tutorial-animacao-transicao.md) foi reescrito para a explosão: testar com `testBoom()` e `boomFrame(p)`, adicionar símbolos ao confete, mudar os componentes e o movimento, com receitas prontas. Ganhou também uma seção sobre a animação do gráfico de velocidade.
- **Prévias no chat.** Duas gravações em GIF foram mostradas no chat: a explosão no fim de uma partida, nos dois temas, e o gráfico de velocidade, com as barras subindo e a seleção de barras.

### Verificação

- **Explosão.** Tocada pelo botão, pelo console e no fim de partidas reais e de exemplo. Com a duração em 1 s, durou cerca de 1,45 s, e ao fim não sobrou nenhuma animação nem peça na tela. Quadros congelados e gravações em câmera lenta conferidos nos dois temas. Com movimento reduzido, o resumo aparece na hora.
- **Gráfico.** Alternância com a tabela, detalhe de cada barra pelo toque e pelo teclado, seleção arrastando o dedo com 30 questões, escolha guardada depois de recarregar e valor inválido corrigido para **Tabela**. Sem estouro horizontal no iPhone 13 e no iPhone SE, em português e inglês.
- **Regressão.** Os testes anteriores passaram de novo: geração, pontuação, partidas nos três modos, fantasma, pausa e retomada, estatísticas, backup, teclado no celular, troca de tema sincronizada, migração da duração e comandos do tutorial.

## Pedido 6 · Tabela sem a base, tela sem arrastar para os lados e fantasma opcional

> Modificações pedidas:
>
> Na tabela do resultado do jogo, retirar a coluna da base. Não é necessária para o jogador.
>
> Motivo: o tamanho da tabela está fazendo a tela poder ser arrastada para os lados, não quero que a tela seja arrastável para os lados para facilitar o manuseio do aplicativo.
>
> Ao aplicar a fonte humanista, a tela do jogo expande mais que a resolução do meu celular, ela deve ficar no mesmo tamanho para evitar ter que arrastar para os lados. Apenas ela está acontecendo isso.
>
> Vamos tornar a feature do fantasma uma opção escolhível (desligada por padrão). Percebi que ela me distrai e me faz senti que perdi, esse sentimento não faz a pessoa querer mais o jogo. Adicione um botão alternavel que liga o modo de visualização do progresso do fantasma na partida e nos resultados dela.
>
> Quando o modo fantasma estiver desligado, ele continua registrando o progresso, mas, não mostra na barra de progresso para não distrair e também não mostra a comparação da partida da atual com a melhor partida do fantasma. Para a comparação no final da partida, coloque um botão alternavel que mostra a comparação caso o jogador queira.  (Esse botão deve ter um fantasminha igual ao que geralmente tem, e ao apertar ele, em mostra a mensagem da comparação partida atual vs melhor, igual você fez antes).

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.5.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tirar a coluna da base | A tabela do resumo mostra a conta, o tempo, os erros, o bônus e os pontos de cada questão. O total da base continua no quadro de pontuação, ao lado do total de velocidade. | [Pontuação · Onde os pontos aparecem](../../docs/modulos/pontuacao.md#onde-os-pontos-aparecem) e [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) |
| A tela não pode ser arrastada para os lados | A página foi travada na largura do aparelho. As grades do menu, do resumo, das estatísticas e das configurações deixaram de crescer além da tela. No celular, a tabela usa espaçamentos menores, a coluna da conta quebra em duas linhas quando precisa e a coluna **#** some em telas de até 380 px. Se mesmo assim a tabela não couber, a letra dela diminui. As abas das estatísticas viraram quatro colunas iguais. | [Interface · Durante a partida](../../docs/modulos/interface.md#durante-a-partida) e [Configurações](../../docs/modulos/configuracoes.md) |
| A fonte humanista alarga a tela | A conta da partida, os títulos, os números grandes e os botões de escolha diminuem a letra só o necessário para caber. As quatro teclas de cada linha do teclado na tela dividem a largura por igual, e **Conferir resposta** quebra em duas linhas se não couber. Os números da tabela passaram do negrito extra para o negrito comum. | [Configurações](../../docs/modulos/configuracoes.md) e [Interface · Durante a partida](../../docs/modulos/interface.md#durante-a-partida) |
| Fantasma opcional, desligado por padrão | Um interruptor na linha do fantasma, acima de **Iniciar jogo**, e o ajuste **Configurações → Fantasma** ligam e desligam o fantasma. Desligado, a barra de progresso não mostra o marcador nem a vantagem ou o atraso, o ícone do menu fica parado e apagado e o texto avisa que os melhores tempos continuam guardados. O jogo continua gravando o melhor tempo de cada configuração. | [Partida · Fantasma do recorde](../../docs/modulos/partida.md#fantasma-do-recorde), [Configurações](../../docs/modulos/configuracoes.md) e [Armazenamento](../../docs/modulos/armazenamento.md) |
| Botão para ver a comparação | No quadro de pontuação do resumo, o botão **Comparar com o fantasma**, com o mesmo fantasminha do menu e uma seta, mostra e esconde a mensagem da partida atual contra a melhor, com os mesmos textos de antes: a vitória e por quanto, o atraso ou o nascimento do fantasma. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) e [Arte · Interruptor do fantasma](../../docs/arte/README.md#interruptor-do-fantasma) |

### O que não pertence a nenhum módulo

- **Causa provável da fonte humanista.** No iPhone, a **Humanista** usa a Gill Sans. Os textos mais grossos do jogo, como a conta da partida, pediam um peso que o iPhone atende com a Gill Sans UltraBold, que é muito mais larga que as outras fontes. A conta e os números do resumo passavam da largura da tela. Isso não aparecia nos testes porque a Gill Sans não existe no ambiente de testes, que usava no lugar uma fonte estreita.
- **Como foi testado sem o iPhone.** Para simular a Gill Sans larga, foi criada uma fonte de teste com as letras alargadas em até 45% nos pesos grossos, mais larga que a Gill Sans real. Com ela, cada tela foi medida em 320 px, iPhone SE e iPhone 13, em português e inglês. Ainda falta conferir num iPhone de verdade.
- **Problemas encontrados pelas medições.** Além da tabela, as medições acharam outras telas que já passavam da largura em celulares pequenos, em qualquer fonte: as configurações e o menu em 320 px, as abas das estatísticas e a caixa de pontuação do resumo. Todas foram corrigidas, porque o pedido era que nenhuma tela pudesse ser arrastada para os lados.
- **Calendário das estatísticas.** O calendário continua rolando para os lados dentro da própria caixa, como antes, porque mostra vários meses lado a lado. A página não se move.
- **Interpretação do botão de comparação.** O botão existe com o fantasma ligado e desligado. Desligado, o resumo abre com a comparação escondida; ligado, abre com ela à vista, e o botão pode escondê-la. Assim o jogador sempre decide se quer ver.
- **Interpretação de "botão alternável que liga o modo de visualização".** O interruptor ficou na linha do fantasma do menu, ao lado do texto sobre o fantasma, e também nas Configurações. Os dois mudam o mesmo ajuste, guardado com as outras preferências.
- **Modo Foco.** O Foco não tem fantasma, então o resumo do Foco não tem o botão de comparação. O aviso de que as contas da partida atualizaram o mapa da tabuada não é uma comparação com o fantasma, por isso continua aparecendo com o fantasma ligado ou desligado.
- **Nascimento do fantasma.** Na primeira partida de uma configuração, com o fantasma desligado, a cena do nascimento acontece quando o jogador abre a comparação. Se ele fechar e abrir de novo, o fantasma já aparece levitando. O comando `demoGhost()` do tutorial abre o resumo de exemplo com a comparação à vista, mesmo com o fantasma desligado.
- **Partidas e preferências antigas.** Quem já usava o jogo passa a ter o fantasma desligado, como pedido. Os melhores tempos já gravados continuam guardados e voltam a aparecer ao ligar o fantasma.
- **Prévias no chat.** Capturas de tela do celular foram mostradas no chat: o menu com o interruptor, o resumo com a comparação fechada e aberta, a tabela sem a base e a partida com a fonte humanista.

### Verificação

- **Largura.** Menu nos três modos, partida com as contas mais longas de cada dificuldade, resumo com tabela e gráfico, nascimento do fantasma, estatísticas, configurações e ajuda, medidos em 320 px, iPhone SE e iPhone 13, nas quatro fontes, em português e inglês, com resumos de pior caso como `678 − 12 345 = −11 667` e `29 997 ÷ 8 = 3 749,625`, com 59 s e 9 erros. Nenhuma página ficou mais larga que a tela e nenhum texto ficou cortado, só o calendário rola dentro da própria caixa.
- **Fantasma.** Desligado num estado novo e num estado antigo sem o ajuste. Desligado, o registro é gravado sem aparecer na partida. O botão abre e fecha a comparação, e a primeira abertura mostra o nascimento. Ligado, aparecem o marcador e a vantagem, e o resumo abre com a comparação à vista. O interruptor do menu e o ajuste das configurações mudam o mesmo valor. A troca de idioma mantém a comparação aberta. O Foco não tem botão. O `demoGhost()` não grava nada.
- **Regressão.** Os testes anteriores passaram de novo: geração, pontuação, partidas nos três modos, pausa e retomada, estatísticas, backup, teclado no celular, troca de tema sincronizada, explosão, gráfico de velocidade, migração da duração e comandos do tutorial.

## Pedido 7 · Animações no computador e borda no gráfico

> Tendo em vista as diferentes demandas entre a versão de desktop e de aparelho móvel, será que não é melhor separar as versões do site para cada tipo de aparelho ? Como os programadores profissionais fazem nos seus projetos ?
>
> Dito isso, requisito as seguintes modificações que precisam ser corrigidas no desktop:
>
> No menu de partida concluída:
>
> * ao passar o cursor do mouse sobre as colunas do gráfico, a borda da coluna sobre a qual o mouse está em cima deve ficar com a borda preta (aproveite o efeito que você construiu para o mesmo efeito de borda no celular)
>
> Não estão ocorrendo:
>
> * as transições entre os diferentes menus
> * transição suave da troca de texto
> * transição do tema claro/escuro
> * a animação dos símbolos do fundo
> * a animação dos símbolos da animação da caixa de tutorial "como funciona o jogo?" (a animação de constelação)
> * a aniamação de explosão.
>
> Por quê as animações não estão aparecendo ?

Logo depois, sobre o branch:

> Lembre-se que já há uma branch para inserir essas modificações , você sabe qual é né?

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.6.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Borda preta na coluna sob o cursor | No computador (aparelhos com mouse), a barra sob o cursor ganha a mesma borda da barra selecionada no toque do celular: um contorno fino da cor do painel e, por fora, um contorno de 2 px na cor do texto, preto no tema claro. Numa barra com erro, a faixa vermelha do topo continua visível. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) e [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) |
| Animações que não apareciam | **Causa:** o jogo obedecia ao aviso de "reduzir movimento" que o sistema manda aos sites. Esse aviso é ligado quando os **efeitos de animação** do Windows (Configurações › Acessibilidade › Efeitos visuais) ou o **Reduzir movimento** do macOS estão ativos. Com ele, o jogo desligava de uma vez o fundo, as trocas de tela, de texto e de tema, a constelação da ajuda e a explosão. O celular não mandava o aviso, por isso lá tudo funcionava. **Correção:** novo ajuste **Configurações → Animações**, com **Ligado** (padrão), **Seguir o sistema** e **Desligado**. As regras de CSS que dependiam do aviso do sistema passaram a depender de uma classe na raiz da página, ligada só quando o jogador escolhe desligar as animações. | [Configurações](../../docs/modulos/configuracoes.md), [Interface · Percursos com animação](../../docs/modulos/interface.md#percursos-com-animação), [Arte · Tipografia e movimento](../../docs/arte/README.md#tipografia-e-movimento) e [tutorial da animação](../../docs/tutorial-animacao-transicao.md) |

### O que não pertence a nenhum módulo

- **Separar as versões para computador e celular.** A pergunta foi respondida na conversa principal do projeto, e não neste pedido. O jogo continua num único arquivo, que se adapta ao aparelho.
- **Por que as animações não apareciam.** A explicação em linguagem simples, dada na conversa, está na tabela acima.
- **Branch.** O trabalho foi feito no branch `claude/quirky-allen-mxm14t`, como pedido. Um branch temporário com o mesmo commit, `claude/project-thread-nkhtgi`, ficou no GitHub porque a exclusão foi recusada; pode ser apagado.
- **Publicação.** A página privada do jogo foi atualizada no mesmo endereço.

### Verificação

- **Causa confirmada.** Num navegador de computador simulando o movimento reduzido do sistema, a versão 3.5 ficou sem as animações do fundo; a 3.6, com **Animações** em **Ligado**, manteve as 39 animações do fundo. Com **Seguir o sistema**, a classe que desliga as animações foi aplicada; sem o aviso do sistema, não.
- **Capturas de tela.** Feitas em 1366 × 820, com o movimento reduzido simulado: o menu com o fundo animado, a explosão no meio, a borda na barra sob o cursor e o novo ajuste nas Configurações.
- **Erros.** Nenhum erro no console.

## Pedido 8 · Pausa, Espaço, campo de resposta e bônus do acerto

> Modificações para a versão de desktop:
>
> No desktop, o campo "digite aqui" (dentro de onde se dever colocar a resposta) está descentralizado (conforme print em anexo), por favor, centralize-o
>
> Coloque para que o botão espaço, na versão de desktop, pause o jogo, ao invés do esc
>
> Modificações para ambas versões:
>
> Ao apertar o botão de pausar a partida está indo de volta para o menu do jogo, ele deve apenas pausa o timer
>
> Se a pessoa pausar a partida, o timer para, se ela digitar novamente ou clicar dentro do campo para digitar, a partida deve recomeçar
>
> A partida em pausa deve causar uma transparência nos elementos que apresentam as operações na tela,  sinalizando que a partida está pausada.
>
> Ao retornar esse efeito deve desaparecer. (sugira efeitos que indiquem que a partida foi retomada)
>
> O efeito que mostra os valores do bônus e tempo de resposta após a resposta correta estão surgindo no meio das operações da vez atual, eles não devem ficar por baixo do texto ou sobrepor o texto da operação atual.
>
> Coloque num lugar diferente (me mostre opções para que eu possa escolher a melhor)

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.7. As opções pedidas ficaram em teste nas Configurações até a escolha do pedido 9.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Centralizar o campo | O campo passou para o centro do painel, embaixo da conta, com **Conferir resposta** ao lado. Esta solução foi desfeita no pedido 9. | [Interface · Durante a partida](../../docs/modulos/interface.md#durante-a-partida) |
| Espaço pausa no computador | **Espaço** pausa e retoma; **Esc** só fecha janelas. As dicas da partida e da ajuda passaram a mostrar **Espaço**. | [Partida · Digitação e conferência](../../docs/modulos/partida.md#digitação-e-conferência) |
| Pausa só congela o timer | O botão ⏸ deixou de levar ao menu. Ele congela os dois relógios e vira ▶. | [Partida · Pausa e retomada](../../docs/modulos/partida.md#pausa-e-retomada) |
| Retomar digitando ou clicando no campo | Digitar, clicar ou tocar no campo, apertar **Espaço** ou tocar em ▶ retoma a partida; o número digitado entra no campo. | [Partida · Pausa e retomada](../../docs/modulos/partida.md#pausa-e-retomada) |
| Transparência na pausa | A conta, o campo e o teclado na tela ficam transparentes, e um aviso **Pausado** aparece acima da conta. | [Arte · Sinais durante a partida](../../docs/arte/README.md#sinais-durante-a-partida) |
| Efeitos de retomada (opções) | Três opções para escolher em **Configurações → Efeito ao retomar**: **Foco** (a conta sai de um desfoque e cresce até o tamanho normal), **Pulso** (um anel na cor da operação se expande em volta do painel) e **Valendo!** (um selo aparece e some). | Substituídas no pedido 9 |
| Bônus fora da conta (opções) | Três posições em **Configurações → Bônus do acerto**: **Nos pontos** (acima do contador de pontos), **Ao lado** (à direita da conta) e **Embaixo** (um selo abaixo do campo). | Escolha registrada no pedido 9 |

### O que não pertence a nenhum módulo

- **Medida do "digite aqui".** Na captura enviada, o texto estava centralizado na horizontal, mas um pouco abaixo do meio da caixa, e o cursor piscava no meio dele. A primeira leitura do pedido foi que o campo inteiro estava fora do centro da conta.
- **Prévias no chat.** Capturas do computador mostraram o campo, a pausa, as três posições do bônus e o selo **Valendo!**, e uma do celular mostrou a pausa.

### Verificação

- **Pausa.** Em computador e celular, o tempo da questão ficou parado durante a pausa e voltou a correr ao digitar. O número digitado entrou no campo.
- **Centralização.** Os centros do painel, da conta e do campo coincidiram em 1366 px e em 390 px.
- **Erros.** Nenhum erro no console.

## Pedido 9 · Escolhas da pausa e do bônus

> Centralização:
>
> * Não gostei da centralização da caixa de resposta, volte a como estava antes
> * Centralize apenas o texto (digite aqui) dentro da caixa de resposta com a própria caixa em que o texto está
>
> Modelos do bônus do acerto:
>
> * Gostei do modelo de bônus acima do indicador de pontos
>
> Efeito da pausa:
>
> * Gostei da caixinha de aviso acima da operação e do efeito de transparência
>
> Efeito de retomar:
>
> * Tem um lugar que se eu clicar fora dele, o botão de pausar (espaço), não permite que eu retome a partida. (print da área falada em anexo)
> * o efeito atual está fazendo um movimento de crescer rapidamente até o tamanho atual, não é necessário.
> * apenas volte à transparência que estava quando a partida está em vigor

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.7.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Caixa de resposta como antes | O campo voltou a ficar ao lado de **Conferir resposta**, com os dois centralizados juntos. | [Interface · Durante a partida](../../docs/modulos/interface.md#durante-a-partida) |
| Centralizar só o texto **digite aqui** | Vazio, o campo usa o tamanho de letra do texto **digite aqui**, que fica no centro exato da caixa, também na vertical. O cursor só aparece ao digitar, para não cortar o texto ao meio. | [Interface · Durante a partida](../../docs/modulos/interface.md#durante-a-partida) |
| Bônus acima do indicador de pontos | Ficou só esta posição. No celular, aparecem só os pontos, dentro do contador. As opções **Ao lado** e **Embaixo** foram retiradas. | [Interface · Durante a partida](../../docs/modulos/interface.md#durante-a-partida), [Pontuação · Onde os pontos aparecem](../../docs/modulos/pontuacao.md#onde-os-pontos-aparecem) e [Arte · Sinais durante a partida](../../docs/arte/README.md#sinais-durante-a-partida) |
| Aviso e transparência da pausa | Mantidos como na versão 3.7. | [Partida · Pausa e retomada](../../docs/modulos/partida.md#pausa-e-retomada) |
| Espaço não retomava depois de clicar fora | Ao clicar no fundo, a própria área do jogo recebia o foco e o **Espaço** só era aceito com o foco no campo ou na página. Agora ele vale com o foco em qualquer lugar, menos em outros botões e campos. A borda azul que aparecia em volta da área do jogo foi retirada. | [Partida · Pausa e retomada](../../docs/modulos/partida.md#pausa-e-retomada) |
| Retomar sem movimento | Os três efeitos de retomada e o ajuste **Efeito ao retomar** foram retirados. A conta só volta da transparência, em 0,25 s. | [Arte · Sinais durante a partida](../../docs/arte/README.md#sinais-durante-a-partida) |

### O que não pertence a nenhum módulo

- **Preferências de teste.** Os ajustes **Efeito ao retomar** e **Bônus do acerto** saíram das Configurações. Quem já os tinha guardado os perde ao abrir o jogo, sem efeito no restante.

### Verificação

- **Espaço depois de clicar fora.** Clique no fundo, **Espaço** pausou, **Espaço** retomou; clique no fundo, **Espaço** pausou e digitar `3` retomou com `3` no campo; clique em ⏸ e **Espaço** retomou.
- **Texto centralizado.** Em 1366 px, o centro do texto **digite aqui** coincidiu com o centro da caixa nas duas direções.
- **Erros.** Nenhum erro no console.

## Pedido 10 · Registrar os pedidos nos módulos

> Cara, você se esqueceu ou não viu que no outro chat eu pedi para que todo novo pedido fosse inserir.
>
> Está numa das mensagens que mandei na seção que não está aqui nesse projeto, infelizmente não consegui colocar a seção aqui nesse projeto.
>
> Aqui está o que pedi lá, siga a estrutura do arquivo que você tinha criado lá:
>
> Já que houveram novas adições aos conteúdos do jogo, adeque os arquivos dos módulos que descrevem as áreas que tiveram novas adições para que eles reflitam as modificações.
>
> Acrescente os pedidos feitos aqui dentro das áreas corretas dos módulos de acordo com a área que você detectar que o pedido pertence. O que não pertencer a nenhum modo, acrescente um documento dentro de arquivos-ia que registre os prompts feitos aqui.
>
> Escreva nesse documento o que eu pedi e as atitudes que você realizou.
>
> Aqui foi uma das coisas que você respondeu:
>
> * Os sete módulos e a seção de arte: receberam parágrafos "Na edição Pro" com tudo o que a edição Pro trouxe, incluindo os novos modos, o fantasma e o backup. Cada ajuste deste pedido foi para o módulo da sua área.
> * Registro em `arquivos-ia`: o documento arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md traz os dois pedidos que você fez nesta conversa, palavra por palavra. Para cada pedido, ele diz o que foi feito e em qual módulo ficou registrado, e separa o que não pertence a nenhum módulo.
>
> Preciso que você me diga se você quer que eu peça as regras que a ia que memorizou algumas regras que pedi na memória dela faça um resumo para você.
>
> Faça uma orientação em texto para eu colocar para você no menu de contexto, ela deve refletir a regras e práticas que estamos fazendo aqui, para que você siga-as.
>
> Faça as atualizações que pedi nos documentos que você deixou de atualizar.

### O que foi feito

- **Módulos.** Os pedidos 7 a 9 foram registrados em [Configurações](../../docs/modulos/configuracoes.md), [Partida](../../docs/modulos/partida.md), [Interface](../../docs/modulos/interface.md), [Pontuação](../../docs/modulos/pontuacao.md) e na [seção de arte](../../docs/arte/README.md), cada um na área a que pertence, com novos itens em **Como verificar**.
- **Notas e tutorial.** As [notas da edição Pro](../../docs/edicao-pro.md) ganharam as seções das versões 3.6 e 3.7. O [tutorial da animação](../../docs/tutorial-animacao-transicao.md) explica o novo ajuste **Animações**. O `README.md` passou a citar a versão 3.7.1.
- **Este documento.** Os pedidos 7 a 10 foram acrescentados aqui, palavra por palavra, na mesma estrutura dos anteriores, em vez de criar um documento novo, porque continuam a mesma série de trabalho na edição Pro.
- **Resumo das regras da outra conversa.** Foi pedido ao jogador que trouxesse o resumo das regras memorizadas na outra conversa, para conferir se alguma ainda não está sendo seguida.
- **Orientação para as instruções do projeto.** Foi entregue na conversa um texto com as regras e práticas deste projeto, para ser colado nas instruções. As mesmas regras foram guardadas na memória do projeto.

## Pedido 11 · Co-autoria no histórico e junção ao main

> Ok, vamos colacor o documento da regras no repositorio que você achar melhor quando o documento estiver revisado e pronto.
>
> Quero que você reescreva o historico da branch mantendo as coisas como estão.
>
> Pode acrescentar a regra da versão estável, inclusive, já pode fazer a junção da versão atual com a main. (rebase é melhor né ?)
>
> Preciso de exemplos das vantagens das outras regras que você sugeriu.
>
> Preciso entender melhor como funciona essa sugestão aqui: "Usar um pedido por mensagem sempre que possível, para cada um virar um registro e um commit separados."

| Pedido | O que foi feito | Onde está registrado |
|---|---|---|
| Documento de regras no repositório quando estiver revisado | Ainda não foi enviado. O documento espera a revisão do jogador. | Arquivo de regras do projeto (fora do repositório) |
| Reescrever o histórico do branch mantendo as coisas como estão | Os sete commits que tinham o Claude como autor passaram a ter o jogador como autor. A linha de co-autoria do Claude e a linha da sessão continuaram em todos. Datas, mensagens e arquivos ficaram iguais. | Histórico do branch `claude/quirky-allen-mxm14t` |
| Regra da versão estável | Entrou no documento de regras: versão estável e aprovada é juntada ao `main` por pull request. | Arquivo de regras do projeto (fora do repositório) |
| Juntar a versão atual ao `main` (rebase?) | A versão 3.7.1 foi juntada ao `main` pelo pull request 6, com merge normal, e não com rebase. | Este documento |
| Exemplos das vantagens das regras sugeridas e explicação de "um pedido por mensagem" | Respondido na conversa. | Conversa do projeto |

### O que não pertence a nenhum módulo

- **Histórico reescrito.** Os códigos de todos os commits do branch mudaram, porque o código de um commit depende do autor e do commit anterior. O conteúdo de cada commit foi comparado com o antigo, um a um, e é idêntico. Links antigos para commits, como os citados nas conversas, deixam de funcionar. O único código citado nos documentos atuais, no [tutorial da animação](../../docs/tutorial-animacao-transicao.md), foi trocado pelo novo. Registros antigos em `arquivos-ia/relatorios` não foram alterados.
- **Cópia de segurança.** O histórico antigo foi guardado num arquivo de backup do Git (`historico-antes-coautoria.bundle`) nos arquivos do projeto, fora do repositório.
- **Por que merge e não rebase.** O merge junta o branch ao `main` sem mudar nenhum commit e deixa registrado o momento da junção, que pode ser desfeito com um único passo. O rebase reescreveria os commits de novo, e o ganho de um histórico em linha reta não compensa aqui.

### Verificação

- `git diff` entre o histórico antigo e o novo: vazio. A árvore de arquivos de cada um dos dez commits é igual à do commit antigo correspondente.
- Os dez commits do branch têm `helvecior` como autor e as linhas `Co-Authored-By` do Claude e `Claude-Session`.
- Depois da junção, o `main` contém o último commit do branch.

## Pedido 12 · Gráfico do resumo, tabela e tema escuro

> Gostaria de corrigir um detalhe:
>
> 1. no gráfico do fim da partida:
>    1. Quando os números do valor de tempo-resposta se alinham com a linha da média, está embolando o texto com a linha. por favor faça uma solução para isso.
>    2. No gráfico do resultado, os números das colunas que ficam nos cantos não estão alinhados com sua colunas.
>    3. Coloque o texto e a estrela em ouro com o fundo brilhando um pouco do melhor resultado da partida
>    4. quando a pessoa clicar dentro da coluna do resultado, ao clicar fora ela deve conseguir sair da amostra do resultado e voltar para o texto que explica a estrela e que se pode consultar as questões de cada operação.
>
> 2. Faça um tabela bonita para os resultados da partida, ela está muito simples.
> 3. O tema escuro está muito escuro, pouco contraste entre o fundo e os componente (caixas) que tem informações.

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.8.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Tempo embolando com a linha da média | Cada tempo em cima das barras ganhou um fundo arredondado da cor do painel, acima da linha; a linha passa por trás do número. | [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) |
| Tempos das pontas desalinhados | Os tempos da primeira e da última barra eram encostados nas bordas do gráfico, para não sair dele. Agora ficam centralizados sobre a barra, como os demais. | [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) |
| Melhor resultado em ouro | A estrela e o tempo da resposta mais rápida ficam em ouro (`#FFCF4D` no escuro, `#A26C00` no claro), num selo com fundo dourado claro e um brilho que pulsa devagar. Na tabela, a mesma questão tem o número em ouro com ★ e a linha levemente dourada. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) e [Arte · Paleta](../../docs/arte/README.md#paleta) |
| Sair da barra selecionada | Clicar ou tocar em qualquer lugar fora das barras desfaz a seleção, e o texto abaixo do gráfico volta a explicar a estrela e o toque nas barras. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) e [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) |
| Tabela mais bonita | Número da questão num selo da cor da operação, sinal da conta colorido, resultado em negrito, traço cinza quando não há erro e selo vermelho quando há, medidor da velocidade ao lado do bônus, linhas alternadas, cabeçalho com fundo próprio e total numa faixa separada. | [Arte · Tabela do resumo](../../docs/arte/README.md#tabela-do-resumo) |
| Tema escuro com pouco contraste | Os painéis passaram de `#131821` para `#1A212C`, os campos e botões também clarearam, os contornos ficaram mais visíveis e cada painel ganhou um fio de luz na borda de cima. O fundo continua `#0B0D12`. | [Arte · Paleta](../../docs/arte/README.md#paleta) |

### O que não pertence a nenhum módulo

- **Medidor do bônus no celular.** Em telas de até 480 px, o medidor some e as colunas ficam mais justas, para a tabela não alargar a tela, regra da versão 3.5.
- **Prévias no chat.** Capturas do gráfico e da tabela nos dois temas e do menu no tema escuro.

### Verificação

- **Clique fora.** Tocar na barra 4 mostrou a questão; clicar fora do gráfico voltou ao texto explicativo e não deixou barra selecionada.
- **Largura.** Resumo com 30 questões de pior caso (`678 − (−12 345) = 13 023`, 59 s, 9 erros) em 320, 375 e 390 px, nas fontes Sistema e Humanista: a página e a tabela não ficaram mais largas que a tela.
- **Erros.** Nenhum erro no console.

## Pedido 13 · Um único arquivo de pedidos

> Você recomenda um único arquivo do prompt da versão pro ?
>
> Então aqueles outros arquivos de prompts são desnecessários ? Pode apagar os outros documentos dentro de prompts e os relatorios também já que encontramos um modelo que junta os prompts com os relatorios e fica em um lugar só.

O pedido veio depois de uma avaliação da organização do repositório, feita na conversa, que recomendou um único arquivo de pedidos com índice no topo.

### O que foi feito

O jogo não mudou e continua na versão 3.8.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Um único arquivo de prompts da edição Pro? | Sim. Este documento passa a ser o único registro de pedidos do projeto. Ele ganhou um índice no topo, com o número, o assunto e a versão de cada pedido. | [Índice](#índice) |
| Apagar os outros documentos de `prompts` | Os três pedidos anteriores à edição Pro (pontuação, estatísticas e animação de abertura) foram copiados palavra por palavra para a seção de histórico. Depois, os três arquivos foram apagados. | [Histórico: antes da edição Pro](#histórico-antes-da-edição-pro) |
| Apagar os `relatorios` | O que só existia nos dois relatórios foi levado para o histórico: os recursos descartados das estatísticas e os motivos, as decisões sobre a leitura dos números e as etapas e testes da transição dos menus. O que já estava nos módulos virou link. Depois, a pasta foi apagada. | [Histórico: antes da edição Pro](#histórico-antes-da-edição-pro) |

### O que não pertence a nenhum módulo

- **README.** O item "Consultar pedidos anteriores" agora diz que todos os pedidos estão neste documento.
- **Links corrigidos no texto copiado.** O relatório das estatísticas apontava para `estatisticas.md` na mesma pasta, e o da transição para `assets/arte/Previa-dos-menus.html`. No histórico, os links levam a `docs/modulos/estatisticas.md` e `assets/Previa-dos-menus.html`, onde os arquivos estão.
- **Regras do projeto.** A regra sobre a pasta `arquivos-ia/relatorios` no arquivo de regras ficou sem efeito. Ela será revista junto com as outras regras.

### Verificação

- Nenhum arquivo do repositório aponta para os arquivos apagados (busca por `relatorio`, `criando-animacao`, `modificando-estatistica` e `remodelar-pontuacao`).
- Os links do índice e do histórico levam aos títulos certos deste documento e a arquivos que existem.

## Pedido 14 · Clique nas colunas do gráfico

> 1. Sobre o menu de conclusão da partida:
>    1. colocar para que ao clicar na coluna, ela alterne entre mostrar os dados da questão e mostrar a informação padrão.
>    2. a área clicável da coluna corresponde a sua área de existência.

### Mudanças no jogo e onde foram registradas

O jogo passou para a versão 3.8.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Clicar alterna entre a questão e o texto padrão | Clicar numa coluna mostra a questão dela; clicar de novo na mesma coluna volta ao texto que explica a estrela e o toque. Pelo teclado, **Enter** faz o mesmo. O texto padrão passou a dizer **Toque numa barra para ver a questão e de novo para voltar**. | [Interface · Tela de resultados](../../docs/modulos/interface.md#tela-de-resultados) e [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) |
| Área clicável igual à coluna | Antes, cada coluna ocupava a altura toda do gráfico, e clicar no vão acima dela também a selecionava. Agora só a parte colorida responde ao clique, ao toque e ao cursor; o vão acima conta como fora do gráfico e desfaz a seleção. | [Arte · Gráfico de velocidade](../../docs/arte/README.md#gráfico-de-velocidade) |

### O que não pertence a nenhum módulo

- **Arrastar com 20 ou 30 questões.** A seleção arrastando o dedo continua, mas agora precisa começar numa coluna. O clique que encerra um arrasto não desfaz a seleção feita arrastando.

### Verificação

- **Cliques.** Clicar na coluna 9 mostrou a questão; clicar de novo voltou ao texto padrão; clicar no vão acima dela não selecionou nada; com uma coluna selecionada, clicar no vão acima de outra desfez a seleção.
- **Cursor.** A borda escura aparece com o cursor sobre a parte colorida e some no vão acima dela.
- **Arrasto e teclado.** Com 30 questões, arrastar da coluna 3 até a 11 selecionou a 11. **Enter** numa coluna mostrou a questão e um segundo **Enter** voltou ao texto padrão.
- **Erros.** Nenhum erro no console.

## Pedido 15 · Releases, padrão de commits e limpeza do repositório

> Sobre as dúvidas que você respondeu:
>
> Faça:
>
> * Criar uma release: eu não sabia que funcionava assim, eu deveria fazer uma release de quais versões ? Será que nós conseguimos fazer pelo menos 6 releases ? 3 da época que usei o chatgpt (a primeira, uma do meio e última do processo) e 3 duas (a primeira, uma do meio e última do processo)...
> * Quais são os documentos que estão repetindo as novidades ?
> * Eu aceito o esquema de padronização que você ofereceu (pode ajustar isso e fazer a partir de agora).
> * Limpar arquivos duplicados, nomes com espaço ou acento e um link quebrado no README.

O pedido responde à avaliação da organização do repositório feita na conversa.

### O que foi feito

O jogo não mudou e continua na versão 3.8.1.

| Pedido | O que foi feito | Onde está registrado |
| --- | --- | --- |
| Releases | Foram escolhidas seis versões. Do protótipo feito com o ChatGPT: a primeira (`v1.0`, commit `5a43665`, 13/11), uma do meio (`v1.2`, `1d48c86`, 24/11, a versão feita para o iPhone, que passou a ser o `Codigo-do-jogo.html`) e a última (`v1.3`, `5a25747`, 30/11, com as estatísticas novas e a transição dos menus). Da edição Pro: a primeira (`v3.0`, `6e7957e`), uma do meio (`v3.5`, `0c7a76e`) e a última (`v3.8.1`, `db03afa`). O GitHub não deixa esta sessão criar releases, então os links prontos e os textos foram entregues na conversa para o jogador criar. | Na conversa |
| Documentos que repetem as novidades | Respondido na conversa: o `README.md`, `docs/edicao-pro.md`, este registro, os módulos e as mensagens de commit. | Na conversa |
| Padrão de commits | Adotado a partir deste pedido: `feat:` para novidade no jogo, `fix:` para correção, `docs:` para documentação e `chore:` para arrumação de arquivos, com a versão no fim quando ela muda, por exemplo `feat: pausa só congela o timer (v3.7)`. | Mensagem do commit deste pedido |
| Arquivos repetidos | Apagadas as cópias `assets/abertura.svg` e `assets/previa-nos-dois-temas.svg`. As versões usadas pelos documentos ficam em `assets/arte/`. | — |
| Nomes com espaço ou acento | `assets/referências/` virou `assets/referencias/`, `legacy-files/Código do jogo executavel.html` virou `legacy-files/codigo-do-jogo-executavel.html` e `legacy-files/Documento Piloto` virou `legacy-files/documento-piloto.md`. Nenhum documento apontava para esses caminhos. | — |
| Link quebrado no README | O item "Experimentar o jogo" apontava para `game_versions/Código do jogo executavel.html`, que não existe mais. Agora se chama "Experimentar o protótipo" e leva a `game_versions/Codigo-do-jogo.html`. | [README](../../README.md#trabalhar-no-projeto) |

### O que não pertence a nenhum módulo

- **Nomes das versões do protótipo.** O protótipo não tinha números de versão constantes: a primeira página se chamava "Teste 3.0" e as de 24 e 30 de novembro mostravam "v1.2 · dev" no rodapé. As releases usam `v1.0`, `v1.2` e `v1.3` para não se confundir com a edição Pro, que começa em 3.0.
- **Última versão como pré-lançamento.** A `v3.8.1` ainda não foi juntada ao `main`, por isso a sugestão é marcá-la como pré-lançamento até ser aprovada.
- **Caminho do jogo publicado.** `game_versions/Operacoes-Pro.html` não mudou, porque é o arquivo publicado no link do jogo.

### Verificação

- Nenhum arquivo ou pasta do repositório tem espaço ou acento no nome.
- Todos os links dos documentos `.md` levam a arquivos que existem e a títulos que existem.

## Histórico: antes da edição Pro

Estes pedidos foram feitos antes da edição Pro e geraram o protótipo `game_versions/Codigo-do-jogo.html` e os módulos. Até o pedido 13, cada um ficava num arquivo próprio em `arquivos-ia/prompts/`, e dois deles tinham um relatório em `arquivos-ia/relatorios/`. Os pedidos estão copiados palavra por palavra. Dos relatórios, ficou aqui o que não está em nenhum módulo.

### Pontuação

Pedido que originou o [módulo de pontuação](../../docs/modulos/pontuacao.md).

> vamos mudar o esquema de pontuacão do jogo para torná-lo mais interessante e desafiador. Atualmente, os jogadores recebem pontos apenas por completar operações matemáticas corretamente.
>
> A nova proposta é adicionar a pontuação baseada tanto tempo de resposta (aspecto de velocidade) quanto na dificuldade das operações realizadas.
>
> Organize um novo esquema de pontuação para o jogo, considerando os seguintes fornecidos.
>
> Altere o arquivo enviado parap a refletir as mudanças no esquema de pontuação.

### Estatísticas

Pedido que originou o [módulo de estatísticas](../../docs/modulos/estatisticas.md), a partir do site TabuadaPro.

> # Modificação do Módulo Estatística.
>
> Seu papel como I.A.: programador de jogos e sites.
>
> Arquivo a ser modificado: estatísticas.md
>
> Site a ser consultado: <https://tabuadapro.com.br/>
>
> O que fazer:
>
> - Consulte a seção "ver meu progresso & conquistas"
> - Refaça o documento enviado para que ele corresponda às características consultadas no site do tabuada pro.
> - Descreva as regras que estão no site e as funcionalidades. (esse arquivo será usado como referência para o desenvolvimento do módulo estatísticas do jogo em um prompt para o chat gpt)
>
> > nota: As regras do site serão adaptadas para se adequar aos modos de jogo do nosso projeto. Basicamente estamos copiado as regras
> > e adaptando-as para o nosso contexto.
>
> O que considerar:
>
> - A seção de estatísticas por categoria
> - A seção de Estatisticas por categoria de operação e dificuldade.
> - A seção de Estatísticas gerais
> - A seção de Domínio por Operação e Tabuada
> - A seção de Frequência de estudo
>
> O que não considerar:
>
> - modos que não tem no meu jogo.
> - A seção de conquistas
> - A seção de Resumo do Modo Progressivo
> - A seção de domínio de regra tres
> - Funcionalidades que não oferecemos
>
> > Faça um relatório separado que fale o que foi descartado na apropriação.  

#### Relatório de descartes e adaptações (29 de novembro de 2026)

A consulta partiu de **Ver Meu Progresso & Conquistas**, na página inicial do TabuadaPro. Foram abertos os detalhes das quatro operações e uma tabuada de cada uma. A implementação pública do painel permitiu verificar os cálculos de domínio, os critérios para comparar tabuadas e a regra da sequência de dias. [TabuadaPro](https://tabuadapro.com.br/) · [Código público consultado, versão indicada pelo site](https://tabuadapro.com.br/script.js?v=4.6.0)

**O que ficou fora do módulo**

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

**Como as cinco áreas foram aproveitadas**

| Área solicitada | Regra verificada na referência | Decisão para o nosso jogo |
| --- | --- | --- |
| Estatísticas gerais | O painel reúne volume de respostas e partidas, pontos, precisão e duração média. A precisão usa respostas corretas sobre o total respondido. | Cada conferência válida é uma tentativa. O painel distingue tentativas de questões resolvidas, pois o jogador pode errar várias vezes antes de acertar. O histórico consolida partidas concluídas. |
| Categoria | Cada cartão mostra a precisão, o total de respostas, o recorde de pontos e o melhor tempo. O recorde é o maior placar final. O melhor tempo exige uma sessão que chegou à quantidade prevista de respostas. | O melhor tempo exige que o jogador resolva todas as questões. Uma nova tentativa não elimina a partida da disputa. Identificamos a quantidade de questões junto ao tempo e ao recorde de pontos. |
| Operação e dificuldade | O quadro comum observado resume cada operação. No painel consultado, os detalhes por dificuldade aparecem associados a recursos específicos, como os recordes progressivos e a regra de três. | O detalhe clássico por operação e dificuldade é uma adaptação solicitada. Contém os seis modos do projeto e distingue as variações internas da divisão. As dificuldades da referência não têm correspondência direta com as nossas. |
| Domínio | O site abre operação, tabuada e fato. Em cada operação, avalia 100 posições de 1 a 10. A partir da primeira tentativa, um fato com precisão de pelo menos 80% conta como dominado. A barra da operação mede quantas posições atingiram esse limiar. | Mantivemos o limiar e a navegação, com tabuadas de 1 a 9. O percentual da operação usa fatos distintos. Pares invertidos se referem ao mesmo histórico na soma e na multiplicação. |
| Frequência | O calendário apresenta atividade por data, total de dias distintos e sequências atual e máxima. A sequência permanece ativa se houve treino ontem. Os contadores consideram também datas que já saíram da grade anual. | A data local de conclusão marca o dia, uma vez, para qualquer operação. Datas futuras completam a semana visualmente. As estatísticas de calendário funcionam com o histórico salvo no dispositivo. |

**Decisões que afetam a leitura dos números**

- **Domínio e destaque usam critérios diferentes.** No mapa do site, um único acerto já pode dominar um fato. Para escolher a tabuada de multiplicação mais forte ou mais fraca, o site só compara números com pelo menos cinco respostas. Mantivemos esses dois critérios e estendemos a comparação por número às quatro operações. No caso de empate, o projeto mostra todos os empatados.
- **O denominador acompanha a unidade contada.** O arquivo enviado exige um registro para o par `7 × 8` e `8 × 7`. Aplicamos o mesmo princípio a `7 + 8` e `8 + 7`, que também são espelhados no site. Assim, o domínio global considera 45 fatos distintos na adição e na multiplicação e 81 na subtração e na divisão. Cada tabuada individual continua exibindo nove contas.
- **O número de referência depende da operação.** O arquivo enviado deixava a atribuição em aberto. Adotamos as parcelas e os fatores entre 1 e 9, contados uma vez por valor. Nas operações inversas, seguimos as famílias do site: o subtraendo identifica a família da subtração e o divisor identifica a da divisão. O resultado determina se há uma célula correspondente no mapa básico. Resultados negativos, quocientes decimais e operandos maiores continuam válidos nas estatísticas da partida.
- **Dados insuficientes ficam visíveis.** Na tela inicial do site, alguns indicadores sem histórico aparecem zerados. O jogo conserva zero para contagens e para a cobertura inicial do mapa. Para precisão, médias ou recordes ainda sem observação, o documento determina uma indicação de ausência de dados.

Os casos com resultados esperados estão no final do [módulo de estatísticas](../../docs/modulos/estatisticas.md).

### Animação de abertura e transição dos menus

Pedido que originou a animação de abertura e a transição dos menus do protótipo (v1.2 · dev).

> # Criando a animação de abertura do menu principal
>
> ### O que vamos criar é a animação que ocorre logo ao abrir o jogo ou menu principal (não a partida), ela sempre ocorrerá ao abrir o jogo. Vamos para suas características
>
> - é uma transição que vai transparecendo aos poucos, até ficar invisível
> - terão símbolos matemáticos diversos em movimento
> - esse símbolos crescerão se aglitinando em direção à tela.
> - deverá ter uma duração ajustável, para que eu possa testar diferentes durações
>
> ### Regras para você na entrega
>
> - Você deverá me entregar uma versão da animação que eu possa testar, com os valores ajustáveis para que eu possa escolher a versão que mais me agrada.
> - Faça uma caixa que eu possa manipular os valores na sua resposta para que eu teste versões diferentes
> - Essa caixa deverá ter um botão de criar saves da versão que eu gostei dos valores que escolhi
> - Deverá ter obrigatoriamente, uma versão para tema escuro e outra para tema claro.
>
> ### Restrições
>
> - Você não deverá integrar a animação no meu código antes de eu aprovar a versão que você me enviar, então não faça nenhuma integração no código do projeto antes de eu aprovar a versão que você me enviar.
> - Ignore a pasta legacy-files e o iphonepromptversion.
>
> ### Regras que vão ser usadas no aplicativo (para você entender o que é o aplicativo e como a animação vai se comportar)
>
> - Essa animação deverá ser executada todas as vezes em que o usuário abre o aplicativo.
> - Não deverá ser executada antes da introdução que explica o jogo. Deverá ser executada apenas depois que esse menu for fechado. (esse menu só aparece uma vez no jogo sem que o usuário peça, que é na primeira vez que ele acessa o site).

#### Relatório da transição dos menus (30 de novembro de 2026)

**Do primeiro pedido à integração**

| Etapa da conversa | Pedido e decisão |
| --- | --- |
| Prévia isolada | Experimentar símbolos que crescem, convergem e desaparecem, regular a duração, comparar temas e salvar combinações. A primeira entrega ficou separada do jogo para avaliação. |
| Correção dos destinos | Aplicar o efeito à abertura do menu principal e ao menu de fim da partida. A introdução do primeiro acesso tem precedência. A troca entre questões conserva o feedback habitual do jogo. |
| Direção de arte | Dar identidade própria ao tema claro. A referência passou a ser uma prancha geométrica em marfim, cobalto e laranja queimado. O escuro preservou a referência às órbitas, em azul-noite e menta. |
| Pedido de integração | Implementar a entrada e a saída no código mais recente para todos os aparelhos, criar mais desenhos e entregar as pastas de arte, os módulos e este relatório. |

**Onde está o resultado.** O código está em [`game_versions/Codigo-do-jogo.html`](../../game_versions/Codigo-do-jogo.html). A ordem da apresentação e os percursos com animação estão em [Interface](../../docs/modulos/interface.md). A duração, o código ORB1 e os valores iniciais (3,2 s, 36 símbolos, ampliação de 4,6×, concentração de 78% e espera de 35%) estão em [Configurações](../../docs/modulos/configuracoes.md). As séries de ilustrações e as fases do movimento, com a cobertura completa aos 42% da duração, estão em [Arte](../../docs/arte/README.md). A [prévia](../../assets/Previa-dos-menus.html) permite trocar o desenho e salvar versões. A base usada foi a revisão `0db95c6` do branch `dev-interface`.

**Verificação feita na época**

Os testes automatizados executaram o JavaScript do HTML com eventos, relógio, armazenamento e dimensões de tela simulados.

| Cenário exercitado | Resultado |
| --- | --- |
| Primeira abertura, fechamento pelo botão, toque fora ou Escape e reabertura da ajuda | A animação esperou o primeiro fechamento. A ajuda manual voltou à tela em uso. |
| Início, pausa no menu, retomada e conclusão de dez questões | As dez respostas produziram um registro no histórico. O relógio excluiu os períodos cobertos e a troca entre questões passou sem o efeito dos menus. |
| Repetir, escolher outra partida e voltar do resumo | Uma única transição por troca. Escolher outra partida devolveu o foco à operação selecionada. |
| Cliques repetidos, perda de visibilidade e preferência por movimento reduzido | A navegação terminou sem sobrepor animações e o jogo aceitou respostas após a revelação. |
| Temas, duração, série, códigos e prévia | Os desenhos mudaram por tema e série. A prévia salvou e recuperou uma combinação nomeada. O jogo aplicou um código válido e informou o erro em um código inválido. |

Foram exercitados os formatos de 320 × 640, 390 × 844 e 1366 × 768. A inspeção visual em navegador e o teste em aparelho físico ficaram pendentes.

## Arquivos alterados

- `game_versions/Operacoes-Pro.html`
- `docs/modulos/*.md` (os sete módulos; nos pedidos 7 a 10, configurações, partida, interface e pontuação)
- `docs/arte/README.md`
- `docs/edicao-pro.md`
- `docs/tutorial-animacao-transicao.md` (criado no pedido 3, atualizado nos pedidos 10 e 11)
- `assets/Previa-transicoes-fim-de-partida.html` (criado no pedido 4)
- `README.md`
- `assets/` e `legacy-files/` (no pedido 15, cópias repetidas apagadas e nomes sem espaço nem acento)
- `arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md` (este documento; no pedido 13, recebeu o histórico e os outros arquivos de `arquivos-ia/prompts/` e `arquivos-ia/relatorios/` foram apagados)

[Voltar ao mapa dos módulos](../../README.md)
