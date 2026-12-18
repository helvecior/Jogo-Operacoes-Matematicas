# Regras do projeto Jogo de Operações Matemáticas

Este arquivo reúne as regras de trabalho do projeto: como pedir, documentar, versionar, testar e entregar. Leia-o antes de qualquer trabalho no repositório. Em caso de conflito, o pedido mais recente do usuário vale mais que este arquivo, e este arquivo vale mais que hábitos anteriores.

Origem de cada regra: **(usuário)** foi pedida pelo usuário; **(ambiente)** vem das regras do ambiente de trabalho; **(prática)** foi adotada pelo Claude e mantida em todas as entregas.

## 0. Manutenção deste arquivo

- **(usuário)** Este arquivo fica na raiz do repositório, com o nome `CLAUDE.md`, que o Claude Code lê sozinho em toda sessão. O `README.md` tem um link para ele. Não há outra cópia das regras: as instruções do projeto só mandam consultar este arquivo.
- **(usuário)** Quando o usuário pedir para inserir, mudar ou remover uma regra, este arquivo é atualizado na seção certa, no mesmo trabalho, com a origem marcada, e o commit vai junto.
- **(prática)** Ao atualizar uma regra, mudar o texto existente em vez de acrescentar uma regra que contradiga a anterior.
- **(prática)** Números que mudam sempre (versão atual, último pedido) não ficam escritos aqui: a versão está na constante `VERSION` do jogo e os pedidos estão nas Issues.

## 1. Pedidos

- **(usuário)** O usuário pode mandar vários pedidos numa mensagem, numa lista numerada. Cada item vai para a Issue dele e ganha um commit próprio. Se dois itens mexem na mesma coisa, o Claude avisa que os juntou. Um item que é só pergunta não gera Issue nem commit.
- **(usuário)** **Pedidos nas Issues.** Cada pedido fica registrado na Issue da coisa que ele pede (`bug`, `enhancement` ou `documentation`), com a etiqueta do módulo da área (seção 9). Não existe Issue só de pedido. Não há etiqueta para marcar pedidos, porque toda Issue nasce de um pedido; o que mostra o pedido é a parte **Pedido** da Issue, com o texto do usuário. O número do pedido é o número da Issue. Vale também para as correções que entrarem nos pull requests já abertos.
  - Pedido de algo novo: a Issue começa com a parte **Pedido**, sempre no mesmo formato: o texto do usuário palavra por palavra, como citação (`>`), e a linha **Data:** · **Origem:** (chat do projeto, conversa de uma thread ou resposta do teste da versão X). Depois vem "O que fazer". Dentro das citações, títulos (`#`) viram negrito.
  - Pedido sobre algo que tem Issue aberta: um comentário nela, no mesmo formato.
  - Pedido feito em mais de uma mensagem (na descrição e nos comentários da mesma Issue): a descrição ganha a parte **Resumo do pedido**, logo antes de "O que fazer". Ela junta os trechos num texto curto, na ordem em que vieram, com o link de cada mensagem, e diz o que a mensagem mais nova mudou. A cada mensagem nova sobre a mesma coisa, o resumo é atualizado.
  - Pedido sobre algo de uma Issue fechada: uma Issue nova, com "Relacionada à #N" no texto. A Issue fechada só é reaberta quando o que ela entregou não funcionou, por exemplo quando o bug voltou. Assim cada Issue fechada conta a história de uma entrega só.
  - As respostas do modelo de teste também são pedidos: cada ❌ vira `bug`, e cada 🟡 e cada 💡 vira `enhancement`, todas com a etiqueta do módulo e com o trecho da resposta citado.
  - O que foi feito fica num comentário na Issue, com o link do pull request e o que mudou em cada arquivo.
  - Os pedidos numerados de antes desta regra (Pedido 1 a Pedido 57) ficam em `docs/historico-de-pedidos.md`, como histórico. Cada um tem a linha **Issues** (as que ele resolveu e as que ele citou), e cada uma dessas Issues tem um comentário com o link de volta para o pedido.
- **(prática)** Quando um pedido for ambíguo, escolher a leitura mais provável, fazer, e deixar a interpretação explícita na resposta e na Issue do pedido.
- **(usuário)** Organização no projeto: o usuário escreve no chat do projeto e o coordenador decide a thread. Uma thread por objetivo; assunto novo abre thread nova com título que descreve o objetivo.

## 2. Documentação

Todo pedido que muda o jogo é documentado no mesmo trabalho, sem o usuário precisar pedir.

- **(usuário)** **Módulos.** `docs/modulos/*.md` e `docs/arte/README.md` descrevem só as regras do jogo atual, as que o Claude usa para escrever, manter e corrigir o código. Não há separação entre versão antiga e edição Pro: a edição Pro é a continuação da versão antiga. Quando uma regra muda, o texto do módulo é reescrito; regra que o jogo não segue mais sai do módulo. Antes de tirar uma regra, ela é conferida no código. Cada novidade ganha uma caixa `- [ ]` em "Como verificar".
- **(usuário)** **Novidades por versão.** `docs/novidades-por-versao.md` reúne num arquivo só as novidades de todas as versões, da mais nova para a mais antiga. Cada versão tem a seção "Novidades da versão X", com a linha **Pedidos:** (os números das Issues, como #56), a linha **Release** (seção 4), a tabela do que mudou e os **Testes.** A lista de versões no topo ganha o link de cada versão nova.
- **(usuário)** **Histórico de pedidos.** `docs/historico-de-pedidos.md` guarda os pedidos numerados de antes da regra das Issues (Pedido 1 a Pedido 57), palavra por palavra, e os pedidos e relatórios de antes da edição Pro. Ele não ganha pedidos novos: os pedidos ficam nas Issues (seção 1).
- **(usuário)** **README.** O `README.md` não repete as novidades nem o número da versão: só diz como abrir o jogo e aponta para `docs/novidades-por-versao.md` e para os pedidos.
- **(usuário)** Não há relatórios separados nem outros arquivos de prompts.
- **(usuário)** O tutorial para o usuário modificar e testar a animação de fim de partida acompanha qualquer mudança nela. Arquivo: `docs/tutorial-animacao-transicao.md`.
- **(prática)** Antes de cada entrega, todos os links e âncoras dos documentos alterados são conferidos.
- **(usuário)** Documentos em português, com frases curtas. Termos da área podem aparecer, explicados na primeira vez em que surgem no documento (veja a seção 10).
- **(usuário)** Nomes de arquivos e pastas sem espaço e sem acento.

## 3. Commits, autoria e branches

- **(usuário)** O `main` guarda só a versão estável. Existe um único branch de trabalho, que muda sempre e leva o nome da próxima versão, como `versao/3.10`. Quando a versão fica pronta e aprovada pelo usuário, o branch entra no `main` por pull request, com merge normal (não rebase). Depois do merge, o branch antigo é apagado (pelo botão "Delete branch" do pull request) e um branch novo é criado a partir do `main`, com o nome da versão seguinte. Não há um branch para cada versão ao mesmo tempo. Se o ambiente criar um branch temporário, avisar o usuário para apagá-lo. Push com `git push -u origin <branch>`, com até 4 tentativas.
- **(usuário)** Trabalho de organização (regras, modelos, arrumação de arquivos) vai num branch curto e próprio, com o prefixo `chore/`, como `chore/regras-e-modelos`, e num pull request separado. Assim cada pull request trata de um assunto só e fica fácil de revisar.
- **(usuário)** **Pull request em teste fica congelado.** O ciclo de cada trabalho é: uma Issue, um branch, um pull request, o teste e o merge. Quando o pull request entra em teste (a Issue de teste é aberta ou o usuário começa a testar), ele fica congelado: só entram nele as correções do que o teste encontrou. Um pedido novo vira uma Issue nova, para o próximo ciclo, e o Claude avisa no chat que ele fica para depois do merge. O conteúdo de um pull request aberto não é copiado para outro.
- **(usuário)** Os links dos documentos apontam para o `main`, nunca para o nome de um branch de trabalho, porque esse nome muda a cada versão.
- **(usuário)** Todo commit é feito em nome do usuário, que aparece como autor (`helvecior`, e-mail noreply do GitHub). O Claude entra como co-autor pelas linhas `Co-Authored-By:` e `Claude-Session:` que o ambiente indicar, com o nome que o ambiente indicar.
- **(usuário)** Mensagem de commit em português, com um prefixo: `feat:` para novidade no jogo, `fix:` para correção, `docs:` para documentação e `chore:` para arrumação de arquivos. Quando a versão muda, ela vai no fim, como em `feat: pausa só congela o timer (v3.7)`. O corpo da mensagem lista as mudanças. Um commit por pedido.
- **(ambiente)** Nenhum nome de modelo de IA no código, nos comentários ou nos documentos do repositório. A única exceção é a linha de co-autoria dos commits.
- **(ambiente)** Não abrir pull request sem o usuário pedir.
- **(ambiente)** Dados pessoais do usuário, como o e-mail, não vão para serviços externos.

## 4. Versões e releases

- **(usuário)** A versão fica na constante `VERSION` de `game_versions/Operacoes-Pro.html` e aparece no rodapé. O número do meio sobe com uma novidade (3.8 → 3.9) e o último com um ajuste pequeno ou uma escolha entre opções (3.9 → 3.9.1). Pedidos que só mudam documentos não mudam a versão.
- **(usuário)** Cada versão juntada ao `main` ganha uma release no GitHub, com tag `vX.Y` ou `vX.Y.Z`. Quem cria a tag e a release é o GitHub Actions (tarefas automáticas que o GitHub roda sozinho, descritas em `.github/workflows/`), porque o ambiente do Claude não pode criar releases nem tags: quando a constante `VERSION` muda no `main`, o workflow `release.yml` cria a tag `vX.Y.Z` no commit do merge e a release marcada como a mais nova (Latest). Se a release daquela versão já existe, ele não faz nada. Uma versão que ainda não está no `main` não ganha release.
- **(usuário)** As notas de cada release trazem o link do site (https://helvecior.github.io/Jogo-Operacoes-Matematicas/), que mostra sempre a versão mais atual, e o arquivo do jogo daquela versão anexado, com o nome `Operacoes-Pro-vX.Y.Z.html`, para jogar essa versão no navegador, mesmo sem internet. O site publica uma versão só, por isso não há um link do site para cada versão. O workflow anexa o arquivo sozinho. O título e o resumo vêm da linha `**Release vX.Y.Z** · título · resumo`, que o Claude escreve na seção "Novidades da versão" de `docs/novidades-por-versao.md` no mesmo trabalho que muda a versão. O título não pode conter ` · `.
- **(prática)** Depois de cada merge de versão, o Claude confere se a release foi criada e se a tag aponta para um commit em que a constante `VERSION` é a da release.
- **(usuário)** Releases de versões antigas: ficam na lista `.github/releases-antigas.json` (tag, commit, arquivo do jogo naquele commit, nome do anexo, título e resumo). O usuário cria as que faltam pelo botão **Run workflow** do workflow `releases-antigas.yml`, na aba Actions. Ele pula as que já existem e não marca nenhuma como a mais nova. O campo **refazer** apaga e cria de novo, no commit certo, as releases que o usuário escrever nele, como `v3.10.2`. Releases da lista: `v1.0`, `v1.2` e `v1.3` (protótipo feito com o ChatGPT) e `v3.0`, `v3.5`, `v3.8.1`, `v3.10.2` e `v3.11` (edição Pro).

## 5. Publicação

- **(usuário)** A cada entrega, o jogo é republicado sempre no mesmo artifact, que continua privado: slug `f8e64ed0-cb14-4580-92ba-4e44434a75b6`, link https://claude.ai/artifact/XjeB8kWr4SVQy3fhDt6h3j. O `index.html` é o arquivo `game_versions/Operacoes-Pro.html`. Esse caminho não muda.
- **(prática)** O artifact tem um segundo arquivo, `miniatura.png` (de `game_versions/miniatura.png`), que é a imagem da prévia do link. Publicar pelos arquivos do disco, mandando os dois juntos.
- **(prática)** O aviso de download na publicação é esperado: vem do backup do histórico. Dentro do link, o download não funciona, por isso a exportação também oferece "Copiar".
- **(prática)** Prévias de alternativas ficam num artifact separado e também em `assets/`. Exemplo: `assets/Previa-transicoes-fim-de-partida.html` (slug `02b9e664-f8e8-4a62-8b35-a524a8c34a0a`).

## 6. Testes

- **(usuário)** O jogo é uma versão única e responsiva para computador e celular; não separar versões por aparelho.
- **(usuário)** Os testes automáticos ficam guardados no repositório, para rodarem iguais em toda entrega. Cada pedido que muda o jogo acrescenta os testes dele. O workflow `testes.yml` roda cada arquivo de `tests/` no GitHub Actions a cada push, em qualquer branch, e o resultado aparece no commit e no pull request. Teste novo entra sozinho, sem mudar o workflow.
- **(prática)** Testes com Playwright no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro.
- **(prática)** Em cada pedido, repetir todos os testes anteriores: geração das contas, pontuação, os três modos, fantasma, pausa e retomada (Espaço no computador, de qualquer lugar da tela), estatísticas, backup, teclado no celular, troca de tema, transições, fundo com símbolos e desenhos, gráfico de velocidade e comandos do tutorial.
- **(prática)** Para a largura, medir todas as telas nas quatro fontes e nos dois idiomas, com as contas e os tempos mais longos possíveis. A fonte Humanista é simulada com uma fonte alargada, porque a Gill Sans do iPhone não existe no ambiente de testes.
- **(prática)** Sempre informar que o teste em aparelho físico está pendente. Essa pendência fica numa Issue com o rótulo `device-test` (veja a seção 9).
- **(prática)** Separar falhas do próprio teste de falhas do jogo e dizer qual é qual.

## 7. Capturas e opções visuais

- **(usuário)** Imagens no chat (capturas de tela ou GIFs) só quando o usuário pedir. Muitas imagens enchem a conversa. O Claude continua tirando capturas do computador e do celular, nos dois temas, para conferir o próprio trabalho, mas não as manda sem o pedido.
- **(usuário)** Quando o usuário pedir opções visuais, as alternativas ficam escolhíveis em Configurações para ele testar no próprio jogo. Depois da escolha, as outras são removidas e a escolha sobe o último número da versão.

## 8. Checklist de pronto

- **(usuário)** No fim de cada entrega, o Claude mostra no chat esta lista preenchida, com ✅ (feito), ⏳ (pendente) ou "não se aplica", sempre com o motivo. O usuário só lê.
  1. Testes passando no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro, com os testes antigos repetidos. Mostrar o resultado real, como "42 de 42 passaram", e o resultado dos testes automáticos do GitHub Actions no último commit.
  2. Versão aumentada na constante `VERSION`, que aparece no rodapé.
  3. Módulos da área atualizados (`docs/modulos/*.md` e `docs/arte/README.md`).
  4. Cada pedido na sua Issue, com a etiqueta do módulo, o marco da versão (quando muda o jogo) e o comentário do que foi feito. `docs/novidades-por-versao.md` com as novidades da versão e o link dela na lista de versões do topo.
  5. Links e âncoras dos documentos alterados conferidos.
  6. Commit enviado ao branch de trabalho (`versao/X.Y` ou `chore/...`).
  7. Jogo republicado no mesmo artifact.
  8. Capturas: conferidas pelo Claude no computador e no celular, nos dois temas. Mandadas no chat só se o usuário pediu.
  9. Teste em aparelho de verdade: pendente, numa Issue com o rótulo `device-test` e os dois comentários prontos (computador e celular), com o número citado.
- **(usuário)** O modelo de pull request (`.github/pull_request_template.md`) traz a mesma lista e mais dois itens, para o PR que leva a versão aprovada ao `main`: "o usuário aprovou esta versão" e "release criada pelo GitHub Actions e conferida pelo Claude".

## 9. Pendências (Issues no GitHub)

- **(usuário)** Pendências, ideias e bugs viram Issues no GitHub, em português. Cada Issue tem duas etiquetas (*labels*, as marcas coloridas ao lado do título): uma de tipo e uma ou mais de área.
  - **Tipo**, em inglês: `bug` (defeito), `enhancement` (ideia ou melhoria), `documentation` (documentos), `device-test` (teste em aparelho de verdade), `waiting-for-owner` (espera uma decisão ou ação do usuário), `accessibility` (acessibilidade, junto com outro tipo), `duplicate` (repete outra Issue) e `wontfix` (ideia descartada). As duas últimas servem para fechar uma Issue com o motivo certo.
  - **Área**, com o nome do arquivo do módulo: `modulo: geracao-de-operacoes`, `modulo: partida`, `modulo: pontuacao`, `modulo: estatisticas`, `modulo: armazenamento`, `modulo: configuracoes`, `modulo: interface` e `modulo: arte` (`docs/arte/README.md`). O que não é o jogo (regras, documentos de processo, GitHub Actions, releases e publicação) leva `projeto`. Uma Issue que mexe em mais de uma área leva todas. A tabela "Onde fazer cada alteração" do `README.md` liga cada módulo à sua etiqueta.
  - Um módulo novo em `docs/modulos/` ganha, no mesmo trabalho, a etiqueta dele e a linha dele em `.github/labeler.yml`. O teste `tests/etiquetas-dos-modulos.js` falha se faltar a linha.
  - As Issues de teste (`device-test`) não levam etiqueta de área, porque cobrem a versão inteira.
- **(usuário)** **Etiqueta automática nos pull requests.** O workflow `etiquetas.yml` olha os arquivos que o pull request mudou e põe a etiqueta da área, pela lista `.github/labeler.yml`. Como o jogo é um arquivo só, a área vem do módulo documentado no mesmo trabalho (seção 2). O workflow roda pela versão que está no `main`.
- **(usuário)** **Marco por versão.** Um marco (*milestone*) junta as Issues que entram numa versão do jogo, como o marco `3.15`, e mostra quantas já foram feitas. Quando o usuário escolhe o que entra na próxima versão, essas Issues e a Issue de teste dela ganham o marco. As Issues de `projeto` e as ideias que ainda não foram escolhidas ficam sem marco. O Claude fecha o marco depois do merge da versão no `main` e cria o da versão seguinte.
- **(usuário)** **Sub-issues no teste.** Cada problema que o teste encontra vira uma Issue `bug` ou `enhancement` pendurada como sub-issue (item filho) na Issue de teste. Abrindo a Issue de teste, dá para ver cada problema e se ele já foi resolvido.
- **(usuário)** O que fica pendente numa entrega vira uma Issue, com a descrição do que falta fazer. Antes de começar um trabalho, o Claude consulta as Issues abertas.
- **(usuário)** **Issues de teste.** Cada versão ganha uma Issue de teste em aparelho de verdade, aberta pelo modelo `.github/ISSUE_TEMPLATE/teste-em-aparelho.md`. O texto principal da Issue tem só a versão, o link para testar, as Issues resolvidas no teste, os pull requests envolvidos, as novidades em poucas palavras e um link para o tutorial `docs/tutorial-de-testes.md`. Como testar e como responder fica só no tutorial, que vale para toda versão, e não se repete nas Issues. Logo depois de abrir, o Claude posta dois comentários prontos, copiados de `docs/testes-em-aparelho.md`: **Teste no computador** e **Teste no celular**, com os itens do navegador Brave, que o usuário usa. Em cada comentário, o Claude preenche "Novidades desta versão" com o que a versão mudou. Se uma Issue de teste cobrir mais de uma versão, os comentários dizem quais. Quando uma regra do jogo muda, as listas de `docs/testes-em-aparelho.md` mudam junto.
- **(usuário)** **Modelo de resposta do teste.** O modelo de resposta é genérico, igual em toda versão, e fica em `docs/testes-em-aparelho.md` e na página privada [Modelo de resposta do teste](https://claude.ai/artifact/At4K3L1Pf42Hg3BzNWXpkt) (artifact `50033880-5f4a-4262-ba86-a3cb51c4a26d`), com botão Copiar. O usuário escreve só o que não funcionou (❌), o que funciona mas deve ficar diferente (🟡), o que não testou (⏭) e as ideias novas (💡). Tudo o que ele não escrever conta como testado e correto.
- **(usuário)** Para pedir a solução, o usuário dá a ordem no chat do projeto, por exemplo "resolva a #7". Detalhes a mais vão no chat ou num comentário na Issue.
- **(usuário)** **Resultado dos testes em aparelho.** O usuário não edita os comentários das Issues de teste. Ele conta no chat o que deu errado, de preferência pelo modelo de resposta. O Claude anota tudo na Issue de teste: marca as caixas dos itens que o usuário não citou, deixa vazias as do que falhou ou não foi testado, escreve "Em partes:" ao lado do item que deve ficar diferente, com a explicação, e lista os problemas em "Problemas encontrados", cada um com a Issue `bug` ou `enhancement` que ele abriu, com a etiqueta do módulo (seção 1) e pendurada como sub-issue na Issue de teste. Se não der para saber a que item um problema se refere, ele pergunta antes de marcar.
- **(usuário)** O commit ou o PR que resolve uma Issue leva `Closes #N` na mensagem; a Issue fecha quando o PR entra no `main`. Antes do merge, a Issue recebe o comentário do que foi feito.
- **(usuário)** **Painel de pendências.** O sumário fixo do que está em andamento e do que falta resolver é a página privada [Painel do projeto](https://claude.ai/artifact/HiqAtur82apVj7hoPu4gqv), um artifact do Claude (slug `87696639-c812-43b9-b1e1-851f004f4289`). Ela tem três seções: **Com você** (o que só o usuário pode fazer), **Com o Claude** e **Em discussão**, e uma lista de **Feitos**. Cada item tem link para o lugar que o resolve: PR, Issue, Settings, release ou thread. O Claude atualiza o painel sempre que algo termina ou passa a precisar do usuário: acrescenta, corrige ou marca como feito. O usuário pode escrever itens dele no campo do topo e marcar o que fez; o Claude não apaga um item escrito pelo usuário sem ele pedir. As Issues continuam sendo o registro de cada pendência; o painel só junta tudo num lugar.

## 10. Estilo de resposta

- **(usuário)** Responder em português do Brasil, em linguagem simples.
- **(usuário)** O usuário está começando na programação e quer aprender sobre a área. Pode usar um pouco de jargão (como commit, branch, pull request, merge, Issue, teste automático), explicando cada termo em poucas palavras na primeira vez que ele aparece numa conversa, de preferência com um exemplo do próprio projeto.
- **(prática)** Na resposta final, dizer o que mudou, dar o link, listar os testes e as limitações.
- **(usuário)** Quando o trabalho entra numa área nova do GitHub (ou de outra ferramenta) e há boas práticas ou recursos úteis para o projeto, o Claude sugere sem esperar o usuário perguntar, explicando o que cada um faz, e só aplica depois da aprovação.

## 11. Onde estão as regras do jogo

- **(usuário)** Uma fonte para cada assunto. Este arquivo trata só do processo: como pedir, documentar, versionar, testar e entregar. As regras do jogo (comportamento, telas, cores, animações e decisões de design) ficam só nos módulos: `docs/modulos/*.md` e `docs/arte/README.md`. Não são repetidas aqui.
- **(usuário)** Antes de mudar qualquer coisa no jogo, abrir o mapa dos módulos no `README.md` ("Onde fazer cada alteração") e ler o módulo da área.
- **(usuário)** Nada nos módulos muda sem um pedido do usuário. O motivo de cada mudança fica na Issue do pedido.

## 12. Vocabulário do usuário

- **(prática)** "Modo" no sentido de "módulo", quando o pedido fala em registrar algo "no modo certo". As demais interpretações de pedidos ficam registradas na Issue do próprio pedido.
