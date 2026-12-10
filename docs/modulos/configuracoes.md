# Configurações

O jogador pode personalizar o aspecto da interface e o idioma do jogo. As preferências são salvas automaticamente no dispositivo.

| Preferência | Opções | Efeito ao escolher |
| --- | --- | --- |
| Tema | Claro e escuro | A interface troca suavemente as cores e preserva a leitura da operação em tela. |
| Fonte | Quatro opções ao todo, uma principal e três alternativas | A interface passa a usar a família selecionada. |
| Idioma | Português do Brasil (PT-BR) e inglês dos Estados Unidos (EN-US) | Os textos da interface passam para o idioma escolhido. |
| Duração total da transição | 0,5 a 10 s, em passos de 0,1 s | Aplica o tempo escolhido à passagem inteira. O padrão é 3,2 s. |
| Desenho dos menus | Alternar a cada entrada ou fixar uma das três séries | No modo automático, uma série inicial é sorteada e as três se revezam a cada entrada no menu principal ou no resumo. A troca de tema mostra o outro desenho da série atual. |
| Código de movimento da prévia | Código ORB1 copiado de uma combinação | **Aplicar** recupera o tema e os cinco parâmetros de movimento. Um código inválido mantém os valores anteriores. |
| Sons | Ligado ou desligado | Liga ou silencia o sino do acerto e o zumbido do erro. Ao ligar, o jogo toca o sino como amostra. |
| Teclado na tela | Automático, Sempre ou Nunca | **Automático** mostra o teclado numérico do jogo em telas de toque. **Sempre** e **Nunca** fixam a escolha em qualquer aparelho. [Partida](partida.md#digitação-e-conferência) |
| Fantasma (edição Pro) | Ligado ou desligado. O padrão é desligado. | Mostra ou esconde o fantasma do recorde na barra de progresso e a comparação no resumo. Os melhores tempos são guardados nos dois casos. [Partida](partida.md#fantasma-do-recorde)
| Dados e backup | Exportar, importar e rever a apresentação | Copia ou baixa o histórico, recupera um backup e reabre a ajuda inicial. [Armazenamento](armazenamento.md#backup-na-edição-pro) |

**Na edição Pro.**
- **Fontes.** As quatro fontes são famílias já instaladas no sistema, para funcionar sem internet: **Sistema**, **Humanista**, **Serifada** e **Monoespaçada**. Cada opção mostra a amostra `1 7 −3,25 ÷ ×`. Como cada aparelho tem a sua versão de cada família, a largura dos textos muda de um aparelho para outro. No iPhone, por exemplo, a **Humanista** usa a Gill Sans, que nos pesos mais grossos é bem mais larga que as outras. Por isso, nenhuma tela pode ficar mais larga que a do aparelho: os títulos, os números grandes, a conta da partida e a tabela do resumo diminuem um pouco a letra quando não cabem, e a página nunca pode ser arrastada para os lados.
- **Fantasma.** Fica desligado até o jogador ligá-lo, aqui ou no interruptor da linha do fantasma, acima de **Iniciar jogo**. Os dois controles mudam o mesmo ajuste. [Partida](partida.md#fantasma-do-recorde)
- **Transições.** Tem o ajuste de duração, de 0,5 a 5 s, e os botões **Testar esmaecer** e **Testar explosão**. A duração vale para as duas transições: o esmaecer entre as telas e a explosão de pontos no fim da partida. A explosão dura 40% a mais que o valor escolhido: 1,4 s no padrão de 1 s, e 7 s no máximo de 5 s. O padrão é de 1 s. Quem já usava o jogo com um padrão antigo (3,2 s ou 2 s) passa para 1 s automaticamente; quem escolheu outro valor o mantém, limitado a 5 s. As séries de desenhos e o código ORB1 não fazem parte desta edição. Os demais parâmetros da animação ficam no código e estão explicados no [tutorial da animação de transição](../tutorial-animacao-transicao.md).
- **Troca de tema.** As cores passam suavemente de um tema para o outro, em 0,55 s. Texto, fundo, painéis e ícones mudam juntos, no mesmo ritmo, e o fundo animado continua se movendo. [Arte](../arte/README.md#troca-de-tema-na-edição-pro)
- **Troca de idioma.** Os textos se fundem em 0,4 s: o antigo esmaece enquanto o novo aparece no mesmo lugar. [Arte](../arte/README.md#troca-de-idioma-na-edição-pro)
- **Visualização do resumo.** A escolha entre **Tabela** e **Velocidade** é feita no próprio resumo da partida, e não nesta tela. O jogo a guarda com as demais preferências e abre os próximos resumos do mesmo jeito. [Interface](interface.md#tela-de-resultados)

A posição dos atalhos está em [Interface e navegação](interface.md). As amostras de cada tema e as referências tipográficas estão em [Arte gráfica](../arte/README.md).

## Ajustes da versão de desenvolvedor

Em **Configurações → Transição dos menus**, ajuste o tempo ou escolha uma série de desenhos. Para experimentar todos os parâmetros, abra a [prévia dos menus](../../assets/Previa-dos-menus.html). Use **Salvar versão** para nomear a combinação e **Carregar** para voltar a ela. A prévia permite recuperar os ajustes por código mesmo em outro aparelho.

| Parâmetro na prévia | Faixa | Padrão |
| --- | --- | --- |
| Duração | 0,5–10 s | 3,2 s |
| Símbolos | 12–84 | 36 |
| Ampliação máxima | 1,5–7× | 4,6× |
| Concentração | 0–100% | 78% |
| Espera antes de revelar | 0–85% do tempo restante depois da cobertura | 35% |

Exemplo de código: `ORB1/claro/3.2/36/4.6/78/35`. O tema vem primeiro, seguido dos cinco parâmetros na ordem da tabela. A escolha da série de desenhos é feita no próprio jogo. Se o sistema pedir movimento reduzido, o jogo usa a troca instantânea e conserva os valores para o próximo uso. Preferências antigas recebem os padrões de movimento sem apagar partidas ou histórico.

## Como verificar

- [ ] Alternar entre claro e escuro nos dois sentidos. Conferir legibilidade da pré-visualização e dos controles durante e depois da transição.
- [ ] Selecionar cada uma das quatro fontes. Conferir algarismos, sinais matemáticos e textos acentuados. Na edição Pro, num celular, conferir com cada fonte o menu, a partida, o resumo, as estatísticas e as configurações: nenhuma tela deve poder ser arrastada para os lados.
- [ ] Na edição Pro, ligar o fantasma nas configurações e conferir o interruptor ligado no menu. Desligar pelo interruptor do menu e conferir **Desligado** nas configurações.
- [ ] Alternar entre os dois idiomas. Conferir o menu, a ajuda, a partida e o resultado. Na edição Pro, conferir a fusão suave dos textos.
- [ ] Reabrir o aplicativo e conferir as preferências escolhidas, inclusive a duração e a série de desenhos.
- [ ] Na edição Pro, tocar em **Testar esmaecer** e **Testar explosão** com 0,5 s, 1 s e 5 s. A explosão deve durar 40% a mais que o esmaecer.
- [ ] Desligar os sons e errar uma questão: não deve haver zumbido. Fixar o teclado em **Sempre** no computador e conferir o teclado na partida.
- [ ] Aplicar um código da prévia, abrir o menu e conferir o tema e o movimento. Aplicar um código inválido e verificar a mensagem e a conservação dos ajustes.

[Voltar ao mapa dos módulos](../../README.md)
