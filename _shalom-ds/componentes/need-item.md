# Necessidade da Providência (sh-need-item)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra o que a missão precisa agora, quanto falta e como oferecer.

Família: Eventos e vendas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/need-item.html`.

## Exemplo para copiar

```html
<ul class="sh-stack" style="--sh-stack-gap: var(--sh-space-2); list-style: none; margin: 0; padding: 0">
  <li class="sh-need-item" data-state="aberto">
    <div class="sh-need-item__body">
      <p class="sh-need-item__name">Fraldas tamanho P</p>
      <p class="sh-need-item__meta">Faltam 6 pacotes · Casa de acolhida</p>
    </div>
    <div class="sh-need-item__action">
      <span class="sh-badge sh-badge--warning sh-badge--sm">Em aberto</span>
      <a class="sh-btn sh-btn--sm" href="https://wa.me/5561999990001" target="_blank" rel="noopener">
        <i data-sh-icon="mensagem" class="sh-btn__icon"></i>
        <span class="sh-btn__label">Oferecer fraldas<span class="sh-visually-hidden"> (abre em nova aba)</span></span>
      </a>
    </div>
  </li>
  <li class="sh-need-item" data-state="aberto">
    <div class="sh-need-item__body">
      <p class="sh-need-item__name">Cobertores para o retiro</p>
      <p class="sh-need-item__meta">Faltam 4 · Entregar na secretaria até sexta</p>
    </div>
    <div class="sh-need-item__action">
      <span class="sh-badge sh-badge--warning sh-badge--sm">Em aberto</span>
      <a class="sh-btn sh-btn--sm" href="https://wa.me/5561999990001" target="_blank" rel="noopener">
        <i data-sh-icon="mensagem" class="sh-btn__icon"></i>
        <span class="sh-btn__label">Oferecer cobertores<span class="sh-visually-hidden"> (abre em nova aba)</span></span>
      </a>
    </div>
  </li>
  <li class="sh-need-item" data-state="atendido">
    <div class="sh-need-item__body">
      <p class="sh-need-item__name">Leite em pó</p>
      <p class="sh-need-item__meta">10 latas entregues · Casa de acolhida</p>
    </div>
    <div class="sh-need-item__action">
      <span class="sh-badge sh-badge--success sh-badge--sm"><span class="sh-badge__dot" aria-hidden="true"></span>Atendida</span>
    </div>
  </li>
</ul>
```

## Quando usar

### Use quando

- A Providência lista o que a missão precisa agora e quanto falta.
- Cada pedido tem um jeito direto de oferecer, como uma conversa no WhatsApp.

### Prefira outra peça quando

- São linhas de outro assunto, com foto ou várias ações: [Lista](list.md).
- É acompanhar quanto de uma meta já foi arrecadado: [Progresso](progress.md).
- É um item com preço, para comprar: [Item do cardápio](dish.md).
- Não há nenhum pedido no momento: [Estado vazio](empty.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-need-item` | Sim | A linha do pedido, um `<li>` dentro de uma `<ul>` |
| `sh-need-item__body` | Sim | Junta o nome e o detalhe |
| `sh-need-item__name` | Sim | O que se precisa |
| `sh-need-item__meta` | Não | Quanto falta e onde entregar |
| `sh-need-item__action` | Sim | A situação e o jeito de oferecer |
| `sh-badge` | Sim | [Selo](badge.md) com a situação em palavra |
| `sh-btn` | Se o pedido está em aberto | [Botão](btn.md) em forma de link para oferecer |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Em aberto | `data-state="aberto"` no `sh-need-item` | Linha normal, com o selo e o botão |
| Atendida | `data-state="atendido"` | Fundo rebaixado e textos suaves. Troque o selo e tire o botão |

## Cartão de habilidades

O `sh-skill-card` completa a Providência pelo outro lado: mostra o que uma pessoa sabe fazer e como falar com ela. Use um por pessoa, só com quem autorizou aparecer.

```html
<div class="sh-grid sh-grid--auto" style="--sh-grid-min: 15rem">
  <article class="sh-skill-card">
    <h3 class="sh-skill-card__name">Marina Duarte</h3>
    <ul class="sh-skill-card__skills">
      <li><span class="sh-badge sh-badge--brand sh-badge--sm">Costura</span></li>
      <li><span class="sh-badge sh-badge--brand sh-badge--sm">Culinária</span></li>
      <li><span class="sh-badge sh-badge--brand sh-badge--sm">Reforço escolar</span></li>
    </ul>
    <div class="sh-skill-card__footer">
      <a class="sh-btn sh-btn--sm" href="https://wa.me/5561999990011" target="_blank" rel="noopener">
        <i data-sh-icon="mensagem" class="sh-btn__icon"></i>
        <span class="sh-btn__label">Falar com Marina<span class="sh-visually-hidden"> (abre em nova aba)</span></span>
      </a>
    </div>
  </article>
  <article class="sh-skill-card">
    <h3 class="sh-skill-card__name">Tiago Rezende</h3>
    <ul class="sh-skill-card__skills">
      <li><span class="sh-badge sh-badge--brand sh-badge--sm">Elétrica</span></li>
      <li><span class="sh-badge sh-badge--brand sh-badge--sm">Marcenaria</span></li>
    </ul>
    <div class="sh-skill-card__footer">
      <a class="sh-btn sh-btn--sm" href="https://wa.me/5561999990011" target="_blank" rel="noopener">
        <i data-sh-icon="mensagem" class="sh-btn__icon"></i>
        <span class="sh-btn__label">Falar com Tiago<span class="sh-visually-hidden"> (abre em nova aba)</span></span>
      </a>
    </div>
  </article>
</div>
```

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-skill-card` | Sim | O cartão, um `<article>` |
| `sh-skill-card__name` | Sim | O nome da pessoa, num título |
| `sh-skill-card__skills` | Sim | Uma `<ul>` de [selos](badge.md) |
| `sh-skill-card__footer` | Não | O contato, no pé do cartão |

## No celular

Quando falta largura, o selo e o botão descem para baixo do nome. Os cartões de habilidades da grade ficam um embaixo do outro.

## Acessibilidade

- Os pedidos ficam numa `<ul>`, e o leitor de tela diz quantos são.
- A situação vai escrita no selo. O `data-state` só muda a aparência.
- O texto do botão diz o que se oferece, para os botões não soarem iguais.
- O link que abre em nova aba avisa em texto escondido, com `sh-visually-hidden`.

## Regras

- **Sempre:** diga no detalhe quanto falta, com número e unidade.
- **Sempre:** marque como atendida e tire o botão assim que o pedido for suprido.
- **Nunca:**`sh-btn--primary` em cada linha da lista.
- **Nunca:** nome ou endereço de família atendida no pedido.
- **Nunca:** a cor de marca do WhatsApp no botão.

## Referência

| Atributo | Onde vai | Para que serve |
|---|---|---|
| `data-state="aberto"` | `sh-need-item` | Marca o pedido em aberto |
| `data-state="atendido"` | `sh-need-item` | Marca o pedido já suprido |

As duas peças não têm ajustes próprios, script nem eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-need-item` `sh-need-item__action` `sh-need-item__body` `sh-need-item__meta` `sh-need-item__name` `sh-skill-card` `sh-skill-card__footer` `sh-skill-card__name` `sh-skill-card__skills`
