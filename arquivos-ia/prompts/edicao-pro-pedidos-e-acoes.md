# Edição Pro: pedidos e ações

**9 de dezembro de 2026 · Jogo Operações Matemáticas · `game_versions/Operacoes-Pro.html`**

Este documento registra os dois pedidos feitos ao Claude Code na criação da edição Pro e o que foi feito em cada um. Os pedidos estão transcritos como foram escritos. As mudanças que descrevem o jogo foram registradas nos módulos de cada área. Aqui ficam os pedidos completos e o que não pertence a nenhum módulo.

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

## Arquivos alterados

- `game_versions/Operacoes-Pro.html`
- `docs/modulos/*.md` (os sete módulos)
- `docs/arte/README.md`
- `docs/edicao-pro.md`
- `README.md`
- `arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md` (este documento)

[Voltar ao mapa dos módulos](../../README.md)
