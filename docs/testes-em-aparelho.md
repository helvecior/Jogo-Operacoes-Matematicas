# Testes em aparelho de verdade

Os testes automáticos simulam o computador e o celular, mas não substituem um aparelho de verdade. Cada versão ganha uma Issue de teste no GitHub, com o rótulo `device-test`. Uma Issue é uma página de pendência no GitHub, com comentários e caixas de marcar.

O Claude abre a Issue pelo modelo [Teste em aparelho de verdade](../.github/ISSUE_TEMPLATE/teste-em-aparelho.md) e, logo depois, posta os dois comentários abaixo: um para o computador e outro para o celular. Ao postar, ele acrescenta em cada comentário as novidades da versão que precisam de conferência. O usuário não edita os comentários: ele conta no chat do projeto o que conferiu e os problemas que achou, do jeito que quiser. O Claude anota tudo no comentário certo: marca as caixas conferidas, escreve "Em partes:" ao lado do item que funcionou só em parte, com a explicação, e lista os problemas no fim, cada um com o número da Issue que ele abriu.

**Navegador.** O usuário joga no Brave. No computador e no Android, o Brave usa o mesmo motor do Chrome (Chromium). No iPhone, todo navegador usa o motor do Safari (WebKit), então o Brave do iPhone se comporta como o Safari. O **Brave Shields** (o leão na barra de endereço) bloqueia anúncios e rastreadores e pode impedir que uma página guarde dados. Por isso os testes começam com o Shields ligado, que é o padrão.

**Problemas encontrados.** Cada problema vira uma Issue `bug` separada, com o número citado no comentário. Quando as duas listas estiverem conferidas e os problemas tiverem Issue própria, a Issue de teste pode ser fechada.

## Comentário do computador

```markdown
### Teste no computador

**Computador e sistema:** <!-- ex.: notebook Dell, Windows 11 -->
**Navegador:** Brave, versão <!-- Menu ≡ → Sobre o Brave -->
**Endereço usado:** <!-- link do artifact ou GitHub Pages -->

**Brave**
- [ ] O jogo abre sem erro com o Brave Shields ligado (o leão na barra de endereço)
- [ ] Ao fechar e abrir o Brave, as estatísticas, os recordes e as configurações continuam lá
- [ ] Backup: exportar e importar funcionam (ou o botão "Copiar", quando o download não funcionar)

**Jogo**
- [ ] Animações aparecem (Configurações → Animações → Ligado)
- [ ] Fundo animado com os desenhos misturados aos símbolos
- [ ] Troca de tema e de idioma, sem travar o fundo
- [ ] Espaço pausa e retoma de qualquer lugar da tela
- [ ] Esc fecha as janelas abertas (ajuda, confirmações) e, sem janela aberta, volta ao menu inicial
- [ ] Nenhuma tela rola com a roda do mouse quando tudo cabe na janela
- [ ] A partida fica no centro da altura da janela, com o painel da conta grande, e os pontos de cada acerto aparecem inteiros acima do contador **Pontos**
- [ ] Explosão de pontos no fim da partida
- [ ] Gráfico Velocidade: a barra ganha borda ao passar o mouse e o clique alterna a questão
- [ ] No resumo, o fantasma da comparação se mexe e o texto ondula (nasceu, venceu e chegou antes)
- [ ] Janela pela metade da tela: nada arrasta para os lados
- [ ] Fonte Atkinson Hyperlegible (Configurações → Fonte): as letras mudam e nada fica cortado
- [ ] Alto contraste (Configurações) nos dois temas: textos fortes, contornos grossos e fundo apagado em todas as telas

**Novidades desta versão**
<!-- o Claude preenche ao postar -->

**Problemas encontrados** (um por linha; cada um vira uma Issue `bug`)
- 
```

## Comentário do celular

```markdown
### Teste no celular

**Celular e sistema:** <!-- ex.: iPhone 13, iOS 18 -->
**Navegador:** Brave, versão <!-- Configurações → Sobre o Brave -->
**Endereço usado:** <!-- link do artifact ou GitHub Pages -->

**Brave**
- [ ] O jogo abre sem erro com o Brave Shields ligado (o leão na barra de endereço)
- [ ] Ao fechar o Brave (tirar da lista de apps abertos) e abrir de novo, as estatísticas e as configurações continuam lá
- [ ] A barra de endereço do Brave, ao aparecer e sumir, não corta a partida nem o teclado do jogo

**Jogo**
- [ ] A partida ocupa a tela inteira, com o teclado do jogo embaixo, sem rolar e sem espaço vazio, e fica parada ao arrastar o dedo
- [ ] O teclado numérico do jogo funciona e não cobre a conta
- [ ] Na partida, a conta fica no centro do campo **digite aqui** (o sinal da operação alinhado com o texto)
- [ ] Nenhuma tela arrasta para os lados, nas cinco fontes
- [ ] No menu, os nomes das operações (Multiplicação, Subtração...) ficam inteiros dentro dos botões, nas cinco fontes e nos dois idiomas
- [ ] Pausa e retomada (tocar no campo ou em ▶)
- [ ] Troca de tema e de idioma, sem travar o fundo animado
- [ ] Fundo animado com os desenhos misturados aos símbolos
- [ ] Explosão de pontos no fim da partida
- [ ] Gráfico Velocidade no resumo (tocar na barra)
- [ ] No resumo, o fantasma da comparação se mexe e o texto ondula (nasceu, venceu e chegou antes)
- [ ] Fonte Humanista (Gill Sans, só existe no iPhone)
- [ ] Fonte Atkinson Hyperlegible: as letras mudam, e nas estatísticas em inglês nenhuma palavra fica cortada no meio
- [ ] Alto contraste nos dois temas, inclusive na partida com o teclado do jogo

**Novidades desta versão**
<!-- o Claude preenche ao postar -->

**Problemas encontrados** (um por linha; cada um vira uma Issue `bug`)
- 
```

Quando uma regra do jogo muda, a lista muda junto, no mesmo trabalho. As regras de cada item estão nos [módulos](../README.md#onde-fazer-cada-alteração).
