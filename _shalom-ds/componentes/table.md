# Tabela (sh-table)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra dados em linhas e colunas, como uma lista de inscritos. Quando falta espaço, a tabela rola para o lado ou, se você pedir, cada linha vira um bloco.

Família: Dados. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/table.html`.

## Exemplo para copiar

```html
<div class="sh-table-wrap">
  <table class="sh-table sh-table--stack" role="table">
    <caption class="sh-visually-hidden">Inscritos no retiro de jovens</caption>
    <thead role="rowgroup">
      <tr role="row">
        <th scope="col" role="columnheader">Nome</th>
        <th scope="col" role="columnheader">Célula</th>
        <th scope="col" role="columnheader">Situação</th>
        <th scope="col" role="columnheader" class="sh-table__cell--numeric">Valor</th>
      </tr>
    </thead>
    <tbody role="rowgroup">
      <tr role="row">
        <th scope="row" role="rowheader">Marina Teles</th>
        <td role="cell" data-label="Célula">São José</td>
        <td role="cell" data-label="Situação"><span class="sh-badge sh-badge--success sh-badge--sm">Pago</span></td>
        <td role="cell" data-label="Valor" class="sh-table__cell--numeric">R$ 180,00</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Davi Rocha</th>
        <td role="cell" data-label="Célula">Santa Clara</td>
        <td role="cell" data-label="Situação"><span class="sh-badge sh-badge--warning sh-badge--sm">Aguardando</span></td>
        <td role="cell" data-label="Valor" class="sh-table__cell--numeric">R$ 180,00</td>
      </tr>
      <tr role="row">
        <th scope="row" role="rowheader">Lia Moura</th>
        <td role="cell" data-label="Célula">São José</td>
        <td role="cell" data-label="Situação"><span class="sh-badge sh-badge--success sh-badge--sm">Pago</span></td>
        <td role="cell" data-label="Valor" class="sh-table__cell--numeric">R$ 150,00</td>
      </tr>
    </tbody>
  </table>
</div>
```

## Quando usar

### Use quando

- A pessoa compara valores entre linhas: quem pagou, quanto há em estoque.
- Cada linha tem as mesmas informações, em colunas.

### Prefira outra peça quando

- Precisa de busca, filtro e ação em várias linhas: [Tabela com filtros](datatable.md).
- Cada linha é um item com título, detalhe e ação: [Lista](list.md).
- São dados de um item só: [Ficha de dados](definition.md).
- É um número em destaque: [Número](stat.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-table-wrap` | Sim | O campo em volta. Dá o fundo, rola para o lado e mede a largura para empilhar |
| `sh-table` | Sim | A `<table>`, com `<thead>` e `<tbody>` |
| `<caption>` | Sim | O nome da tabela. Para não aparecer, some `sh-visually-hidden` a ela |
| `sh-table__cell--numeric` | Se a coluna for de número | Alinha ao fim e usa letra de largura fixa. Vai no `th` e nos `td` |
| `sh-table__sort-btn` | Se a coluna ordena | O botão dentro do `th`, que leva `aria-sort` |
| `sh-table__sort-icon` | Se houver `sh-table__sort-btn` | A seta, com o ícone `subir`. Gira quando a ordem é decrescente |
| `sh-table__select` | Se a linha se marca | A caixa de marcar da linha, com `aria-label` dizendo qual linha |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-table--stack` | Em área de até 34rem, cada linha vira um bloco de rótulo e valor. Os `role` do exemplo são obrigatórios | Tabela lida no celular |
| `sh-table--striped` | Linhas pares com fundo mais fundo | Muitas linhas ou colunas |
| `sh-table--compact` | Menos respiro e letra menor | Sistema de trabalho com muitas linhas |
| `sh-table--sticky-head` | O cabeçalho fica parado enquanto as linhas rolam | Lista longa, num `sh-table-wrap` com altura máxima |

```html
<div class="sh-table-wrap">
  <table class="sh-table sh-table--striped" data-demo-ordenar>
    <caption>Estoque da livraria</caption>
    <thead>
      <tr>
        <th scope="col"><span class="sh-visually-hidden">Selecionar</span></th>
        <th scope="col" aria-sort="ascending"><button type="button" class="sh-table__sort-btn">Produto <i data-sh-icon="subir" class="sh-table__sort-icon"></i></button></th>
        <th scope="col" class="sh-table__cell--numeric" aria-sort="none"><button type="button" class="sh-table__sort-btn">Em estoque <i data-sh-icon="subir" class="sh-table__sort-icon"></i></button></th>
        <th scope="col" class="sh-table__cell--numeric">Preço</th>
      </tr>
    </thead>
    <tbody>
      <tr data-state="selected">
        <td><input type="checkbox" class="sh-table__select" aria-label="Selecionar Bíblia de estudo" checked></td>
        <th scope="row">Bíblia de estudo</th>
        <td class="sh-table__cell--numeric" data-v="4">4</td>
        <td class="sh-table__cell--numeric">R$ 89,00</td>
      </tr>
      <tr>
        <td><input type="checkbox" class="sh-table__select" aria-label="Selecionar Diário de oração"></td>
        <th scope="row">Diário de oração</th>
        <td class="sh-table__cell--numeric" data-v="12">12</td>
        <td class="sh-table__cell--numeric">R$ 32,00</td>
      </tr>
      <tr>
        <td><input type="checkbox" class="sh-table__select" aria-label="Selecionar Terço de madeira"></td>
        <th scope="row">Terço de madeira</th>
        <td class="sh-table__cell--numeric" data-v="7">7</td>
        <td class="sh-table__cell--numeric">R$ 18,00</td>
      </tr>
    </tbody>
  </table>
</div>
```

A peça mostra o estado. Quem ordena as linhas, troca o `aria-sort` e põe `data-state="selected"` na linha escolhida é o seu código. Com a caixa `sh-table__select` marcada, a linha já pinta sozinha.

```html
<div class="sh-table-wrap" style="max-block-size: 15rem" tabindex="0" role="region" aria-label="Escala da vigília">
  <table class="sh-table sh-table--compact sh-table--sticky-head">
    <caption class="sh-visually-hidden">Escala da vigília</caption>
    <thead><tr><th scope="col">Horário</th><th scope="col">Quem reza</th></tr></thead>
    <tbody>
      <tr><th scope="row">18h</th><td>Ana Prado</td></tr>
      <tr><th scope="row">19h</th><td>Caio Nunes</td></tr>
      <tr><th scope="row">20h</th><td>Rita Alves</td></tr>
      <tr><th scope="row">21h</th><td>Pedro Sá</td></tr>
      <tr><th scope="row">22h</th><td>Bia Lopes</td></tr>
      <tr><th scope="row">23h</th><td>Tomé Reis</td></tr>
      <tr><th scope="row">0h</th><td>Clara Dias</td></tr>
      <tr><th scope="row">1h</th><td>Igor Melo</td></tr>
    </tbody>
  </table>
</div>
```

O cabeçalho só fica parado se o próprio `sh-table-wrap` rolar. Por isso ele leva a altura máxima, além de `tabindex="0"` e um nome para quem rola pelo teclado.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Ordenada | `aria-sort="ascending"` ou `"descending"` no `th` | A seta fica forte e aponta o sentido |
| Sem ordem | `aria-sort="none"` no `th` | A seta fica apagada |
| Marcada | `data-state="selected"` no `tr` | A linha muda de fundo |
| Carregando | `aria-busy="true"` no `tr`, com `sh-skeleton` nas células | A linha não responde ao toque |
| Sob o ponteiro | Automático, onde há mouse | A linha muda de fundo |

## No celular

Sem classe, a tabela rola para o lado, e uma sombra na ponta avisa que há mais. Com `sh-table--stack`, a largura que conta é a do `sh-table-wrap`, então ela também empilha numa coluna estreita no computador.

Para empilhar direito, cada `td` leva `data-label` com o nome da coluna, a primeira célula é um `<th scope="row">` e os papéis vão escritos, como no exemplo. Empilhada, o cabeçalho some da tela, junto com os botões de ordenar: se a ordem importa no celular, ofereça um controle fora da tabela.

## Acessibilidade

- A `<caption>` dá nome à tabela. Mantenha, mesmo escondida com `sh-visually-hidden`.
- `scope="col"` nos cabeçalhos de coluna e `scope="row"` na célula que nomeia a linha.
- A coluna de marcar tem cabeçalho com texto escondido, e cada caixa tem `aria-label`.
- Com `sh-table--stack`, os `role` são obrigatórios: `table` na tabela, `rowgroup` no `thead` e no `tbody`, `row` em cada linha, `columnheader` e `rowheader` nos `th` e `cell` nos `td`. Sem eles, no celular o leitor de tela perde a ligação entre linha e coluna.
- O botão de ordenar tem área de toque de 44 de altura e anel de foco.
- A situação vem escrita, não só em cor.

## Regras

- **Sempre:** a tabela dentro de `sh-table-wrap`.
- **Sempre:** com `sh-table--stack`, todos os `role` do exemplo e `data-label` em cada `td`.
- **Sempre:**`aria-sort` no `th`, nunca no botão.
- **Sempre:** caixa `sh-table__select` ou `data-state="selected"` na linha marcada. Um dos dois já pinta.
- **Sempre:** até cinco colunas, contando a da ação. Do sexto dado em diante, ele vira uma linha de apoio embaixo do nome, ou fica na ficha da pessoa.
- **Sempre:** confira em 600 e em 1024 de largura: é onde a tabela aperta antes de empilhar.
- **Nunca:** tabela para arrumar o desenho da tela.
- **Nunca:** contorno em volta da tabela. A linha fina entre as linhas já separa.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-table-wrap-bg` | Fundo do campo e da sombra de rolagem | `var(--sh-surface-default)` |
| `--sh-table-stripe-bg` | Fundo das linhas pares em `sh-table--striped` | `var(--sh-surface-sunken)` |
| `--sh-table-cell-wrap` | Quebra de texto das células. `nowrap` impede a quebra | `normal` |
| `--sh-table-font-size` | Tamanho do texto | `var(--sh-font-size-sm)` |

| Atributo | Onde | Para quê |
|---|---|---|
| `data-label` | `td` | Nome da coluna, mostrado quando a linha empilha |
| `data-state="selected"` | `tr` | Linha marcada |
| `aria-sort` | `th` | Sentido da ordem |
| `aria-busy="true"` | `tr` | Linha que ainda está carregando |

A peça não tem script nem evento próprio.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-table` `sh-table--compact` `sh-table--stack` `sh-table--sticky-head` `sh-table--striped` `sh-table__cell--numeric` `sh-table__select` `sh-table__sort-btn` `sh-table__sort-icon` `sh-table-wrap`
