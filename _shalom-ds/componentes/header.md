# Cabeçalho (sh-header)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

A barra de cima do site, com a marca, o menu e a ação da página. No celular, o menu passa para um botão que abre uma gaveta.

Família: Estrutura e navegação. Script: `/ds/v3/js/shalom-ds-navigation.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/header.html`.

## Exemplo para copiar

```html
<a class="sh-skip-link" href="#conteudo">Ir para o conteúdo</a>
<header class="sh-header">
  <div class="sh-header__inner">
    <a class="sh-header__brand" href="/" aria-label="Shalom Brasília, página inicial"><i data-sh-brand="completo"></i></a>
    <nav class="sh-header__nav sh-nav sh-nav--horizontal" aria-label="Principal">
      <ul class="sh-nav__list">
        <li class="sh-nav__item"><a class="sh-nav__link" href="/" aria-current="page"><span class="sh-nav__label">Início</span></a></li>
        <li class="sh-nav__item"><a class="sh-nav__link" href="/eventos"><span class="sh-nav__label">Eventos</span></a></li>
        <li class="sh-nav__item"><a class="sh-nav__link" href="/formacoes"><span class="sh-nav__label">Formações</span></a></li>
        <li class="sh-nav__item"><a class="sh-nav__link" href="/livraria"><span class="sh-nav__label">Livraria</span></a></li>
      </ul>
    </nav>
    <div class="sh-header__actions"><a class="sh-btn sh-btn--primary sh-btn--sm" href="/inscricao"><span class="sh-btn__label">Inscrever</span></a></div>
    <button type="button" class="sh-header__toggle" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu-site" aria-label="Abrir menu" data-sh-drawer-open="#menu-site"><i data-sh-icon="menu"></i></button>
  </div>
</header>
<dialog class="sh-drawer" id="menu-site" aria-labelledby="menu-site-titulo">
  <div class="sh-drawer__panel">
    <div class="sh-drawer__head">
      <h2 class="sh-drawer__title" id="menu-site-titulo">Menu</h2>
      <button type="button" class="sh-drawer__close" data-sh-drawer-close aria-label="Fechar menu"><i data-sh-icon="fechar"></i></button>
    </div>
    <div class="sh-drawer__body">
      <nav class="sh-nav sh-nav--vertical" aria-label="Principal, no celular">
        <ul class="sh-nav__list">
        <li class="sh-nav__item"><a class="sh-nav__link" href="/" aria-current="page"><span class="sh-nav__label">Início</span></a></li>
        <li class="sh-nav__item"><a class="sh-nav__link" href="/eventos"><span class="sh-nav__label">Eventos</span></a></li>
        <li class="sh-nav__item"><a class="sh-nav__link" href="/formacoes"><span class="sh-nav__label">Formações</span></a></li>
        <li class="sh-nav__item"><a class="sh-nav__link" href="/livraria"><span class="sh-nav__label">Livraria</span></a></li>
        </ul>
      </nav>
    </div>
  </div>
</dialog>
<main id="conteudo">
  <h1 class="sh-display-sm">Shalom Brasília</h1>
</main>
```

## Quando usar

### Use quando

- É um site aberto ao público: centro, evento, retiro, livraria.
- É a barra de cima de um painel, dentro da casca.

### Prefira outra peça quando

- É um sistema com vários módulos e menu ao lado: [Casca do sistema](app-shell.md).
- Precisa só dos links dos lugares principais: [Navegação](nav.md).
- É o caminho até a página atual: [Trilha](breadcrumb.md).
- É o fim da página, com endereço e links: [Rodapé](footer.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-header` | Sim | A barra, num `<header>`. Fica presa no alto quando a página rola |
| `sh-header__inner` | Sim | A linha que alinha o conteúdo e limita a largura |
| `sh-header__brand` | Não | A marca, com link para o início, num `<i data-sh-brand>`. Vai na maioria dos sites |
| `sh-header__nav` | Se houver menu | Os links no computador. Leva junto `sh-nav sh-nav--horizontal` |
| `sh-header__actions` | Não | A ação da página, encostada à direita |
| `sh-header__toggle` | Se houver `sh-header__nav` | O botão de menu do celular, que abre a [Gaveta](drawer.md) |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Fundo do sistema e uma linha fina embaixo | A maioria das páginas |
| `sh-header--compact` | Barra de `3.5rem` | Telas de trabalho, em que a altura faz falta |
| `sh-header--admin` | Ocupa a largura toda, sem limite no meio | Na [Casca do sistema](app-shell.md) |
| `sh-header--transparent` | Véu escuro e texto claro. Vira barra cheia ao rolar ou com o menu aberto | Sobre a foto de abertura de uma página |
| `sh-header--transparent` e `sh-header--glass` | Vidro com desfoque, que continua translúcido depois de rolar. Com “menos transparência” ligada no aparelho, a barra fica cheia, sem desfoque | O mesmo caso. `sh-header--glass` nunca vai sozinho |

Sobre foto, a página faz duas coisas. Sobe a abertura para baixo da barra, com `margin-block-start: calc(-1 * var(--sh-header-height, 4.25rem))`. E avisa quando rolou, escrevendo `data-scrolled`:

```js
const cabecalho = document.querySelector('.sh-header--transparent');
addEventListener('scroll', () => {
  cabecalho.dataset.scrolled = String(scrollY > 24);
}, { passive: true });
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Rolado | `data-scrolled="true"`, escrito pela página | Na barra sobre foto, o fundo fica cheio, ou de vidro |
| Menu aberto | `data-menu="open"`, escrito pelo script da gaveta | O mesmo fundo do rolado. O botão fica com `aria-expanded="true"` |
| Lugar atual | `aria-current="page"` no link | Pílula cheia e letra mais forte |

## Celular

- Abaixo de 1024px o `sh-header__nav` some e o botão de menu aparece.
- A gaveta leva todos os links do menu. Nada some no celular.
- A marca e as ações continuam na barra: deixe nela um botão só, com até 14 letras, como “Inscrever”. Se o nome não couber, encurte: tirar o botão é a última saída.
- Sem nenhuma ação, o botão de menu vai para a ponta sozinho.
- Em telas de 320 a marca encolhe sozinha, para a ação e o menu caberem na linha.
- A gaveta fecha com `Esc`, com toque fora ou num link.

## Acessibilidade

- Use `<header>` e `<nav aria-label="Principal">` de verdade.
- Ponha o `sh-skip-link` antes do cabeçalho, apontando para o `<main>`.
- O botão de menu tem `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` e `aria-label`. O script só troca o `aria-expanded`.
- A marca leva `aria-label` com o nome e o destino.
- Com âncoras na página, ajuste `--sh-scroll-offset` na raiz quando a barra for mais alta que `5rem`.

## Regras

- **Sempre:** os mesmos links na barra e na gaveta.
- **Sempre:**`aria-current="page"` no lugar atual, na barra e na gaveta.
- **Sempre:** sobre foto, a ação em `sh-btn--primary`, que já vem clara sobre o véu.
- **Nunca:** mais de um botão cheio no cabeçalho.
- **Nunca:** link dentro do `sh-header__nav` fora de uma `sh-nav__list`.
- **Nunca:** botão com mais de 14 letras no cabeçalho.
- **Nunca:** o desenho da marca colado no HTML. Ela entra por `data-sh-brand`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-header-height` | Altura mínima da barra | `4.25rem` |
| `--sh-header-bg` | Fundo | `var(--sh-surface-default)` |
| `--sh-header-border` | Cor da linha de baixo | `var(--sh-border-subtle)` |
| `--sh-header-shadow` | Sombra | Nenhuma |

| Atributo | Onde | Quem escreve |
|---|---|---|
| `data-scrolled` | `sh-header` | A página |
| `data-menu` | `sh-header` | O script, ao abrir e fechar a gaveta |
| `data-sh-drawer-open="#id"` | `sh-header__toggle` | Você, no HTML |
| `data-sh-drawer-close` | Botão de fechar da gaveta | Você, no HTML |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-header` `sh-header--admin` `sh-header--compact` `sh-header--glass` `sh-header--transparent` `sh-header__actions` `sh-header__brand` `sh-header__inner` `sh-header__nav` `sh-header__toggle`
