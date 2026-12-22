# Ingresso (sh-ticket)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra um lote de inscrição com nome, prazo, preço, taxa e vagas, e deixa escolher quantas. A taxa aparece antes de a pessoa escolher como pagar.

Família: Eventos e vendas. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/ticket.html`.

## Exemplo para copiar

```html
<article class="sh-ticket">
  <div class="sh-ticket__main">
    <p class="sh-ticket__name">Retiro de Carnaval, participante</p>
    <p class="sh-ticket__deadline">Inscrições até 20 de janeiro</p>
    <p class="sh-ticket__note">Alojamento, refeições e material do retiro.</p>
  </div>
  <div class="sh-ticket__side">
    <p class="sh-ticket__price">R$&nbsp;380,00</p>
    <p class="sh-ticket__fee">+ R$&nbsp;13,10 na taxa do cartão</p>
    <p class="sh-ticket__stock"><span class="sh-badge sh-badge--sm sh-badge--success">48 vagas</span></p>
    <div class="sh-ticket__quantity">
      <div class="sh-quantity" data-sh-quantity>
        <button type="button" class="sh-quantity__minus" aria-label="Diminuir quantidade de Retiro de Carnaval, participante"><i data-sh-icon="menos"></i></button>
        <input class="sh-quantity__value" type="number" inputmode="numeric" min="0" max="6" step="1" value="0" aria-label="Quantidade de Retiro de Carnaval, participante">
        <button type="button" class="sh-quantity__plus" aria-label="Aumentar quantidade de Retiro de Carnaval, participante"><i data-sh-icon="mais"></i></button>
        <span class="sh-quantity__status sh-visually-hidden" role="status" aria-live="polite"></span>
      </div>
    </div>
  </div>
</article>
```

## Quando usar

### Use quando

- A pessoa escolhe quantas vagas quer em um lote de inscrição com preço, taxa e prazo.
- Há vários lotes de inscrição para comparar, um embaixo do outro.

### Prefira outra peça quando

- O pedido já foi escolhido e falta mostrar o total: [Resumo do pedido](summary.md).
- A escolha é uma só entre opções, sem quantidade: [Opção em cartão](option-card.md).
- É um item da lanchonete: [Item do cardápio](dish.md).
- É o comprovante de quem já se inscreveu: [Credencial](credential.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-ticket` | Sim | O cartão do lote de inscrição, em um `<article>` |
| `sh-ticket__main` | Sim | Nome, prazo e o que está incluído |
| `sh-ticket__name` | Sim | O nome do lote de inscrição |
| `sh-ticket__deadline` | Não | Até quando vale |
| `sh-ticket__note` | Não | O que o preço inclui |
| `sh-ticket__side` | Sim | Preço, taxa, vagas e ação |
| `sh-ticket__price` | Sim | O preço, ou “Gratuita” |
| `sh-ticket__fee` | Se há preço | A taxa do cartão, ou “Sem taxa no PIX” |
| `sh-ticket__stock` | Não | Vagas, num selo `sh-badge` |
| `sh-ticket__quantity` | Se dá para escolher | Recebe o `sh-quantity` inteiro |
| `sh-ticket__unavailable` | Se esgotou ou encerrou | Ocupa o lugar da quantidade, com ícone e motivo |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Cartão claro | Lote de inscrição aberto |
| `sh-ticket--limited` | Campo na cor de atenção, sem contorno | Poucas vagas. O número continua escrito no selo |
| `sh-ticket--free` | Preço e taxa em verde | Vaga sem custo |
| `sh-ticket--sold-out` | Fundo rebaixado, texto igual | Acabaram as vagas |
| `sh-ticket--closed` | Fundo rebaixado, texto igual | O prazo passou, sobrando vaga ou não |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| No pedido | `data-state="active"` no `sh-ticket` | O fundo passa para o de item escolhido |
| Limite da quantidade | `min` e `max` no campo | O menos ou o mais fica desligado |
| Esgotado ou encerrado | Classe da variante e `sh-ticket__unavailable` no lugar da quantidade | O motivo fica escrito |

Quem marca o ingresso como escolhido é o seu sistema. O `sh-quantity` avisa a mudança:

```js
document.addEventListener('change', function (e) {
  if (!e.target.matches('.sh-ticket .sh-quantity__value')) return;
  var ingresso = e.target.closest('.sh-ticket');
  ingresso.setAttribute('data-state', Number(e.target.value) > 0 ? 'active' : 'idle');
});
```

## No celular

Quando não cabem lado a lado, o preço e a ação descem para baixo do texto.

## Acessibilidade

- Cada botão e o campo levam o nome do ingresso no `aria-label`. Sem isso, a lista tem vários “Aumentar quantidade” iguais.
- O `sh-quantity__status` anuncia a nova quantidade.
- Esgotado e encerrado são ditos em palavra, com ícone, e não só pela cor.
- Nome, prazo e preço continuam com a cor normal no lote de inscrição esgotado.

## Regras

- **Sempre:** a taxa à vista antes de a pessoa escolher como pagar.
- **Sempre:** o número de vagas ou o motivo por escrito.
- **Nunca:** apagar em cinza o lote de inscrição esgotado.
- **Nunca:**`sh-ticket__quantity` junto de `sh-ticket__unavailable`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-ticket-padding` | Respiro interno | `var(--sh-space-5)` |
| `--sh-ticket-bg` | Fundo, sempre por token | `var(--sh-surface-default)` |

| Atributo ou evento | Onde | O que faz |
|---|---|---|
| `data-state="active"` | `sh-ticket` | Marca o que já está no pedido |
| `data-sh-quantity` | `sh-quantity` | Liga o mais e o menos |
| `sh:quantity:change` | `sh-quantity` | Sai antes de o número mudar, com o valor novo e o anterior. Pode ser cancelado |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-ticket` `sh-ticket--closed` `sh-ticket--free` `sh-ticket--limited` `sh-ticket--sold-out` `sh-ticket__deadline` `sh-ticket__fee` `sh-ticket__main` `sh-ticket__name` `sh-ticket__note` `sh-ticket__price` `sh-ticket__quantity` `sh-ticket__side` `sh-ticket__stock` `sh-ticket__unavailable`
