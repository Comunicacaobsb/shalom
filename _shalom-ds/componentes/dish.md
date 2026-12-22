# Item do cardápio (sh-dish)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra um item da lanchonete: o que é, quanto custa e se ainda tem.

Família: Eventos e vendas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/dish.html`.

## Exemplo para copiar

```html
<div class="sh-stack" style="--sh-stack-gap: var(--sh-space-3); max-inline-size: 30rem">
  <article class="sh-dish">
    <div class="sh-dish__media sh-dish__media--empty" aria-hidden="true">PQ</div>
    <div class="sh-dish__body">
      <p class="sh-dish__category">Salgados</p>
      <h3 class="sh-dish__name">Pão de queijo</h3>
      <p class="sh-dish__desc">Porção com seis, assada na hora.</p>
      <div class="sh-dish__footer">
        <span class="sh-dish__price">R$ 8,00</span>
        <span class="sh-badge sh-badge--success sh-badge--sm"><span class="sh-badge__dot" aria-hidden="true"></span>Disponível</span>
      </div>
    </div>
  </article>
  <article class="sh-dish" data-state="indisponivel">
    <div class="sh-dish__media sh-dish__media--empty" aria-hidden="true">CC</div>
    <div class="sh-dish__body">
      <p class="sh-dish__category">Bebidas</p>
      <h3 class="sh-dish__name">Caldo de cana</h3>
      <p class="sh-dish__desc">Copo de 300 ml, com limão.</p>
      <div class="sh-dish__footer">
        <span class="sh-dish__price">R$ 6,00</span>
        <span class="sh-badge sh-badge--danger sh-badge--sm">Esgotado hoje</span>
      </div>
    </div>
  </article>
</div>
```

## Quando usar

### Use quando

- A lanchonete mostra o que tem para pedir: nome, preço e se ainda há.
- O cardápio do retiro ou da vigília precisa avisar o que esgotou.

### Prefira outra peça quando

- É uma inscrição com vagas e taxa: [Ingresso](ticket.md).
- O cartão inteiro leva a outra página, como um livro da livraria: [Cartão](card.md).
- São linhas simples, sem preço: [Lista](list.md).
- É o total do que já foi escolhido: [Resumo do pedido](summary.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-dish` | Sim | O cartão do item, um `<article>` |
| `sh-dish__media` | Não | O quadro da foto, com um `<img alt="">` dentro |
| `sh-dish__media--empty` | Se houver o quadro e não houver foto | Vai junto de `sh-dish__media`. Mostra as iniciais, com `aria-hidden="true"` |
| `sh-dish__body` | Sim | Junta os textos ao lado da foto |
| `sh-dish__category` | Não | A seção do cardápio: Salgados, Bebidas |
| `sh-dish__name` | Sim | O nome, num título do nível certo da página |
| `sh-dish__desc` | Não | Uma frase sobre o item |
| `sh-dish__footer` | Sim | O pé do cartão, com o preço e a situação |
| `sh-dish__price` | Sim | O preço, escrito como `R$ 8,00` |
| `sh-badge` | Se não der para pedir | [Selo](badge.md) que diz em palavra se há ou não |

Com foto, o quadro fica assim:

```html
<div class="sh-dish__media">
  <img src="/img/pao-de-queijo.webp" alt="">
</div>
```

## Variantes

| Classe | Como é | Quando usar |
|---|---|---|
| Sem classe extra | Quadro da foto de 4,75rem | O cardápio principal |
| `sh-dish--compact` | Menos respiro e quadro de 3,5rem | Seção com muitos itens ou lista curta dentro de outra tela |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Disponível | Sem atributo | Cartão normal |
| Indisponível | `data-state="indisponivel"` no `sh-dish`, mais o selo com o motivo | O fundo fica rebaixado, os textos ficam suaves e a foto esmaece. As iniciais não esmaecem |

## Com quantidade

Quando o pedido é feito na própria tela, a [Quantidade](quantity.md) entra no pé do cartão, ao lado do preço. Ela precisa de `shalom-ds-form.js`. O total fica na [Barra do pedido](cart-bar.md).

```html
<article class="sh-dish">
    <div class="sh-dish__media sh-dish__media--empty" aria-hidden="true">EC</div>
    <div class="sh-dish__body">
      <h3 class="sh-dish__name">Empada de frango</h3>
      <p class="sh-dish__desc">Lanchonete do retiro, sai quentinha às 16h.</p>
      <div class="sh-dish__footer">
        <span class="sh-dish__price">R$ 7,00</span>
        <div class="sh-quantity" data-sh-quantity>
          <button type="button" class="sh-quantity__minus" aria-label="Diminuir quantidade de empada de frango"><i data-sh-icon="menos"></i></button>
          <input class="sh-quantity__value" type="number" inputmode="numeric" min="0" max="10" step="1" value="0" aria-label="Quantidade de empada de frango">
          <button type="button" class="sh-quantity__plus" aria-label="Aumentar quantidade de empada de frango"><i data-sh-icon="mais"></i></button>
          <span class="sh-quantity__status sh-visually-hidden" role="status" aria-live="polite"></span>
        </div>
      </div>
    </div>
  </article>
```

## No celular

O cartão continua em linha: foto à esquerda, textos à direita. Nome e descrição longos quebram, e o pé passa para duas linhas quando falta largura. O preço nunca quebra.

## Acessibilidade

- A situação do item vai escrita no selo. O `data-state` só muda a aparência e o leitor de tela não o anuncia.
- O cartão não é clicável. Se houver ação, ela é um botão ou um campo dentro do pé, com nome próprio.
- A foto leva `alt=""`, porque o nome já está escrito ao lado. As iniciais levam `aria-hidden="true"`.
- O nome é um título: escolha o nível que segue o título da seção do cardápio.
- Em cada botão de quantidade, o `aria-label` diz o nome do item.

## Regras

- **Sempre:** escreva no selo o motivo quando o item não pode ser pedido, como “Esgotado hoje”.
- **Sempre:** preço com centavos, no formato `R$ 8,00`.
- **Sempre:** no item indisponível, tire a quantidade e o botão de pedir.
- **Nunca:** um link em volta do cartão inteiro.
- **Nunca:** só a cor ou o `data-state` para dizer que acabou.
- **Nunca:** foto e iniciais no mesmo quadro.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-dish-padding` | Respiro interno | `var(--sh-space-3)`; no compacto, `var(--sh-space-2)` |
| `--sh-dish-media-size` | Lado do quadro da foto | `4.75rem`; no compacto, `3.5rem` |

| Atributo | Onde vai | Para que serve |
|---|---|---|
| `data-state="indisponivel"` | `sh-dish` | Marca o item que não pode ser pedido agora |

A peça não tem script nem eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-dish` `sh-dish--compact` `sh-dish__body` `sh-dish__category` `sh-dish__desc` `sh-dish__footer` `sh-dish__media` `sh-dish__media--empty` `sh-dish__name` `sh-dish__price`
