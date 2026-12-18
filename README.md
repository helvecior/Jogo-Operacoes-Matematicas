# Jogo Operações Matemáticas

### [▶ Jogar a versão mais atual](https://helvecior.github.io/Jogo-Operacoes-Matematicas/)

Abre direto no navegador, no computador e no celular. O link sempre mostra a última versão aprovada, que está no `main`.

### [Ver as novidades de cada versão](docs/novidades-por-versao.md)

O que mudou em cada versão do jogo, da mais nova para a mais antiga, num arquivo só.

Jogo individual para praticar as quatro operações matemáticas. O jogador escolhe uma operação, uma dificuldade e uma partida de 10, 20 ou 30 questões. Pode tentar cada questão quantas vezes precisar, acompanhar os tempos e consultar seu desempenho em outras partidas.

**Idealização e programação** · Helvecio Resende Chaves  
**Plataformas previstas** · Windows, Linux e dispositivos móveis, com funcionamento offline. Hoje o jogo é um único arquivo HTML que funciona no navegador do computador e do celular.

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

| Se a mudança envolve… | Consulte | Etiqueta das Issues |
| --- | --- | --- |
| Quantidade de algarismos, ordem dos fatores, níveis ou divisão decimal | [Geração de operações](docs/modulos/geracao-de-operacoes.md) | [`modulo: geracao-de-operacoes`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+geracao-de-operacoes%22) |
| Modos de jogo, início, digitação, tentativas, cronômetro, avanço ou encerramento | [Partida](docs/modulos/partida.md) | [`modulo: partida`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+partida%22) |
| Pontos por acerto, bônus de velocidade ou arredondamento | [Pontuação](docs/modulos/pontuacao.md) | [`modulo: pontuacao`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+pontuacao%22) |
| Tabuada, porcentagens, médias ou reinicialização do histórico estatístico | [Estatísticas](docs/modulos/estatisticas.md) | [`modulo: estatisticas`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+estatisticas%22) |
| Dados locais, salvamento automático, recuperação ou backup | [Armazenamento local](docs/modulos/armazenamento.md) | [`modulo: armazenamento`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+armazenamento%22) |
| Preferências de tema, fonte ou idioma | [Configurações](docs/modulos/configuracoes.md) | [`modulo: configuracoes`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+configuracoes%22) |
| Telas, posição dos controles, largura no celular ou navegação | [Interface e navegação](docs/modulos/interface.md) | [`modulo: interface`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+interface%22) |
| Paleta, ilustrações, tipografia, animações ou sinais de acerto e erro | [Arte gráfica do jogo](docs/arte/README.md) e, para a transição, o [tutorial da animação](docs/tutorial-animacao-transicao.md) | [`modulo: arte`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3A%22modulo%3A+arte%22) |

## Trabalhar no projeto

- **Jogar.** Pelo site, em [helvecior.github.io/Jogo-Operacoes-Matematicas](https://helvecior.github.io/Jogo-Operacoes-Matematicas/), ou abrindo [`game_versions/Operacoes-Pro.html`](game_versions/Operacoes-Pro.html) num navegador. É a edição Pro, a versão atual do jogo, num único arquivo que funciona sem internet, no computador e no celular. A versão aparece no rodapé.
- **Ver o que mudou em cada versão.** O resumo das novidades de todas as versões fica num só documento. [Novidades por versão](docs/novidades-por-versao.md)
- **Ver os pedidos.** Cada pedido fica na [Issue](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=is%3Aissue+-label%3Adevice-test) da coisa pedida, com o texto palavra por palavra e a etiqueta da área: a tabela acima liga cada módulo às Issues dele, e o que não é o jogo leva a etiqueta [`projeto`](https://github.com/helvecior/Jogo-Operacoes-Matematicas/issues?q=label%3Aprojeto). Os pedidos numerados de antes dessa regra (Pedido 1 a 57), palavra por palavra, com o que foi feito em cada um, ficam no [Histórico de pedidos](docs/historico-de-pedidos.md).
- **Ver as regras de trabalho.** Como pedir, documentar, versionar, testar e entregar cada mudança, e a lista conferida no fim de cada entrega. [Regras do projeto](CLAUDE.md). As regras gerais de organização no GitHub, iguais em todos os repositórios, ficam na skill `organizacao-github`, da conta do Claude, e o [modelo de projeto](https://github.com/helvecior/modelo-de-projeto) traz os arquivos para começar um repositório novo.
- **Testar num aparelho de verdade.** Como testar uma versão no computador e no celular e como responder, igual em toda versão. [Tutorial de testes](docs/tutorial-de-testes.md). As listas que vão como comentários prontos em cada Issue de teste ficam em [Testes em aparelho de verdade](docs/testes-em-aparelho.md).
- **Ver o protótipo.** A última versão feita antes da edição Pro continua em [`game_versions/Codigo-do-jogo.html`](game_versions/Codigo-do-jogo.html), só para consulta. As versões anteriores, desde a primeira, estão no histórico do Git: a [linha do tempo do protótipo](docs/historico-de-pedidos.md#linha-do-tempo-do-protótipo) mostra o commit de cada uma e como abri-la.
- **Mexer na animação de transição.** Um passo a passo mostra como testar a explosão de pontos, adicionar símbolos ao confete e mudar os componentes e o movimento. [Tutorial da animação de transição](docs/tutorial-animacao-transicao.md)
- **Comparar as transições do fim da partida.** As quatro alternativas que concorreram para o fim da partida, de 1 s cada, para ver nos dois temas e em câmera lenta. A explosão de pontos foi a escolhida. [Prévia das transições do fim da partida](assets/Previa-transicoes-fim-de-partida.html)
- **Planejar uma entrega.** Consulte as plataformas, as decisões técnicas em aberto e os critérios de distribuição. [Distribuição e plataformas](docs/distribuicao.md)
- **Descrever uma mudança.** Use o módulo responsável, um exemplo de entrada e o resultado esperado. Há um modelo de pedido e um exemplo preenchido. [Guia para tarefas com IA](docs/tarefas-com-ia.md)

Os módulos descrevem as regras do jogo atual, que valem para escrever, manter e corrigir o código. Quando uma regra muda, o módulo é reescrito, e o motivo fica na Issue do pedido; o resumo vai para [Novidades por versão](docs/novidades-por-versao.md). As caixas de verificação indicam como testar cada regra. O título **Em aberto** identifica decisões que ainda dependem de escolha.
