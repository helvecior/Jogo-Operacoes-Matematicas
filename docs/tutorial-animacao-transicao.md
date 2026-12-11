# Tutorial: modificar e testar a animação de transição

Este tutorial ensina a mexer na **explosão de pontos**, a animação que fecha a partida na edição Pro. Desde a versão 3.4, ela aparece no fim da partida, na passagem do jogo para o resumo, no lugar da constelação de símbolos. As demais trocas de tela usam um esmaecer simples, explicado na seção 2. Você vai aprender a:

- testar a animação sem editar nada;
- adicionar, trocar ou remover símbolos do confete;
- modificar os componentes: pontuação, onda, confete, cores e tamanhos;
- modificar o movimento.

A seção 11 mostra o mesmo caminho para as outras animações, incluindo o gráfico de velocidade do resumo.

Não é preciso saber programar. Basta abrir um arquivo de texto, trocar alguns números e recarregar a página.

## 1. Antes de começar

| Você precisa de | Sugestão |
| --- | --- |
| O arquivo do jogo | `game_versions/Operacoes-Pro.html` |
| Um editor de texto | [Visual Studio Code](https://code.visualstudio.com/), gratuito. O Bloco de Notas ou o TextEdit também servem. |
| Um navegador | Chrome, Edge, Firefox ou Safari |

Antes de editar, guarde uma cópia do arquivo ou trabalhe num branch do Git. Assim você sempre pode voltar à versão que funcionava.

## 2. Como a animação funciona

A explosão é uma camada transparente por cima da tela, com três peças:

1. **Pontuação:** os pontos da partida saltam no centro, com um sinal de mais na frente (por exemplo, `+166,4`), e depois crescem e somem.
2. **Onda:** um anel fino sai do centro e se espalha pela tela.
3. **Confete:** símbolos matemáticos e fitas coloridas explodem do centro, giram e caem como papel picado. As cores são as das quatro operações.

Enquanto isso, a tela do jogo esmaece e recua um pouco. No meio da explosão, o conteúdo troca e o resumo aparece por baixo do confete que ainda cai. O fundo animado da página nunca é coberto e continua se movendo.

A explosão dura **40% a mais** que a duração escolhida em Configurações. Com a duração padrão de 1 s, ela dura 1,4 s, e a linha do tempo é esta:

| Momento | Fração do tempo | O que acontece |
| --- | --- | --- |
| 0 a 0,31 s | 0 a 22% | A pontuação salta no centro e a onda nasce. As peças do confete partem uma a uma, entre 6% e 12%. |
| 0 a 0,50 s | 0 a 36% | A tela do jogo esmaece e recua até sumir. |
| 0,56 a 0,87 s | 40% a 62% | A pontuação cresce e some. A onda termina de se espalhar. |
| 0,63 s | 45% (`swapAt`) | O jogo troca para o resumo, ainda invisível. |
| 0,70 s | 50% | O confete chega ao ponto mais distante do centro e começa a cair. |
| 0,73 a 1,27 s | 52% (`revealAt`) a 90% | O resumo aparece, vindo de um tamanho um pouco maior. |
| até 1,40 s | até 100% | O confete cai, gira e se apaga. |

As outras trocas de tela (abrir o jogo, entrar e sair dos menus, começar a partida) usam o **esmaecer** da função `fadeSwap`: a tela atual some na primeira metade da duração, o conteúdo troca e a nova tela aparece na segunda metade. Nos dois casos, só a área das telas muda de opacidade.

## 3. Onde fica o código

Abra `game_versions/Operacoes-Pro.html` no editor e procure (Ctrl+F, ou Cmd+F no Mac) por `const BOOM`. Você vai encontrar o **painel de controle** da animação. Cada linha é um ajuste com um comentário explicando o que faz:

```js
const BOOM = {
  glyphs: '+−×÷=√π∑%∞',  // símbolos do confete
  count: 34,             // quantas peças de confete
  ribbonEvery: 3,        // a cada quantas peças uma vira fita colorida
  inks: ['--c-add', '--c-sub', '--c-mul', '--c-div'], // cores em rodízio
  ...
  stretch: 1.4,          // quanto a explosão dura em relação à duração de Configurações
  swapAt: .45,           // instante em que a tela do jogo já sumiu
  revealAt: .52          // instante em que o resumo começa a aparecer
};
```

Logo abaixo ficam as funções que usam esses valores. Para mudar a aparência, você quase nunca precisa mexer nelas:

| Função | Papel |
| --- | --- |
| `buildBoom` | Monta as peças: a onda, a pontuação e o confete, com os símbolos, as fitas, as cores e os tamanhos. |
| `animateBoom` | Cria o movimento de cada peça: para onde vai, quanto gira, quanto cai e em que momento. |
| `animateApp` | Esmaece a tela do jogo e faz o resumo aparecer. |
| `runBoom` | Controla o tempo: toca tudo junto, troca a tela em `swapAt`, revela o resumo em `revealAt` e limpa tudo no fim. |
| `boomScore` | Escolhe o número do centro: os pontos da última partida, ou 166,4 nos testes. |
| `testBoom` | Toca a explosão sem trocar de tela. |
| `boomFrame` | Congela um quadro para você examinar. |
| `fadeSwap` e `testFade` | O esmaecer das outras trocas de tela, e o teste dele sem trocar de tela. |

A aparência de cada peça fica no CSS, dentro da tag `<style>`. Procure por `#boom`: `#boom .big` é a pontuação, `#boom .ring` é a onda, `#boom .p` são os símbolos e `#boom .p.fita` são as fitas.

A **duração** não fica no `BOOM`. Ela é uma preferência do jogador, em **Configurações → Transições**, de 0,5 a 5 s. O valor inicial de quem abre o jogo pela primeira vez está em `DEFAULT_PREFS`, no campo `dur`. A explosão multiplica essa duração por `stretch`.

## 4. Como testar

### 4.1 Pelo próprio jogo

1. Abra `game_versions/Operacoes-Pro.html` com um duplo clique. Ele abre no navegador, sem internet.
2. Vá em **Configurações** (ícone de controles, no topo).
3. Em **Transições**, toque em **Testar explosão**. O botão **Testar esmaecer** mostra a transição das outras telas.

Para ver a animação em câmera lenta, arraste a duração até 5 s antes de testar. A explosão vai durar 7 s.

### 4.2 Pelo console, sem editar o arquivo

O console do navegador permite mudar a animação na hora e ver o resultado. É o melhor jeito de experimentar.

1. Com o jogo aberto, abra o console:
   - **Chrome ou Edge:** F12, depois a aba **Console**. No Mac, Cmd+Option+J.
   - **Firefox:** Ctrl+Shift+K. No Mac, Cmd+Option+K.
   - **Safari:** ative antes o menu Desenvolvedor em Ajustes → Avançado. Depois use Cmd+Option+C.
2. Digite um comando e tecle Enter. Exemplos:

| Comando | O que faz |
| --- | --- |
| `testBoom()` | Toca a explosão. |
| `testFade()` | Toca o esmaecer das outras telas. |
| `BOOM.count = 60` | Muda para 60 peças de confete. Depois rode `testBoom()` para ver. |
| `BOOM.glyphs = '+−×÷'` | Usa só os quatro sinais das operações. |
| `BOOM.ribbonEvery = 0` | Tira as fitas: o confete fica só de símbolos. |
| `BOOM.ring = false` | Tira a onda. |
| `S.prefs.dur = 4` | Deixa as transições com 4 s (a explosão com 5,6 s), só até recarregar. |
| `boomFrame(0.5)` | Congela o quadro de 50%, quando o confete está mais longe do centro. Clique ou tecle Esc para fechar. |
| `boomFrame(0.15)` | Congela o começo, com a pontuação saltando. |
| `BOOM` | Mostra todos os valores atuais. |

Você pode encadear vários comandos numa linha só, separados por ponto e vírgula. Por exemplo, `BOOM.count = 50; BOOM.reach = .8; testBoom()`.

O que você muda no console vale só até recarregar a página. Ao encontrar uma combinação que agrade, anote os valores e passe para o arquivo (seção 4.3).

O Chrome pode pedir que você digite `allow pasting` antes de aceitar um comando colado. Isso é uma proteção do navegador e só acontece na primeira vez.

### 4.3 Salvando a mudança no arquivo

1. No editor, troque o valor dentro de `const BOOM = { ... }`. Por exemplo, `count: 34,` vira `count: 50,`.
2. Salve o arquivo (Ctrl+S ou Cmd+S).
3. Recarregue a página no navegador (Ctrl+R ou Cmd+R).
4. Teste de novo com **Testar explosão** ou `testBoom()`.

Se a página ficar em branco ou parar de responder, há um erro de digitação. Abra o console: o erro aparece em vermelho, com o número da linha. Na maioria das vezes falta uma vírgula no fim da linha ou sobrou uma aspa.

### 4.4 Lista de conferência

Antes de dar a mudança por pronta, confira:

- [ ] **Tema escuro e tema claro.** Use o botão de sol e lua no topo e teste nos dois.
- [ ] **Celular.** No Chrome, abra as ferramentas (F12) e ative o modo de aparelho (Ctrl+Shift+M, ou Cmd+Shift+M no Mac). Escolha um iPhone e rode `testBoom()`. Numa tela estreita, parte do confete sai pelas laterais; a maior parte deve continuar à vista.
- [ ] **Durações extremas.** Teste com 0,5 s e com 5 s.
- [ ] **Pontuação legível.** Confira com `boomFrame(0.3)`.
- [ ] **Fim da partida.** Jogue uma partida curta, ou rode `demoGhost()`, e veja a passagem para o resumo.

Se as animações estiverem desligadas, o jogo não mostra a animação e troca as telas na hora, e `testBoom()` avisa no console. Desde a versão 3.6, isso só acontece com **Configurações → Animações → Desligado**, ou com **Seguir o sistema** num aparelho com **movimento reduzido** ativado (um ajuste de acessibilidade do Windows, macOS, iOS e Android). Para testar, escolha **Ligado**.

## 5. Adicionar, trocar ou remover símbolos

Os símbolos do confete ficam no campo `glyphs`. Cada caractere entre as aspas é um símbolo:

```js
glyphs: '+−×÷=√π∑%∞',
```

- **Para adicionar**, cole o símbolo dentro das aspas. Por exemplo, para acrescentar λ, Ω e ∇:

  ```js
  glyphs: '+−×÷=√π∑%∞λΩ∇',
  ```

- **Para remover**, apague o caractere.
- **Para símbolos com mais de um caractere**, como `x²` ou `10³`, troque as aspas por uma lista entre colchetes, com cada símbolo entre aspas:

  ```js
  glyphs: ['x²', 'π', '√2', '÷', '∑', '∞', 'n!'],
  ```

O jogo percorre a lista em ordem, peça por peça, e volta ao começo quando ela acaba. Com 34 peças e 10 símbolos, cada símbolo aparece duas ou três vezes. As peças que viram fitas (veja `ribbonEvery` na seção 6) pulam a sua vez na lista.

**Onde copiar símbolos:** `∇ ∏ ∮ ℕ ℝ ∈ ∉ ⊂ ∪ ∩ ∠ ⊥ ∝ ℓ λ μ σ Ω ∴ ∵ ≤ ≥ ⅓ ½`. No Windows, a tecla Windows + ponto abre o painel de símbolos. No Mac, use Control + Cmd + Espaço.

**Se um símbolo aparecer como um quadradinho (□)**, a fonte não tem esse desenho. Troque por outro símbolo ou mude a fonte no campo `font`. A fonte `"Cambria Math"`, no Windows, e a `"STIX Two Math"`, no Mac, têm quase todos os símbolos matemáticos.

## 6. Modificar os componentes

| Componente | Campo | O que faz | Para experimentar |
| --- | --- | --- | --- |
| Quantidade | `count` | Número de peças do confete, somando símbolos e fitas. | `20` fica mais limpo, `60` fica mais festivo. |
| Fitas | `ribbonEvery` | A cada quantas peças uma vira fita colorida em vez de símbolo. | `0` sem fitas, `2` metade de fitas. |
| Tamanho | `size` | Menor e maior tamanho dos símbolos, em pixels. | `[24, 44]` para símbolos grandes. |
| Fonte | `font` | Família de fonte dos símbolos. | `'"Courier New", monospace'` |
| Cores | `inks` | Lista de cores usadas em rodízio, peça por peça. | Veja abaixo. |
| Onda | `ring` | Liga ou desliga o anel que se espalha do centro. | `false` |
| Pontuação | `score` | Liga ou desliga o número no centro. | `false` |

Três detalhes ficam no CSS, porque são aparência pura:

| O que | Procure por | Exemplo de mudança |
| --- | --- | --- |
| Tamanho e cor da pontuação | `#boom .big` | Em `font-size:clamp(2.6rem,10vmin,4.4rem)`, troque `4.4rem` por `6rem` para um número maior. A cor vem de `var(--primary)`. |
| Espessura da onda | `#boom .ring` | `border:3px` vira `border:6px`. |
| Formato das fitas | `#boom .p.fita` | `width:8px;height:12px` vira `width:5px;height:18px` para fitas mais finas e compridas. |

No tema claro, a pontuação usa uma sombra discreta em vez do brilho. Essa regra começa com `[data-theme=light] #boom .big`.

### Cores

O campo `inks` aceita dois tipos de cor:

- **Variáveis do tema**, que mudam sozinhas entre claro e escuro:

  | Variável | Cor |
  | --- | --- |
  | `--c-add` | laranja, adição |
  | `--c-sub` | azul, subtração |
  | `--c-mul` | rosa, multiplicação |
  | `--c-div` | roxo, divisão |
  | `--primary` | lima no escuro, grafite no claro |
  | `--text` | cor do texto |
  | `--muted` | cinza dos textos secundários |

- **Cores fixas**, iguais nos dois temas, como `'#e11d48'`.

Exemplos:

```js
inks: ['--c-sub'],                       // tudo azul
inks: ['--primary', '--text'],           // cores da marca
inks: ['#0ea5e9', '#22c55e', '#eab308'], // três cores fixas
```

## 7. Modificar o movimento

| Campo | O que faz | Padrão | Para experimentar |
| --- | --- | --- | --- |
| `reach` | Alcance da explosão, em fração da menor dimensão da tela. | `.62` | `.4` fica mais contida, `.9` chega às bordas. |
| `spread` | Distância de cada peça ao centro, em fração do alcance: da mais perto à mais longe. | `[.45, 1]` | `[.9, 1]` forma quase um anel; `[.1, 1]` enche o miolo. |
| `flatten` | Achatamento vertical. 1 é um círculo perfeito; menor fica mais largo que alto. | `.8` | `1` círculo, `.5` explosão bem larga. |
| `spin` | Quanto cada peça gira até o fim, em graus. Metade gira para cada lado. | `[120, 360]` | `[0, 0]` sem giro, `[360, 720]` rodopio. |
| `fall` | Quanto cada peça cai depois de explodir, em pixels. | `[90, 210]` | `[0, 0]` flutua, `[200, 400]` cai rápido. |
| `stretch` | Quanto a explosão dura em relação à duração de Configurações. | `1.4` | `1` igual ao esmaecer, `2` duas vezes mais lenta. |
| `swapAt` | Instante (0 a 1) em que a tela do jogo já sumiu e o conteúdo troca. | `.45` | Valores menores trocam mais cedo. Deixe sempre menor que `revealAt`. |
| `revealAt` | Instante (0 a 1) em que o resumo começa a aparecer. | `.52` | `.7` deixa o confete sozinho por mais tempo. |
| Duração | Tempo base, em **Configurações**. Vale também para o esmaecer. Para mudar o padrão, edite `dur` em `DEFAULT_PREFS`. | `1` s | `.7` mais rápida, `1.5` mais calma. |

### Como o movimento é calculado

Dentro de `animateBoom`, cada peça do confete recebe uma lista de **quadros-chave**. Cada quadro diz onde a peça está num ponto do tempo, marcado por `offset`, de 0 (início) a 1 (fim):

```js
A(p, [
  { transform: 'translate(0,0) rotate(0) scale(.2)', opacity: 0, offset: 0 },
  { transform: 'translate(0,0) rotate(0) scale(.2)', opacity: 0, offset: st, easing: out },  // explode
  { transform: `translate(${x}px,${y}px) rotate(${spin * .6}deg) scale(1)`, opacity: 1, offset: .5, easing: '...' }, // cai
  { transform: `translate(${x * 1.08}px,${y + fall}px) rotate(${spin}deg) scale(.9)`, opacity: 0, offset: 1 }]);
```

- **Até `st`** (entre 6% e 12% do tempo), a peça espera escondida no centro. Cada peça parte num instante um pouco diferente, o que dá vida à explosão.
- **De `st` até 50%**, ela voa até o ponto `x`, `y`, cresce até o tamanho normal e gira 60% do giro total. A curva `out` faz a peça sair rápido e frear, como num estouro.
- **De 50% até 100%**, ela cai `fall` pixels, termina o giro e se apaga. A curva dessa etapa acelera aos poucos, como a gravidade.

Os valores `x` e `y` vêm de um ângulo e de uma distância. As peças são distribuídas em volta do centro, como os ponteiros de um relógio, e por isso não se amontoam num lado só.

Para mudar o ritmo, troque o `offset` do meio ou as curvas. A curva `out` fica na primeira linha de `animateBoom`, em `out = 'cubic-bezier(.15,.8,.3,1)'`.

| Mudança em `animateBoom` | Efeito |
| --- | --- |
| `offset: .5` vira `offset: .35` | O confete chega ao alto mais cedo e passa mais tempo caindo. |
| `out = 'cubic-bezier(.15,.8,.3,1)'` vira `out = 'linear'` | O estouro fica mecânico, com velocidade constante. |
| `out = 'cubic-bezier(.15,.8,.3,1)'` vira `out = 'cubic-bezier(.05,1.2,.3,1)'` | O estouro passa um pouco do ponto e volta, com efeito de mola. |
| `scale(1)` vira `scale(1.4)` no quadro do meio | As peças crescem mais durante o voo. |

A pontuação e a onda seguem o mesmo esquema, logo abaixo, nas linhas que começam com `if (big)` e `if (ring)`. A pontuação, por exemplo, salta até 22%, fica parada até 40% e cresce sumindo até 62%. O esmaecer da tela fica em `animateApp`.

### Por que a explosão se repete igual

As posições, os tamanhos e os giros não são sorteados. A função `spreadOf` gera números que variam de peça para peça, mas são sempre os mesmos. Assim, toda partida termina com a mesma explosão, bem equilibrada. Se você preferir uma explosão diferente a cada vez, troque, dentro de `animateBoom`, cada `spreadOf(...)` por `Math.random()`. Há três: a da distância (`spreadOf(i, 37, 55)`), a do giro e a da queda.

### Receitas prontas

Cole no console e rode `testBoom()`:

```js
// discreta
BOOM.count = 18; BOOM.reach = .45; BOOM.ring = false

// festa
BOOM.count = 70; BOOM.reach = .85; BOOM.ribbonEvery = 2; BOOM.fall = [200, 380]

// fogos sem gravidade
BOOM.fall = [0, 0]; BOOM.spread = [.85, 1]; BOOM.flatten = 1

// só os sinais das operações, sem fitas
BOOM.glyphs = '+−×÷'; BOOM.ribbonEvery = 0; BOOM.size = [22, 36]

// ainda mais lenta
BOOM.stretch = 1.8
```

## 8. Problemas comuns

| O que acontece | Causa provável | Como resolver |
| --- | --- | --- |
| A página ficou em branco depois de editar. | Erro de digitação no código. | Abra o console e leia o erro em vermelho. Confira as vírgulas e as aspas da linha indicada. |
| A animação não aparece. | **Animações** em **Desligado**, ou em **Seguir o sistema** com movimento reduzido no sistema. | Escolha **Ligado** em Configurações. Veja a seção 4.4. |
| Um símbolo aparece como □. | A fonte não tem esse símbolo. | Troque o símbolo ou a fonte (seção 5). |
| Mudei no console e a mudança sumiu. | O console vale só até recarregar. | Passe o valor para o arquivo (seção 4.3). |
| O resumo aparece antes de a tela do jogo sumir. | `revealAt` menor que `swapAt`. | Deixe `swapAt` menor que `revealAt`. |
| Muito confete sai pelas laterais do celular. | O alcance usa a menor dimensão da tela, mas `flatten` alarga a explosão. | Reduza `reach` ou aumente `flatten` para perto de 1. |
| A duração não mudou depois de editar `DEFAULT_PREFS`. | O navegador guardou a sua preferência anterior. | Mude em **Configurações** ou rode `S.prefs.dur = 1; save()` no console. |

## 9. Depois de gostar do resultado

1. Confira a lista da seção 4.4.
2. Atualize a descrição em [Arte gráfica → Movimento de entrada e saída](arte/README.md#movimento-entre-as-telas). Assim, os módulos continuam descrevendo o jogo como ele é.
3. Faça o commit com uma mensagem que diga o que mudou, por exemplo `Explosão: 50 peças e alcance maior`.

## 10. De onde veio a explosão

A explosão foi escolhida entre quatro alternativas à constelação de símbolos, que fechava a partida até a versão 3.3. As quatro estão na [prévia das transições do fim da partida](../assets/Previa-transicoes-fim-de-partida.html). Cada uma é uma função curta (`fxCronometro`, `fxChegada`, `fxBarras`, `fxExplosao`), feita com o mesmo roteiro: a tela do jogo some, o conteúdo troca e o resumo aparece. A prévia toca a versão de 1 s; no jogo, a explosão ficou 40% mais lenta.

O código da constelação (`const VEIL`) saiu do jogo, mas continua no histórico do Git, no commit `c8c4b90` (versão 3.3).

## 11. As outras animações, pelo mesmo caminho

As demais animações da edição Pro são feitas em CSS, dentro da tag `<style>` do mesmo arquivo. Procure pelo nome entre crases e mude os tempos e as distâncias.

| Animação | Procure por | Como testar |
| --- | --- | --- |
| Gráfico de velocidade | `@keyframes sgrow` (barras subindo), `svin` (tempo em cima de cada barra), `avgin` (linha da média). O atraso entre uma barra e a seguinte é a variável `--st`, calculada na função `speedChart`. | Rode `demoGhost()` e, no resumo, toque em **Velocidade**. |
| Fantasma da comparação | Entradas: `@keyframes gbirth` (sai do chão), `ghop` (pulinhos da vitória), `gslide` (chega deslizando) e `gport` (ondulação no chão). Flutuação: `gbob` (sobe e desce), `gdrift` (de um lado para o outro), `gtilt` (inclinação), `gshbob` (sombra), `glook` e `gblink` (olhos). A onda da barra do lençol é calculada na função `ghostStage`. | Digite `demoGhost()` no console para o nascimento, `demoGhost('beat')` para a vitória ou `demoGhost('lost')` para o atraso. Abre um resumo de exemplo, já com a comparação à vista, mesmo com o fantasma desligado, e não grava nada no histórico. Para rever a entrada, rode o comando de novo: fechar e abrir a comparação mostra o fantasma já flutuando. |
| Fantasma do menu | `@keyframes gidle` (levitação em repouso) | Menu principal, na linha do fantasma acima de **Iniciar jogo**. |
| Onda do texto do fantasma | `@keyframes wave` e `.wave .ww>span` | `demoGhost()` |
| Ícones dos modos | `@keyframes mzap` (Clássico), `mlink1` e `mlink2` (Corrente), `mfocus` e `mdot` (Foco) | Menu principal. |
| Fundo da página | `@keyframes fall` e a função `buildBackground`. A cor e a força ficam nas variáveis `--bg-ink` e `--chalk-o`, uma vez em cada tema. | Menu principal. |
| Abertura da ajuda | `@keyframes kdrop`, `kpress`, `orbit` | Botão **?** no topo. |

No CSS, cada animação tem uma **duração**, como `.7s` em `animation:sgrow .7s`, e **quadros-chave** em porcentagem ou com `from` e `to`. Cada quadro diz onde o elemento está naquele ponto da animação. Por exemplo, `@keyframes sgrow{from{transform:scaleY(0)}}` faz a barra nascer achatada no chão e crescer até a altura dela.

### O gráfico de velocidade em detalhe

No gráfico, a altura de cada barra é a **velocidade da resposta**: o bônus de velocidade daquela questão, de 0 a 10 pontos. Quanto mais rápida a resposta, mais alta a barra. As barras sobem em cascata, uma depois da outra:

- **Duração da subida de cada barra:** `.7s` em `.sbar .sf`.
- **Atraso entre barras:** em `speedChart`, a linha `Math.min(70, 700 / n)` dá 70 ms por barra numa partida de 10 questões e encurta o atraso em partidas maiores, para a última barra sempre começar a subir antes de 0,7 s. Troque `70` e `700` para uma cascata mais lenta ou mais rápida.
- **Tempo em cima da barra:** aparece 0,45 s depois de a barra começar a subir (`+ .45s` em `.sbar .sv`).
- **Linha da média:** surge depois da última barra (`.savg`).

Para ver em câmera lenta, use o painel **Animations** do Chrome. Abra as ferramentas (F12), clique nos três pontos ⋮, depois **More tools → Animations**, e escolha 25% ou 10% de velocidade. O mesmo painel também desacelera a explosão.

[Voltar ao mapa dos módulos](../README.md)
