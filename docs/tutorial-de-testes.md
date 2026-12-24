# Tutorial de testes em aparelho

Este tutorial explica como testar uma versão do jogo no computador e no celular de verdade. Ele vale para toda versão. A Issue de teste de cada versão traz só o que muda: a versão, o link, as Issues, os pull requests e as novidades. O como testar fica aqui.

Algumas palavras usadas:

- **Issue** é uma página de pendência no GitHub, com comentários e caixas de marcar. Exemplo: a [Issue #30](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues/30) é o teste da versão 3.12.
- **Pull request** (PR) é o pedido para juntar um trabalho ao `main`, a versão estável. Exemplo: o [PR #31](https://github.com/helvecior/Jogo-Operacoes-Matematicas/pull/31) leva a versão 3.12 ao `main`.
- **Merge** é o momento em que o pull request entra no `main`.

## 1. Por que testar num aparelho de verdade

O Claude roda testes automáticos que simulam o computador e o celular, nos temas claro e escuro. Eles não substituem um aparelho de verdade: o toque, a barra de endereço do navegador e as fontes do sistema só aparecem nele. Por isso cada versão ganha uma Issue de teste, com o rótulo `device-test`.

## 2. Antes de começar

1. **Abra a Issue de teste** da versão. Ela fica na [lista de Issues de teste](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=is%3Aissue+is%3Aopen+label%3Adevice-test).
2. **Abra o link para testar** que está no topo da Issue. Enquanto a versão não entrou no `main`, o link é a página do jogo no Claude, que mostra sempre a última entrega. Depois do merge, a versão também fica no [site do jogo](https://helvecior.github.io/Jogo-Operacoes-Matematicas/).
3. **Use o Brave**, com o **Brave Shields** ligado (o leão na barra de endereço), que é o padrão. O Shields bloqueia anúncios e rastreadores e pode impedir que uma página guarde dados. Por isso o teste começa com ele ligado.

No computador e no Android, o Brave usa o mesmo motor do Chrome (Chromium). No iPhone, todo navegador usa o motor do Safari (WebKit), então o Brave do iPhone se comporta como o Safari.

## 3. Como testar

Logo abaixo do texto principal da Issue há dois comentários prontos: **Teste no computador** e **Teste no celular**. Teste primeiro no computador e depois no celular, seguindo a ordem das listas.

Cada lista tem três partes:

- **Brave**: o que depende do navegador, como guardar os dados ao fechar e abrir.
- **Jogo**: o que o jogo já fazia. Esses itens se repetem em toda versão, para conferir que nada quebrou.
- **Novidades desta versão**: o que a versão mudou. Esta parte muda a cada versão.

Não é preciso editar os comentários nem marcar as caixas. Quem marca é o Claude.

## 4. Como responder

Responda pela [Página de teste](https://claude.ai/artifact/GmMFC924YEsPXPDUGayuif), uma página privada do Claude que só você e o Claude veem. Ela tem quatro abas no topo: **Computador** (no celular, **PC**), **Celular**, **💡 Ideias** e **Histórico**. Cada aba mostra a sua lista, e as abas dos aparelhos mostram quantos itens você marcou com ❌, 🟡 e ⏭.

Nas abas dos aparelhos, as listas ficam separadas por área: **Novidades desta versão**, **Brave**, **Jogo** e **Outro problema**. Cada área é um botão que abre a lista dela e mostra quantos itens tem e o que você já marcou. Só uma área fica aberta por vez: abrir outra fecha a anterior, e tocar de novo na área aberta fecha a lista. As Novidades começam abertas, e a página lembra a área que você deixou aberta.

Cada item começa como ✅. Você troca só o que precisa:

- ❌ o que está errado;
- 🟡 o que funciona, mas você quer diferente;
- ⏭ o que ficou sem teste, para não ser marcado como certo.

**Tudo o que ficar como ✅ conta como testado e correto.** Ao marcar ❌, 🟡 ou ⏭, abre um campo para você contar o que houve. Nele você pode escrever, tocar em **🎙 Falar** para ditar (só aparece onde o navegador permite) ou anexar uma captura de tela pelo botão **📷 Captura** ou colando a imagem (Ctrl+V).

**Problema de um tema só:** cada problema tem uma caixinha com três símbolos: sol (só no tema claro), lua (só no tema escuro) e círculo meio cheio (nos dois temas, que é o normal). Toque no símbolo certo, ou escreva `/claro` ou `/escuro` no começo ou no fim do comentário. Um comando novo troca o anterior (`/escuro` depois de `/claro` fica escuro), e o mesmo comando escrito de novo volta para os dois temas. O botão **?** ao lado dos símbolos mostra essa explicação.

**Revisar antes de enviar:** ligue **Só o que marquei**, no topo da lista. A página esconde os ✅ e mostra só os ❌, 🟡 e ⏭, com um resumo dos dois aparelhos e das ideias.

No computador, dá para marcar pelo teclado: as setas **↑** e **↓** andam entre os itens, as teclas **1**, **2**, **3** e **4** marcam ✅, ❌, 🟡 e ⏭, e **Esc** sai do campo de texto.

Depois que o Claude abre as Issues, cada item com problema mostra o número da Issue e o estado dela: **aberta**, **resolvida** ou **fechada sem mudança**. Assim você acompanha o teste pela própria página.

Ao enviar, se algum ❌ ou 🟡 estiver sem texto e sem captura, a página avisa e oferece **Revisar** (leva até o item) ou **Enviar assim mesmo**.

O aviso **Tudo começa como ✅**, no topo, fecha com **Entendi** e volta pelo link **Como marcar**.

Não é preciso escrever o aparelho nem o navegador: vale o de sempre. Se um dia testar em outro, toque em **Testei em outro aparelho**, no fim da aba.

Na aba **💡 Ideias**, escreva a ideia e aperte Enter. Sem comando, ela vale para os dois aparelhos (etiqueta **Geral**). Com `/pc`, no começo ou no fim, ganha a etiqueta **PC**; com `/cell`, a etiqueta **Celular**. Os comandos funcionam como os de tema: um comando novo troca o anterior, e o mesmo comando de novo volta para **Geral**. Isso vale também no texto de uma ideia já salva. A lista se organiza sozinha por etiqueta. Cada ideia é uma linha só: toque no texto para abrir o campo, a captura e o botão Apagar, e toque na etiqueta para trocar o aparelho.

O rascunho é salvo sozinho a cada pausa, então você pode começar no computador e terminar no celular. Quando acabar, toque no botão verde **Enviar pacote de revisão**, que manda os dois aparelhos e as ideias de uma vez, e escreva no chat do projeto que enviou. O Claude lê o relatório direto da página. A aba **Histórico** mostra os testes de cada versão.

Se preferir o chat, o botão **Copiar em texto**, na aba **Histórico**, gera o mesmo relatório no formato do [modelo de resposta](testes-em-aparelho.md#modelo-de-resposta), pronto para colar.

Se a Issue pedir uma escolha (por exemplo, entre duas fontes), responda no chat do projeto.

## 5. O que acontece depois

1. O Claude anota a resposta na Issue de teste: marca as caixas do que funcionou, escreve "Em partes:" ao lado do que deve ficar diferente e lista os problemas em **Problemas encontrados**. O que ele faz com cada parte da resposta está na tabela do [modelo de resposta](testes-em-aparelho.md#modelo-de-resposta), que vale também para a página de teste.
2. Cada problema ou ideia vira uma Issue própria, com o número citado na Issue de teste. Ela fica pendurada como sub-issue (item filho) na Issue de teste, que mostra a lista dos problemas e quais já foram resolvidos.
3. O pull request em teste fica congelado: só entram nele as correções do que o teste encontrou. As ideias novas ficam para a próxima versão.
4. Depois das correções, você testa de novo só o que mudou.
5. Quando tudo estiver certo, você aprova a versão. O pull request entra no `main`, a Issue de teste é fechada e o GitHub Actions cria a release sozinho, com o jogo anexado.
