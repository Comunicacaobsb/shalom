# Painel ancorado (sh-popover)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Um painel pequeno preso ao botão que o abriu, com conteúdo e ações. O resto da página continua à vista e à mão.

Família: Retorno e camadas. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/popover.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn" popovertarget="filtro-celulas" aria-expanded="false">
  <i data-sh-icon="filtrar" class="sh-btn__icon"></i>
  <span class="sh-btn__label">Filtrar células</span>
</button>

<div class="sh-popover" id="filtro-celulas" popover data-position="bottom" role="dialog" aria-labelledby="filtro-celulas-titulo">
  <span class="sh-popover__arrow" aria-hidden="true"></span>
  <div class="sh-popover__head">
    <p class="sh-popover__title" id="filtro-celulas-titulo">Dia da célula</p>
    <button type="button" class="sh-popover__close" data-sh-close aria-label="Fechar"><i data-sh-icon="fechar"></i></button>
  </div>
  <div class="sh-popover__body">
    <div class="sh-cluster" role="group" aria-label="Dias">
      <button type="button" class="sh-chip" data-sh-toggle aria-pressed="true">Terça</button>
      <button type="button" class="sh-chip" data-sh-toggle aria-pressed="false">Quarta</button>
      <button type="button" class="sh-chip" data-sh-toggle aria-pressed="false">Quinta</button>
    </div>
  </div>
  <div class="sh-popover__actions">
    <button type="button" class="sh-btn sh-btn--sm sh-btn--primary" data-sh-close>Ver as células</button>
  </div>
</div>
```

## Quando usar

### Use quando

- Um botão abre poucas opções ou um detalhe curto, sem tirar a pessoa da tela.
- O conteúdo tem algo que se toca: um filtro, um botão, um campo.

### Prefira outra peça quando

- É uma lista de ações sobre um item: [Menu](menu.md).
- É só uma explicação curta: [Dica](tooltip.md).
- Precisa de resposta antes de continuar: [Janela](modal.md).
- O conteúdo é grande ou a tela é de celular e pede uma camada: [Folha](sheet.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-popover` | Sim | O painel. Leva `id` e o atributo `popover` |
| `sh-popover__arrow` | Não | O bico que aponta para o botão |
| `sh-popover__head` | Se tem título | A linha do título e do fechar |
| `sh-popover__title` | Se tem título | O nome do painel |
| `sh-popover__close` | Não | O botão de fechar, com `aria-label` |
| `sh-popover__body` | Sim | O conteúdo. Rola quando passa da altura máxima |
| `sh-popover__actions` | Não | Os botões no pé do painel |

## Variantes

O `data-position` escolhe o lado. Quando não cabe, o script vira para o lado oposto. A classe escolhe a largura.

| Classe ou atributo | O que muda | Quando usar |
|---|---|---|
| `data-position="bottom"` | Abre abaixo. É o padrão | A maioria dos casos |
| `data-position="top"` | Abre acima | Botão no pé da tela |
| `data-position="start"` ou `"end"` | Abre ao lado, antes ou depois | Botão com espaço livre ao lado |
| `sh-popover--sm` | Até 16rem de largura | Um recado curto |
| Sem classe | Até 22rem de largura | Título com algumas opções |
| `sh-popover--lg` | Até 30rem de largura | Um formulário curto |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Aberto | `popovertarget="id"` no botão | O painel encosta no botão, o foco vai para o primeiro controle e o botão fica com `aria-expanded="true"` |
| Ancorado | Posto pelo script em `data-sh-anchored` | O painel fica preso ao botão e o bico aparece. Ele acompanha a rolagem |
| Fechando | Botão, clique fora, `Esc` ou `data-sh-close` | `data-state="closing"` enquanto o painel sai |
| Fechado | Automático | O botão volta a `aria-expanded="false"` |

## No celular

- O painel continua preso ao botão e é empurrado para dentro da tela quando encostaria na borda.
- Sem espaço embaixo, ele abre em cima.
- O painel nunca passa da largura da tela, nem o `sh-popover--lg`.
- Com muito conteúdo, o corpo rola. Se ainda assim não couber, use a [Folha](sheet.md).

## Acessibilidade

Já vem pronto:

- Abre e fecha pelo teclado. A tecla `Esc` fecha.
- Ao abrir, o foco vai para o primeiro controle do painel. Ao fechar, volta para o botão quando o foco estava no painel.
- O `aria-expanded` do botão acompanha o painel.
- O foco não fica preso: a pessoa pode sair do painel com o `Tab`.

Quem monta precisa fazer:

- Escrever `aria-expanded="false"` no botão.
- Dar nome ao painel com `role="dialog"` e `aria-labelledby`, ou `aria-label` quando não há título.
- Dar `aria-label` ao botão de fechar.

## Regras

- **Sempre:** um só botão com `popovertarget` para cada painel. É nele que o painel se prende.
- **Sempre:**`<button type="button">` como gatilho.
- **Nunca:** abrir o painel só ao passar o cursor.
- **Nunca:** formulário longo dentro do painel. Use uma página própria.

## Referência

Sem `shalom-ds-surface.js`, o painel ainda abre e fecha, mas aparece no meio da tela.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-popover-width` | Largura máxima | 22rem |
| `--sh-popover-max-height` | Altura máxima do corpo | 22rem |
| `--sh-popover-padding` | Respiro das três partes | `var(--sh-space-4)` |
| `--sh-popover-gap` | Distância entre o botão e o painel | `var(--sh-space-2)` |
| `--sh-popover-bg` | Fundo do painel e do bico | `var(--sh-surface-raised)` |
| `--sh-popover-border` | Cor de uma linha em volta. O painel se separa pela sombra | `transparent` |

A posição (`--sh-popover-x`, `--sh-popover-y`) e o lugar do bico (`--sh-popover-arrow-x`, `--sh-popover-arrow-y`) são escritos pelo script. Não defina à mão.

| Atributo ou função | Onde | O que faz |
|---|---|---|
| `popover` | No painel | Liga o abrir e fechar do navegador |
| `popovertarget="id"` | No botão | Abre e fecha o painel com esse `id` |
| `data-position` | No painel | Lado preferido: `bottom`, `top`, `start` ou `end` |
| `data-sh-close` | Num botão dentro do painel | Fecha o painel |
| `ShalomSurface.position(alvo)` | Pelo código da página | Prende de novo um painel aberto, depois que o conteúdo muda |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-popover` `sh-popover--lg` `sh-popover--sm` `sh-popover__actions` `sh-popover__arrow` `sh-popover__body` `sh-popover__close` `sh-popover__head` `sh-popover__title`
