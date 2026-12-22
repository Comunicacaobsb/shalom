# Escolha única (sh-radio)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Escolhe uma só opção entre poucas, todas à vista, como o jeito de chegar ao retiro.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/radio.html`.

## Exemplo para copiar

```html
<fieldset class="sh-fieldset">
  <legend class="sh-fieldset__legend">Como você vai para o retiro?</legend>
  <div class="sh-fieldset__body sh-fieldset__body--options">
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="transporte" value="onibus" checked>
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">No ônibus da missão</span>
      <span class="sh-radio__hint">Sai da sede na sexta, às 18h.</span>
    </label>
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="transporte" value="carro">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">De carro próprio</span>
    </label>
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="transporte" value="carona">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">De carona</span>
      <span class="sh-radio__hint">A equipe de acolhida entra em contato.</span>
    </label>
  </div>
</fieldset>
```

## Quando usar

### Use quando

- São de duas a cinco opções e só uma vale.
- Todas precisam ficar à vista para comparar.

### Prefira outra peça quando

- São mais de cinco: [Seleção](select.md).
- É escolher uma pessoa entre muitas: [Lista](list.md) numa [Folha](sheet.md), com um toque no nome.
- Cada opção tem descrição longa ou preço: [Opção em cartão](option-card.md).
- Valem várias: [Caixa de marcar](checkbox.md).
- É um liga e desliga que vale na hora: [Chave](switch.md).
- É trocar a visão do mesmo conteúdo: [Alternador](segmented.md).

## Anatomia

Cada opção é um `<label>`. O grupo é formado pelo mesmo `name` e leva a pergunta num `<legend>`, com o [Grupo de campos](fieldset.md).

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-radio` | Sim | O `<label>` de uma opção |
| `sh-radio__input` | Sim | O `<input type="radio">`. Fica recortado, mas recebe foco e vai no formulário |
| `sh-radio__box` | Sim | A bolinha desenhada. Vem logo depois do input |
| `sh-radio__label` | Sim | O nome da opção |
| `sh-radio__hint` | Não | Uma frase de ajuda, embaixo do nome |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Bolinha de 20, linha com pelo menos 44 de altura | Quase sempre, uma embaixo da outra |
| `sh-radio--sm` | Bolinha de 16 e texto menor. A linha continua com 44 | Lista densa no painel |
| `sh-radio--inline` | Fica lado a lado | Poucas opções de uma palavra |
| `sh-radio--card` | Ganha contorno e respiro. Escolhida, muda o fundo e o contorno | Poucas opções com uma frase cada, sem preço |

## Estados

```html
<fieldset class="sh-fieldset" data-state="error" aria-describedby="erro-almoco">
  <legend class="sh-fieldset__legend">Você vai almoçar no domingo?</legend>
  <div class="sh-fieldset__body sh-fieldset__body--options">
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="e2" value="sim" required aria-invalid="true">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">Sim</span>
    </label>
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="e2" value="nao" aria-invalid="true">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">Não</span>
    </label>
  </div>
  <p class="sh-field__error" id="erro-almoco" aria-live="polite"><i data-sh-icon="alerta" data-sh-icon-size="16"></i><span>Escolha sim ou não.</span></p>
</fieldset>
```

| Estado | Como ligar | O que acontece |
|---|---|---|
| Escolhida | `checked` | Fica cheia, com o ponto no meio |
| Desligada | `disabled` | Perde a cor, e as setas pulam |
| Erro | `aria-invalid="true"` nos inputs, ou `data-state="error"` no `sh-fieldset` ou no `sh-field` | Contorno mais grosso, na cor de perigo. O texto do erro é você quem escreve |

## Teclado

| Tecla | O que faz |
|---|---|
| Tab | Entra no grupo, na opção escolhida. Sai no Tab seguinte |
| Setas | Vão para a opção ao lado e já escolhem |
| Espaço | Escolhe a opção em foco, se nada estava escolhido |

É o comportamento do navegador. A peça não usa JavaScript.

## No celular

- A linha inteira é o alvo, com pelo menos 44 de altura.
- As opções em linha quebram quando não cabem.
- Texto longo quebra ao lado da bolinha.

## Sim ou não

Pergunta que pede resposta é [Escolha única](radio.md) com Sim e Não, nenhuma marcada. A [Caixa de marcar](checkbox.md) é só para concordar ou autorizar, e desmarcada quer dizer não.

| Na tela | Peça |
|---|---|
| Você vai almoçar no domingo? | Escolha única, com Sim e Não |
| Autorizo o uso da minha imagem | Caixa de marcar |

## Acessibilidade

- É um campo nativo: o leitor de tela anuncia o nome, o estado e a posição no grupo.
- A pergunta do grupo vem do `<legend>`.
- A escolha aparece pela forma, com o ponto, além da cor.
- No erro do grupo, ligue o texto ao `<fieldset>` com `aria-describedby` e ponha `aria-invalid="true"` em cada input. O script não liga sozinho.
- No tema base, claro e escuro, o contorno da bolinha tem pelo menos 3,6 para 1 contra o fundo.

## Regras

- **Sempre:** o mesmo `name` em todas as opções do grupo, e um `value` em cada uma.
- **Sempre:**`<fieldset>` com `<legend>` dizendo a pergunta.
- **Nunca:** uma opção sozinha. Para concordar ou autorizar, use [Caixa de marcar](checkbox.md).
- **Nunca:** escolher de antemão quando a resposta é pessoal ou custa dinheiro.
- **Sempre:** pergunta de sim ou não com as duas opções e nenhuma marcada.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-choice-size` | Tamanho da bolinha | `1.25rem` |
| `--sh-choice-gap` | Vão entre a bolinha e o texto | `var(--sh-space-3)` |
| `--sh-choice-font-size` | Tamanho do texto | `var(--sh-font-size-md)` |

| Atributo, no input | O que faz |
|---|---|
| `name` | Une o grupo |
| `value` | O que o formulário envia |
| `checked` | Começa escolhida |
| `required` | O navegador pede uma escolha antes de enviar. Basta em um do grupo |
| `disabled` | Desliga |

Para reagir à escolha, ouça o evento `change`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-radio` `sh-radio--card` `sh-radio--inline` `sh-radio--sm` `sh-radio__box` `sh-radio__hint` `sh-radio__input` `sh-radio__label`
