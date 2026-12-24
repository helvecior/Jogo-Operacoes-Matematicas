# Armazenamento local

O jogo salva automaticamente no aparelho os resultados e as preferências. Ao fechar e reabrir o jogo, o jogador encontra os dados anteriores, inclusive sem internet.

## O que preservar

| Conjunto | Dados necessários | Quem utiliza |
| --- | --- | --- |
| Partida concluída | Modo de jogo (Clássico, Corrente ou Foco), operação, dificuldade escolhida e efetiva, quantidade de questões, duração, pontuação total com as parcelas de base e de velocidade e data local de conclusão | Resultado, estatísticas e cartões dos modos |
| Questão resolvida | Operandos na ordem exibida, operação, nível, resposta, tentativas incorretas, os números errados (cada um uma vez, na ordem digitada), tempo até o acerto, base, bônus e pontos | Tempos individuais, médias, precisão, tabuada, trocas mais comuns e o Foco |
| Preferências | Tema, alto contraste, idioma, fonte, animações, sons, teclado na tela, visualização do resumo (**Tabela** ou **Velocidade**) e se o fantasma aparece (desligado por padrão) | Interface e configurações |
| Apresentação inicial | Indicador de que a ajuda do primeiro acesso já foi fechada | Inicialização |
| Fantasmas | Para cada configuração, o tempo total, os pontos, a data e o tempo acumulado até cada acerto da partida mais rápida. São gravados mesmo com o fantasma desligado. | Barra de progresso e resumo da partida |
| Partida em andamento | Questões já resolvidas, questão atual com seus erros e números errados, tempos acumulados e configuração | Cartão **Partida em andamento** no menu |
| Última configuração | Modo, operação, dificuldade, variação, ritmo e quantidade escolhidos | Menu principal |

Os indicadores das estatísticas são calculados a partir dos registros de partida, e não guardados à parte.

## Onde os dados ficam

Tudo fica no `localStorage` do navegador, numa única chave (`operacoes-pro:v1`). O jogo salva a cada mudança, sem botão de salvar. Se o `localStorage` estiver indisponível, por exemplo numa janela privada que o bloqueia, o jogo funciona com os dados em memória durante a sessão. Dados corrompidos não travam o jogo: ele começa com um estado limpo.

O jogo não lê o histórico do protótipo (`game_versions/Codigo-do-jogo.html`), que usa outra chave. Para levar dados de um aparelho para outro, use o backup.

## Backup

No fim da tela de [Estatísticas](estatisticas.md#dados-e-backup), em **Dados e backup**, o jogador leva o histórico para outro aparelho.

- **Exportar backup** abre uma janela com o histórico em texto JSON. Ela oferece **Copiar** e **Baixar arquivo**. Onde o download estiver bloqueado, como dentro de uma página incorporada, a cópia continua funcionando.
- **Importar backup** aceita um arquivo `.json` ou o texto colado. O jogo confere cada campo, pede confirmação e só então substitui as partidas e os fantasmas. As estatísticas na tela se atualizam na hora.
- Um texto ou arquivo inválido não altera nada, e o jogo avisa o erro.
- As preferências do aparelho que recebe o backup continuam as mesmas.

## Como verificar

- [ ] Concluir uma partida com pelo menos um erro. Fechar e reabrir o jogo. Consultar o histórico e conferir o total de pontos, os tempos e as tentativas.
- [ ] Repetir a consulta sem conexão. A leitura dos dados e das preferências funciona localmente.
- [ ] Sair de uma partida no meio, fechar e reabrir o jogo. O cartão **Partida em andamento** deve continuar a questão com os erros e o tempo.
- [ ] Exportar o backup, reiniciar as estatísticas e importar o texto copiado. Partidas, recordes, fantasmas e domínio devem voltar. Importar um texto qualquer deve manter os dados atuais.
- [ ] Alterar fonte, tema e idioma, fechar e reabrir. A interface deve usar as escolhas anteriores e não deve mostrar a ajuda de novo, que continua disponível pelo atalho.

## Em aberto

Quando o jogo for distribuído como aplicativo para Windows, Linux ou celular, escolher o meio de armazenamento de cada plataforma. O salvamento automático e o backup continuam valendo. [Distribuição e plataformas](../distribuicao.md)

[Voltar ao mapa dos módulos](../../README.md)
