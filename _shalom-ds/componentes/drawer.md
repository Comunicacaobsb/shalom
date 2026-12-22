# Gaveta (sh-drawer)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Um painel que entra pela borda da tela, para o menu ou os filtros. A pessoa abre quando precisa e volta para onde estava.

Família: Retorno e camadas. Script: `/ds/v3/js/shalom-ds-navigation.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/drawer.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn" data-sh-drawer-open="#menu-principal" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu-principal">
  <i data-sh-icon="menu" class="sh-btn__icon"></i>
  <span class="sh-btn__label">Abrir o menu</span>
</button>

<dialog class="sh-drawer sh-drawer--start" id="menu-principal" aria-labelledby="menu-principal-titulo">
  <div class="sh-drawer__panel">
    <div class="sh-drawer__head">
      <h2 class="sh-drawer__title" id="menu-principal-titulo">Menu</h2>
      <button type="button" class="sh-drawer__close" data-sh-drawer-close aria-label="Fechar menu"><i data-sh-icon="fechar"></i></button>
    </div>
    <div class="sh-drawer__body">
      <nav class="sh-nav sh-nav--vertical" aria-label="Principal">
        <ul class="sh-nav__list">
          <li class="sh-nav__item"><a class="sh-nav__link" href="/inicio" aria-current="page"><i data-sh-icon="inicio" class="sh-nav__icon"></i><span class="sh-nav__label">Início</span></a></li>
          <li class="sh-nav__item"><a class="sh-nav__link" href="/celulas"><i data-sh-icon="celulas" class="sh-nav__icon"></i><span class="sh-nav__label">Células</span></a></li>
          <li class="sh-nav__item"><a class="sh-nav__link" href="/vigilia"><i data-sh-icon="vigilia" class="sh-nav__icon"></i><span class="sh-nav__label">Vigília</span></a></li>
          <li class="sh-nav__item"><a class="sh-nav__link" href="/livraria"><i data-sh-icon="livraria" class="sh-nav__icon"></i><span class="sh-nav__label">Livraria</span></a></li>
        </ul>
      </nav>
    </div>
    <div class="sh-drawer__foot">
      <a class="sh-btn sh-btn--block" href="/perfil"><i data-sh-icon="perfil" class="sh-btn__icon"></i><span class="sh-btn__label">Ver o meu perfil</span></a>
    </div>
  </div>
</dialog>
```

## Quando usar

### Use quando

- O menu do site não cabe na tela do celular.
- Os filtros de uma lista ficam guardados e entram pela borda.

### Prefira outra peça quando

- É ver detalhes ou escolher algo no celular: [Folha](sheet.md).
- Precisa de resposta antes de continuar: [Janela](modal.md).
- É um conteúdo pequeno preso ao botão: [Painel ancorado](popover.md).
- O menu cabe ao lado o tempo todo, num sistema: [Casca do sistema](app-shell.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-drawer` | Sim | O `<dialog>`. Leva `id` e `aria-labelledby`. O fundo escurecido é dele |
| `sh-drawer__panel` | Sim | O painel que entra pela borda |
| `sh-drawer__head` | Sim | O topo, com o título e o fechar |
| `sh-drawer__title` | Sim | O nome do painel |
| `sh-drawer__close` | Sim | O botão de fechar, com `aria-label` |
| `sh-drawer__body` | Sim | O conteúdo. É a parte que rola |
| `sh-drawer__foot` | Não | Uma ação que fica sempre no pé do painel |

## Variantes

A classe diz de qual borda o painel entra.

| Classe | Tamanho | Quando usar |
|---|---|---|
| `sh-drawer--start` | Largura de até 22rem, altura toda | Menu e filtros |
| `sh-drawer--end` ou nenhuma | Largura de até 22rem, altura toda | Avisos e detalhes ao lado do conteúdo. É o padrão |
| `sh-drawer--top` | Altura de até 22rem, largura toda | Um recado curto |
| `sh-drawer--bottom` | Altura de 28rem, no máximo 85% da tela | Entra por baixo. No celular, prefira a [Folha](sheet.md) |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Aberta | `data-sh-drawer-open="#id"` no botão | O script chama `showModal()`, põe `data-state="open"`, trava a rolagem e marca `aria-expanded="true"` no botão |
| Fechando | `data-sh-drawer-close`, clique fora do painel, `Esc` ou clique num link do corpo | `data-state="closed"` roda a saída e só então o `<dialog>` fecha |
| Fechada | Sem `open` | O foco volta ao botão, que fica com `aria-expanded="false"` |
| Aberta pelo cabeçalho | Botão dentro de `sh-header` | O cabeçalho recebe `data-menu="open"` e, ao fechar, `data-menu="closed"` |

## No celular

- O painel nunca passa da largura da tela. Sobra uma faixa escurecida para tocar e fechar.
- O corpo rola sozinho. O topo e o pé ficam parados.
- O pé respeita a área do gesto de início do aparelho.

## Acessibilidade

Já vem pronto:

- O foco fica preso no painel e o resto da página não responde.
- A tecla `Esc` fecha.
- Ao fechar, o foco volta para quem abriu.
- O botão de fechar tem 44 por 44.

Quem monta precisa fazer:

- Ligar o `aria-labelledby` ao `id` do título.
- Pôr no botão que abre `aria-haspopup="dialog"`, `aria-expanded="false"` e `aria-controls`.
- Dar `aria-label` ao botão de fechar e ao `<nav>` de dentro.

## Regras

- **Sempre:** um botão visível para fechar.
- **Sempre:**`data-sh-drawer-open` e `data-sh-drawer-close`. Os atributos da Janela e da Folha não valem aqui.
- **Nunca:** um `<div>` no lugar do `<dialog>`, nem um elemento para o fundo escuro.
- **Nunca:** confirmar uma exclusão numa gaveta. Use a [Janela](modal.md).

## Referência

A peça precisa de `shalom-ds-navigation.js`. Sem ele, o botão não abre nada.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-drawer-size` | Largura nas laterais, altura em cima e embaixo | 22rem, e 28rem embaixo |
| `--sh-drawer-bg` | Fundo do painel | `var(--sh-surface-raised)` |
| `--sh-drawer-scrim` | Cor do fundo escurecido | `var(--sh-surface-scrim)` |
| `--sh-drawer-shadow` | Sombra do painel | `var(--sh-shadow-float)` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-drawer-open="#id"` | No botão | Abre a gaveta com esse `id` |
| `data-sh-drawer-close` | Num botão dentro da gaveta | Fecha a gaveta em que está. Com `="#id"`, fecha a indicada |
| `data-state` | No `<dialog>` | Posto pelo script. Não escreva à mão |

| Evento ou função | Quando | Detalhe |
|---|---|---|
| `sh:drawer-open` | Antes de abrir | `detail.trigger` é o botão. `preventDefault()` impede a abertura |
| `sh:drawer-close` | Antes de fechar | `preventDefault()` mantém aberta |
| `ShalomDSNavigation.closeDrawer(el)` | Pelo código da página | Recebe o elemento `<dialog>` e fecha |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-drawer` `sh-drawer--bottom` `sh-drawer--end` `sh-drawer--start` `sh-drawer--top` `sh-drawer__body` `sh-drawer__close` `sh-drawer__foot` `sh-drawer__head` `sh-drawer__panel` `sh-drawer__title`
