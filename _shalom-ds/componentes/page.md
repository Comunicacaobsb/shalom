# Página (sh-page)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Dá a margem, o ritmo entre os blocos e o topo de toda tela. Com ela, a página não precisa de CSS próprio para se arrumar.

Família: Estrutura e navegação. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/page.html`.

## Exemplo para copiar

```html
<header class="sh-page__head sh-page__head--public">
  <div class="sh-page__intro">
    <h1 class="sh-heading-2">Células</h1>
    <p class="sh-caption">14 grupos em Brasília</p>
  </div>
  <div class="sh-page__actions">
    <a class="sh-btn sh-btn--primary sh-btn--sm" href="/celulas/nova"><span class="sh-btn__label">Criar célula</span></a>
  </div>
</header>
<main class="sh-page sh-page--public" id="conteudo">
  <section class="sh-page__section" aria-labelledby="semana-t">
    <div class="sh-page__section-head">
      <h2 class="sh-heading-3" id="semana-t">Nesta semana</h2>
      <a class="sh-page__more" href="/celulas">Ver todas</a>
    </div>
    <div class="sh-bento" style="--sh-bento-cols-lg: 4">
      <a class="sh-tile sh-tile--cool sh-tile--wide" href="/celulas/emaus"><h3 class="sh-tile__title">Emaús</h3><p class="sh-tile__meta">Terça, 20h, Asa Norte</p></a>
      <a class="sh-tile sh-tile--warm sh-tile--wide" href="/celulas/nazare"><h3 class="sh-tile__title">Nazaré</h3><p class="sh-tile__meta">Quarta, 20h, Guará</p></a>
    </div>
  </section>
  <section class="sh-page__section" aria-labelledby="aviso-t">
    <h2 class="sh-heading-3" id="aviso-t">Para quem conduz</h2>
    <p>O encontro de janeiro será no dia 16, no Centro de Evangelização.</p>
  </section>
</main>
```

## Quando usar

### Use quando

- Vai criar qualquer tela, de sistema ou de site.
- Precisa de título com ações, seção com “Ver todos”, filtros numa linha ou duas colunas.

### Prefira outra peça

- Moldura do sistema, com menu: [Casca do sistema](app-shell.md), com a Página dentro.
- Grade de blocos coloridos: [Bento](bento.md), dentro da Página.
- Tela de entrar: [Entrada](auth.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-page` | Sim | O miolo. Vai no `<main id="conteudo">` e cuida da margem e da distância entre os blocos |
| `sh-page__head` | Se a tela tem título | O topo, irmão do miolo. Na casca, vai junto de `sh-app-shell__topbar` |
| `sh-page__intro` | Se há topo com título | Título e a linha de contexto, como data ou quantidade. A linha é um `<p class="sh-caption">` aqui dentro, nunca solta no miolo. Só existe dentro de `sh-page__head`: numa seção, use `sh-page__section-head` |
| `sh-page__actions` | Não | As ações da tela, à direita do título |
| `sh-page__section` | Não | Um assunto da página, com título próprio. Fica direto na `sh-page`, que dá o respiro entre um e outro |
| `sh-page__section-head` | Se há título e link | Título da seção à esquerda e link à direita. Com uma frase de apoio, ela vem depois deste bloco, num `<p class="sh-body">` direto na seção |
| `sh-page__more` | Não | O link “Ver todos” |
| `sh-page__tools` | Não | Uma linha com filtros, busca ou páginas |
| `sh-page__search` | Não | O campo de busca dentro dessa linha |
| `sh-page__split` | Não | Duas colunas no computador, uma no celular |

## Classes de texto

| Classe | Para quê |
|---|---|
| `sh-display-sm`, `sh-display-md`, `sh-display-lg` e `sh-display-xl` | Título grande de capa ou abertura de site. Um por tela |
| `sh-heading-1`, `sh-heading-2`, `sh-heading-3` e `sh-heading-4` | Títulos de página e de seção, do maior ao menor. A classe dá o tamanho; a etiqueta `<h1>` a `<h4>` dá a ordem |
| `sh-title-lg`, `sh-title`, `sh-title-sm` | Título curto em painel de trabalho, sem a letra de capa |
| `sh-body-lg`, `sh-body`, `sh-body-sm` | Texto de leitura: abertura, padrão e espaço apertado |
| `sh-label` | Nome de um dado ou de um grupo de controles |
| `sh-caption` | Legenda e linha de contexto do título |
| `sh-eyebrow` | Chamada em maiúsculas acima de um título, com até quatro palavras |
| `sh-quote` | A Palavra e a citação |

## Variantes

| Classe | Onde usar |
|---|---|
| Sem classe | Dentro da casca do sistema. A casca dá a largura; a Página dá a margem |
| `sh-page--public` | Site aberto. Centraliza em 74rem e abre mais espaço entre os blocos. Cabeçalho e rodapé acompanham a largura sozinhos |
| `sh-page__head--public` | O topo com a mesma largura do miolo público |
| `sh-page--narrow` | Texto para ler, formulário curto ou tarefa de celular, com 44rem. Sozinha ou com `sh-page--public`: o cabeçalho acompanha a largura. Dentro da casca, a coluna começa embaixo do título |

### Dentro da casca

```html
<div class="sh-app-shell sh-app-shell--mobile sh-app-shell--inset">
  <aside class="sh-app-shell__sidebar">…</aside>
  <header class="sh-app-shell__topbar sh-page__head">…</header>
  <main class="sh-app-shell__main sh-page" id="conteudo">…</main>
</div>
```

### Filtros e busca

```html
<div class="sh-page__tools">
  <fieldset class="sh-segmented">
    <legend class="sh-visually-hidden">Situação</legend>
    <label class="sh-segmented__option"><input class="sh-segmented__input" type="radio" name="situacao" value="" checked><span class="sh-segmented__label">Todas</span></label>
    <label class="sh-segmented__option"><input class="sh-segmented__input" type="radio" name="situacao" value="paga"><span class="sh-segmented__label">Pagas</span></label>
  </fieldset>
  <div class="sh-search sh-page__search">
    <label class="sh-visually-hidden" for="busca">Buscar pessoa</label>
    <i data-sh-icon="buscar" class="sh-search__icon"></i>
    <input class="sh-input sh-search__input" id="busca" name="busca" type="search" placeholder="Buscar pessoa" autocomplete="off">
    <button class="sh-search__clear" type="button" data-sh-search-clear aria-label="Limpar busca"><i data-sh-icon="fechar"></i></button>
  </div>
</div>
```

### Duas colunas

```html
<div class="sh-page__split" style="--sh-page-aside: 18rem">
  <section class="sh-panel" data-sh-surface="panel" aria-label="Encontros"><div class="sh-panel__body"><p>A coluna que importa vem primeiro.</p></div></section>
  <section class="sh-panel" data-sh-surface="panel" aria-label="Sobre"><div class="sh-panel__body"><p>A de apoio, com 18rem.</p></div></section>
</div>
```

## Estados

A Página não tem estados. Vazio, espera e erro são peças que entram no miolo: [Estado vazio](empty.md), [Esqueleto](skeleton.md) e [Tela de erro](error-state.md).

## Celular

- A margem cai de 24 para 16.
- As duas colunas viram uma, na ordem do código. A primeira é a que importa.
- Na casca, sobra espaço no fim para a barra de baixo não cobrir o conteúdo.
- Trilhos e stories encostam na borda da tela, porque a Página avisa a eles o tamanho da margem.

## Acessibilidade

- Um só `<main id="conteudo">` e um só `<h1>` por tela.
- A primeira coisa do `<body>` é o link `sh-skip-link`, que leva ao conteúdo.
- Cada `sh-page__section` aponta para o título dela com `aria-labelledby`.
- O link “Ver todos” tem 44 de altura.

## Regras

- **Sempre:** comece a tela por ela, ou por um dos modelos de tela, que já a usam.
- **Sempre:** no site, mude a largura no `<body>`, com `--sh-page-width`. Assim cabeçalho, miolo e rodapé mudam juntos.
- **Nunca:** margem escrita à mão entre os blocos. O ritmo é um só: ajuste com `--sh-page-gap`.
- **Nunca:** uma Página dentro da outra.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-page-gap` | Distância entre os blocos | `var(--sh-space-5)` na casca, `var(--sh-space-12)` no site |
| `--sh-page-section-gap` | Distância dentro de uma seção | `var(--sh-space-3)` |
| `--sh-page-width` | Largura máxima no site | `74rem` |
| `--sh-page-aside` | Largura da segunda coluna | `1fr` |
| `--sh-page-edge` | Margem dos lados | 16 no celular, 24 no computador |
| `--sh-page-end` | Espaço no fim da página | `var(--sh-space-10)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-page` `sh-page--narrow` `sh-page--public` `sh-page__actions` `sh-page__head` `sh-page__head--public` `sh-page__intro` `sh-page__more` `sh-page__search` `sh-page__section` `sh-page__section-head` `sh-page__split` `sh-page__tools`
