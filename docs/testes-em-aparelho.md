# Testes em aparelho de verdade

Os testes automáticos simulam o computador e o celular, mas não substituem um aparelho de verdade. Cada versão ganha uma Issue de teste no GitHub, com o rótulo `device-test`. Uma Issue é uma página de pendência no GitHub, com comentários e caixas de marcar.

O Claude abre a Issue pelo modelo [Teste em aparelho de verdade](../.github/ISSUE_TEMPLATE/teste-em-aparelho.md) e, logo depois, posta os dois comentários abaixo: um para o computador e outro para o celular. Ao postar, ele acrescenta em cada comentário as novidades da versão que precisam de conferência. O usuário não edita os comentários: ele conta no chat do projeto o que conferiu e os problemas que achou, do jeito que quiser. Para facilitar, o Claude manda no chat o [modelo de resposta](#modelo-de-resposta), já com as novidades da versão; o usuário copia, preenche e cola de volta. O Claude anota tudo no comentário certo: marca as caixas conferidas, escreve "Em partes:" ao lado do item que funcionou só em parte, com a explicação, e lista os problemas no fim, cada um com o número da Issue que ele abriu.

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
- [ ] Nenhuma tela arrasta para os lados, nas quatro fontes
- [ ] No menu, os nomes das operações (Multiplicação, Subtração...) ficam inteiros dentro dos botões, nas quatro fontes e nos dois idiomas
- [ ] Pausa e retomada (tocar no campo ou em ▶)
- [ ] Troca de tema e de idioma, sem travar o fundo animado
- [ ] Fundo animado com os desenhos misturados aos símbolos
- [ ] Explosão de pontos no fim da partida
- [ ] Gráfico Velocidade no resumo (tocar na barra)
- [ ] No resumo, o fantasma da comparação se mexe e o texto ondula (nasceu, venceu e chegou antes)
- [ ] Fonte Humanista (Gill Sans, só existe no iPhone)

**Novidades desta versão**
<!-- o Claude preenche ao postar -->

**Problemas encontrados** (um por linha; cada um vira uma Issue `bug`)
- 
```

## Modelo de resposta

O modelo segue a ordem das duas listas: primeiro o computador, depois o celular. Cada item tem um código (**PC** para o computador, **CE** para o celular), na mesma ordem das caixas dos comentários. Assim, o Claude sabe qual caixa marcar. Ao abrir a Issue de teste, o Claude manda o modelo no chat, troca `X.Y` pela versão e escreve as novidades da versão, continuando a numeração. Quando uma lista muda, o modelo muda junto.

O usuário troca o `?` de cada linha por um sinal e, se quiser, escreve um comentário depois do `—`:

| Sinal | Quer dizer | O que o Claude faz na Issue |
| --- | --- | --- |
| ✅ | Funcionou | Marca a caixa. |
| 🟡 | Funcionou em partes | Marca a caixa e escreve "Em partes:" com o comentário. Se for defeito, abre uma Issue. |
| ❌ | Não funcionou | Deixa a caixa vazia e abre uma Issue `bug`, citada em "Problemas encontrados". |
| ⏭ | Não testei | Deixa a caixa vazia, para um próximo teste. |

As ideias novas viram Issues `enhancement`.

```
TESTE DA VERSÃO X.Y
Sinais: ✅ funcionou · 🟡 em partes · ❌ não funcionou · ⏭ não testei

━━ COMPUTADOR ━━
Computador e sistema:
Versão do Brave:
Endereço usado:

Brave
PC1  ? Abre sem erro com o Shields ligado —
PC2  ? Fechar e abrir o Brave: estatísticas, recordes e configurações continuam —
PC3  ? Backup: exportar e importar (ou "Copiar") —

Jogo
PC4  ? Animações aparecem —
PC5  ? Fundo com desenhos misturados aos símbolos —
PC6  ? Troca de tema e de idioma, sem travar o fundo —
PC7  ? Espaço pausa e retoma de qualquer lugar —
PC8  ? Esc fecha janelas e volta ao menu —
PC9  ? Nenhuma tela rola com a rodinha quando tudo cabe —
PC10 ? Partida no centro, painel grande, pontos inteiros acima de Pontos —
PC11 ? Explosão de pontos no fim da partida —
PC12 ? Gráfico Velocidade: borda ao passar o mouse e clique alterna —
PC13 ? Fantasma do resumo se mexe e texto ondula —
PC14 ? Janela pela metade da tela: nada arrasta para os lados —

Novidades da X.Y
PC15 ? (o Claude preenche) —

Problemas no computador:
-

━━ CELULAR ━━
Celular e sistema:
Versão do Brave:
Endereço usado:

Brave
CE1  ? Abre sem erro com o Shields ligado —
CE2  ? Fechar o Brave e abrir de novo: estatísticas e configurações continuam —
CE3  ? Barra de endereço não corta a partida nem o teclado —

Jogo
CE4  ? Partida na tela inteira, teclado embaixo, parada ao arrastar o dedo —
CE5  ? Teclado do jogo funciona e não cobre a conta —
CE6  ? Nenhuma tela arrasta para os lados, nas quatro fontes —
CE7  ? Nomes das operações inteiros nos botões, quatro fontes, dois idiomas —
CE8  ? Pausa e retomada (tocar no campo ou em ▶) —
CE9  ? Troca de tema e de idioma, sem travar o fundo —
CE10 ? Fundo com desenhos misturados aos símbolos —
CE11 ? Explosão de pontos no fim da partida —
CE12 ? Gráfico Velocidade (tocar na barra) —
CE13 ? Fantasma do resumo se mexe e texto ondula —
CE14 ? Fonte Humanista (só no iPhone) —

Novidades da X.Y
CE15 ? (o Claude preenche) —

Problemas no celular:
-

💡 Ideias novas:
-
```

Quando uma regra do jogo muda, as listas e o modelo de resposta mudam juntos, no mesmo trabalho. As regras de cada item estão nos [módulos](../README.md#onde-fazer-cada-alteração).
