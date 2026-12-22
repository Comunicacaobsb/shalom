# Opção em cartão (sh-option-card)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Escolhe entre opções que precisam de explicação, como o tipo de inscrição de um retiro, com título, descrição e preço no mesmo cartão.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/option-card.html`.

## Exemplo para copiar

```html
<fieldset class="sh-fieldset">
  <legend class="sh-fieldset__legend">Escolha a sua inscrição</legend>
  <div class="sh-fieldset__body">
    <div class="sh-option-list">
      <label class="sh-option-card">
        <input class="sh-option-card__input" type="radio" name="inscricao" value="participante" checked>
        <span class="sh-option-card__indicator"></span>
        <span class="sh-option-card__body">
          <span class="sh-option-card__title">Participante</span>
          <span class="sh-option-card__text">Hospedagem, refeições e camiseta do retiro.</span>
          <span class="sh-option-card__meta"><span class="sh-badge sh-badge--sm sh-badge--success">Aberto</span><span>Até 30 de abril</span></span>
        </span>
        <span class="sh-option-card__price">R$ 180,00</span>
      </label>
      <label class="sh-option-card">
        <input class="sh-option-card__input" type="radio" name="inscricao" value="externo">
        <span class="sh-option-card__indicator"></span>
        <span class="sh-option-card__body">
          <span class="sh-option-card__title">Sem hospedagem</span>
          <span class="sh-option-card__text">Refeições e camiseta. Você dorme em casa.</span>
        </span>
        <span class="sh-option-card__price">R$ 120,00</span>
      </label>
      <label class="sh-option-card">
        <input class="sh-option-card__input" type="radio" name="inscricao" value="solidaria">
        <span class="sh-option-card__indicator"></span>
        <span class="sh-option-card__body">
          <span class="sh-option-card__title">Vaga solidária</span>
          <span class="sh-option-card__text">Paga com doações. A equipe conversa com você depois.</span>
          <span class="sh-option-card__meta"><span class="sh-badge sh-badge--sm sh-badge--brand">Poucas vagas</span></span>
        </span>
        <span class="sh-option-card__price">R$ 0,00</span>
      </label>
    </div>
  </div>
</fieldset>
```

## Quando usar

### Use quando

- Cada opção precisa de título e explicação, às vezes preço e selo.
- São poucas opções e a pessoa compara antes de escolher: tipo de inscrição, turno, item extra.

### Prefira outra peça quando

- O nome basta: [Escolha única](radio.md) ou [Caixa de marcar](checkbox.md).
- São muitas opções curtas: [Seleção](select.md).
- É escolher entre PIX e cartão com a taxa à vista: [Forma de pagamento](payment-option.md).
- É só mostrar o ingresso à venda, sem escolher no formulário: [Ingresso](ticket.md).
- O cartão leva a outra página: [Cartão](card.md).

## Anatomia

O cartão é um `<label>`. O `type` do input decide o desenho: `radio` é redondo e vale uma, `checkbox` é quadrado e vale várias.

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-option-card` | Sim | O `<label>` da opção |
| `sh-option-card__input` | Sim | O campo nativo. Fica recortado, mas recebe foco e vai no formulário |
| `sh-option-card__indicator` | Sim | A marca desenhada. Vem logo depois do input |
| `sh-option-card__body` | Sim | A coluna de texto |
| `sh-option-card__title` | Sim | O nome da opção |
| `sh-option-card__text` | Não | Uma ou duas frases |
| `sh-option-card__meta` | Não | Selo e prazo, numa linha |
| `sh-option-card__price` | Se a opção tiver preço | O valor, à direita |
| `sh-option-list` | Se houver mais de um cartão | Empilha os cartões com o mesmo vão |

## Variantes

| Classe ou tipo | O que muda | Quando usar |
|---|---|---|
| `type="radio"` | Marca redonda | Só uma opção vale |
| `type="checkbox"` | Marca quadrada | Extras que somam |
| `sh-option-card--compact` | Menos respiro | Opções de uma linha |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Escolhida | `checked` | Fundo de seleção, contorno e marca cheia |
| Desligada | `disabled` no input | Perde a cor e não responde. Diga o motivo no texto |
| Erro | `data-state="error"` no `sh-fieldset` ou no `sh-field` | Os cartões ganham contorno na cor de perigo. O texto do erro é você quem escreve |

## Teclado

| Tecla | Com `radio` | Com `checkbox` |
|---|---|---|
| Tab | Entra no grupo, na opção escolhida | Passa por cada cartão |
| Setas | Trocam a escolha | Não fazem nada |
| Espaço | Escolhe a opção em foco | Marca ou desmarca |

## No celular

- O cartão inteiro é o alvo.
- Sem largura para o preço ao lado, ele desce para a linha de baixo, à direita.
- Os cartões ficam sempre um embaixo do outro.

## Acessibilidade

- É um campo nativo: o leitor de tela lê título, texto, selo e preço como nome da opção. Escreva pouco.
- Dê nome ao grupo com `<fieldset>` e `<legend>`.
- A escolha aparece pela marca e pelo contorno, além do fundo.
- O foco do teclado desenha um anel no cartão inteiro.
- No erro, ligue o texto ao input com `aria-describedby`.

## Regras

- **Sempre:** o mesmo `name` nas opções de uma escolha, com um `value` em cada.
- **Sempre:** o preço à vista antes de escolher, quando houver.
- **Nunca:** botão, link ou outro campo dentro do cartão: o cartão inteiro já é o controle.
- **Nunca:** título, parágrafo ou `<div>` dentro do `<label>`: use `<span>` com as classes da peça.
- **Nunca:** marcar de antemão um item extra pago.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-option-card-padding` | Respiro interno | `var(--sh-space-4)` |
| `--sh-option-card-body-min` | Largura do texto antes de o preço descer | `12rem` |
| `--sh-option-list-gap` | Vão entre os cartões | `var(--sh-space-3)` |

| Atributo, no input | O que faz |
|---|---|
| `name` e `value` | O que o formulário envia |
| `checked` | Começa escolhida |
| `required` | O navegador pede a escolha antes de enviar |
| `disabled` | Desliga o cartão |

Não precisa de JavaScript. Para recalcular o total, ouça o evento `change`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-option-card` `sh-option-card--compact` `sh-option-card__body` `sh-option-card__indicator` `sh-option-card__input` `sh-option-card__meta` `sh-option-card__price` `sh-option-card__text` `sh-option-card__title` `sh-option-list`
