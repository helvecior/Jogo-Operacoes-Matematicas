# Testes em aparelho de verdade

Este documento traz o que o Claude usa para montar cada Issue de teste: o texto principal, os dois comentários com as listas e o modelo de resposta. Uma Issue é uma página de pendência no GitHub, com comentários e caixas de marcar.

Quem testa lê o [tutorial de testes](tutorial-de-testes.md), que explica uma vez só como testar e como responder. Por isso a Issue não repete essas instruções.

## Texto principal da Issue

O Claude abre a Issue pelo modelo [Teste em aparelho de verdade](../.github/ISSUE_TEMPLATE/teste-em-aparelho.md). O texto principal tem só o que muda de uma versão para outra:

| Campo | O que o Claude escreve |
| --- | --- |
| **Versão** | O número da versão, como `3.12`. Se a Issue cobrir mais de uma versão, todas elas. |
| **Link para testar** | O link do artifact do jogo, que mostra a última entrega. Se o artifact já tiver uma versão mais nova e esta já estiver no `main`, o link do [site do jogo](https://helvecior.github.io/Jogo-Operacoes-Matematicas/). |
| **Issues resolvidas neste teste** | As Issues que a versão resolve, com link. |
| **Pull requests** | Os pull requests que levam a versão ao `main`, com link. |
| **Novidades** | Uma linha curta por novidade, com a Issue. Uma escolha pendente (por exemplo, entre duas fontes) também entra aqui, numa linha que diz o que escolher. |
| Última linha | O link para o tutorial de testes, sempre igual. |

O texto principal não explica como testar, não repete os testes automáticos e não descreve o que o Claude faz com a resposta: tudo isso fica no tutorial e neste documento.

## Comentários das listas

Logo depois de abrir a Issue, o Claude posta os dois comentários abaixo: um para o computador e outro para o celular. Ao postar, ele preenche em cada comentário as "Novidades desta versão" com os itens que precisam de conferência, mais detalhados que no texto principal. O usuário não edita os comentários: ele testa seguindo as listas e conta no chat do projeto só o que deu errado ou deve ficar diferente, de preferência pelo [modelo de resposta](#modelo-de-resposta). **O que ele não citar conta como testado e correto.** O Claude anota tudo no comentário certo: marca as caixas do que funcionou, deixa vazias as do que falhou ou não foi testado e lista os problemas no fim, cada um com o número da Issue que ele abriu.

Os itens de **Brave** existem porque o usuário joga no Brave. O porquê de cada um está no [tutorial de testes](tutorial-de-testes.md#2-antes-de-começar).

**Problemas encontrados.** Cada problema vira uma Issue `bug` separada, com o número citado no comentário e pendurada como sub-issue na Issue de teste. Quando as duas listas estiverem conferidas e os problemas tiverem Issue própria, a Issue de teste pode ser fechada.

### Comentário do computador

```markdown
### Teste no computador

**Computador e sistema:** <!-- ex.: notebook Dell, Windows 11 -->
**Navegador:** Brave, versão <!-- Menu ≡ → Sobre o Brave -->
**Endereço usado:** <!-- link do artifact ou GitHub Pages -->

**Brave**
- [ ] O jogo abre sem erro com o Brave Shields ligado (o leão na barra de endereço)
- [ ] Ao fechar e abrir o Brave, as estatísticas, os recordes e as configurações continuam lá
- [ ] Backup, no fim das Estatísticas: exportar e importar funcionam (ou o botão "Copiar", quando o download não funcionar)

**Jogo**
- [ ] Animações aparecem (Configurações → Animações → Ligado)
- [ ] Fundo animado com os desenhos misturados aos símbolos
- [ ] Troca de tema e de idioma, pelos botões do topo, sem travar o fundo
- [ ] **Como funciona o jogo?** (botão **?** do topo) cabe inteira na janela, sem rolar
- [ ] Espaço pausa e retoma de qualquer lugar da tela
- [ ] Esc fecha as janelas abertas (ajuda, confirmações) e, sem janela aberta, volta ao menu inicial
- [ ] Telas fixas: nenhuma página rola com a roda do mouse; o menu cabe inteiro na janela, com **Iniciar jogo** à vista; nas estatísticas e nas configurações só a caixa de baixo rola, com o título parado
- [ ] No resumo, **Repetir partida** e **Voltar ao menu** ficam no pé da tela, e a tabela rola por dentro
- [ ] Teclado na tela → Sempre: a partida cabe inteira na janela, com o teclado à vista, sem rolar
- [ ] A partida fica no centro da altura da janela, com o painel da conta grande, e os pontos de cada acerto aparecem inteiros acima do contador **Pontos**
- [ ] Explosão de pontos no fim da partida
- [ ] Fantasma ligado: o marcador e o texto **Fantasma n/10** vão ficando vermelhos quanto mais você fica para trás (vermelho cheio com 3 s) e verdes quanto mais passa à frente
- [ ] Gráfico Velocidade: a barra ganha borda ao passar o mouse e o clique alterna a questão
- [ ] Um número errado do tamanho da resposta conta sozinho, sem Enter, e o mesmo número errado não conta duas vezes
- [ ] No resumo, a coluna **Precisão** tem barra e número (verde em 100%, amarela em 50%) e os números errados aparecem riscados embaixo da conta
- [ ] Estatísticas → tabuada: o cartão **Trocas mais comuns** mostra as respostas erradas
- [ ] No resumo, o fantasma da comparação se mexe e o texto ondula (nasceu, venceu e chegou antes); ele fica verde quando você vence e vermelho quando chega antes
- [ ] Janela pela metade da tela: nada arrasta para os lados; no resumo, as caixas ficam alinhadas numa coluna no centro, e **Repetir partida** e **Voltar ao menu** ficam numa faixa da largura toda, sem o gráfico aparecer ao lado
- [ ] Janela pequena (por exemplo, um quarto da tela): a partida ocupa a largura da janela, com **Conferir resposta** numa linha só
- [ ] O brilho em volta de **Repetir partida** e de **Iniciar jogo** termina suave embaixo, sem corte reto
- [ ] Troca de tema: as bordas e as sombras das caixas mudam junto com o resto, sem escurecer antes
- [ ] No pé do menu e do resumo aparecem só os botões; o nome e a versão ficam só no fim das Configurações
- [ ] Com uma partida em andamento, **Voltar à partida** nas Configurações volta à mesma questão
- [ ] Fonte Atkinson Hyperlegible (Configurações → Fonte): as letras mudam e nada fica cortado
- [ ] Alto contraste (Configurações) nos dois temas: textos fortes, contornos grossos e fundo apagado em todas as telas

**Novidades desta versão**
<!-- o Claude preenche ao postar -->

**Problemas encontrados** (um por linha; cada um vira uma Issue `bug`)
- 
```

### Comentário do celular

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
- [ ] Telas fixas: nenhuma tela "puxa" ao arrastar o dedo; no menu, **Iniciar jogo** fica preso embaixo enquanto o resto rola, e mudar uma escolha não volta a tela para o topo
- [ ] No resumo, **Repetir partida** e **Voltar ao menu** ficam presos embaixo; nas estatísticas e nas configurações, o título fica parado e só o conteúdo rola
- [ ] No pé do menu e do resumo aparecem só os botões, sem o nome e a versão; o nome e a versão ficam no fim das Configurações
- [ ] Com uma partida em andamento, **Voltar à partida** nas Configurações volta à mesma questão
- [ ] Fantasma ligado: o marcador e o texto **Fantasma n/10** vão ficando vermelhos quanto mais você fica para trás (vermelho cheio com 3 s) e verdes quanto mais passa à frente
- [ ] O teclado numérico do jogo funciona e não cobre a conta
- [ ] Na partida, a conta fica no centro do campo **digite aqui** (o sinal da operação alinhado com o texto)
- [ ] Nenhuma tela arrasta para os lados, nas cinco fontes
- [ ] No menu, os nomes das operações (Multiplicação, Subtração...) ficam inteiros dentro dos botões, nas cinco fontes e nos dois idiomas
- [ ] Pausa e retomada (tocar no campo ou em ▶)
- [ ] Troca de tema e de idioma, pelos botões do topo, sem travar o fundo animado
- [ ] Backup, no fim das Estatísticas: exportar (com **Copiar**) e importar funcionam
- [ ] Fundo animado com os desenhos misturados aos símbolos
- [ ] Explosão de pontos no fim da partida
- [ ] Gráfico Velocidade no resumo (tocar na barra): o detalhe mostra "tentativas: 54 e 58"
- [ ] Pelo teclado do jogo, um número errado do tamanho da resposta conta sozinho, e a frase abaixo do campo diz qual número não é
- [ ] No resumo, a coluna **Precisão** (número em cima da barra) e os números errados riscados cabem na tela, sem arrastar para os lados
- [ ] No resumo, o fantasma da comparação se mexe e o texto ondula (nasceu, venceu e chegou antes); ele fica verde quando você vence e vermelho quando chega antes
- [ ] Fonte Humanista (Gill Sans, só existe no iPhone)
- [ ] Fonte Atkinson Hyperlegible: as letras mudam, e nas estatísticas em inglês nenhuma palavra fica cortada no meio
- [ ] Alto contraste nos dois temas, inclusive na partida com o teclado do jogo

**Novidades desta versão**
<!-- o Claude preenche ao postar -->

**Problemas encontrados** (um por linha; cada um vira uma Issue `bug`)
- 
```

## Modelo de resposta

O modelo é o mesmo em toda versão. O usuário escreve só o que deu errado ou deve ficar diferente. **Tudo o que não estiver escrito conta como testado e correto.** Por isso, o que ele não testou entra em "Não testei", para não ser marcado como certo. Ele também escreve à mão a versão e o número da Issue de teste, porque o modelo não sabe de qual teste se trata.

O modelo também fica numa página com botão **Copiar**: [Modelo de resposta do teste](https://claude.ai/artifact/At4K3L1Pf42Hg3BzNWXpkt).

```
TESTE DA VERSÃO:
Issue de teste: #__
Tudo o que não está escrito abaixo foi testado e funcionou.

━━ COMPUTADOR ━━
Aparelho e navegador:

❌ Não funcionou:
-

🟡 Funciona, mas deve ficar diferente:
-

━━ CELULAR ━━
Aparelho e navegador:

❌ Não funcionou:
-

🟡 Funciona, mas deve ficar diferente:
-

⏭ Não testei:
-

💡 Ideias novas:
-
```

O que o Claude faz na Issue de teste com cada parte da resposta:

| Parte | O que o Claude faz |
| --- | --- |
| Item da lista que não foi citado | Marca a caixa (✅). |
| ❌ Não funcionou | Deixa a caixa vazia e abre uma Issue `bug`, citada em "Problemas encontrados". |
| 🟡 Funciona, mas deve ficar diferente | Marca a caixa, escreve "Em partes:" ao lado, com a explicação, e abre uma Issue `enhancement`. |
| ⏭ Não testei | Deixa a caixa vazia, para um próximo teste. Um aparelho inteiro pode entrar aqui. |
| 💡 Ideias novas | Abre uma Issue `enhancement` para cada ideia. |

Se não der para saber a que item da lista um problema se refere, o Claude pergunta no chat antes de marcar.

Quando uma regra do jogo muda, as listas e o modelo de resposta mudam juntos, no mesmo trabalho. As regras de cada item estão nos [módulos](../README.md#onde-fazer-cada-alteração).
