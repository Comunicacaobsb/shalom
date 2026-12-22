# Casca do sistema (sh-app-shell)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

A moldura do painel de trabalho: menu ao lado, cabeçalho em cima e conteúdo no meio. No celular, os lugares principais vão para uma barra embaixo.

Família: Estrutura e navegação. Script: `/ds/v3/js/shalom-ds-admin.js`, `/ds/v3/js/shalom-ds-navigation.js`, `/ds/v3/js/shalom-ds-expressive.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/app-shell.html`.

## Exemplo para copiar

```html
<div class="sh-app-shell sh-app-shell--mobile sh-app-shell--inset">
  <aside class="sh-app-shell__sidebar" id="painel-lateral">
    <div class="sh-app-shell__brand">
      <a class="sh-app-shell__brand-mark" href="/inicio" aria-label="Shalom Brasília, início"><i data-sh-brand="pomba"></i></a>
      <span class="sh-app-shell__brand-word">Shalom</span>
    </div>
    <div class="sh-app-shell__body">
      <nav class="sh-nav sh-nav--sidebar" aria-label="Painel">
        <ul class="sh-nav__list">
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/inicio" title="Início"><i data-sh-icon="inicio" class="sh-nav__icon"></i><span class="sh-nav__label">Início</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/inscricoes" aria-current="page" title="Inscrições"><i data-sh-icon="inscricoes" class="sh-nav__icon"></i><span class="sh-nav__label">Inscrições</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/eventos" title="Eventos"><i data-sh-icon="eventos" class="sh-nav__icon"></i><span class="sh-nav__label">Eventos</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/celulas" title="Células"><i data-sh-icon="celulas" class="sh-nav__icon"></i><span class="sh-nav__label">Células</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/livraria" title="Livraria"><i data-sh-icon="livraria" class="sh-nav__icon"></i><span class="sh-nav__label">Livraria</span></a>
          </li>
        </ul>
      </nav>
    </div>
  </aside>

  <header class="sh-app-shell__topbar sh-page__head">
    <div class="sh-page__intro">
      <h1 class="sh-heading-2">Inscrições</h1>
      <p class="sh-caption">Retiro de Carnaval, 6 a 9 de fevereiro</p>
    </div>
    <div class="sh-page__actions">
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-app-shell__collapse-btn" data-sh-shell-collapse aria-expanded="true" aria-controls="painel-lateral" aria-label="Recolher menu"><i data-sh-icon="menu" class="sh-btn__icon"></i></button>
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon" data-sh-theme-toggle aria-pressed="false" aria-label="Modo escuro"><i data-sh-icon="lua" data-sh-icon-size="22"></i></button>
      <div class="sh-user-menu sh-user-menu--compact">
        <button type="button" class="sh-user-menu__trigger" aria-haspopup="menu" aria-expanded="false" data-sh-menu-toggle="#painel-conta">
          <span class="sh-avatar sh-avatar--sm" aria-hidden="true"><span class="sh-avatar__initials">MR</span></span>
          <span class="sh-user-menu__info">
            <span class="sh-user-menu__name">Marta Ribeiro</span>
            <span class="sh-user-menu__role">Coordenadora</span>
          </span>
        </button>
        <div class="sh-menu sh-menu--end" id="painel-conta" role="menu" aria-label="Minha conta" hidden>
          <p class="sh-user-menu__identity" aria-hidden="true">
            <span class="sh-user-menu__name">Marta Ribeiro</span>
            <span class="sh-user-menu__role">Coordenadora</span>
          </p>
          <a class="sh-menu__item" role="menuitem" href="/perfil">Meu perfil</a>
          <hr class="sh-menu__separator" role="separator">
          <button type="button" class="sh-menu__item sh-menu__item--danger" role="menuitem">Sair</button>
        </div>
      </div>
    </div>
  </header>

  <main class="sh-app-shell__main sh-page" id="painel-conteudo">
    <div class="sh-stack" style="--sh-stack-gap: var(--sh-space-4)">
      <p class="sh-body">38 inscrições confirmadas e 4 esperando pagamento.</p>
      <div class="sh-cluster">
        <a class="sh-btn sh-btn--primary" href="/inscricoes/nova"><span class="sh-btn__label">Inscrever pessoa</span></a>
      </div>
    </div>
  </main>

  <nav class="sh-nav sh-nav--bottom sh-nav--floating sh-app-shell__mobile-nav" aria-label="Painel, no celular">
    <ul class="sh-nav__list">
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/inicio"><i data-sh-icon="inicio" data-sh-icon-size="24" class="sh-nav__icon"></i><span class="sh-nav__label">Início</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/inscricoes" aria-current="page"><i data-sh-icon="inscricoes" data-sh-icon-size="24" class="sh-nav__icon"></i><span class="sh-nav__label">Inscrições</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/eventos"><i data-sh-icon="eventos" data-sh-icon-size="24" class="sh-nav__icon"></i><span class="sh-nav__label">Eventos</span></a>
          </li>
          <li class="sh-nav__item">
            <a class="sh-nav__link" href="/celulas"><i data-sh-icon="celulas" data-sh-icon-size="24" class="sh-nav__icon"></i><span class="sh-nav__label">Células</span></a>
          </li>
          <li class="sh-nav__item">
            <button type="button" class="sh-nav__link" aria-haspopup="dialog" data-sh-open="#mais"><i data-sh-icon="mosaico" data-sh-icon-size="24" class="sh-nav__icon"></i><span class="sh-nav__label">Mais</span></button>
          </li>
    </ul>
  </nav>
</div>
```

## Quando usar

### Use quando

- A pessoa entra num sistema com vários módulos: inscrições, eventos, células, livraria.
- O menu precisa ficar à mão enquanto a lista rola.

### Prefira outra peça quando

- É um site aberto ao público: [Cabeçalho](header.md).
- Só faltam os links dos lugares principais, sem a moldura: [Navegação](nav.md).
- São partes de um mesmo assunto: [Abas](tabs.md).
- É o cartão de entrada, antes do painel: [Entrada](auth.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-app-shell` | Sim | A grade que arruma as regiões |
| `sh-app-shell__sidebar` | Sim | O menu ao lado. `<aside>` com `id` |
| `sh-app-shell__brand` | Não | O alto do menu, com a marca |
| `sh-app-shell__brand-mark` | Não | A pomba com link para o início. Leva `aria-label` |
| `sh-app-shell__brand-word` | Não | O nome curto do sistema, ao lado da pomba |
| `sh-app-shell__collapse-btn` | Não | Recolhe o menu no computador. Vai no topo, em `sh-page__actions`, e leva `data-sh-shell-collapse`. No alto do menu ele some quando o menu recolhe |
| `sh-app-shell__body` | Sim | A área que rola dentro do menu. Recebe a `sh-nav--sidebar` |
| `sh-app-shell__foot` | Não | Rodapé do menu, para um dado curto |
| `sh-app-shell__topbar` | Sim | O topo: um `<header>` com `sh-page__head`, da [Página](page.md) |
| `sh-app-shell__site-picker` | Não | Vai junto de [Troca de site](site-picker.md), no topo |
| `sh-app-shell__main` | Sim | O conteúdo. `<main>` com `id`, para o atalho de pular |
| `sh-app-shell__aside` | Não | Terceira coluna, para informação de apoio |
| `sh-app-shell__mobile-nav` | Se for `sh-app-shell--mobile` | A barra de baixo no celular, uma `sh-nav--bottom` |
| `sh-app-shell__menu-btn` | Se não for `sh-app-shell--mobile` | Abre o menu no celular. Leva `data-sh-shell-menu` |
| `sh-app-shell__scrim` | Se não for `sh-app-shell--mobile` | O fundo escuro atrás do menu aberto. Um toque nele fecha |

## Variantes

| Classe ou atributo | O que muda | Quando usar |
|---|---|---|
| `sh-app-shell--mobile` | No celular o menu ao lado some e entra a barra de baixo. Não depende de script | O caso mais comum, com até cinco itens na barra |
| Sem classe | No celular o menu ao lado vira um painel que abre pelo botão do cabeçalho | Quando os lugares não cabem na barra de baixo |
| `sh-app-shell--inset` | No computador, respiro em volta e menu como superfície separada | Portal e painéis da missão |
| `data-collapsed` no `sh-app-shell` | No computador, o menu vira um trilho só de ícones | Tela estreita de trabalho ou tabela larga |
| `sh-app-shell__aside` presente | Terceira coluna à direita; no celular ela desce para baixo do conteúdo | Resumo ou ajuda ao lado do trabalho |

Sem `--mobile`, o topo e a casca ganham estas duas partes:

```html
<button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-app-shell__menu-btn" data-sh-shell-menu aria-expanded="false" aria-controls="painel-lateral" aria-label="Abrir menu">
  <i data-sh-icon="menu" class="sh-btn__icon"></i>
</button>
<button type="button" class="sh-app-shell__scrim" tabindex="-1" aria-hidden="true" aria-label="Fechar menu" data-sh-shell-menu></button>
```

O botão vai em `sh-page__actions`. O fundo escuro vai logo depois do menu ao lado.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Recolhido | O botão com `data-sh-shell-collapse`, ou `data-collapsed` no HTML | O script guarda a escolha no navegador e a repõe no computador |
| Menu aberto no celular | O botão com `data-sh-shell-menu`. O script põe `data-state="open"` no menu | O menu entra por cima, o fundo escurece e o foco vai para o primeiro link |
| Menu fechado | `Esc`, toque no fundo, toque num link ou tela alargada | O foco volta ao botão que abriu |
| Lugar atual | `aria-current="page"` no link | Pílula cheia e letra mais forte |

## Celular

- O corte é em 1024px. Abaixo dele a casca vira uma coluna só.
- Com `--mobile`, o menu ao lado sai da tela e a barra de baixo assume. Ela leva até cinco itens: os quatro lugares mais usados e “Mais”. A tela aberta sempre aparece entre eles, com `aria-current="page"`: se ela não é um dos quatro, ocupa a quarta vaga enquanto está aberta. O resto do menu fica na folha do “Mais”.
- Sem `--mobile`, o menu abre por cima, pelo botão do cabeçalho.
- O menu recolhido não vale no celular: os nomes voltam a aparecer.
- O botão de recolher só existe no computador.

## Acessibilidade

- Use `<aside>`, `<header>`, `<nav>` e `<main>` de verdade, com o `sh-skip-link` antes da casca.
- Dê `aria-label` a cada `<nav>`, ao botão de menu, ao de recolher e à pomba.
- O script troca o `aria-expanded` dos botões. O valor inicial vem do HTML.
- No trilho recolhido o nome sai da vista e continua no leitor de tela. Ponha `title` no link para quem usa o mouse.
- O menu aberto no celular não prende o foco: a tecla Tab pode sair para o conteúdo atrás dele.
- Sem `--mobile`, os links do menu fechado continuam no caminho do Tab, mesmo fora da tela. Prefira `--mobile`.

## Regras

- **Sempre:** o menu do painel é uma [Navegação](nav.md) com `sh-nav--sidebar`, com ícone e nome.
- **Sempre:** o [Menu da pessoa](user-menu.md) no topo, ou “Meu perfil” e “Sair” como links no pé do menu ao lado e na folha do “Mais”. A pessoa precisa achar o próprio perfil e sair. O Menu da pessoa não vai no pé do menu ao lado: a lista dele abriria fora da tela.
- **Sempre:** a região de [Aviso passageiro](toast.md) fora da casca, direto no `<body>`.
- **Nunca:** mais de cinco itens na barra de baixo.
- **Nunca:** “Mais” marcado como a tela aberta.
- **Nunca:** esconder no celular um lugar que existe no computador.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-shell-sidebar-w` | Largura do menu ao lado. Escrito no próprio elemento, ela continua mesmo com o menu recolhido | `16rem` |
| `--sh-shell-rail-w` | Largura do trilho recolhido | `4.5rem` |
| `--sh-shell-aside-w` | Largura da terceira coluna | `20rem` |
| `--sh-shell-main-padding` | Respiro do conteúdo e da terceira coluna | `var(--sh-space-6)` |
| `--sh-shell-mobile-nav-reserve` | Espaço guardado para a barra de baixo | `4.5rem`, mais a área segura na barra flutuante |
| `--sh-header-height` | Altura do cabeçalho e do alto do menu | `4.25rem` |

| Atributo ou evento | Onde | O que faz |
|---|---|---|
| `data-sh-shell-collapse` | Botão | Liga e desliga `data-collapsed` |
| `data-sh-shell-menu` | Botão e fundo escuro | Abre e fecha o menu no celular |
| `sh:shell-collapse` | `sh-app-shell` | Antes de recolher ou abrir. `detail.collapsed`. `preventDefault()` impede |
| `sh:shell-menu` | `sh-app-shell__sidebar` | Antes de abrir ou fechar. `detail.open`. `preventDefault()` impede |
| `ShalomDSAdmin.setCollapsed(casca, true)` | Script | Recolhe por código e guarda a escolha |
| `ShalomDSAdmin.closeMenu(casca)` | Script | Fecha o menu do celular |
| `ShalomDSAdmin.refresh(raiz)` | Script | Repõe a escolha guardada. Numa casca inserida depois, acontece sozinho |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-app-shell` `sh-app-shell--inset` `sh-app-shell--mobile` `sh-app-shell__aside` `sh-app-shell__body` `sh-app-shell__brand` `sh-app-shell__brand-mark` `sh-app-shell__brand-word` `sh-app-shell__collapse-btn` `sh-app-shell__foot` `sh-app-shell__main` `sh-app-shell__menu-btn` `sh-app-shell__mobile-nav` `sh-app-shell__scrim` `sh-app-shell__sidebar` `sh-app-shell__site-picker` `sh-app-shell__topbar`
