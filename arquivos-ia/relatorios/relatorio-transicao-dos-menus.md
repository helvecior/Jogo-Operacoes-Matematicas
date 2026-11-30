# Relatório da transição dos menus

**30 de novembro de 2026 · Jogo Operações Matemáticas · Edição de desenvolvedor para todos os aparelhos**

O menu principal e o resumo de fim da partida passaram a ter ilustrações matemáticas e transição de entrada e saída. O HTML contém o código da animação e as seis ilustrações. Ele pode ser aberto diretamente a partir da pasta `game_versions`. O rodapé identifica a edição como **v1.2 · dev**.

## Do primeiro pedido à integração

| Etapa da conversa | Pedido e decisão |
| --- | --- |
| Prévia isolada | Experimentar símbolos que crescem, convergem e desaparecem, regular a duração, comparar temas e salvar combinações. A primeira entrega ficou separada do jogo para avaliação. |
| Correção dos destinos | Aplicar o efeito à abertura do menu principal e ao menu de fim da partida. A introdução do primeiro acesso tem precedência. A troca entre questões conserva o feedback habitual do jogo. |
| Direção de arte | Dar identidade própria ao tema claro. A referência passou a ser uma prancha geométrica em marfim, cobalto e laranja queimado. O escuro preservou a referência às órbitas, em azul-noite e menta. |
| Pedido de integração | Implementar a entrada e a saída no código mais recente para todos os aparelhos, criar mais desenhos e entregar as pastas de arte, os módulos e este relatório. |

## Base conferida

O repositório atual é `helvecior/Jogo-Operacoes-Matematicas`. A base de interface foi a revisão `0db95c6` de `dev-interface`. Na conferência final, `main` (`1809491`), `dev-interface` e `dev-pontuacao` (`212fda3`) continham a mesma versão de `game_versions/Codigo-do-jogo.html`, identificada pelo blob Git `8c6acb3ed93bb4f80c24b6b99dc898202d4f4069`. As duas especificações de módulo e o guia de arte também coincidiam. A entrega conserva os nomes, a capitalização e os caminhos do repositório.

## O que mudou no jogo

- **Entrada e saída suaves.** A camada começa transparente, cobre a origem com símbolos em movimento, troca a tela sob cobertura e revela o destino. Voltar do fim da partida ao menu principal usa uma única passagem.
- **Primeira visita.** A animação aguarda o fechamento da apresentação. A leitura fica registrada ao fechar. Nas visitas seguintes, a abertura conduz diretamente ao menu. Consultar a ajuda manualmente continua sendo uma ação local.
- **Tempo e pontuação.** Ao sair de uma partida, o relógio pausa imediatamente. Ao iniciar, repetir ou retomar, a contagem começa quando a tela aceita respostas. O último acerto é registrado antes da entrada no resumo.
- **Ilustrações.** Há três séries, cada uma com um desenho claro e outro escuro. A configuração automática alterna a série nas entradas dos menus. Também é possível fixar uma série. Mudar a dificuldade ou a quantidade de questões mantém a ilustração exibida.
- **Ajustes e compatibilidade.** Em Configurações, o jogador escolhe a duração, a série e pode aplicar um código ORB1. A prévia mantém controles finos e versões nomeadas. O jogo continua lendo o mesmo histórico e as preferências antigas. Com movimento reduzido no sistema, a troca de tela é imediata.

Como ponto de partida, foi mantida a combinação da prévia de 3,2 s, 36 símbolos, ampliação máxima de 4,6×, concentração de 78% e espera de 35% antes da revelação. A cobertura completa foi fixada em 42% do tempo total. As três séries e esse instante de troca são decisões desta implementação e podem ser avaliados na prévia.

## Arquivos do pacote

| Caminho | Conteúdo |
| --- | --- |
| [game_versions/Codigo-do-jogo.html](../../game_versions/Codigo-do-jogo.html) | Jogo completo com navegação, desenhos, ajustes e textos em português e inglês. |
| [assets/arte/](../../assets/arte/) | As duas artes anteriores, a prévia interativa atualizada e a subpasta `menus/` com os seis SVGs editáveis. |
| [docs/arte/README.md](../../docs/arte/README.md) | Catálogo das séries, paletas, fases de movimento e verificação visual. |
| [docs/modulos/configuracoes.md](../../docs/modulos/configuracoes.md) | Preferências, faixas, valores iniciais e recuperação de uma combinação da prévia. |
| [docs/modulos/interface.md](../../docs/modulos/interface.md) | Ordem da apresentação, percursos com animação, bloqueio temporário dos controles e retomada do foco. |
| `arquivos-ia/relatorios/relatorio-transicao-dos-menus.md` | Histórico do pedido, base utilizada, decisões e verificações. |

## Verificação

Os testes automatizados executaram o JavaScript do HTML com eventos, relógio, armazenamento e dimensões de tela simulados.

| Cenário exercitado | Resultado |
| --- | --- |
| Primeira abertura, fechamento pelo botão, toque fora ou Escape e reabertura da ajuda | A animação esperou o primeiro fechamento. A ajuda manual voltou à tela em uso. |
| Início, pausa no menu, retomada e conclusão de dez questões | As dez respostas produziram um registro no histórico. O relógio excluiu os períodos cobertos e a troca entre questões passou sem o efeito dos menus. |
| Repetir, escolher outra partida e voltar do resumo | Uma única transição por troca. Escolher outra partida devolveu o foco à operação selecionada. |
| Cliques repetidos, perda de visibilidade e preferência por movimento reduzido | A navegação terminou sem sobrepor animações e o jogo aceitou respostas após a revelação. |
| Temas, duração, série, códigos e prévia | Os desenhos mudaram por tema e série. A prévia salvou e recuperou uma combinação nomeada. O jogo aplicou um código válido e informou o erro em um código inválido. |

Foram exercitados os formatos de 320 × 640, 390 × 844 e 1366 × 768. A sintaxe dos dois HTMLs e a estrutura XML dos vetores foram conferidas. A inspeção visual em navegador e o teste em aparelho físico permanecem pendentes.

Para avaliar o ritmo, abra a [prévia](../../assets/arte/Previa-dos-menus.html), use **Trocar desenho** e **Salvar versão**. Depois, abra o jogo, aplique o código escolhido em **Configurações → Transição dos menus** e conclua um treino de dez questões para comparar a abertura com a chegada ao resumo.
