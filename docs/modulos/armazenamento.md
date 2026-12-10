# Armazenamento local

Salvar automaticamente no dispositivo os resultados e as preferências. Ao fechar e reabrir o jogo, o jogador deve encontrar os dados anteriores, inclusive quando estiver sem internet.

## O que preservar

| Conjunto | Dados necessários | Quem utiliza |
| --- | --- | --- |
| Partida concluída | Operação, dificuldade e variação, quantidade de questões e pontuação total com os bônus | Resultado e estatísticas |
| Questão resolvida | Operandos, operação, acerto, tentativas incorretas, tempo de resposta e pontuação com bônus | Tempos individuais, médias, aproveitamento e tabuada |
| Preferências | Tema, fonte e idioma escolhidos. Na edição Pro, também a duração das transições, os sons, o teclado na tela, a visualização do resumo (**Tabela** ou **Velocidade**) e se o fantasma aparece (desligado por padrão) | Interface e configurações |
| Apresentação inicial | Indicador de que a introdução já foi exibida | Inicialização e ajuda |
| Modo de jogo | Clássico, Corrente ou Foco de cada partida concluída | Estatísticas e cartões dos modos |
| Fantasmas | Para cada configuração, o tempo total, os pontos, a data e o tempo acumulado até cada acerto da partida mais rápida. São gravados mesmo com o fantasma desligado. | Barra de progresso e resumo da partida, quando o fantasma está ligado ou a comparação é aberta |
| Partida em andamento | Questões já resolvidas, questão atual com seus erros, tempo acumulado e configuração | Cartão **Partida em andamento** no menu |
| Última configuração | Modo, operação, dificuldade, variação, ritmo e quantidade escolhidos | Menu principal |

As linhas descrevem as informações que precisam ser recuperáveis. A implementação pode derivar os indicadores dos registros de partida ou manter agregados consistentes.

## Backup na edição Pro

Em **Configurações → Dados e backup**, o jogador leva o histórico para outro aparelho.

- **Exportar backup** abre uma janela com o histórico em texto JSON. Ela oferece **Copiar** e **Baixar arquivo**. Onde o download estiver bloqueado, como dentro de uma página incorporada, a cópia continua funcionando.
- **Importar backup** aceita um arquivo `.json` ou o texto colado. O jogo confere cada campo, pede confirmação e só então substitui as partidas e os fantasmas.
- Um texto ou arquivo inválido não altera nada, e o jogo avisa o erro.
- As preferências do aparelho que recebe o backup continuam as mesmas.

**Na edição Pro.** O armazenamento usa o `localStorage` do navegador. Se ele estiver indisponível, o jogo funciona com os dados em memória durante a sessão.

## Como verificar

- [ ] Concluir uma partida com pelo menos um erro. Fechar e reabrir o jogo. Consultar o histórico e conferir o total de pontos, os tempos e as tentativas.
- [ ] Repetir a consulta sem conexão. A leitura dos dados e das preferências funciona localmente.
- [ ] Sair de uma partida no meio, fechar e reabrir o jogo. O cartão **Partida em andamento** deve continuar a questão com os erros e o tempo.
- [ ] Exportar o backup, reiniciar as estatísticas e importar o texto copiado. Partidas, recordes, fantasmas e domínio devem voltar. Importar um texto qualquer deve manter os dados atuais.
- [ ] Alterar fonte, tema e idioma, fechar e reabrir. A interface deve usar as escolhas anteriores e oferecer a ajuda pelo menu depois da primeira apresentação.

## Em aberto

Escolher o meio de armazenamento de cada plataforma e a política de backup e recuperação. O requisito de salvamento automático vale independentemente dessas escolhas.

[Voltar ao mapa dos módulos](../../README.md)
