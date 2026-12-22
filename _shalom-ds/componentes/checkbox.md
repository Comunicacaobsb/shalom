# Caixa de marcar (sh-checkbox)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Marca uma ou várias opções, como os serviços em que a pessoa pode ajudar, ou registra um sim, como o aceite do regulamento.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/checkbox.html`.

## Exemplo para copiar

```html
<fieldset class="sh-fieldset">
  <legend class="sh-fieldset__legend">Em que você pode servir na vigília?</legend>
  <p class="sh-fieldset__hint">Marque quantas quiser.</p>
  <div class="sh-fieldset__body sh-fieldset__body--options">
    <label class="sh-checkbox">
      <input class="sh-checkbox__input" type="checkbox" name="servico" value="acolhida" checked>
      <span class="sh-checkbox__box"></span>
      <span class="sh-checkbox__label">Acolhida na porta</span>
    </label>
    <label class="sh-checkbox">
      <input class="sh-checkbox__input" type="checkbox" name="servico" value="musica">
      <span class="sh-checkbox__box"></span>
      <span class="sh-checkbox__label">Música</span>
      <span class="sh-checkbox__hint">Ensaio às 19h, antes de começar.</span>
    </label>
    <label class="sh-checkbox">
      <input class="sh-checkbox__input" type="checkbox" name="servico" value="lanche">
      <span class="sh-checkbox__box"></span>
      <span class="sh-checkbox__label">Lanche da madrugada</span>
    </label>
  </div>
</fieldset>
```

## Quando usar

### Use quando

- A pessoa pode marcar várias opções, ou nenhuma.
- É para concordar ou autorizar: aceitar o regulamento, liberar o uso de imagem. Desmarcada quer dizer não.
- A escolha só vale depois de salvar ou enviar.

### Prefira outra peça quando

- Só uma opção vale, ou a pergunta é de sim ou não: [Escolha única](radio.md).
- Liga ou desliga algo que vale na hora: [Chave](switch.md).
- Cada opção tem descrição e preço: [Opção em cartão](option-card.md).
- É um filtro que liga com um toque: [Filtro em pílula](chip.md).

## Anatomia

O bloco é o próprio `<label>`: tocar em qualquer ponto dele marca a caixa.

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-checkbox` | Sim | O `<label>` que envolve tudo |
| `sh-checkbox__input` | Sim | O `<input type="checkbox">`. Fica recortado, mas recebe foco e vai no formulário |
| `sh-checkbox__box` | Sim | A caixa desenhada. Vem logo depois do input |
| `sh-checkbox__label` | Sim | O texto da opção |
| `sh-checkbox__hint` | Não | Uma frase de ajuda, embaixo do texto |

Várias caixas sobre a mesma pergunta vão num [Grupo de campos](fieldset.md), com `<legend>`.

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Caixa de 20, linha com pelo menos 44 de altura | Quase sempre |
| `sh-checkbox--sm` | Caixa de 16 e texto menor. A linha continua com 44 | Lista densa no painel |
| `sh-checkbox--inline` | Fica lado a lado com as outras | Poucas opções de uma palavra |
| `sh-checkbox--card` | Ganha contorno e respiro. Marcada, muda o fundo e o contorno | Uma opção que merece destaque |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Marcada | `checked` | A caixa enche e mostra o sinal |
| Em parte | Por código: `input.indeterminate = true` | Mostra um traço. Serve para o "marcar todos" |
| Desligada | `disabled` | Perde a cor e não responde |
| Erro | `aria-invalid="true"` no input, ou `data-state="error"` no `sh-field` ou no `sh-fieldset` | Contorno mais grosso, na cor de perigo. O texto do erro é você quem escreve |

"Em parte" não existe como atributo no HTML. Com o formulário enviado, vale só `checked`.

## No celular

- A linha inteira é o alvo, com pelo menos 44 de altura.
- As opções em linha quebram para a linha de baixo quando não cabem.
- Texto longo quebra ao lado da caixa, que fica alinhada à primeira linha.

## Sim ou não

Pergunta que pede resposta é [Escolha única](radio.md) com Sim e Não, nenhuma marcada. A [Caixa de marcar](checkbox.md) é só para concordar ou autorizar, e desmarcada quer dizer não.

| Na tela | Peça |
|---|---|
| Você vai almoçar no domingo? | Escolha única, com Sim e Não |
| Autorizo o uso da minha imagem | Caixa de marcar |

## Acessibilidade

- É um campo nativo: Tab chega, Espaço marca e o leitor de tela anuncia o estado.
- O nome e a dica estão dentro do `<label>` e são lidos juntos.
- Dê nome ao grupo com `<fieldset>` e `<legend>`.
- No erro, ligue o texto ao input com `aria-describedby`.
- No tema base, claro e escuro, o contorno da caixa tem pelo menos 3,6 para 1 contra o fundo.

## Regras

- **Sempre:** o texto diz o que acontece ao marcar.
- **Sempre:** input, caixa e texto nesta ordem, um logo depois do outro.
- **Nunca:** marcar consentimento de antemão.
- **Nunca:** caixa de marcar numa pergunta que pede sim ou não: use [Escolha única](radio.md).
- **Nunca:** caixa redonda. Círculo é da escolha única.
- **Combine:** o grupo que só vale com uma resposta fica dentro de `data-sh-when="para=celulas"` e leva `data-sh-one` no `sh-fieldset`. Escondido, não é cobrado. À vista, pede pelo menos uma.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-choice-size` | Lado da caixa | `1.25rem` |
| `--sh-choice-gap` | Vão entre a caixa e o texto | `var(--sh-space-3)` |
| `--sh-choice-font-size` | Tamanho do texto | `var(--sh-font-size-md)` |

| Atributo, no input | O que faz |
|---|---|
| `name` e `value` | O que o formulário envia quando está marcada |
| `checked` | Começa marcada |
| `required` | O navegador pede a marca antes de enviar |
| `disabled` | Desliga |

Não precisa de JavaScript. Para reagir, ouça o evento `change`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-checkbox` `sh-checkbox--card` `sh-checkbox--inline` `sh-checkbox--sm` `sh-checkbox__box` `sh-checkbox__hint` `sh-checkbox__input` `sh-checkbox__label`
