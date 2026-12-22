# Forma de pagamento (sh-payment-option)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Deixa a pessoa escolher como pagar, como PIX ou cartão, vendo a taxa antes de escolher.

Família: Eventos e vendas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/payment-option.html`.

## Exemplo para copiar

```html
<fieldset class="sh-fieldset">
  <legend class="sh-fieldset__legend">Forma de pagamento</legend>
  <div class="sh-fieldset__body">
    <div class="sh-option-list">
      <label class="sh-option-card sh-payment-option">
        <input class="sh-option-card__input" type="radio" name="pagamento" value="pix" checked>
        <span class="sh-option-card__indicator"></span>
        <i data-sh-icon="qr" class="sh-payment-option__icon"></i>
        <span class="sh-option-card__body">
          <span class="sh-option-card__title">PIX</span>
          <span class="sh-option-card__text">O código aparece na próxima tela.</span>
        </span>
        <span class="sh-payment-option__fee sh-payment-option__fee--free">Sem taxa</span>
      </label>
      <label class="sh-option-card sh-payment-option">
        <input class="sh-option-card__input" type="radio" name="pagamento" value="cartao">
        <span class="sh-option-card__indicator"></span>
        <i data-sh-icon="comprovante" class="sh-payment-option__icon"></i>
        <span class="sh-option-card__body">
          <span class="sh-option-card__title">Cartão em até 3 vezes</span>
          <span class="sh-option-card__text">A taxa entra no total antes de você pagar.</span>
        </span>
        <span class="sh-payment-option__fee">+ R$&nbsp;8,60</span>
      </label>
    </div>
  </div>
</fieldset>
```

## Quando usar

### Use quando

- A pessoa escolhe como pagar uma inscrição ou um pedido, e a taxa muda entre as opções.
- São poucas formas, todas à vista.

### Prefira outra peça quando

- A opção não é uma forma de pagamento: [Opção em cartão](option-card.md).
- São respostas curtas, sem explicação nem preço: [Escolha única](radio.md).
- A pessoa já escolheu PIX e vai pagar: [PIX](pix.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-payment-option` | Sim | Marca o cartão como forma de pagamento. Vai no mesmo `<label>` de `sh-option-card` |
| `sh-option-card` | Sim | O cartão que se escolhe |
| `sh-option-card__input` | Sim | O rádio de verdade, com o mesmo `name` no grupo |
| `sh-option-card__indicator` | Sim | A bolinha que mostra a escolha. Vem logo depois do rádio |
| `sh-payment-option__icon` | Não | Reforça o nome |
| `sh-option-card__body` | Sim | Junta nome e explicação |
| `sh-option-card__title` | Sim | O nome da forma de pagamento |
| `sh-option-card__text` | Não | O que acontece ao escolher, ou por que está indisponível |
| `sh-payment-option__fee` | Sim | A taxa, à vista antes da escolha |
| `sh-option-list` | Se há mais de uma opção | Empilha os cartões com o mesmo espaço |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-payment-option__fee` | Valor na cor do texto | Há taxa. Escreva o sinal de mais e o valor |
| `sh-payment-option__fee--free` | Valor na cor de sucesso | Não há taxa. Escreva “Sem taxa” |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Escolhida | `checked` no rádio, ou um toque | O cartão ganha o fundo de selecionado e um contorno |
| Indisponível | `disabled` no rádio | Nome, explicação e taxa perdem a cor. O cartão não responde |
| Foco | Teclado | Contorno de foco no cartão, como na [Opção em cartão](option-card.md) |

## No celular

Os cartões ficam um embaixo do outro. A taxa desce para a linha de baixo, à direita, quando não cabe ao lado do nome.

## Acessibilidade

- O rádio é de verdade: as setas trocam a opção e Tab entra e sai do grupo.
- Dê nome ao grupo com `<fieldset>` e `<legend>`.
- O cartão inteiro é a área de toque, porque é um `<label>`.
- A taxa fica dentro do `<label>` e é lida junto com o nome.
- O ícone é decorativo.

## Regras

- **Sempre:**`sh-option-card` e `sh-payment-option` no mesmo `<label>`.
- **Sempre:** a taxa escrita em cada opção, também quando é zero.
- **Sempre:** na opção indisponível, diga o motivo em `sh-option-card__text`.
- **Nunca:** botão que só parece rádio. Use o `<input type="radio">`.

## Referência

Os ajustes são os da Opção em cartão.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-option-card-padding` | Respiro do cartão | `var(--sh-space-4)` |
| `--sh-option-card-bg` | Fundo do cartão | `var(--sh-surface-default)` |
| `--sh-option-list-gap` | Espaço entre os cartões | `var(--sh-space-3)` |

| Atributo ou evento | Onde | Para quê |
|---|---|---|
| `checked` | Rádio | Opção escolhida de início |
| `disabled` | Rádio | Opção indisponível |
| `change` | Rádio | Evento do navegador. Use para somar a taxa ao total |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-payment-option` `sh-payment-option__fee` `sh-payment-option__fee--free` `sh-payment-option__icon`
