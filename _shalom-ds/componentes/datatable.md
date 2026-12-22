# Tabela com filtros (sh-datatable)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Tabela de trabalho para quem cuida de muitos registros: busca, filtra, marca várias linhas de uma vez e passa as páginas.

Família: Dados. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/datatable.html`.

## Exemplo para copiar

```html
<div class="sh-datatable">
  <div class="sh-datatable__toolbar">
    <div class="sh-field sh-datatable__search">
      <label class="sh-field__label sh-visually-hidden" for="inscricoes-busca">Buscar inscrição</label>
      <div class="sh-search">
        <i data-sh-icon="buscar" class="sh-search__icon"></i>
        <input class="sh-input sh-search__input" type="search" id="inscricoes-busca" placeholder="Buscar por nome" autocomplete="off" aria-describedby="inscricoes-status">
        <button type="button" class="sh-search__clear" data-sh-search-clear aria-label="Limpar busca"><i data-sh-icon="fechar"></i></button>
        <p class="sh-search__status" id="inscricoes-status" role="status" aria-live="polite"></p>
      </div>
    </div>
    <div class="sh-datatable__filters">
      <div class="sh-select sh-select--sm" data-sh-select data-sh-placeholder="Situação">
        <label class="sh-visually-hidden" for="inscricoes-situacao">Filtrar por situação</label>
        <input type="hidden" id="inscricoes-situacao" name="situacao" value="">
        <div data-sh-option data-sh-value="">Todas as situações</div>
        <div data-sh-option data-sh-value="pago">Pago</div>
        <div data-sh-option data-sh-value="aguardando">Aguardando</div>
      </div>
      <div class="sh-select sh-select--sm" data-sh-select data-sh-placeholder="Célula">
        <label class="sh-visually-hidden" for="inscricoes-celula">Filtrar por célula</label>
        <input type="hidden" id="inscricoes-celula" name="celula" value="">
        <div data-sh-option data-sh-value="">Todas as células</div>
        <div data-sh-option data-sh-value="sao-jose">São José</div>
        <div data-sh-option data-sh-value="santa-clara">Santa Clara</div>
        <div data-sh-option data-sh-value="sao-pedro">São Pedro</div>
      </div>
    </div>
    <div class="sh-datatable__density" role="group" aria-label="Densidade da tabela">
      <button type="button" class="sh-datatable__density-btn" data-densidade="confortavel" aria-pressed="true" aria-label="Linhas confortáveis"><i data-sh-icon="lista" data-sh-icon-size="20"></i></button>
      <button type="button" class="sh-datatable__density-btn" data-densidade="compacta" aria-pressed="false" aria-label="Linhas compactas"><i data-sh-icon="mosaico" data-sh-icon-size="20"></i></button>
    </div>
  </div>

  <div class="sh-datatable__bulk" hidden>
    <p class="sh-datatable__bulk-label" role="status">0 selecionados</p>
    <div class="sh-datatable__bulk-actions">
      <button type="button" class="sh-btn sh-btn--sm"><i data-sh-icon="baixar" class="sh-btn__icon"></i><span class="sh-btn__label">Baixar lista</span></button>
      <button type="button" class="sh-btn sh-btn--sm sh-btn--danger"><span class="sh-btn__label">Cancelar inscrições</span></button>
    </div>
  </div>

  <div class="sh-table-wrap">
    <table class="sh-table sh-table--stack" role="table">
      <caption class="sh-visually-hidden">Inscrições do retiro de jovens</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader"><label class="sh-checkbox sh-checkbox--sm">
              <input class="sh-checkbox__input" type="checkbox" aria-label="Selecionar todas as inscrições" data-todos>
              <span class="sh-checkbox__box"></span>
            </label></th>
          <th scope="col" role="columnheader" aria-sort="none"><button type="button" class="sh-table__sort-btn">Nome <i data-sh-icon="subir" class="sh-table__sort-icon"></i></button></th>
          <th scope="col" role="columnheader">Célula</th>
          <th scope="col" role="columnheader">Situação</th>
          <th scope="col" role="columnheader" class="sh-table__cell--numeric">Valor</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        <tr role="row">
          <td role="cell"><label class="sh-checkbox sh-checkbox--sm">
            <input class="sh-checkbox__input" type="checkbox" aria-label="Selecionar Marina Teles">
            <span class="sh-checkbox__box"></span>
          </label></td>
          <th scope="row" role="rowheader">Marina Teles</th>
          <td role="cell" data-label="Célula">São José</td>
          <td role="cell" data-label="Situação"><span class="sh-badge sh-badge--success sh-badge--sm">Pago</span></td>
          <td role="cell" data-label="Valor" class="sh-table__cell--numeric">R$ 180,00</td>
        </tr>
        <tr role="row">
          <td role="cell"><label class="sh-checkbox sh-checkbox--sm">
            <input class="sh-checkbox__input" type="checkbox" aria-label="Selecionar Davi Rocha">
            <span class="sh-checkbox__box"></span>
          </label></td>
          <th scope="row" role="rowheader">Davi Rocha</th>
          <td role="cell" data-label="Célula">Santa Clara</td>
          <td role="cell" data-label="Situação"><span class="sh-badge sh-badge--warning sh-badge--sm">Aguardando</span></td>
          <td role="cell" data-label="Valor" class="sh-table__cell--numeric">R$ 180,00</td>
        </tr>
        <tr role="row">
          <td role="cell"><label class="sh-checkbox sh-checkbox--sm">
            <input class="sh-checkbox__input" type="checkbox" aria-label="Selecionar Lia Moura">
            <span class="sh-checkbox__box"></span>
          </label></td>
          <th scope="row" role="rowheader">Lia Moura</th>
          <td role="cell" data-label="Célula">São José</td>
          <td role="cell" data-label="Situação"><span class="sh-badge sh-badge--success sh-badge--sm">Pago</span></td>
          <td role="cell" data-label="Valor" class="sh-table__cell--numeric">R$ 150,00</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="sh-datatable__footer">
    <p class="sh-datatable__count">3 de 42 inscrições</p>
    <nav aria-label="Páginas das inscrições">
      <ul class="sh-pagination">
        <li><a class="sh-pagination__link" href="?pagina=1" aria-current="page" aria-label="Página 1">1</a></li>
        <li><a class="sh-pagination__link" href="?pagina=2" aria-label="Página 2">2</a></li>
        <li><a class="sh-pagination__link" href="?pagina=3" aria-label="Página 3">3</a></li>
        <li><a class="sh-pagination__link" href="?pagina=2" aria-label="Próxima página"><i data-sh-icon="avancar" data-sh-icon-size="20"></i></a></li>
      </ul>
    </nav>
  </div>
</div>
```

## Quando usar

### Use quando

- Um sistema de trabalho com muitos registros: inscrições, pedidos, cadastro.
- A pessoa precisa achar registros e agir em vários de uma vez.

### Prefira outra peça quando

- São poucas linhas, só para ler: [Tabela](table.md).
- Cada item é aberto um de cada vez: [Lista](list.md).
- São itens parecidos para explorar, com imagem: [Cartão](card.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-datatable` | Sim | O conjunto, em coluna |
| `sh-table-wrap` e `sh-table` | Sim | A tabela em si, com tudo o que a [Tabela](table.md) pede |
| `sh-datatable__toolbar` | Se houver busca, filtro ou densidade | A barra de cima |
| `sh-datatable__search` | Se houver busca | Vai no `sh-field` em volta da `sh-search` |
| `sh-datatable__filters` | Se houver filtro | Agrupa os `sh-select`, que são filhos diretos |
| `sh-datatable__density` | Não | O grupo dos botões de densidade |
| `sh-datatable__density-btn` | Se houver `sh-datatable__density` | Cada botão, com `aria-pressed` e `aria-label` |
| `sh-datatable__bulk` | Se a linha se marca | A faixa das ações em várias linhas. Nasce com `hidden` |
| `sh-datatable__bulk-label` | Se houver `sh-datatable__bulk` | Quantas linhas estão marcadas |
| `sh-datatable__bulk-actions` | Se houver `sh-datatable__bulk` | Os botões que agem nas marcadas |
| `sh-datatable__footer` | Se houver páginas ou total | A linha de baixo |
| `sh-datatable__count` | Não | O total, em palavras |

A primeira coluna é a da caixa de marcar: a peça a deixa na largura do conteúdo, sem quebrar linha.

## Variantes

| Variação | Como fazer | Quando usar |
|---|---|---|
| Linhas compactas | `sh-table--compact` na `<table>` | Quem passa o dia na tabela e quer ver mais linhas |
| Sem seleção | Tire a primeira coluna e a `sh-datatable__bulk`, e comece por uma coluna curta | Só consulta, com busca e filtro |
| Empilhada no celular | `sh-table--stack`, como no exemplo | Tabela consultada no celular |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Linha marcada | A `sh-checkbox__input` da linha marcada | A linha muda de fundo sozinha |
| Parte das linhas marcada | `indeterminate = true` na caixa do cabeçalho, pelo script | A caixa mostra um traço |
| Com seleção | Tire o `hidden` da `sh-datatable__bulk` | A faixa de ações aparece |
| Densidade escolhida | `aria-pressed="true"` no botão | O botão fica destacado. A classe da tabela é trocada pelo seu código |
| Buscando | Escreva o total na `sh-search__status` | A pessoa lê e ouve quantas linhas sobraram |

Sem resultado, troque a tabela por um [Estado vazio](empty.md) que ofereça limpar os filtros.

## No celular

A barra quebra em mais de uma linha. Com `sh-table--stack`, cada registro vira um bloco, e o cabeçalho sai da tela e do teclado, junto com a caixa de marcar todas e o botão de ordenar. Se essas ações fazem falta no celular, ofereça um botão para elas fora da tabela.

## Acessibilidade

- Busca e filtros têm nome escrito, mesmo escondido com `sh-visually-hidden`.
- Cada caixa de marcar tem `aria-label` com o nome do registro.
- A contagem de marcadas fica na `sh-datatable__bulk-label`. Com `role="status"`, ela é anunciada quando muda.
- Os botões de densidade têm 44 por 44, `aria-label` e `aria-pressed`.
- Empilhada, a tabela precisa dos papéis escritos no HTML, como no exemplo.

## Regras

- **Sempre:**[Caixa de marcar](checkbox.md) nas linhas desta peça. É ela que pinta a linha marcada.
- **Sempre:** a quantidade marcada à vista antes de uma ação em várias linhas, e confirmação em [Janela](modal.md) antes de excluir ou cancelar.
- **Sempre:** páginas quando a lista é grande.
- **Nunca:**`<select>` nativo nos filtros.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-table-font-size` | Tamanho do texto da tabela | `var(--sh-font-size-dense)` dentro desta peça |

| Atributo ou evento | Onde | Para quê |
|---|---|---|
| `data-sh-select` e `data-sh-option` | Filtros | Montam a seleção |
| `change` | No campo escondido do filtro | Avisa que a escolha mudou. É aqui que se filtra |
| `data-sh-search-clear` | Botão de limpar | Apaga a busca e dispara `input` |
| `sh:search:clear` | Na `sh-search` | Antes de apagar. Pode ser cancelado |
| `sh:select:change` | No `sh-select` | Antes de trocar o valor. Pode ser cancelado |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-datatable` `sh-datatable__bulk` `sh-datatable__bulk-actions` `sh-datatable__bulk-label` `sh-datatable__count` `sh-datatable__density` `sh-datatable__density-btn` `sh-datatable__filters` `sh-datatable__footer` `sh-datatable__search` `sh-datatable__toolbar`
