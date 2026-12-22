# Quantidade (sh-quantity)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Escolhe quantos: vagas, pessoas, itens do pedido. A pessoa toca em mais e menos ou digita o número direto.

Família: Formulário. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/quantity.html`.

## Exemplo para copiar

```html
<div class="sh-field">
  <label class="sh-field__label" for="qtd-pao">Pão de queijo</label>
  <div class="sh-quantity" data-sh-quantity>
    <button type="button" class="sh-quantity__minus" aria-label="Diminuir quantidade de pão de queijo">
      <i data-sh-icon="menos"></i>
    </button>
    <input class="sh-quantity__value" type="number" id="qtd-pao" name="pao_de_queijo"
           inputmode="numeric" min="0" max="12" step="1" value="2"
           aria-label="Quantidade de pão de queijo" aria-describedby="qtd-pao-dica">
    <button type="button" class="sh-quantity__plus" aria-label="Aumentar quantidade de pão de queijo">
      <i data-sh-icon="mais"></i>
    </button>
    <span class="sh-quantity__status sh-visually-hidden" role="status" aria-live="polite"></span>
  </div>
  <p class="sh-field__hint" id="qtd-pao-dica">Lanchonete do retiro. No máximo 12 por pedido.</p>
</div>
```

## Quando usar

### Use quando

- A resposta é uma contagem pequena: quantos lanches, quantas vagas, quantas pessoas.
- A pessoa costuma ajustar de um em um, mas pode querer digitar.

### Prefira outra peça quando

- O número é um dado, como telefone, idade ou valor em reais: [Entrada de texto](input.md).
- São poucas opções fixas, como 1, 2 ou 3 parcelas: [Escolha única](radio.md).
- A lista de valores é longa e fechada: [Seleção](select.md).
- É a escolha de vagas de uma inscrição, com preço e taxa: [Ingresso](ticket.md), que já traz esta peça dentro.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-quantity` | Sim | A moldura, em forma de pílula. Leva `data-sh-quantity` |
| `sh-quantity__minus` | Sim | Botão de tirar um, com `aria-label` que diz o item |
| `sh-quantity__value` | Sim | O `<input type="number">`, que guarda o valor e vai no envio do formulário |
| `sh-quantity__plus` | Sim | Botão de somar um, com `aria-label` que diz o item |
| `sh-quantity__status` | Sim | Região escondida que anuncia o novo valor ao leitor de tela. Vai com `sh-visually-hidden` |
| `sh-field__label` | Se não houver um título visível para o item | O nome do que se conta |
| `sh-field__hint` | Se houver limite ou preço | Diz o limite antes de a pessoa bater nele |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem variante | Botões de 36, moldura de 44 | O padrão |
| `sh-quantity--sm` | Botões de 32, campo de 32, moldura de 40 | Linha densa, como um item de resumo. O campo fica abaixo de 44 de toque: marque a peça com `data-a11y-isento` |
| `sh-quantity--block` | Ocupa a largura, botões nas pontas e campo no meio | Coluna estreita ou celular, quando a contagem é a pergunta principal |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parada | `data-state="idle"`, posto pelo script | Valor no mínimo. O menos fica desligado |
| Com itens | `data-state="active"`, posto pelo script | Valor acima do mínimo. A moldura ganha a cor de seleção |
| No limite | Automático, quando o valor chega ao `max` | O mais fica desligado |
| Desligada | `disabled` no `<input>` | A moldura perde a cor. O script desliga os dois botões. Ponha `disabled` neles também para valer antes de o script carregar |
| Com erro | `data-state="error"` no `sh-field`, mais `aria-invalid="true"` no `<input>` | Moldura mais grossa na cor de perigo, com o texto de `sh-field__error` |

Digitar um número fora do intervalo não é corrigido na hora. O próximo toque em mais ou menos traz o valor de volta para dentro. No envio, confira o intervalo no servidor e mostre o erro.

## Celular

O tamanho não muda. O campo abre o teclado numérico por causa de `inputmode="numeric"`. Em coluna estreita, `sh-quantity--block` separa os botões e evita toque errado.

## Acessibilidade

- Os botões desenham 36 e respondem em 44 por 44.
- O valor é um campo de número do navegador: dá para digitar e usar as setas do teclado.
- Depois de cada mudança, o script escreve em `sh-quantity__status` o rótulo do campo e o valor, e o leitor de tela anuncia mesmo com o foco no botão.
- Cada botão precisa de `aria-label` com o nome do item. Com vários itens na tela, “Aumentar” sozinho não diz nada.
- Sem o script, os botões não fazem nada e o campo continua aceitando o número digitado.

## Regras

- **Sempre:** um `<input type="number">` de verdade, com `min` e `max`.
- **Sempre:** o nome do item no `aria-label` do campo e dos dois botões.
- **Sempre:**`type="button"` nos botões, para o toque não enviar o formulário.
- **Nunca:** texto parado no lugar do campo, porque a pessoa perde a opção de digitar.
- **Nunca:** contar com o limite do campo como única conferência. O servidor confere de novo.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-quantity-btn` | Lado dos botões | `2.25rem`, ou `2rem` na compacta |
| `--sh-quantity-field` | Largura do campo | `2.75rem`, ou `2.25rem` na compacta |
| `--sh-quantity-field-size` | Altura de toque do campo | `var(--sh-touch-target)`, ou `2rem` na compacta |
| `--sh-quantity-bg` | Fundo da moldura. Os estados trocam o valor | `var(--sh-surface-sunken)` |
| `--sh-quantity-border` | Cor da borda da moldura. Só o erro a mostra | `transparent` |

| Atributo, evento ou método | Onde | O que faz |
|---|---|---|
| `data-sh-quantity` | Na moldura | Marca a peça. O script a reconhece por ele e pela classe `sh-quantity` |
| `min`, `max`, `step` | No `<input>` | Limites e passo dos botões. Sem `step`, anda de um em um |
| `sh:quantity:change` | Na moldura, sobe na página | Sai antes de o botão mudar o valor, com `detail.value` e `detail.previous`. `preventDefault()` mantém o valor anterior. Depois disso o campo dispara `input` e `change`. Digitar não emite este evento |
| `ShalomDSForm.refresh(raiz)` | No script da página | Acerta botões e estado depois de um valor mudado por código. Peça inserida depois da carga é acertada sozinha |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-quantity` `sh-quantity--block` `sh-quantity--sm` `sh-quantity__minus` `sh-quantity__plus` `sh-quantity__status` `sh-quantity__value`
