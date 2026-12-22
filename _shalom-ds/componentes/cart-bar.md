# Barra do pedido (sh-cart-bar)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Acompanha a escolha dos itens: mostra o total no pé da tela e leva ao próximo passo.

Família: Eventos e vendas. Script: `/ds/v3/js/shalom-ds-integrations.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/cart-bar.html`.

## Exemplo para copiar

```html
<aside class="sh-cart-bar" data-sh-cart-bar data-state="open" aria-label="Resumo do pedido">
  <span class="sh-cart-bar__count">3 itens</span>
  <span class="sh-cart-bar__total" aria-live="polite">R$ 22,00</span>
  <a class="sh-btn sh-btn--primary sh-cart-bar__action" href="/lanchonete/pedido"><span class="sh-btn__label">Ver pedido</span></a>
</aside>
```

## Quando usar

### Use quando

- A pessoa escolhe itens numa lista comprida, na lanchonete ou na livraria, e precisa ver o total sem rolar até o fim.
- Há um único próximo passo para o pedido: ver ou concluir.

### Prefira outra peça quando

- Os itens e os valores precisam aparecer um a um: [Resumo do pedido](summary.md).
- São os botões que fecham um formulário: [Ações do formulário](form-actions.md).
- É só confirmar que um item entrou no pedido: [Aviso passageiro](toast.md).
- É uma ação solta, sem total: [Botão flutuante](fab.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-cart-bar` | Sim | A barra, um `<aside>` com `data-sh-cart-bar` e `aria-label` |
| `sh-cart-bar__count` | Não | Quantos itens há. Numa linha só, com reticências se faltar espaço |
| `sh-cart-bar__total` | Sim | O valor do pedido, com `aria-live="polite"` |
| `sh-cart-bar__action` | Sim | O próximo passo, num [Botão](btn.md) com texto. Link se leva a outra página, `<button type="button">` se abre algo na tela |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Aberta | `data-state="open"` | Aparece no pé da janela, ou em cima da navegação de baixo (`sh-nav--bottom`), e a página ganha espaço no fim para nada ficar coberto |
| Saindo | `data-state="closing"`, posto pelo script | Desce e some |
| Fechada | `data-state="closed"` junto de `hidden` | Não aparece nem ocupa espaço |
| Sem itens ao abrir a página | Escreva `hidden` e `data-state="closed"` | A barra só surge quando o script a abrir |

## Na página

A barra vai no fim do conteúdo principal, depois dos itens. Ela não soma o pedido: o seu script calcula, escreve os textos e abre ou fecha. No exemplo, ela começa escondida.

```html
<main class="sh-page sh-page--public sh-page--narrow" id="conteudo">
  <h1 class="sh-heading-2">Lanchonete do retiro</h1>
  <article class="sh-dish">
    <div class="sh-dish__body">
      <h2 class="sh-dish__name">Pão de queijo</h2>
      <div class="sh-dish__footer"><span class="sh-dish__price">R$ 8,00</span></div>
    </div>
  </article>
  <aside class="sh-cart-bar" data-sh-cart-bar data-state="closed" aria-label="Resumo do pedido" hidden>
    <span class="sh-cart-bar__count"></span>
    <span class="sh-cart-bar__total" aria-live="polite"></span>
    <a class="sh-btn sh-btn--primary sh-cart-bar__action" href="/lanchonete/pedido"><span class="sh-btn__label">Ver pedido</span></a>
  </aside>
</main>
```

Chame a função abaixo quando a escolha mudar, passando o número de itens e o total.

```js
var barra = document.querySelector('[data-sh-cart-bar]');

function mostrarPedido(itens, total) {
  barra.querySelector('.sh-cart-bar__count').textContent = itens === 1 ? '1 item' : itens + ' itens';
  barra.querySelector('.sh-cart-bar__total').textContent =
    total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  if (itens === 0) window.ShalomDSIntegrations.closeCartBar(barra);
  else if (barra.hidden) window.ShalomDSIntegrations.openCartBar(barra);
}
```

Para escolher quantos de cada item, use a [Quantidade](quantity.md) dentro do [Item do cardápio](dish.md).

## No celular

Até 36rem de largura, a contagem e o total ficam na primeira linha e o botão ocupa a linha de baixo inteira. A barra respeita a área segura do aparelho.

## Acessibilidade

- O `aria-label` dá nome à região, como “Resumo do pedido”.
- O total, com `aria-live="polite"`, é anunciado quando muda. A contagem não é anunciada.
- O botão tem texto que diz a ação. Nunca só um ícone.
- Ao fechar a barra, o foco que estava nela se perde: leve-o para outro lugar, como o item que a pessoa acabou de tirar.
- Com movimento reduzido no aparelho, a barra aparece e some sem deslizar.

## Regras

- **Sempre:** carregue `shalom-ds-integrations.js` no fim da página, depois da barra.
- **Sempre:** mantenha a contagem e o total iguais ao que está escolhido.
- **Sempre:** esconda a barra quando o pedido estiver vazio.
- **Nunca:** duas barras na mesma página.
- **Nunca:** a barra dentro de um bloco com transformação ou contenção: ela deixa de ficar presa à janela.
- **Nunca:** um formulário ou uma lista de itens dentro da barra.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-cart-bar-min-height` | Altura mínima da barra | `4.5rem` |
| `--sh-cart-bar-reserve` | Espaço deixado no fim da página. O script escreve a altura medida | `7rem`; no celular, `8rem` |

| Atributo | Onde vai | Para que serve |
|---|---|---|
| `data-sh-cart-bar` | Na barra | Liga a medida da altura e o abrir e fechar |
| `data-sh-cart-bar-close` | Num botão dentro da barra | Fecha essa barra |
| `data-sh-cart-bar-close-all` | Em qualquer botão | Fecha todas |
| `data-sh-cart-bar-open` | Em qualquer botão | Abre a primeira barra da página |
| `data-sh-cart-bar-action` | No botão da ação | Marca para o seu script. O sistema não faz nada com ele |

| Função | O que faz |
|---|---|
| `ShalomDSIntegrations.openCartBar(barra)` | Mostra a barra |
| `ShalomDSIntegrations.closeCartBar(barra)` | Esconde a barra |
| `ShalomDSIntegrations.refresh()` | Mede a altura de novo |

A barra não dispara eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-cart-bar` `sh-cart-bar__action` `sh-cart-bar__count` `sh-cart-bar__total`
