# Tutorial: modificar e testar a animação de transição

Este tutorial ensina a mexer na animação de símbolos da edição Pro. Desde a versão 3.3, ela aparece só no fim da partida, na passagem do jogo para o resumo. As demais trocas de tela usam um esmaecer simples, explicado na seção 2. Você vai aprender a:

- testar a animação sem editar nada;
- adicionar, trocar ou remover símbolos;
- modificar os componentes: cores, linhas, órbitas e tamanhos;
- modificar o movimento.

Não é preciso saber programar. Basta abrir um arquivo de texto, trocar alguns números e recarregar a página.

## 1. Antes de começar

| Você precisa de | Sugestão |
| --- | --- |
| O arquivo do jogo | `game_versions/Operacoes-Pro.html` |
| Um editor de texto | [Visual Studio Code](https://code.visualstudio.com/), gratuito. O Bloco de Notas ou o TextEdit também servem. |
| Um navegador | Chrome, Edge, Firefox ou Safari |

Antes de editar, guarde uma cópia do arquivo ou trabalhe num branch do Git. Assim você sempre pode voltar à versão que funcionava.

## 2. Como a animação funciona

A animação é uma camada transparente desenhada por cima da tela. Ela mostra uma **constelação**: poucos símbolos matemáticos espalhados, ligados por linhas finas, que se aproximam devagar do centro, sem nunca se encostar. Enquanto os símbolos aparecem, a tela do jogo esmaece por baixo deles. O fundo animado da página nunca é coberto e continua se movendo.

Com a duração padrão de 1 s, a linha do tempo é esta:

| Momento | Fração do tempo | O que acontece |
| --- | --- | --- |
| 0 a 0,42 s | 0 a 42% | Os símbolos aparecem aos poucos e a tela do jogo esmaece. A constelação já começa a se mover. |
| 0,42 s | 42% (`swapAt`) | A tela do jogo sumiu: só os símbolos e o fundo animado estão visíveis. O jogo troca para o resumo. |
| 0,42 a 0,62 s | 35% do restante (`hold`) | Os símbolos ficam sozinhos, enquanto a constelação continua convergindo. |
| 0,62 a 1 s | até 100% | Os símbolos se dissolvem e o resumo aparece. |

Em cada quadro, a animação é desenhada em quatro camadas, de trás para a frente:

1. **Cobertura** (`backdrop`), na cor de fundo do tema. Vem desligada (`0`), para o fundo animado continuar à vista. Com `1`, a camada volta a cobrir a tela inteira, como nas versões anteriores.
2. **Órbitas**: elipses no tema escuro e arcos no tema claro.
3. **Linhas da constelação**, que ligam cada símbolo ao vizinho mais próximo.
4. **Símbolos**, coloridos com as cores das operações.

As outras trocas de tela (abrir o jogo, entrar e sair dos menus, começar a partida) usam o **esmaecer** da função `fadeSwap`: a tela atual some na primeira metade da duração, o conteúdo troca e a nova tela aparece na segunda metade. Nos dois casos, só a área das telas muda de opacidade. Esmaecer e constelação usam a mesma duração.

## 3. Onde fica o código

Abra `game_versions/Operacoes-Pro.html` no editor e procure (Ctrl+F, ou Cmd+F no Mac) por `const VEIL`. Você vai encontrar o **painel de controle** da animação. Cada linha é um ajuste com um comentário explicando o que faz:

```js
const VEIL = {
  glyphs: 'π÷Σ×√∞+∫−θ≠Δ±≈%φ=∂', // símbolos sorteados
  count: 12,             // quantos símbolos formam a constelação
  inks: ['--c-sub', '--c-mul', '--c-div', '--c-add'], // cores em rodízio
  ...
  swapAt: .42,           // instante em que a tela do jogo já sumiu
  hold: .35,             // tempo em que os símbolos ficam sozinhos
  backdrop: 0            // cobertura lisa atrás dos símbolos (0 = nenhuma)
};
```

Logo abaixo ficam as funções que usam esses valores. Para mudar a aparência, você quase nunca precisa mexer nelas:

| Função | Papel |
| --- | --- |
| `buildConstellation` | Sorteia as posições, os símbolos, as cores e as ligações. Calcula os tamanhos para que nenhum símbolo encoste em outro. |
| `drawVeil` | Desenha um quadro. Recebe o instante `p`, de 0 a 1, e calcula onde cada coisa está nesse instante. |
| `runVeil` | Controla o tempo: os símbolos aparecem enquanto a tela esmaece, a tela troca, os símbolos esperam e se dissolvem enquanto o resumo aparece. |
| `veilCover` | Diz quanto a constelação está visível em cada instante. A tela fica com o complemento. |
| `testVeil` | Toca a constelação sem trocar de tela. |
| `veilFrame` | Congela um quadro para você examinar. |
| `fadeSwap` e `testFade` | O esmaecer das outras trocas de tela, e o teste dele sem trocar de tela. |

A **duração** não fica no `VEIL`. Ela é uma preferência do jogador, em **Configurações → Transições**, de 0,5 a 5 s. O valor inicial de quem abre o jogo pela primeira vez está em `DEFAULT_PREFS`, no campo `dur`.

## 4. Como testar

### 4.1 Pelo próprio jogo

1. Abra `game_versions/Operacoes-Pro.html` com um duplo clique. Ele abre no navegador, sem internet.
2. Vá em **Configurações** (ícone de controles, no topo).
3. Em **Transições**, toque em **Testar constelação**. O botão **Testar esmaecer** mostra a transição das outras telas.

Para ver a animação em câmera lenta, arraste a duração até 5 s antes de testar.

### 4.2 Pelo console, sem editar o arquivo

O console do navegador permite mudar a animação na hora e ver o resultado. É o melhor jeito de experimentar.

1. Com o jogo aberto, abra o console:
   - **Chrome ou Edge:** F12, depois a aba **Console**. No Mac, Cmd+Option+J.
   - **Firefox:** Ctrl+Shift+K. No Mac, Cmd+Option+K.
   - **Safari:** ative antes o menu Desenvolvedor em Ajustes → Avançado. Depois use Cmd+Option+C.
2. Digite um comando e tecle Enter. Exemplos:

| Comando | O que faz |
| --- | --- |
| `testVeil()` | Toca a constelação. |
| `testFade()` | Toca o esmaecer das outras telas. |
| `VEIL.count = 8` | Muda para 8 símbolos. Depois rode `testVeil()` para ver. |
| `VEIL.glyphs = '+−×÷'` | Usa só os quatro sinais das operações. |
| `VEIL.links = 0` | Tira as linhas da constelação. |
| `S.prefs.dur = 4` | Deixa as transições com 4 s, só até recarregar. |
| `VEIL.backdrop = 1` | Volta a cobrir a tela com a cor de fundo atrás dos símbolos. |
| `veilFrame(0.42)` | Congela o quadro de 42% (o momento da troca de tela). A tela some para o quadro ficar fácil de ver. Clique ou tecle Esc para fechar. |
| `veilFrame(1)` | Mostra o último quadro, com a constelação no ponto mais próximo do centro. |
| `VEIL` | Mostra todos os valores atuais. |

Você pode encadear vários comandos numa linha só, separados por ponto e vírgula. Por exemplo, `VEIL.count = 20; VEIL.gather = .6; testVeil()`.

O que você muda no console vale só até recarregar a página. Ao encontrar uma combinação que agrade, anote os valores e passe para o arquivo (seção 4.3).

O Chrome pode pedir que você digite `allow pasting` antes de aceitar um comando colado. Isso é uma proteção do navegador e só acontece na primeira vez.

### 4.3 Salvando a mudança no arquivo

1. No editor, troque o valor dentro de `const VEIL = { ... }`. Por exemplo, `count: 12,` vira `count: 8,`.
2. Salve o arquivo (Ctrl+S ou Cmd+S).
3. Recarregue a página no navegador (Ctrl+R ou Cmd+R).
4. Teste de novo com **Testar constelação** ou `testVeil()`.

Se a página ficar em branco ou parar de responder, há um erro de digitação. Abra o console: o erro aparece em vermelho, com o número da linha. Na maioria das vezes falta uma vírgula no fim da linha ou sobrou uma aspa.

### 4.4 Lista de conferência

Antes de dar a mudança por pronta, confira:

- [ ] **Tema escuro e tema claro.** Use o botão de sol e lua no topo e teste nos dois.
- [ ] **Celular.** No Chrome, abra as ferramentas (F12) e ative o modo de aparelho (Ctrl+Shift+M, ou Cmd+Shift+M no Mac). Escolha um iPhone e rode `testVeil()`.
- [ ] **Durações extremas.** Teste com 0,5 s e com 5 s.
- [ ] **Nenhum símbolo encostando em outro.** Confira com `veilFrame(1)`.
- [ ] **Fim da partida.** Jogue uma partida curta, ou rode `demoGhost()`, e veja a passagem para o resumo.

Se o sistema estiver com **movimento reduzido** ativado (um ajuste de acessibilidade do Windows, macOS, iOS e Android), o jogo não mostra a animação e troca as telas na hora. Nesse caso, `testVeil()` avisa no console. Para testar, desative o ajuste ou use outro aparelho.

## 5. Adicionar, trocar ou remover símbolos

Os símbolos ficam no campo `glyphs`. Cada caractere entre as aspas é um símbolo:

```js
glyphs: 'π÷Σ×√∞+∫−θ≠Δ±≈%φ=∂',
```

- **Para adicionar**, cole o símbolo dentro das aspas. Por exemplo, para acrescentar λ, Ω e ∇:

  ```js
  glyphs: 'π÷Σ×√∞+∫−θ≠Δ±≈%φ=∂λΩ∇',
  ```

- **Para remover**, apague o caractere.
- **Para símbolos com mais de um caractere**, como `x²` ou `10³`, troque as aspas por uma lista entre colchetes, com cada símbolo entre aspas:

  ```js
  glyphs: ['x²', 'π', '√2', '÷', 'Σ', '∞', 'n!'],
  ```

Símbolos com mais de um caractere são mais largos. Se eles ficarem perto demais, aumente a folga com `gap: 2`.

A cada transição, o jogo embaralha a lista e usa os primeiros `count` símbolos. Se `count` for maior que a quantidade de símbolos, alguns se repetem.

**Onde copiar símbolos:** `∇ ∏ ∮ ℕ ℝ ∈ ∉ ⊂ ∪ ∩ ∠ ⊥ ∝ ℓ λ μ σ Ω ∴ ∵ ≤ ≥ ⅓ ½`. No Windows, a tecla Windows + ponto abre o painel de símbolos. No Mac, use Control + Cmd + Espaço.

**Se um símbolo aparecer como um quadradinho (□)**, a fonte não tem esse desenho. Troque por outro símbolo ou mude a fonte no campo `font`. A fonte `"Cambria Math"`, no Windows, e a `"STIX Two Math"`, no Mac, têm quase todos os símbolos matemáticos.

## 6. Modificar os componentes

| Componente | Campo | O que faz | Para experimentar |
| --- | --- | --- | --- |
| Quantidade | `count` | Número de símbolos na constelação. | `8` fica mais limpo, `20` fica mais cheio. |
| Tamanho | `size` | Menor e maior tamanho inicial, em pixels. | `[40, 60]` para símbolos grandes. |
| Itálico | `italicEvery` | A cada quantos símbolos um fica em itálico. | `0` desliga o itálico, `2` deixa metade em itálico. |
| Fonte | `font` | Família de fonte dos símbolos. | `'"Courier New", monospace'` |
| Cores | `inks` | Lista de cores usadas em rodízio. | Veja abaixo. |
| Linhas | `links` | Quantos vizinhos cada símbolo liga. | `0` sem linhas, `2` forma uma rede. |
| Força das linhas | `linkAlpha` | Opacidade máxima das linhas, de 0 a 1. | `.4` deixa as linhas mais visíveis. |
| Órbitas | `orbits` | Quantas órbitas aparecem ao fundo. | `0` tira as órbitas. |
| Força das órbitas | `orbitAlpha` | Opacidade das órbitas, de 0 a 1. | `.1` deixa mais discreto. |
| Área | `spread` | Largura e altura da área inicial, em fração da tela. | `[.6, .6]` começa mais concentrado. |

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
inks: ['--text', '--muted'],             // tons neutros
inks: ['#0ea5e9', '#22c55e', '#eab308'], // três cores fixas
```

A cobertura, quando ligada com `backdrop`, usa a cor de fundo do tema (`--bg`). As órbitas e as linhas usam `--muted`. Essas cores são lidas na função `veilLook`.

## 7. Modificar o movimento

| Campo | O que faz | Padrão | Para experimentar |
| --- | --- | --- | --- |
| `gather` | Quanto a constelação se aproxima do centro. 0 não se move, 1 junta tudo no centro. | `.36` | `.55` converge mais. `-.3` faz a constelação se abrir. |
| `spin` | Giro da constelação inteira, em radianos. Uma volta completa vale 6,28. | `.35` | `-.35` gira ao contrário, `0` não gira. |
| `zoom` | Quanto cada símbolo cresce até o fim. | `1.3` | `1` não cresce, `2` dobra. |
| `tilt` | Inclinação inicial dos símbolos, que se desfaz ao longo da animação. | `.5` | `0` começa com todos retos. Eles ainda acompanham um pouco o giro da constelação. |
| `drift` | Balanço individual de cada símbolo. | `.05` | `0` parado, `.1` mais vivo. |
| `swapAt` | Instante em que a tela do jogo já sumiu e a tela é trocada. | `.42` | Valores menores trocam mais cedo. |
| `hold` | Fração do tempo restante em que os símbolos ficam sozinhos antes de o resumo aparecer. | `.35` | `0` mostra o resumo logo após a troca. |
| `backdrop` | Cobertura lisa atrás dos símbolos, na cor de fundo. | `0` | `1` cobre a tela inteira; `.6` deixa o fundo animado aparecer pouco. |
| Duração | Tempo total, em **Configurações**. Vale também para o esmaecer. Para mudar o padrão, edite `dur` em `DEFAULT_PREFS`. | `1` s | `.7` mais rápida, `1.5` mais calma. |

### Como o movimento é calculado

Dentro de `drawVeil`, estas linhas decidem onde cada símbolo está no instante `p`:

```js
const travel = smooth(p);                          // 0 → 1, devagar no começo e no fim (curva de aceleração)
const k = 1 - Math.min(.95, V.gather) * travel;    // fator de aproximação do centro
const rot = V.spin * travel;                       // giro acumulado da constelação
// ... e, para cada símbolo:
const x = a.x * k + wx, y = a.y * k + wy;     // posição encolhida + balanço individual
// depois o ponto é girado por "rot" e o tamanho cresce até "zoom"
```

- `p` vai de 0, no início, a 1, no fim.
- `smooth` é a **curva de aceleração**: o movimento começa devagar, acelera e desacelera no fim.
- Cada símbolo guarda a posição inicial (`a.x`, `a.y`). Ela é multiplicada por `k`, que diminui ao longo do tempo. É isso que puxa a constelação para o centro.

`Math.min(.95, ...)` só impede que `gather` passe de 0,95, o que empilharia tudo num ponto.

Para mudar o ritmo, troque `smooth(p)` na linha `const travel = smooth(p);`:

| Troque `smooth(p)` por | Efeito |
| --- | --- |
| `p` | Velocidade constante. |
| `1 - (1 - p) ** 3` | Começa rápido e para suavemente. |
| `p ** 2` | Começa parado e acelera até o fim. |
| `smooth(Math.min(1, p / .6))` | Converge nos primeiros 60% e depois fica parado. |

### Receitas prontas

Cole no console e rode `testVeil()`:

```js
// calma e limpa
VEIL.count = 8; VEIL.spin = .12; VEIL.drift = .02; VEIL.tilt = .2

// rede densa
VEIL.count = 22; VEIL.links = 2; VEIL.linkAlpha = .3

// abrindo em vez de fechar
VEIL.gather = -.3; VEIL.zoom = 1.1

// só os sinais das operações, sem órbitas
VEIL.glyphs = '+−×÷'; VEIL.count = 8; VEIL.orbits = 0
```

## 8. A regra que impede os símbolos de se encostarem

O jogo garante o espaço entre os símbolos em três passos:

1. **Posições espalhadas.** A função `spreadPoints` sorteia 40 posições candidatas para cada símbolo e fica com a mais distante dos símbolos já colocados.
2. **Menor distância final.** O jogo mede a menor distância entre dois símbolos e calcula quanto ela vai encolher até o fim, pelo fator `1 − gather`.
3. **Tamanho ajustado.** Se os símbolos, já crescidos pelo `zoom`, não couberem com a folga `gap` entre eles, todos ficam menores na mesma proporção.

Por isso, quando você aumenta `count`, `gather` ou `zoom`, os símbolos **diminuem** em vez de se sobrepor. Se quiser símbolos maiores, diminua `count` ou `gather`, ou reduza `gap` (o mínimo recomendado é `1.2`).

## 9. Problemas comuns

| O que acontece | Causa provável | Como resolver |
| --- | --- | --- |
| A página ficou em branco depois de editar. | Erro de digitação no código. | Abra o console e leia o erro em vermelho. Confira as vírgulas e as aspas da linha indicada. |
| A animação não aparece. | Movimento reduzido ativo no sistema. | Veja a seção 4.4. |
| Um símbolo aparece como □. | A fonte não tem esse símbolo. | Troque o símbolo ou a fonte (seção 5). |
| Mudei no console e a mudança sumiu. | O console vale só até recarregar. | Passe o valor para o arquivo (seção 4.3). |
| Os símbolos ficaram muito pequenos. | `count`, `gather` ou `zoom` altos demais para a tela. | Reduza um deles (seção 8). |
| A duração não mudou depois de editar `DEFAULT_PREFS`. | O navegador guardou a sua preferência anterior. | Mude em **Configurações** ou rode `S.prefs.dur = 1; save()` no console. |

## 10. Depois de gostar do resultado

1. Confira a lista da seção 4.4.
2. Atualize a descrição em [Arte gráfica → Movimento de entrada e saída](arte/README.md#movimento-de-entrada-e-saída). Assim, os módulos continuam descrevendo o jogo como ele é.
3. Faça o commit com uma mensagem que diga o que mudou, por exemplo `Transição: 8 símbolos e giro mais lento`.

## 11. As outras animações, pelo mesmo caminho

As demais animações da edição Pro são feitas em CSS, dentro da tag `<style>` do mesmo arquivo. Procure pelo nome entre crases e mude os tempos e as distâncias.

| Animação | Procure por | Como testar |
| --- | --- | --- |
| Nascimento do fantasma | `@keyframes gbirth` (saída do chão, volta no ar e pouso), `gfloat` (levitação), `gport` (ondulação no chão) | Digite `demoGhost()` no console. Abre um resumo de exemplo e não grava nada no histórico. |
| Fantasma do menu | `@keyframes gidle` (levitação em repouso) | Menu principal, na linha do fantasma acima de **Iniciar jogo**. |
| Onda do texto do fantasma | `@keyframes wave` e `.wave .ww>span` | `demoGhost()` |
| Ícones dos modos | `@keyframes mzap` (Clássico), `mlink1` e `mlink2` (Corrente), `mfocus` e `mdot` (Foco) | Menu principal. |
| Fundo da página | `@keyframes fall` e a função `buildBackground`. A cor e a força ficam nas variáveis `--bg-ink` e `--chalk-o`, uma vez em cada tema. | Menu principal. |
| Abertura da ajuda | `@keyframes kdrop`, `kpress`, `orbit` | Botão **?** no topo. |

No CSS, cada animação tem uma **duração**, como `2.6s` em `animation:gbirth 2.6s`, e **quadros-chave** em porcentagem. Cada quadro diz onde o elemento está naquele ponto da animação. Por exemplo, `85%{scale:1.14 .84}` achata o fantasma quando ele toca o chão.

Quatro alternativas à constelação, também de 1 s, estão na [prévia das transições do fim da partida](../assets/Previa-transicoes-fim-de-partida.html). Cada uma é uma função curta (`fxCronometro`, `fxChegada`, `fxBarras`, `fxExplosao`), feita com o mesmo roteiro: a tela do jogo some, o conteúdo troca e o resumo aparece.

Para ver animações CSS em câmera lenta, use o painel **Animations** do Chrome. Abra as ferramentas (F12), clique nos três pontos ⋮, depois **More tools → Animations**, e escolha 25% ou 10% de velocidade.

[Voltar ao mapa dos módulos](../README.md)
