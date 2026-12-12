# Distribuição e plataformas

O jogo deve funcionar offline em Windows, Linux e dispositivos móveis. A edição experimental em HTML permite testar as regras e o fluxo antes de escolher a tecnologia final de distribuição.

| Destino | Entrega prevista | Como avaliar |
| --- | --- | --- |
| Windows | Aplicativo iniciado com dois cliques | Abrir pelo ícone, concluir uma partida sem conexão e consultar os resultados depois de reabrir. |
| Linux | Aplicativo iniciado com dois cliques | Abrir pelo gerenciador de arquivos e repetir o percurso offline. |
| Dispositivos móveis | Interface adaptada, com interação por toque | Percorrer o fluxo completo em tela pequena, digitar resultados negativos e decimais e conferir os dados locais. |
| Protótipo HTML | Edições experimentais para testes de comportamento | Abrir o HTML em um navegador com JavaScript. No repositório, as edições existentes estão na pasta `game_versions/`. |

## Site do jogo

O jogo é publicado pelo GitHub Pages, um serviço do GitHub que transforma os arquivos de um branch num site. O Pages publica o branch `main`, que guarda só a versão aprovada. Assim o site mostra sempre a versão estável.

- **Link curto.** https://helvecior.github.io/Jogo-Operacoes-Matematicas/ abre o `index.html` da raiz do repositório, que leva direto ao jogo (`game_versions/Operacoes-Pro.html`). O que vem depois do `?` e do `#` segue junto.
- **Prévia do link.** O WhatsApp e o Telegram não seguem o redirecionamento, por isso o `index.html` repete as marcações de prévia do jogo, com a mesma miniatura.
- **Onde aparece.** No topo do `README.md`, que é a página do repositório no GitHub, e no campo **Website** da caixa **About**.
- **Configuração.** Em **Settings → Pages**: **Source** "Deploy from a branch", branch `main`, pasta `/ (root)`. Só o dono do repositório muda.

## Tela cheia no celular

Dentro de um navegador, a página não pode esconder as barras do próprio navegador. Para o jogo ocupar a tela inteira, ele precisa ser aberto como aplicativo, pelo atalho da Tela de Início.

| Aparelho | Como instalar | Como o jogo abre |
| --- | --- | --- |
| iPhone e iPad | No Safari, abrir o jogo, tocar em **Compartilhar** e em **Adicionar à Tela de Início**. | Sem as barras do Safari. A barra de status (hora e bateria) fica por cima do fundo do jogo, transparente, e o topo do jogo desce o necessário para não ficar embaixo dela. |
| Android | No Chrome, abrir o jogo e tocar em **⋮ → Instalar app** (ou **Adicionar à tela inicial**). | Em tela cheia, sem barras, na vertical. |

O que o arquivo do jogo traz para isso:

- **iPhone.** As marcações `apple-mobile-web-app-capable` e `apple-mobile-web-app-status-bar-style` (barra de status transparente) e o ícone `assets/pwa/icone-180.png`.
- **Android.** O manifesto `game_versions/operacoes-pro.webmanifest`, um arquivo que diz ao navegador o nome do app, os ícones (`assets/pwa/icone-192.png` e `icone-512.png`), as cores e que ele abre em tela cheia. O jogo só liga o manifesto quando é aberto direto de um endereço `http` ou `https`, fora da página do Claude.
- **Ícone.** O quadrado verde-lima com os quatro sinais `+ − × ÷`, como o logotipo do topo, sem a inclinação.

**Onde funciona.** O atalho precisa apontar para o arquivo do jogo servido direto por um endereço próprio, como o [site do jogo](#site-do-jogo), no GitHub Pages. O link do jogo no Claude mostra o jogo dentro de uma página do Claude, com o topo do Claude, e não pode ficar em tela cheia. Aberto como arquivo no aparelho, também não.

## Verificação entre plataformas

- [ ] Abrir o jogo no destino avaliado e alcançar o menu pelos controles previstos para a plataforma.
- [ ] Iniciar sem conexão, completar um treino e voltar à tela inicial. Fechar, reabrir e conferir se os resultados e as preferências foram preservados.
- [ ] No celular, verificar o fechamento das listas ao toque, a digitação de sinal e separador decimal, o avanço automático e o acesso aos botões da tela de resultados.
- [ ] Conferir que fontes, ilustrações e sons necessários ao treino estão disponíveis offline.
- [ ] Com o jogo publicado num endereço próprio, adicioná-lo à Tela de Início no iPhone e instalar pelo Chrome no Android. Abrir pelo ícone e conferir o jogo sem as barras do navegador, com o topo abaixo da hora e da bateria e o teclado acima da barra de gestos.
- [ ] Abrir o link curto do site no computador e no celular e conferir que ele cai no jogo, com a versão do `main` no rodapé. Mandar o link curto numa conversa e conferir a miniatura escura. O teste automático `tests/link-do-site.js` confere o redirecionamento.

## Em aberto

Escolher linguagem, ferramenta de interface e empacotamento dos aplicativos. Definir as versões mínimas dos sistemas, as plataformas móveis atendidas e seus canais de distribuição. A escolha técnica também abrange entrega das fontes, reprodução de áudio e [armazenamento local](modulos/armazenamento.md).

[Voltar ao mapa dos módulos](../README.md)
