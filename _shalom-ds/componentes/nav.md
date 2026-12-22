# Navegação (sh-nav)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Os lugares principais do sistema ou do site: menu ao lado no computador, barra embaixo no celular.

Família: Estrutura e navegação. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/nav.html`.

## Exemplo para copiar

```html
<nav class="sh-nav sh-nav--sidebar" aria-label="Principal">
  <ul class="sh-nav__list">
    <li class="sh-nav__item"><a class="sh-nav__link" href="/inicio" aria-current="page"><i data-sh-icon="inicio" class="sh-nav__icon"></i><span class="sh-nav__label">Início</span></a></li>
    <li class="sh-nav__item"><a class="sh-nav__link" href="/avisos"><i data-sh-icon="avisos" class="sh-nav__icon"></i><span class="sh-nav__label">Avisos</span><span class="sh-nav__badge sh-badge sh-badge--sm sh-badge--brand">3<span class="sh-visually-hidden"> novos</span></span></a></li>
    <li class="sh-nav__item"><a class="sh-nav__link" href="/inscricoes"><i data-sh-icon="inscricoes" class="sh-nav__icon"></i><span class="sh-nav__label">Inscrições</span></a></li>
    <li class="sh-nav__item"><a class="sh-nav__link" href="/celulas"><i data-sh-icon="celulas" class="sh-nav__icon"></i><span class="sh-nav__label">Células</span></a></li>
    <li class="sh-nav__item"><a class="sh-nav__link" href="/lanchonete"><i data-sh-icon="lanchonete" class="sh-nav__icon"></i><span class="sh-nav__label">Lanchonete</span></a></li>
  </ul>
</nav>
```

## Quando usar

### Use quando

- São os lugares principais, sempre os mesmos em todas as telas.
- A pessoa precisa saber em que lugar está.

### Prefira outra peça quando

- São partes de um mesmo assunto, na mesma tela: [Abas](tabs.md).
- É escolher uma opção entre poucas: [Alternador](segmented.md).
- É o caminho até a página atual: [Trilha](breadcrumb.md).
- São ações sobre um item: [Menu](menu.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-nav` | Sim | O bloco, num `<nav aria-label>`. Leva a classe da direção |
| `sh-nav__list` | Sim | A `<ul>`. Sem ela os itens ficam sem direção e sem espaço |
| `sh-nav__item` | Sim | Cada `<li>` |
| `sh-nav__link` | Sim | O alvo do toque: `<a href>`, ou `<button>` quando abre um submenu |
| `sh-nav__label` | Sim | O nome do lugar, sempre escrito |
| `sh-nav__icon` | Não | Ícone antes do nome. Na barra de baixo, fica em cima dele |
| `sh-nav__icon--outline` | Se houver `sh-nav__icon--solid` | O desenho de contorno, que sai no lugar atual |
| `sh-nav__icon--solid` | Não | O desenho cheio, que só aparece no lugar atual |
| `sh-nav__badge` | Não | Um número de novidades, junto de `sh-badge` |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-nav--horizontal` | Itens em linha | No [Cabeçalho](header.md) |
| `sh-nav--vertical` | Itens em coluna, na largura toda | Na [Gaveta](drawer.md) e em listas de links |
| `sh-nav--sidebar` | Coluna, com mais respiro dos lados | Menu ao lado de um painel |
| `sh-nav--pills` | Todo item tem forma de pílula | Grupos de páginas, sem hierarquia |
| `sh-nav--bottom` | Presa no pé da tela, com o ícone sobre o nome | Só no celular. Ela não se esconde no computador |
| `sh-nav--floating` | A barra solta das bordas, com sombra | Sempre junto de `sh-nav--bottom` |

O submenu é um `<button>` com um [Menu](menu.md) ao lado, e precisa de `shalom-ds-navigation.js`. A seta é um ícone com a classe `sh-icon`, no fim do botão.

```html
<nav class="sh-nav sh-nav--horizontal" aria-label="Site">
  <ul class="sh-nav__list">
    <li class="sh-nav__item"><a class="sh-nav__link" href="/pagina" aria-current="page"><span class="sh-nav__label">Eventos</span></a></li>
    <li class="sh-nav__item">
      <button type="button" class="sh-nav__link" aria-haspopup="menu" aria-expanded="false" data-sh-menu-toggle="#sub-sobre">
        <span class="sh-nav__label">Sobre</span><i data-sh-icon="descer"></i>
      </button>
      <div class="sh-menu" id="sub-sobre" role="menu" aria-label="Sobre" hidden>
        <a class="sh-menu__item" role="menuitem" href="/pagina">Quem somos</a>
        <a class="sh-menu__item" role="menuitem" href="/pagina">Centros em Brasília</a>
      </div>
    </li>
    <li class="sh-nav__item"><span class="sh-nav__link" aria-disabled="true"><span class="sh-nav__label">Livraria · Em breve</span></span></li>
  </ul>
</nav>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Lugar atual | `aria-current="page"` | Pílula cheia e letra mais forte |
| Ainda não existe | `<span>` com `aria-disabled="true"` e o texto “Em breve” | Perde a cor e não leva a lugar nenhum |
| Submenu aberto | `aria-expanded="true"`, trocado pelo script | A seta vira |
| Troca sem recarregar | Mude o `aria-current` de item | A pílula anda até o novo, onde o navegador suporta e a pessoa não pede menos movimento |

## Celular

- No sistema, o menu ao lado dá lugar à barra de baixo.
- Na barra de baixo cabem até cinco itens, de nome curto.
- Ela fica presa no pé da tela: deixe espaço no fim do conteúdo. A [Casca do sistema](app-shell.md) já deixa.
- No site, o menu vai para a [Gaveta](drawer.md).

## Acessibilidade

- Use `<nav>` com um `aria-label` diferente para cada navegação da tela.
- O lugar atual é marcado por forma, peso e `aria-current="page"`, além da cor.
- Cada item tem pelo menos 44px de altura.
- O texto da pílula atual foi medido nos quatro temas, no claro e no escuro: o menor contraste é 6,25 para 1.
- Em item sem destino use `<span>`. Se for um link com `aria-disabled="true"`, o script bloqueia o clique e o `Enter`.
- No submenu, as setas andam entre os itens, `Home` e `End` vão às pontas e `Esc` fecha.
- Número no selo precisa de contexto para quem ouve, como “3 novos”.

## Regras

- **Sempre:** nome escrito. Ícone sozinho não serve.
- **Sempre:** um só `aria-current="page"` por navegação.
- **Sempre:** “Em breve” escrito junto do nome do que ainda não existe.
- **Nunca:** traço, barra ou borda de um lado para marcar o lugar atual.
- **Nunca:**`sh-nav--bottom` aparecendo no computador.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-nav-gap` | Espaço entre os itens | `var(--sh-space-1)` |
| `--sh-nav-link-padding-inline` | Respiro dos lados do item | `var(--sh-space-3)`; no menu ao lado, `var(--sh-space-4)` |
| `--sh-nav-link-fg` e `--sh-nav-link-fg-hover` | Cor do item, parado e com o cursor em cima | `var(--sh-text-default)` e `var(--sh-text-brand)` |
| `--sh-nav-link-bg-current` e `--sh-nav-link-fg-current` | Fundo e texto do lugar atual, sempre em par | `var(--sh-action-primary-bg)` e `var(--sh-action-primary-fg)` |
| `--sh-nav-link-bg-current-hover` e `--sh-nav-link-bg-current-active` | Fundo do atual com o cursor e apertado | Os do botão principal |
| `--sh-nav-link-border-current` | Borda da pílula | A mesma cor do fundo |
| `--sh-nav-link-radius` e `--sh-nav-link-corner` | Raio e canto do item, sempre juntos | `var(--sh-radius-control)` e `var(--sh-corner-control)` |
| `--sh-nav-link-radius-current` e `--sh-nav-link-corner-current` | Raio e canto da pílula atual | `var(--sh-radius-pill)` e `var(--sh-corner-pill)`; na barra de baixo, os de superfície |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-nav` `sh-nav--bottom` `sh-nav--floating` `sh-nav--horizontal` `sh-nav--pills` `sh-nav--sidebar` `sh-nav--vertical` `sh-nav__badge` `sh-nav__icon` `sh-nav__icon--outline` `sh-nav__icon--solid` `sh-nav__item` `sh-nav__label` `sh-nav__link` `sh-nav__list`
