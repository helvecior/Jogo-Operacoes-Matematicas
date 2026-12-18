## O que este pull request leva ao `main`

Versão: <!-- exemplo: 3.9.1 -->
Pedidos: <!-- exemplo: #56 e #57, as Issues dos pedidos -->
Marco: <!-- exemplo: 3.15, ou "não se aplica" quando não muda o jogo -->
Issues resolvidas: <!-- exemplo: Closes #7 -->

## Checklist de pronto

Marque cada item ou escreva "não se aplica" com o motivo. A lista é a mesma da seção 8 do [CLAUDE.md](../CLAUDE.md).

- [ ] Testes passando no computador (1366 × 860), no iPhone 13, no iPhone SE e em 320 px, nos temas claro e escuro, com os testes antigos repetidos, e os testes automáticos do GitHub Actions passando no último commit. Resultado:
- [ ] Versão aumentada na constante `VERSION`, que aparece no rodapé.
- [ ] Módulos da área atualizados (`docs/modulos/*.md` e `docs/arte/README.md`).
- [ ] Cada pedido na sua Issue, com a etiqueta do módulo, o marco da versão (quando muda o jogo) e o comentário do que foi feito. `docs/novidades-por-versao.md` com as novidades da versão e o link dela na lista de versões do topo.
- [ ] Links e âncoras dos documentos alterados conferidos.
- [ ] Commit enviado ao branch de trabalho (`versao/X.Y` ou `chore/...`).
- [ ] Jogo republicado no mesmo artifact.
- [ ] Capturas conferidas no computador e no celular, nos dois temas (mandadas no chat só se o usuário pediu).
- [ ] Teste em aparelho de verdade: Issue com o rótulo `device-test` e o marco da versão, com os comentários do computador e do celular e os problemas como sub-issues. Número:

## Congelado para teste

- [ ] Desde o início do teste, só entraram neste pull request correções do que o teste encontrou. Pedidos novos viraram Issues para o próximo ciclo: <!-- números das Issues, ou "nenhum" -->

## Aprovação e release

- [ ] O usuário aprovou esta versão.
- [ ] A seção "Novidades da versão" de `docs/novidades-por-versao.md` tem a linha `**Release vX.Y.Z** · título · resumo`.
- [ ] Depois do merge: release criada pelo GitHub Actions, com a tag da versão e o jogo anexado, conferida pelo Claude. Marco da versão fechado e o da seguinte criado.
