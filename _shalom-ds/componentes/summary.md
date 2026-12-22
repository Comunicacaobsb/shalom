# Resumo do pedido (sh-summary)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra os itens e o total de uma compra ou inscrição. A pessoa pode recolher os itens, e o total continua à vista.

Família: Eventos e vendas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/summary.html`.

## Exemplo para copiar

```html
<details class="sh-summary" open>
  <summary class="sh-summary__head">
    <span class="sh-summary__head-label">Resumo do pedido</span>
    <span class="sh-summary__total">
      <span class="sh-summary__total-label">Total</span>
      <span class="sh-summary__total-value">R$&nbsp;324,00</span>
    </span>
    <i data-sh-icon="descer" class="sh-summary__caret"></i>
  </summary>
  <div class="sh-summary__body">
    <div class="sh-summary__row">
      <p class="sh-summary__row-label">2 inscrições no retiro de jovens</p>
      <p class="sh-summary__row-value">R$&nbsp;360,00</p>
    </div>
    <div class="sh-summary__row sh-summary__row--discount">
      <p class="sh-summary__row-label">Desconto da célula</p>
      <p class="sh-summary__row-value">− R$&nbsp;36,00</p>
    </div>
    <p class="sh-summary__installments">Ou 3 vezes de R$&nbsp;108,00 no cartão</p>
  </div>
</details>
```

## Quando usar

### Use quando

- A pessoa está comprando ou se inscrevendo e precisa ver os itens e o total.
- No celular, os itens podem ficar recolhidos e o total continua na tela.

### Prefira outra peça quando

- É escolher qual inscrição comprar: [Ingresso](ticket.md).
- São dados de um evento, sem soma: [Ficha de dados](definition.md).
- São muitas linhas com várias colunas: [Tabela](table.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-summary` | Sim | O bloco. É um `<details>` |
| `sh-summary__head` | Sim | O `<summary>`, que se toca para abrir e fechar |
| `sh-summary__head-label` | Sim | O nome do bloco |
| `sh-summary__total` | Sim | O total, dentro do cabeçalho para continuar à vista |
| `sh-summary__total-label` | Sim | A palavra que diz o que é o número |
| `sh-summary__total-value` | Sim | O valor final |
| `sh-summary__caret` | Sim | A seta. É o sinal de que o bloco abre |
| `sh-summary__body` | Sim | A área que recolhe |
| `sh-summary__row` | Sim | Uma linha da conta |
| `sh-summary__row-label` | Sim | O item |
| `sh-summary__row-value` | Sim | O valor do item |
| `sh-summary__installments` | Não | A opção de parcelar, no fim |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-summary__row--discount` | O valor fica na cor de sucesso | Desconto. Escreva a palavra e o sinal de menos |
| `sh-summary--sticky` | O bloco gruda no topo enquanto a página rola | Coluna ao lado do formulário, em tela larga |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Aberto | `open` no `<details>` | Mostra os itens e a seta vira para cima |
| Fechado | Sem `open` | Os itens recolhem e o total continua |
| Ponteiro em cima | Automático, só com mouse | O cabeçalho ganha um fundo |
| Foco | Teclado | Contorno de foco no cabeçalho |

## No celular

O nome e o total quebram em duas linhas quando não cabem lado a lado. Para começar recolhido, tire o `open`.

## Acessibilidade

- O `<summary>` já é um botão para o teclado e o leitor de tela. Enter e Espaço abrem e fecham.
- Não escreva `role`, `tabindex` nem `aria-expanded`.
- O ícone é decorativo: `shalom-ds-icons.js` o esconde do leitor de tela.
- O desconto é dito pela palavra e pelo sinal de menos, além da cor.

## Regras

- **Sempre:** o total dentro do `sh-summary__head`.
- **Sempre:** o mesmo total do começo ao fim da compra. Taxa que muda o valor entra como linha antes de a pessoa pagar.
- **Nunca:** botão ou link dentro do `<summary>`. O toque ali abre e fecha.
- **Nunca:** valor negativo só na cor. Escreva o sinal.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-summary-sticky-offset` | Distância do topo em `sh-summary--sticky` | `var(--sh-space-4)` |

| Atributo ou evento | Onde | Para quê |
|---|---|---|
| `open` | `<details>` | Começa aberto |
| `toggle` | `<details>` | Evento do navegador, dispara ao abrir ou fechar |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-summary` `sh-summary--sticky` `sh-summary__body` `sh-summary__caret` `sh-summary__head` `sh-summary__head-label` `sh-summary__installments` `sh-summary__row` `sh-summary__row--discount` `sh-summary__row-label` `sh-summary__row-value` `sh-summary__total` `sh-summary__total-label` `sh-summary__total-value`
