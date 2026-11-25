# Armazenamento local

Salvar automaticamente no dispositivo os resultados e as preferências. Ao fechar e reabrir o jogo, o jogador deve encontrar os dados anteriores, inclusive quando estiver sem internet.

## O que preservar

| Conjunto | Dados necessários | Quem utiliza |
| --- | --- | --- |
| Partida concluída | Operação, dificuldade e variação, quantidade de questões e pontuação total com os bônus | Resultado e estatísticas |
| Questão resolvida | Operandos, operação, acerto, tentativas incorretas, tempo de resposta e pontuação com bônus | Tempos individuais, médias, aproveitamento e tabuada |
| Preferências | Tema, fonte e idioma escolhidos | Interface e configurações |
| Apresentação inicial | Indicador de que a introdução já foi exibida | Inicialização e ajuda |

As linhas descrevem as informações que precisam ser recuperáveis. A implementação pode derivar os indicadores dos registros de partida ou manter agregados consistentes.

## Como verificar

- [ ] Concluir uma partida com pelo menos um erro. Fechar e reabrir o jogo. Consultar o histórico e conferir o total de pontos, os tempos e as tentativas.
- [ ] Repetir a consulta sem conexão. A leitura dos dados e das preferências funciona localmente.
- [ ] Alterar fonte, tema e idioma, fechar e reabrir. A interface deve usar as escolhas anteriores e oferecer a ajuda pelo menu depois da primeira apresentação.

## Em aberto

Escolher o meio de armazenamento de cada plataforma e a política de backup e recuperação. O requisito de salvamento automático vale independentemente dessas escolhas.

[Voltar ao mapa dos módulos](../../README.md)
