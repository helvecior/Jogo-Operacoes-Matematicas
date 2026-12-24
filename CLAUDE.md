# Regras do projeto Jogo de Operações Matemáticas

Este arquivo reúne as regras de trabalho próprias deste projeto. As regras gerais de organização no GitHub, que valem em todos os repositórios do usuário (Issues, etiquetas, marcos, branches, commits, pull requests, versões, releases e testes), ficam na skill `organizacao-github`, da conta do Claude do usuário. Leia a skill e este arquivo antes de qualquer trabalho no repositório. Cada seção abaixo diz qual seção da skill completa.

Em caso de conflito, o pedido mais recente do usuário vale mais que este arquivo, este arquivo vale mais que a skill, e a skill vale mais que hábitos anteriores.

Origem de cada regra: **(usuário)** foi pedida pelo usuário; **(ambiente)** vem das regras do ambiente de trabalho; **(prática)** foi adotada pelo Claude e mantida em todas as entregas.

## 0. Manutenção deste arquivo

- **(usuário)** Este arquivo fica na raiz do repositório, com o nome `CLAUDE.md`, que o Claude Code lê sozinho em toda sessão. O `README.md` tem um link para ele. As regras ficam em dois lugares só, sem repetição: as gerais na skill `organizacao-github` e as do jogo aqui. As instruções do projeto só mandam consultar este arquivo.
- **(usuário)** Quando o usuário pedir para inserir, mudar ou remover uma regra, ela muda no lugar certo, no mesmo trabalho, com a origem marcada: aqui, com commit, se for do jogo; na skill, por um cartão que o usuário salva, se valer para todo repositório. A manutenção das regras segue a skill, seção 10.

## 1. Pedidos

Regras gerais: skill, seção 1.

- **(usuário)** As etiquetas de área das Issues são as dos módulos (seção 9).
- **(usuário)** Os pedidos numerados de antes da regra das Issues (Pedido 1 a Pedido 57) ficam em `docs/historico-de-pedidos.md`, como histórico. Cada um tem a linha **Issues** (as que ele resolveu e as que ele citou), e cada uma dessas Issues tem um comentário com o link de volta para o pedido.
- **(usuário)** Organização no projeto: o usuário escreve no chat do projeto e o coordenador decide a thread. Uma thread por objetivo; assunto novo abre thread nova com título que descreve o objetivo.

## 2. Documentação

Regras gerais: skill, seção 9.

- **(usuário)** **Módulos.** `docs/modulos/*.md` e `docs/arte/README.md` descrevem só as regras do jogo atual, as que o Claude usa para escrever, manter e corrigir o código. Não há separação entre versão antiga e edição Pro: a edição Pro é a continuação da versão antiga. Quando uma regra muda, o texto do módulo é reescrito; regra que o jogo não segue mais sai do módulo. Antes de tirar uma regra, ela é conferida no código. Cada novidade ganha uma caixa `- [ ]` em "Como verificar".
- **(usuário)** **Novidades por versão.** `docs/novidades-por-versao.md` segue a skill, seção 7. A lista de versões no topo ganha o link de cada versão nova.
- **(usuário)** **Histórico de pedidos.** `docs/historico-de-pedidos.md` guarda os pedidos numerados de antes da regra das Issues (Pedido 1 a Pedido 57), palavra por palavra, e os pedidos e relatórios de antes da edição Pro. Ele não ganha pedidos novos.
- **(usuário)** **README.** O `README.md` só diz como abrir o jogo e aponta para `docs/novidades-por-versao.md` e para os pedidos.
- **(usuário)** Não há relatórios separados nem outros arquivos de prompts.
- **(usuário)** O tutorial para o usuário modificar e testar a animação de fim de partida acompanha qualquer mudança nela. Arquivo: `docs/tutorial-animacao-transicao.md`.

## 3. Commits, autoria e branches

Regras gerais: skill, seções 4, 5 e 6. O branch de trabalho se chama `versao/X.Y`, com o número da próxima versão do jogo, como `versao/3.15`.

## 4. Versões e releases

Regras gerais: skill, seção 7.

- **(usuário)** A versão fica na constante `VERSION` de `game_versions/Operacoes-Pro.html` e aparece no rodapé. O workflow `release.yml` olha esse arquivo.
- **(usuário)** As notas de cada release trazem o link do site (https://helvecior.github.io/Jogo-Operacoes-Matematicas/), que mostra sempre a versão mais atual, e o arquivo do jogo daquela versão anexado, com o nome `Operacoes-Pro-vX.Y.Z.html`, para jogar essa versão no navegador, mesmo sem internet. O site publica uma versão só, por isso não há um link do site para cada versão. O workflow anexa o arquivo sozinho.
- **(usuário)** Releases de versões antigas: ficam na lista `.github/releases-antigas.json` (tag, commit, arquivo do jogo naquele commit, nome do anexo, título e resumo). O usuário cria as que faltam pelo botão **Run workflow** do workflow `releases-antigas.yml`, na aba Actions. Ele pula as que já existem e não marca nenhuma como a mais nova. O campo **refazer** apaga e cria de novo, no commit certo, as releases que o usuário escrever nele, como `v3.10.2`. Releases da lista: `v1.0`, `v1.2` e `v1.3` (protótipo feito com o ChatGPT) e `v3.0`, `v3.5`, `v3.8.1`, `v3.10.2` e `v3.11` (edição Pro).

## 5. Publicação

- **(usuário)** A cada entrega, o jogo é republicado sempre no mesmo artifact, que continua privado: slug `f8e64ed0-cb14-4580-92ba-4e44434a75b6`, link https://claude.ai/artifact/XjeB8kWr4SVQy3fhDt6h3j. O `index.html` é o arquivo `game_versions/Operacoes-Pro.html`. Esse caminho não muda.
- **(prática)** O artifact tem um segundo arquivo, `miniatura.png` (de `game_versions/miniatura.png`), que é a imagem da prévia do link. Publicar pelos arquivos do disco, mandando os dois juntos.
- **(prática)** O aviso de download na publicação é esperado: vem do backup do histórico. Dentro do link, o download não funciona, por isso a exportação também oferece "Copiar".
- **(prática)** Prévias de alternativas ficam num artifact separado e também em `assets/`. Exemplo: `assets/Previa-transicoes-fim-de-partida.html` (slug `02b9e664-f8e8-4a62-8b35-a524a8c34a0a`).

## 6. Testes

Regras gerais: skill, seção 8.

- **(usuário)** O jogo é uma versão única e responsiva para computador e celular; não separar versões por aparelho.
- **(prática)** Testes com Playwright no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro.
- **(prática)** Em cada pedido, repetir todos os testes anteriores: geração das contas, pontuação, os três modos, fantasma, pausa e retomada (Espaço no computador, de qualquer lugar da tela), estatísticas, backup, teclado no celular, troca de tema, transições, fundo com símbolos e desenhos, gráfico de velocidade e comandos do tutorial.
- **(prática)** Para a largura, medir todas as telas nas quatro fontes e nos dois idiomas, com as contas e os tempos mais longos possíveis. A fonte Humanista é simulada com uma fonte alargada, porque a Gill Sans do iPhone não existe no ambiente de testes.

## 7. Capturas e opções visuais

- **(usuário)** Imagens no chat (capturas de tela ou GIFs) só quando o usuário pedir. Muitas imagens enchem a conversa. O Claude continua tirando capturas do computador e do celular, nos dois temas, para conferir o próprio trabalho, mas não as manda sem o pedido.
- **(usuário)** Quando o usuário pedir opções visuais, as alternativas ficam escolhíveis em Configurações para ele testar no próprio jogo. Depois da escolha, as outras são removidas e a escolha sobe o último número da versão.

## 8. Checklist de pronto

Regras gerais: skill, seção 11.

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

Regras gerais: skill, seções 1, 2, 3 e 8.

- **(usuário)** **Etiquetas de área.** Uma por módulo, com o nome do arquivo do módulo: `modulo: geracao-de-operacoes`, `modulo: partida`, `modulo: pontuacao`, `modulo: estatisticas`, `modulo: armazenamento`, `modulo: configuracoes`, `modulo: interface` e `modulo: arte` (`docs/arte/README.md`). O que não é o jogo (regras, documentos de processo, GitHub Actions, releases e publicação) leva `projeto`. A tabela "Onde fazer cada alteração" do `README.md` liga cada módulo à sua etiqueta.
  - Um módulo novo em `docs/modulos/` ganha, no mesmo trabalho, a etiqueta dele e a linha dele em `.github/labeler.yml`. O teste `tests/etiquetas-dos-modulos.js` falha se faltar a linha.
  - Como o jogo é um arquivo só, a etiqueta automática dos pull requests vem do módulo documentado no mesmo trabalho (seção 2).
- **(usuário)** **Marco por versão.** O marco tem o número da versão do jogo, como `3.15`.
- **(usuário)** **Issues de teste.** Abertas pelo modelo `.github/ISSUE_TEMPLATE/teste-em-aparelho.md`, com um link para o tutorial `docs/tutorial-de-testes.md`. Como testar e como responder fica só no tutorial, que vale para toda versão, e não se repete nas Issues. Logo depois de abrir, o Claude posta dois comentários prontos, copiados de `docs/testes-em-aparelho.md`: **Teste no computador** e **Teste no celular**, com os itens do navegador Brave, que o usuário usa. Em cada comentário, o Claude preenche "Novidades desta versão" com o que a versão mudou. Se uma Issue de teste cobrir mais de uma versão, os comentários dizem quais. Quando uma regra do jogo muda, as listas de `docs/testes-em-aparelho.md` mudam junto.
- **(usuário)** **Página de teste.** O usuário responde aos testes pela página privada [Página de teste](https://claude.ai/artifact/GmMFC924YEsPXPDUGayuif) (artifact `7faa4832-09ea-40d2-8b0b-15f927f961b0`, código em `assets/pagina-de-teste.html`): em abas (Computador, Celular, Ideias e Histórico), com as listas separadas em áreas que abrem uma por vez (Novidades, Brave, Jogo e Outro problema); cada item começa como ✅ e ele troca para ❌, 🟡 ou ⏭, com texto, ditado e captura; cada problema tem uma caixinha com três símbolos de tema (claro, escuro, os dois), e `/claro` ou `/escuro` no comentário fazem o mesmo (um comando novo troca o anterior, o mesmo comando de novo volta para os dois); o aparelho e o navegador são os de sempre e não se digitam; as ideias levam a etiqueta Geral, PC (`/pc`) ou Celular (`/cell`), com a mesma regra dos comandos; o rascunho é salvo sozinho, e o botão **Enviar pacote de revisão** manda os dois aparelhos e as ideias de uma vez, avisando antes se um ❌ ou 🟡 está sem explicação; no computador há atalhos de teclado; cada item que virou Issue mostra o número e o estado dela (o Claude atualiza o estado na página quando a Issue é resolvida ou fechada); há também histórico. Ao abrir cada Issue de teste, o Claude cria o teste na página, como explica `docs/testes-em-aparelho.md` (seção "Página de teste"). O modelo de resposta em texto continua em `docs/testes-em-aparelho.md`, para quem preferir o chat.
- **(usuário)** **Resultado dos testes em aparelho.** O usuário não edita os comentários das Issues de teste. Ele marca o que deu errado na página de teste e avisa no chat que enviou, ou conta no chat pelo modelo de resposta. O Claude anota tudo na Issue de teste: marca as caixas dos itens que o usuário não citou, deixa vazias as do que falhou ou não foi testado, escreve "Em partes:" ao lado do item que deve ficar diferente, com a explicação, e lista os problemas em "Problemas encontrados", cada um com a Issue que ele abriu. Se não der para saber a que item um problema se refere, ele pergunta antes de marcar.
- **(usuário)** Para pedir a solução, o usuário dá a ordem no chat do projeto, por exemplo "resolva a #7". Detalhes a mais vão no chat ou num comentário na Issue.
- **(usuário)** **Painel de pendências.** O sumário fixo do que está em andamento e do que falta resolver é a página privada [Painel do projeto](https://claude.ai/artifact/HiqAtur82apVj7hoPu4gqv), um artifact do Claude (slug `87696639-c812-43b9-b1e1-851f004f4289`). Ela tem três seções: **Com você** (o que só o usuário pode fazer), **Com o Claude** e **Em discussão**, e uma lista de **Feitos**. Cada item tem link para o lugar que o resolve: PR, Issue, Settings, release ou thread. O Claude atualiza o painel sempre que algo termina ou passa a precisar do usuário: acrescenta, corrige ou marca como feito. O usuário pode escrever itens dele no campo do topo e marcar o que fez; o Claude não apaga um item escrito pelo usuário sem ele pedir. As Issues continuam sendo o registro de cada pendência; o painel só junta tudo num lugar.

## 10. Estilo de resposta

- **(usuário)** Responder em português do Brasil, em linguagem simples.
- **(usuário)** O usuário está começando na programação e quer aprender sobre a área. Pode usar um pouco de jargão (como commit, branch, pull request, merge, Issue, teste automático), explicando cada termo em poucas palavras na primeira vez que ele aparece numa conversa, de preferência com um exemplo do próprio projeto.
- **(prática)** Na resposta final, dizer o que mudou, dar o link, listar os testes e as limitações.

## 11. Onde estão as regras do jogo

- **(usuário)** Uma fonte para cada assunto. Este arquivo trata só do processo: como pedir, documentar, versionar, testar e entregar. As regras do jogo (comportamento, telas, cores, animações e decisões de design) ficam só nos módulos: `docs/modulos/*.md` e `docs/arte/README.md`. Não são repetidas aqui.
- **(usuário)** Antes de mudar qualquer coisa no jogo, abrir o mapa dos módulos no `README.md` ("Onde fazer cada alteração") e ler o módulo da área.
- **(usuário)** Nada nos módulos muda sem um pedido do usuário. O motivo de cada mudança fica na Issue do pedido.

## 12. Vocabulário do usuário

- **(prática)** "Modo" no sentido de "módulo", quando o pedido fala em registrar algo "no modo certo". As demais interpretações de pedidos ficam registradas na Issue do próprio pedido.
