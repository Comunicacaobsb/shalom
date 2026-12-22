# Data e hora (sh-date)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Escolhe um dia e uma hora num formulário. O script desenha o mês, escreve os horários e desliga o que não vale: dia que passou, hora que passou e término antes do começo.

Família: Formulário. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/date.html`.

## Exemplo para copiar

```html
<div class="sh-stack">
  <div class="sh-field sh-field--required">
    <label class="sh-field__label" for="dia">Dia</label>
    <div class="sh-date" data-sh-date data-sh-min="hoje" data-sh-placeholder="Escolha o dia">
      <input type="hidden" id="dia" name="dia" value="" required aria-describedby="dia-erro">
    </div>
    <p class="sh-field__error" id="dia-erro" aria-live="polite"></p>
  </div>
  <div class="sh-grid sh-grid--auto" style="--sh-grid-min: 11rem">
    <div class="sh-field sh-field--required">
      <label class="sh-field__label" for="comeca">Começa às</label>
      <div class="sh-select" data-sh-select data-sh-hours="07:00 22:00" data-sh-day="#dia" data-sh-placeholder="Escolha a hora">
        <input type="hidden" id="comeca" name="comeca" value="" required aria-describedby="comeca-erro">
      </div>
      <p class="sh-field__error" id="comeca-erro" aria-live="polite"></p>
    </div>
    <div class="sh-field sh-field--required">
      <label class="sh-field__label" for="termina">Termina às</label>
      <div class="sh-select" data-sh-select data-sh-hours="07:00 22:00" data-sh-day="#dia" data-sh-min="#comeca" data-sh-placeholder="Escolha a hora">
        <input type="hidden" id="termina" name="termina" value="" required aria-describedby="termina-erro">
      </div>
      <p class="sh-field__error" id="termina-erro" aria-live="polite"></p>
    </div>
  </div>
</div>
```

## Quando usar

### Use quando

- Um formulário pede um dia, uma hora ou um período: reunião, reserva, evento, aviso marcado.

### Prefira outra peça quando

- A pessoa precisa ver em que dias há horário: [Calendário](calendar.md).
- São poucos dias prontos, como sexta, sábado e domingo: [Escolha única](radio.md).
- É a data de nascimento: campo de texto, como em Variantes.

### Nunca

- `<input type="date">` ou `<input type="time">`: cada navegador desenha o seu.
- Uma Seleção com os próximos dias escritos à mão.

## Anatomia

Você escreve o bloco e o campo escondido. O script monta o botão, o mês e os horários. A hora é uma [Seleção](select.md) com `data-sh-hours`.

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-date` | Sim | O bloco do dia, com o atributo `data-sh-date` |
| `<input type="hidden">` | Sim | Guarda e envia o valor. Leva `id`, `name` e `required`, se for obrigatório |
| `sh-date__head` | Não, o script cria | O mês e as duas setas |
| `sh-date__title` | Não, o script cria | O nome do mês e o ano |
| `sh-date__move` | Não, o script cria | Vai para o mês anterior ou o próximo |
| `sh-date__grid` | Não, o script cria | A grade de dias |
| `sh-date__day` | Não, o script cria | Um dia |

## Variantes

### Período

A saída só aceita da chegada em diante. Se a chegada mudar para depois, a saída é limpa.

```html
<div class="sh-grid sh-grid--auto" style="--sh-grid-min: 11rem">
  <div class="sh-field">
    <label class="sh-field__label" for="ida">Chegada</label>
    <div class="sh-date" data-sh-date data-sh-min="amanha" data-sh-placeholder="Escolha a chegada">
      <input type="hidden" id="ida" name="ida" value="">
    </div>
  </div>
  <div class="sh-field">
    <label class="sh-field__label" for="volta">Saída</label>
    <div class="sh-date" data-sh-date data-sh-min="#ida" data-sh-placeholder="Escolha a saída">
      <input type="hidden" id="volta" name="volta" value="">
    </div>
  </div>
</div>
```

### Data que a pessoa sabe de cor

Nascimento se digita: ninguém volta trinta anos num calendário. As barras entram sozinhas.

```html
<div class="sh-field">
  <label class="sh-field__label" for="nascimento">Data de nascimento</label>
  <input class="sh-input" id="nascimento" name="nascimento" type="text" inputmode="numeric" autocomplete="bday" data-sh-format="data" aria-describedby="nascimento-dica">
  <p class="sh-field__hint" id="nascimento-dica">Dia, mês e ano, como 05/03/1990.</p>
</div>
```

`ShalomDSForm.date('05/03/1990')` devolve `1990-03-05`. Se a data não existe, devolve texto vazio: é assim que se confere.

## Estados

O dia de hoje tem letra forte e um ponto embaixo. O escolhido tem fundo cheio. O que não vale fica apagado e não responde.

## Teclado

| Tecla | O que faz |
|---|---|
| Enter, Espaço ou seta para baixo | Abre o mês no dia escolhido, ou em hoje |
| Setas | Andam um dia ou uma semana, e atravessam o mês |
| Home e End | Domingo e sábado da mesma semana |
| Page Up e Page Down | Mês anterior e próximo. Com Shift, o ano |
| Enter ou Espaço, no dia | Escolhe e fecha |
| Esc | Fecha sem mudar e volta ao campo |

Na hora, digitar `19:30`, `19h30` ou só `19` filtra a lista.

## No celular

- O mês abre preso ao campo e cabe inteiro em 320 de largura.
- Cada dia tem 44 de altura.
- Sem espaço embaixo, abre para cima.

## Acessibilidade

- Ligue o nome com `<label for>` no `id` do campo escondido, e a dica e o erro com `aria-describedby`. O script leva tudo para o botão.
- Cada dia é lido por extenso, como "terça, 12 de janeiro". A troca de mês é anunciada.
- Ao fechar, o foco volta ao campo.
- No resumo de erros, `<a href="#dia">` leva o foco ao botão do dia, mesmo com o campo escondido.

## Regras

- **Sempre:**`data-sh-min="hoje"` quando o passado não vale, e `data-sh-day` na hora que anda com o dia.
- **Sempre:**`data-sh-min` com o `id` do começo no campo do término.
- **Sempre:** conferir de novo no servidor.
- **Nunca:** desenhar o mês ou escrever os horários à mão: o script faz.
- **Nunca:** campo de texto para um dia próximo. Digitar data é só para a que se sabe de cor.
- **O valor** do dia é `2027-01-12` e o da hora é `19:30`. É assim que eles se comparam e seguem no envio. Para mostrar, `ShalomDSForm.text(form)` devolve “Terça, 12 de janeiro” e “19h30”.
- **Já resolvido:** a página que ficou aberta. Dentro de `<form data-sh-form>`, o dia e a hora são conferidos de novo no envio, e o que passou é recusado com a frase no campo.

## Referência

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-date` | `sh-date` | Manda o script montar o dia |
| `data-sh-min` e `data-sh-max` | `sh-date` | Primeiro e último dia que valem: `hoje`, `amanha`, uma data como `2027-01-31` ou o `#id` de outro dia |
| `data-sh-hours` | `sh-select` | A primeira e a última hora: `07:00 22:00` |
| `data-sh-step` | `sh-select` | De quantos em quantos minutos. Padrão: 30 |
| `data-sh-day` | `sh-select` de hora | `#id` do dia. Se ele é hoje, a hora que passou não vale. Passaram todas, hoje já não se escolhe |
| `data-sh-min` | `sh-select` de hora | Só vale depois desta hora: `#id` de outra, ou `12:00` |
| `data-sh-placeholder` | Os dois | Texto enquanto nada foi escolhido |
| `data-sh-format="data"` | `sh-input` | Põe as barras enquanto a pessoa digita |

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-date-width` | Largura do mês aberto | `20rem` |

Os eventos são os da [Seleção](select.md): `input` e `change` no campo escondido, e `sh:select:open`, `sh:select:change` e `sh:select:close` no bloco. O valor posto por código e o `reset` do formulário também são acompanhados.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-date` `sh-date__day` `sh-date__grid` `sh-date__head` `sh-date__move` `sh-date__title`
