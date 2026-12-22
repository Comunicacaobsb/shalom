# Abas (sh-tabs)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Divide um mesmo assunto em partes e mostra uma de cada vez, no mesmo lugar. A pessoa troca de parte sem sair da tela.

Família: Estrutura e navegação. Script: `/ds/v3/js/shalom-ds-navigation.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/tabs.html`.

## Exemplo para copiar

```html
<div class="sh-tabs">
  <div class="sh-tabs__list" role="tablist" aria-label="Sobre o retiro">
    <button type="button" class="sh-tabs__tab" role="tab" id="tab-programacao" aria-controls="painel-programacao" aria-selected="true" tabindex="0">Programação</button>
    <button type="button" class="sh-tabs__tab" role="tab" id="tab-levar" aria-controls="painel-levar" aria-selected="false" tabindex="-1">O que levar</button>
    <button type="button" class="sh-tabs__tab" role="tab" id="tab-contribuicao" aria-controls="painel-contribuicao" aria-selected="false" tabindex="-1">Contribuição</button>
  </div>
  <div class="sh-tabs__panel" role="tabpanel" id="painel-programacao" aria-labelledby="tab-programacao" tabindex="0">
    <p class="sh-body-sm">Sexta às 19h, acolhida. Sábado, palestras e adoração. Domingo, missa de envio.</p>
  </div>
  <div class="sh-tabs__panel" role="tabpanel" id="painel-levar" aria-labelledby="tab-levar" tabindex="0" hidden>
    <p class="sh-body-sm">Bíblia, caderno, roupa de cama e um agasalho para a noite.</p>
  </div>
  <div class="sh-tabs__panel" role="tabpanel" id="painel-contribuicao" aria-labelledby="tab-contribuicao" tabindex="0" hidden>
    <p class="sh-body-sm">O valor pode ser pago por PIX ou na livraria.</p>
  </div>
</div>
```

## Quando usar

### Use quando

- São de duas a poucas partes do mesmo assunto, e a pessoa lê uma por vez.
- Os nomes das partes são curtos.

### Prefira outra peça quando

- É outra forma de ver o mesmo conteúdo, como lista e calendário: [Alternador](segmented.md).
- Cada item leva a outra página: [Navegação](nav.md).
- São perguntas e respostas que podem ficar abertas juntas: [Sanfona](accordion.md).
- As partes têm ordem e precisam ser preenchidas: [Etapas](stepper.md).
- É filtrar uma lista: [Filtro em pílula](chip.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-tabs` | Sim | O conjunto |
| `sh-tabs__list` | Sim | A fila de abas, com `role="tablist"` e `aria-label` |
| `sh-tabs__tab` | Sim | Cada aba: um `<button type="button">` com `role="tab"`, `aria-selected` e `aria-controls` |
| `sh-tabs__panel` | Sim | Um por aba, depois da lista, com `role="tabpanel"` e `aria-labelledby`. Os não escolhidos levam `hidden` |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem modificador | Linha embaixo da aba escolhida | O padrão, em página de leitura |
| `sh-tabs--pills` | Trilho com fundo, e a escolhida vira uma pílula | Poucas abas em painel de trabalho |
| `sh-tabs--enclosed` | A aba escolhida se une ao conteúdo, como uma pasta | Sobre fundo de outra cor, para a aba parecer presa ao painel |
| `sh-tabs--scrollable` | A rolagem encaixa no começo de cada aba | Mais abas do que cabem, como os dias da semana |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Escolhida | `aria-selected="true"` e `tabindex="0"` | Cor da marca, letra mais forte e linha embaixo. O painel dela aparece |
| Parada | `aria-selected="false"` e `tabindex="-1"` | Texto apagado, painel com `hidden` |
| Cursor em cima | Automático | O texto escurece |
| Foco | Automático, pelo teclado | Anel de foco na aba ou no painel |
| Desligada | `disabled` ou `aria-disabled="true"` | Não abre, e as setas pulam por ela |

## No celular

A fila rola de lado, com as pontas esmaecidas para avisar que há mais. Nenhuma aba some atrás de um menu. Use nomes curtos para a primeira dobra mostrar o máximo possível.

Se as abas rolam, não ponha número dentro delas: cortado na borda, 13 vira 1. Escreva a contagem dentro do painel.

## Acessibilidade

- Seta para a esquerda e para a direita trocam de aba e dão a volta nas pontas. Home e End vão para a primeira e a última.
- A troca é imediata: mover o foco já abre o painel.
- O Tab entra na fila só pela aba escolhida e segue para o painel.
- A aba escolhida se distingue pela linha ou pela forma e pelo peso da letra, além da cor.
- Quem monta liga cada aba ao seu painel com `aria-controls` e `aria-labelledby`, com `id` que não se repete na página.
- Sem o script, fica visível só o painel que nasceu sem `hidden`, e os outros não abrem. Deixe na primeira aba o que a pessoa mais precisa.

## Regras

- **Sempre:** o HTML já nasce com uma aba escolhida e os outros painéis com `hidden`.
- **Sempre:**`type="button"` em cada aba.
- **Nunca:** abas para levar a outra página.
- **Nunca:** troca de aba por tempo.
- **Nunca:** formulário dividido em abas quando tudo precisa ser preenchido.
- **Nunca:** número dentro de aba que rola no celular. Cortado na borda, 13 vira 1.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-tabs-gap` | Espaço entre as abas, no padrão | `var(--sh-space-1)` |
| `--sh-tabs-tab-fg` | Cor do texto da aba parada | `var(--sh-text-muted)` |
| `--sh-tabs-tab-fg-selected` | Cor do texto da escolhida | `var(--sh-text-brand)`; nas pílulas, `var(--sh-text-strong)` |
| `--sh-tabs-indicator` | Cor da linha da escolhida | `var(--sh-border-brand)` |

| Atributo | Onde | O que faz |
|---|---|---|
| `aria-selected` | `sh-tabs__tab` | Diz qual está escolhida. O script troca |
| `aria-controls` | `sh-tabs__tab` | O `id` do painel |
| `hidden` | `sh-tabs__panel` | Esconde o painel. O script troca |

| Evento | Onde nasce | Quando |
|---|---|---|
| `sh:tabs-change` | Na aba, e sobe | Antes da troca, com `detail.tab` e `detail.panel`. `preventDefault()` impede a troca |

Abas inseridas depois que a página carregou se montam sozinhas. Ao trocar pela seta do teclado, a aba recebe um clique: o seu `onClick` também é avisado.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-tabs` `sh-tabs--enclosed` `sh-tabs--pills` `sh-tabs--scrollable` `sh-tabs__list` `sh-tabs__panel` `sh-tabs__tab`
