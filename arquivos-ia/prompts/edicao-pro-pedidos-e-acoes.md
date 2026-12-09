# Edição Pro: pedidos e ações

**9 de dezembro de 2026 · Jogo Operações Matemáticas · `game_versions/Operacoes-Pro.html`**

Este documento registra os pedidos feitos ao Claude Code na criação da edição Pro e o que foi feito em cada um. Os pedidos estão transcritos como foram escritos. As mudanças que descrevem o jogo foram registradas nos módulos de cada área. Aqui ficam os pedidos completos e o que não pertence a nenhum módulo.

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

## Arquivos alterados

- `game_versions/Operacoes-Pro.html`
- `docs/modulos/*.md` (os sete módulos)
- `docs/arte/README.md`
- `docs/edicao-pro.md`
- `docs/tutorial-animacao-transicao.md` (criado no pedido 3)
- `README.md`
- `arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md` (este documento)

[Voltar ao mapa dos módulos](../../README.md)
