# Jogo Operações Matemáticas

Jogo individual para praticar as quatro operações matemáticas. O jogador escolhe uma operação, uma dificuldade e uma partida de 10, 20 ou 30 questões. Pode tentar cada questão quantas vezes precisar, acompanhar os tempos e consultar seu desempenho em outras partidas.

**Idealização e programação** · Helvecio Resende Chaves  
**Plataformas previstas** · Windows, Linux e dispositivos móveis, com funcionamento offline. O projeto dispõe de um protótipo em HTML para experimentar o fluxo do jogo.

## Mapa dos módulos

A partida coordena as questões. Ao concluir uma delas, reúne o resultado e os pontos para o histórico. As estatísticas consultam esse histórico. A interface apresenta esses dados de acordo com as preferências do jogador e a direção de arte.

```mermaid
flowchart TD
    Arte["Arte gráfica"] -->|orienta| UI["Interface e navegação"]
    Config["Configurações"] -->|personalizam| UI
    UI -->|inicia e apresenta| Partida["Partida"]
    Partida -->|solicita questões| Geracao["Geração de operações"]
    Partida -->|envia o tempo do acerto| Pontos["Pontuação"]
    Pontos -->|devolve os pontos| Partida
    Partida -->|registra o resultado| Dados["Armazenamento local"]
    Config -->|salva preferências| Dados
    Dados -->|fornece histórico| Estat["Estatísticas"]
    Estat -->|fornece indicadores| UI
```

## Onde fazer cada alteração

| Se a mudança envolve… | Consulte |
| --- | --- |
| Quantidade de algarismos, ordem dos fatores, níveis ou divisão decimal | [Geração de operações](docs/modulos/geracao-de-operacoes.md) |
| Modos de jogo, início, digitação, tentativas, cronômetro, avanço ou encerramento | [Partida](docs/modulos/partida.md) |
| Pontos por acerto, bônus de velocidade ou arredondamento | [Pontuação](docs/modulos/pontuacao.md) |
| Tabuada, porcentagens, médias ou reinicialização do histórico estatístico | [Estatísticas](docs/modulos/estatisticas.md) |
| Dados locais, salvamento automático, recuperação ou backup | [Armazenamento local](docs/modulos/armazenamento.md) |
| Preferências de tema, fonte ou idioma | [Configurações](docs/modulos/configuracoes.md) |
| Telas, posição dos controles, listas por toque ou navegação | [Interface e navegação](docs/modulos/interface.md) |
| Paleta, ilustrações, tipografia, movimento ou sinais de acerto e erro | [Arte gráfica do jogo](docs/arte/README.md) e, para a transição, o [tutorial da animação](docs/tutorial-animacao-transicao.md) |

## Trabalhar no projeto

- **Experimentar o protótipo.** Abra [`game_versions/Codigo-do-jogo.html`](game_versions/Codigo-do-jogo.html) em um navegador com JavaScript. É a última versão feita antes da edição Pro.
- **Edição Pro (v3.8.1).** Abra `game_versions/Operacoes-Pro.html`. É uma reescrita independente, em um único arquivo offline, para computador e celular. Segue os módulos e acrescenta os modos **Corrente** e **Foco**, o **fantasma** de recorde, um mapa de calor da tabuada, um teclado numérico na tela e backup do histórico. A versão 3.4 fecha a partida com uma explosão de pontos e oferece, no resumo, um gráfico com a velocidade de cada resposta. Na versão 3.5, o fantasma passou a ser opcional (desligado por padrão, com um botão para ver a comparação no resumo) e nenhuma tela pode mais ser arrastada para os lados no celular, em qualquer fonte. A versão 3.6 mostra as animações também em computadores com os efeitos de animação do sistema desligados, a 3.7 traz a pausa que só congela o tempo, com **Espaço** no computador, e a 3.8 deixa o resumo mais legível, com uma tabela nova, e o tema escuro com mais contraste. [Notas da edição Pro](docs/edicao-pro.md)
- **Mexer na animação de transição.** Um passo a passo mostra como testar a explosão de pontos, adicionar símbolos ao confete e mudar os componentes e o movimento. [Tutorial da animação de transição](docs/tutorial-animacao-transicao.md)
- **Comparar as transições do fim da partida.** As quatro alternativas que concorreram com a constelação, de 1 s cada, para ver nos dois temas e em câmera lenta. A explosão de pontos foi a escolhida. [Prévia das transições do fim da partida](assets/Previa-transicoes-fim-de-partida.html)
- **Planejar uma entrega.** Consulte as plataformas, as decisões técnicas em aberto e os critérios de distribuição. [Distribuição e plataformas](docs/distribuicao.md)
- **Descrever uma mudança.** Use o módulo responsável, um exemplo de entrada e o resultado esperado. Há um modelo de pedido e um exemplo preenchido. [Guia para tarefas com IA](docs/tarefas-com-ia.md)
- **Consultar pedidos anteriores.** Um único documento guarda todos os pedidos feitos às IAs, palavra por palavra, com o que foi feito em cada um e um índice no topo. [Pedidos e ações da edição Pro](arquivos-ia/prompts/edicao-pro-pedidos-e-acoes.md)

Os módulos descrevem o comportamento previsto para o produto. As caixas de verificação indicam como testá-lo. O título **Em aberto** identifica decisões de produto ou implementação que ainda dependem de escolha. Os exemplos identificados como **No protótipo** descrevem escolhas já experimentadas no HTML. Os parágrafos **Na edição Pro** descrevem como `Operacoes-Pro.html` aplica ou amplia cada regra.
