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

Conte no chat do projeto o que encontrou. O jeito mais rápido é copiar o [modelo de resposta](https://claude.ai/artifact/At4K3L1Pf42Hg3BzNWXpkt), que tem botão **Copiar**, e escrever só o que deu errado:

- ❌ **Não funcionou**: o que está errado.
- 🟡 **Funciona, mas deve ficar diferente**: o que funciona, mas você quer mudar.
- ⏭ **Não testei**: o que ficou sem teste, para não ser marcado como certo.
- 💡 **Ideias novas**: o que você gostaria de ver no jogo.

**Tudo o que você não escrever conta como testado e correto.** Escreva à mão a versão e o número da Issue de teste, porque o modelo é o mesmo em toda versão.

Se a Issue pedir uma escolha (por exemplo, entre duas fontes), responda no mesmo chat.

## 5. O que acontece depois

1. O Claude anota a resposta na Issue de teste: marca as caixas do que funcionou, escreve "Em partes:" ao lado do que deve ficar diferente e lista os problemas em **Problemas encontrados**. O que ele faz com cada parte da resposta está na tabela do [modelo de resposta](testes-em-aparelho.md#modelo-de-resposta).
2. Cada problema ou ideia vira uma Issue própria, com o número citado na Issue de teste. Ela fica pendurada como sub-issue (item filho) na Issue de teste, que mostra a lista dos problemas e quais já foram resolvidos.
3. O pull request em teste fica congelado: só entram nele as correções do que o teste encontrou. As ideias novas ficam para a próxima versão.
4. Depois das correções, você testa de novo só o que mudou.
5. Quando tudo estiver certo, você aprova a versão. O pull request entra no `main`, a Issue de teste é fechada e o GitHub Actions cria a release sozinho, com o jogo anexado.
