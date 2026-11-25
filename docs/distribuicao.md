# Distribuição e plataformas

O jogo deve funcionar offline em Windows, Linux e dispositivos móveis. A edição experimental em HTML permite testar as regras e o fluxo antes de escolher a tecnologia final de distribuição.

| Destino | Entrega prevista | Como avaliar |
| --- | --- | --- |
| Windows | Aplicativo iniciado com dois cliques | Abrir pelo ícone, concluir uma partida sem conexão e consultar os resultados depois de reabrir. |
| Linux | Aplicativo iniciado com dois cliques | Abrir pelo gerenciador de arquivos e repetir o percurso offline. |
| Dispositivos móveis | Interface adaptada, com interação por toque | Percorrer o fluxo completo em tela pequena, digitar resultados negativos e decimais e conferir os dados locais. |
| Protótipo HTML | Edições experimentais para testes de comportamento | Abrir o HTML em um navegador com JavaScript. No repositório, as edições existentes estão na pasta `game_versions/`. |

## Verificação entre plataformas

- [ ] Abrir o jogo no destino avaliado e alcançar o menu pelos controles previstos para a plataforma.
- [ ] Iniciar sem conexão, completar um treino e voltar à tela inicial. Fechar, reabrir e conferir se os resultados e as preferências foram preservados.
- [ ] No celular, verificar o fechamento das listas ao toque, a digitação de sinal e separador decimal, o avanço automático e o acesso aos botões da tela de resultados.
- [ ] Conferir que fontes, ilustrações e sons necessários ao treino estão disponíveis offline.

## Em aberto

Escolher linguagem, ferramenta de interface e empacotamento dos aplicativos. Definir as versões mínimas dos sistemas, as plataformas móveis atendidas e seus canais de distribuição. A escolha técnica também abrange entrega das fontes, reprodução de áudio e [armazenamento local](modulos/armazenamento.md).

[Voltar ao mapa dos módulos](../README.md)
