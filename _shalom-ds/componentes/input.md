# Entrada de texto (sh-input)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

É onde a pessoa digita, em uma linha ou em várias. Com o tipo certo, o celular já abre o teclado que combina com a resposta.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/input.html`.

## Exemplo para copiar

```html
<div class="sh-stack">
  <div class="sh-field">
    <label class="sh-field__label" for="email">E-mail</label>
    <input class="sh-input" id="email" name="email" type="email" autocomplete="email">
  </div>
  <div class="sh-field">
    <label class="sh-field__label" for="pedido">Pedido de oração</label>
    <textarea class="sh-input" id="pedido" name="pedido" aria-describedby="pedido-dica"></textarea>
    <p class="sh-field__hint" id="pedido-dica">Só a equipe de intercessão vai ler.</p>
  </div>
</div>
```

## Quando usar

### Use quando

- A resposta é livre: nome, e-mail, telefone, valor, recado.
- O valor tem uma unidade fixa, como R$ ou kg.

### Prefira outra peça quando

- A resposta sai de uma lista: [Seleção](select.md) ou [Escolha única](radio.md).
- É uma quantidade pequena: [Quantidade](quantity.md).
- É um dia ou uma hora: [Data e hora](date.md). Só a data de nascimento se digita, com `data-sh-format="data"`.
- É para procurar numa lista: [Busca](search.md).
- O texto precisa de negrito, lista ou link: [Editor de texto](editor.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-input` | Sim | O próprio `<input>` ou `<textarea>`, dentro de um [Campo](field.md) |
| `sh-input-group` | Se houver unidade | A caixa que cola a unidade no controle |
| `sh-input-group__affix` | Se for a unidade | A unidade, antes ou depois do controle |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | 44 de altura | O padrão |
| `sh-input--sm` | 39 de altura e texto menor. No toque, 44 de altura e texto de 16 | Filtro de tabela |
| `sh-input--lg` | 52 de altura e texto maior | Um campo sozinho e em destaque |
| `sh-input--numeric` | Números com a mesma largura | CPF, valor, código |
| `<textarea class="sh-input">` | Várias linhas. A pessoa pode puxar para aumentar | Recado, observação, pedido |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Com o ponteiro | Automático | O contorno escurece |
| Em foco | Automático | Contorno na cor da marca e anel de foco |
| Só leitura | `readonly` | Fundo mais escuro. Recebe foco e deixa copiar o texto |
| Desligado | `disabled` | Perde a cor, não recebe foco e não é enviado |
| Erro | `aria-invalid="true"`, ou `data-state="error"` no [Campo](field.md) | Contorno na cor de perigo, mais grosso. A unidade ao lado não muda |
| Certo | `data-state="success"` no Campo | Contorno na cor de sucesso |

## No celular

O tipo certo abre o teclado certo e deixa o aparelho preencher sozinho.

| Resposta | Atributos |
|---|---|
| Nome | `type="text" autocomplete="name"` |
| E-mail | `type="email" autocomplete="email"` |
| Telefone | `type="tel" autocomplete="tel"`. Se o telefone é de outra pessoa, `autocomplete="off"` |
| CPF | `type="text" inputmode="numeric"` |
| CEP | `type="text" inputmode="numeric" autocomplete="postal-code"` |
| Valor em dinheiro | `type="text" inputmode="decimal"` |

Deixe `type="number"` para o que se soma, como número de pessoas. Em CPF e telefone ele apaga o zero do começo.

## Acessibilidade

- Todo controle precisa de um `<label for>`. O [Campo](field.md) já traz o lugar dele.
- A altura padrão é de 44. Na pequena ela cai para 39 com ponteiro fino. No toque, volta a 44, com texto de 16.
- A unidade que o nome do campo já diz leva `aria-hidden="true"`. Escreva a unidade no nome, como “em reais”.
- O erro precisa de texto, ligado por `aria-describedby`.

## Regras

- **Sempre:** classe `sh-input` no próprio `<input>` ou `<textarea>`.
- **Sempre:**`autocomplete` nos dados da própria pessoa.
- **Nunca:** texto de exemplo no lugar do nome do campo.
- **Nunca:**`sh-input` num `<select>` ou num campo de data do navegador. Use [Seleção](select.md) e [Calendário](calendar.md).

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-input-size` | Altura de uma linha | `var(--sh-touch-target)` |
| `--sh-input-rows` | Altura mínima do `<textarea>` | `6.5rem` |
| `--sh-input-padding-inline` | Respiro dos lados | `var(--sh-space-3)` |
| `--sh-input-font-size` | Tamanho do texto | `var(--sh-font-size-md)` |
| `--sh-input-bg` | Fundo | `var(--sh-surface-field)` |
| `--sh-input-border` | Cor do contorno | `var(--sh-border-control)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-input` `sh-input--lg` `sh-input--numeric` `sh-input--sm` `sh-input-group` `sh-input-group__affix`
