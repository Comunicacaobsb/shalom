# Calendário em mosaico (sh-mosaic-calendar)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra o que acontece na semana, no mês e no ano, com o nome de cada evento à vista e uma faixa só para o que dura vários dias.

Família: Dados. Script: `/ds/v3/js/shalom-ds-mosaic.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/mosaic-calendar.html`.

## Exemplo para copiar

```html
<section class="sh-mosaic-calendar" data-sh-mosaic-calendar aria-label="Calendário da missão">
<script type="application/json">
{
 "today": "2027-01-13",
 "date": "2027-01-13",
 "count": ["ação", "ações"],
 "types": {
  "apostolico": {"label": "Apostólico", "tone": "cool"},
  "estrategico": {"label": "Estratégico", "tone": "deep"}
 },
 "events": [
  {"title": "Retiro de início de ano", "short": "Retiro", "start": "2027-01-08", "end": "2027-01-10", "place": "Casa de retiros", "type": "estrategico", "highlight": true},
  {"title": "Noite de louvor", "start": "2027-01-13", "time": "20:00", "place": "Santa Maria", "type": "apostolico", "href": "/eventos/noite-de-louvor"}
 ]
}
</script>
</section>
```

## Quando usar

### Use quando

- A pessoa precisa saber o que acontece e em que dia: agenda de eventos, calendário da missão, escala, reserva de sala.
- Há coisas que duram vários dias e precisam aparecer como uma faixa só.
- É o calendário do ano, com o que não se pode perder em cada mês.

### Prefira outra peça quando

- A pessoa vem escolher um horário livre, como numa formação ou num atendimento: [Calendário](calendar.md), que mostra o estado de cada horário.
- É um campo de dia ou de hora num formulário: [Data e hora](date.md).
- São poucas datas em ordem, só para ler: [Lista](list.md).

Em uma frase: o [Calendário](calendar.md) responde "quando tem vaga?" e o Calendário em mosaico responde "o que vai acontecer?".

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-mosaic-calendar` | Sim | O conjunto, com `data-sh-view` e nome em `aria-label` |
| `sh-mosaic-calendar__screen` e `sh-mosaic-calendar__body` | Se escrita à mão | A moldura e o trecho que muda a cada período |
| `sh-mosaic-calendar__toolbar`, `sh-mosaic-calendar__title` e `sh-mosaic-calendar__nav` | Se escrita à mão | O período por extenso, anterior, hoje e próximo |
| `sh-mosaic-calendar__views` | Se houver mais de uma visão | [Alternador](segmented.md) de Semana, Mês e Ano |
| `sh-mosaic-calendar__month`, `sh-mosaic-calendar__weekdays`, `sh-mosaic-calendar__weekday`, `sh-mosaic-calendar__week`, `sh-mosaic-calendar__cell`, `sh-mosaic-calendar__day` e `sh-mosaic-calendar__num` | Na visão de mês | A grade. A casa é a célula, e o botão dela cobre o dia inteiro |
| `sh-mosaic-calendar__event` e `sh-mosaic-calendar__name` | Se escrita à mão | O bloco do evento, sempre com o nome. É link com endereço e botão sem |
| `sh-mosaic-calendar__when` | Não | Hora, período e lugar, em palavra |
| `sh-mosaic-calendar__more` | Se não couber tudo | Quantos ficaram de fora naquele dia ou mês |
| `sh-mosaic-calendar__panel`, `sh-mosaic-calendar__panelheading`, `sh-mosaic-calendar__list` e `sh-mosaic-calendar__empty` | Na visão de mês | O dia escolhido, com os nomes inteiros |
| `sh-mosaic-calendar__bands`, `sh-mosaic-calendar__days`, `sh-mosaic-calendar__dayblock` e `sh-mosaic-calendar__dayhead` | Na visão de semana | As faixas do que dura vários dias e um bloco por dia |
| `sh-mosaic-calendar__year`, `sh-mosaic-calendar__monthcard`, `sh-mosaic-calendar__monthbutton`, `sh-mosaic-calendar__monthname`, `sh-mosaic-calendar__count` e `sh-mosaic-calendar__monthlist` | Na visão de ano | Um cartão por mês, com até três nomes |
| `sh-mosaic-calendar__legend` e `sh-mosaic-calendar__legenditem` | Se houver tipos | Diz em palavra o que cada cor significa |

## Variantes

| Visão | O que aparece | Como ligar |
|---|---|---|
| Semana | O destaque no alto, as faixas e sete dias | `"view": "week"` |
| Mês | O mosaico e o dia escolhido | `"view": "month"`, o padrão |
| Ano | Doze meses, cada um com até três nomes | `"view": "year"` |

Com uma visão só em `views`, o alternador não aparece. O destaque da semana é o primeiro evento com `highlight` que ainda não passou.

| Tom | Valor | Para |
|---|---|---|
| Azul claro | `cool` | O tipo mais comum. É o padrão |
| Mel | `warm` | O que pede atenção, como vaga por preencher |
| Pêssego | `blush` | Um terceiro tipo, como formação |
| Neutro | `quiet` | O que só ocupa o lugar |
| Cheio | `deep` | O que é seu ou o que é estratégico |
| Sem campo | `plain` | Data e feriado |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Hoje | `aria-current="date"` | O número ganha o campo da cor da luz |
| Escolhido | `aria-selected="true"` na célula | A casa muda de fundo e o dia abre ao lado ou embaixo |
| Fora do mês | `aria-disabled="true"` na célula | Sem campo, sem botão e sem evento |
| Já passou | `data-sh-past` no evento | O campo clareia e o nome perde o peso |
| Veio da semana anterior ou segue na próxima | `data-sh-before` e `data-sh-after` | A ponta fica reta |
| Dia sem nada na semana | `data-sh-empty` | No celular, fica sem campo |

## Teclado

| Tecla | Onde | O que faz |
|---|---|---|
| Setas, Home e End | Mês | Anda por dia e semana |
| PageUp e PageDown | Mês | Mês anterior ou seguinte. Com Shift, o ano |
| Enter ou Espaço | Mês | Escolhe o dia e vai para o primeiro evento dele |
| Esc | Dia escolhido | Volta para o dia na grade |
| Tab | Semana e ano | Passa de evento em evento e de mês em mês |

## No celular

Os sete dias continuam lado a lado, com o nome miúdo dentro do dia, numa linha, sem partir palavra, e os nomes inteiros do dia escolhido ficam logo abaixo. A semana vira um dia embaixo do outro, e o ano, um mês embaixo do outro. A peça olha a largura dela, não a da tela: a partir de 40rem as colunas se ajustam ao dia mais cheio, a partir de 52rem a semana abre em sete colunas e a partir de 60rem o dia escolhido vai para o lado.

## Sem o script, em React

O CSS desenha a marcação escrita à mão. Seu código calcula três números para cada faixa do mês e da semana, no atributo `style`: `--sh-mosaic-col` (coluna de 1 a 7), `--sh-mosaic-span` (quantos dias) e `--sh-mosaic-row` (a primeira linha livre, a partir de 1). Cada semana do mês leva `--sh-mosaic-rows`, o total de linhas. Não ponha `data-sh-mosaic-calendar` nesta marcação: com o atributo, o script monta outra por cima.

O mês:

```html
<section class="sh-mosaic-calendar" data-sh-view="month" aria-label="Calendário da missão">
 <div class="sh-mosaic-calendar__screen">
  <div class="sh-mosaic-calendar__toolbar">
   <h2 class="sh-mosaic-calendar__title" id="agenda-titulo" aria-live="polite">Janeiro de 2027</h2>
   <div class="sh-mosaic-calendar__nav">
    <button type="button" class="sh-btn sh-btn--secondary sh-btn--sm sh-btn--icon" aria-label="Mês anterior"><i data-sh-icon="voltar" class="sh-btn__icon"></i></button>
    <button type="button" class="sh-btn sh-btn--secondary sh-btn--sm"><span class="sh-btn__label">Hoje</span></button>
    <button type="button" class="sh-btn sh-btn--secondary sh-btn--sm sh-btn--icon" aria-label="Próximo mês"><i data-sh-icon="avancar" class="sh-btn__icon"></i></button>
   </div>
   <div class="sh-segmented sh-mosaic-calendar__views" role="radiogroup" aria-label="Ver por">
    <label class="sh-segmented__option"><input class="sh-segmented__input" type="radio" name="agenda-visao" value="week"><span class="sh-segmented__label">Semana</span></label>
    <label class="sh-segmented__option"><input class="sh-segmented__input" type="radio" name="agenda-visao" value="month" checked><span class="sh-segmented__label">Mês</span></label>
    <label class="sh-segmented__option"><input class="sh-segmented__input" type="radio" name="agenda-visao" value="year"><span class="sh-segmented__label">Ano</span></label>
   </div>
  </div>
  <div class="sh-mosaic-calendar__body">
   <div class="sh-mosaic-calendar__month" role="grid" aria-labelledby="agenda-titulo">
    <div class="sh-mosaic-calendar__weekdays" role="row">
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="segunda">seg</span>
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="terça">ter</span>
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="quarta">qua</span>
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="quinta">qui</span>
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="sexta">sex</span>
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="sábado">sáb</span>
     <span class="sh-mosaic-calendar__weekday" role="columnheader" aria-label="domingo">dom</span>
    </div>
    <!-- repita uma sh-mosaic-calendar__week para cada semana do mês -->
    <div class="sh-mosaic-calendar__week" role="row" style="--sh-mosaic-rows:2">
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:1" aria-selected="false"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-11" tabindex="-1" aria-label="Segunda, 11 de janeiro. 1 ação: Curso de música."><span class="sh-mosaic-calendar__num">11</span></button></div>
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:2" aria-selected="false"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-12" tabindex="-1" aria-label="Terça, 12 de janeiro. 1 ação: Curso de música."><span class="sh-mosaic-calendar__num">12</span></button></div>
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:3" aria-selected="true"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-13" tabindex="0" aria-current="date" aria-label="Quarta, 13 de janeiro. 2 ações: Curso de música, Noite de louvor."><span class="sh-mosaic-calendar__num">13</span></button></div>
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:4" aria-selected="false"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-14" tabindex="-1" aria-label="Quinta, 14 de janeiro. 1 ação: Curso de música."><span class="sh-mosaic-calendar__num">14</span></button></div>
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:5" aria-selected="false"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-15" tabindex="-1" aria-label="Sexta, 15 de janeiro. 1 ação: Curso de música."><span class="sh-mosaic-calendar__num">15</span></button></div>
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:6" aria-selected="false"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-16" tabindex="-1" aria-label="Sábado, 16 de janeiro. Nada marcado."><span class="sh-mosaic-calendar__num">16</span></button></div>
     <div class="sh-mosaic-calendar__cell" role="gridcell" style="--sh-mosaic-col:7" aria-selected="false"><button type="button" class="sh-mosaic-calendar__day" data-sh-date="2027-01-17" tabindex="-1" aria-label="Domingo, 17 de janeiro. Nada marcado."><span class="sh-mosaic-calendar__num">17</span></button></div>
     <a href="/eventos/curso-de-musica" class="sh-mosaic-calendar__event" data-sh-tone="blush" tabindex="-1" aria-hidden="true" data-a11y-isento="atalho do mouse" style="--sh-mosaic-col:1;--sh-mosaic-span:5;--sh-mosaic-row:1"><span class="sh-mosaic-calendar__name">Curso de música</span></a>
     <a href="/eventos/noite-de-louvor" class="sh-mosaic-calendar__event" data-sh-tone="cool" tabindex="-1" aria-hidden="true" data-a11y-isento="atalho do mouse" style="--sh-mosaic-col:3;--sh-mosaic-span:1;--sh-mosaic-row:2"><span class="sh-mosaic-calendar__name">Noite de louvor</span></a>
    </div>
   </div>
   <div class="sh-mosaic-calendar__panel">
    <h3 class="sh-mosaic-calendar__panelheading" tabindex="-1">Quarta, 13 de janeiro</h3>
    <ul class="sh-mosaic-calendar__list">
     <li><a href="/eventos/noite-de-louvor" class="sh-mosaic-calendar__event" data-sh-tone="cool"><span class="sh-mosaic-calendar__name">Noite de louvor</span><span class="sh-mosaic-calendar__when">20h, Santa Maria</span><span class="sh-visually-hidden">. Apostólico</span></a></li>
     <li><a href="/eventos/curso-de-musica" class="sh-mosaic-calendar__event" data-sh-tone="blush"><span class="sh-mosaic-calendar__name">Curso de música</span><span class="sh-mosaic-calendar__when">11 a 15 de janeiro, Sala 3</span><span class="sh-visually-hidden">. Formativo</span></a></li>
    </ul>
   </div>
  </div>
  <ul class="sh-mosaic-calendar__legend" aria-label="Cores">
   <li class="sh-mosaic-calendar__legenditem" data-sh-tone="cool">Apostólico</li>
   <li class="sh-mosaic-calendar__legenditem" data-sh-tone="blush">Formativo</li>
  </ul>
 </div>
</section>
```

A semana troca o miolo de `sh-mosaic-calendar__body` e usa `data-sh-view="week"`:

```html
<div class="sh-mosaic-calendar__body">
 <a href="/eventos/retiro" class="sh-mosaic-calendar__event" data-sh-tone="deep" data-sh-highlight><span class="sh-mosaic-calendar__name">Retiro de início de ano</span><span class="sh-mosaic-calendar__when">8 a 10 de janeiro, Casa de retiros</span></a>
 <div class="sh-mosaic-calendar__bands">
  <a href="/eventos/curso" class="sh-mosaic-calendar__event" data-sh-tone="blush" style="--sh-mosaic-col:1;--sh-mosaic-span:5;--sh-mosaic-row:1"><span class="sh-mosaic-calendar__name">Curso de música</span><span class="sh-mosaic-calendar__when">11 a 15 de janeiro</span></a>
 </div>
 <ol class="sh-mosaic-calendar__days">
  <li class="sh-mosaic-calendar__dayblock" aria-current="date">
   <h3 class="sh-mosaic-calendar__dayhead"><span class="sh-mosaic-calendar__weekday" aria-hidden="true">qua</span> <span class="sh-mosaic-calendar__num" aria-hidden="true">13</span><span class="sh-visually-hidden">Quarta, 13 de janeiro, hoje</span></h3>
   <ul class="sh-mosaic-calendar__list">
    <li data-sh-multi><a href="/eventos/curso" class="sh-mosaic-calendar__event" data-sh-tone="blush"><span class="sh-mosaic-calendar__name">Curso de música</span></a></li>
    <li><a href="/eventos/louvor" class="sh-mosaic-calendar__event" data-sh-tone="cool"><span class="sh-mosaic-calendar__name">Noite de louvor</span><span class="sh-mosaic-calendar__when">20h</span></a></li>
   </ul>
  </li>
  <li class="sh-mosaic-calendar__dayblock" data-sh-empty>
   <h3 class="sh-mosaic-calendar__dayhead"><span class="sh-mosaic-calendar__weekday" aria-hidden="true">qui</span> <span class="sh-mosaic-calendar__num" aria-hidden="true">14</span><span class="sh-visually-hidden">Quinta, 14 de janeiro</span></h3>
   <p class="sh-visually-hidden">Nada marcado.</p>
  </li>
 </ol>
</div>
```

E o ano, com `data-sh-view="year"`:

```html
<ul class="sh-mosaic-calendar__year">
 <li class="sh-mosaic-calendar__monthcard" aria-current="date">
  <button type="button" class="sh-mosaic-calendar__monthbutton" data-sh-month="2027-01" aria-label="Janeiro 14 ações. Ver o mês"><span class="sh-mosaic-calendar__monthname">Janeiro</span><span class="sh-mosaic-calendar__count">14 ações</span></button>
  <ul class="sh-mosaic-calendar__monthlist">
   <li data-sh-tone="deep"><span class="sh-mosaic-calendar__when">8 a 10</span><span class="sh-mosaic-calendar__name">Retiro de início de ano</span></li>
  </ul>
  <p class="sh-mosaic-calendar__more">Mais 13</p>
 </li>
 <li class="sh-mosaic-calendar__monthcard">
  <button type="button" class="sh-mosaic-calendar__monthbutton" data-sh-month="2027-09" aria-label="Setembro nada marcado. Ver o mês"><span class="sh-mosaic-calendar__monthname">Setembro</span><span class="sh-mosaic-calendar__count"></span></button>
  <p class="sh-mosaic-calendar__empty">Nada marcado</p>
 </li>
</ul>
```

Em React, o estilo vai como objeto: `style={{ '--sh-mosaic-col': 1, '--sh-mosaic-span': 5, '--sh-mosaic-row': 1 }}`. Quem escreve a marcação também cuida do teclado e das setas. Se quiser só entregar a lista, dê um elemento vazio ao `ShalomMosaic.mount` dentro de um `useEffect` e chame `setEvents` quando ela mudar.

## Acessibilidade

- No mês, quem usa teclado ou leitor de tela entra pelo dia: o `aria-label` diz o dia por extenso, quantos eventos há e o nome de cada um. Os blocos da grade vão com `aria-hidden` e `tabindex="-1"`, e os mesmos eventos estão logo depois, na lista do dia, como links ou botões.
- No dedo, os blocos da grade não recebem toque: o alvo é o dia inteiro. O `data-a11y-isento` diz ao verificador que o bloco é só um atalho do mouse.
- Um só dia tem `tabindex="0"`; os outros, `-1`.
- A cor nunca é a única pista: o nome está no bloco, o tipo é lido pelo leitor de tela e a legenda diz o que cada cor é.
- O título do período tem `aria-live="polite"` e é anunciado quando muda.
- Botões, dias, eventos e o cartão do mês mostram o anel de foco. Com menos movimento pedido no aparelho, nada se mexe.

## Regras

- **Sempre:** o nome no bloco. Bolinha ou tira de cor sem nome não serve.
- **Sempre:** no máximo cinco tipos, e a legenda junto.
- **Sempre:**`short` quando o título é longo: é ele que vai no bloco do mês. No celular cabem cerca de sete letras por dia; o resto acaba em reticências e se lê na lista.
- **Nunca:** esta peça para marcar horário livre. Para isso existe o [Calendário](calendar.md).
- **Nunca:** contorno ou faixa lateral para destacar um evento. O destaque é o tom `deep`.

## Referência

| Campo do evento | Obrigatório | O que é |
|---|---|---|
| `title` | Sim | O nome |
| `start` | Sim | Dia em que começa, AAAA-MM-DD |
| `end` | Não | Último dia, só no que dura vários |
| `short` | Não | Nome curto para o bloco do mês |
| `time` e `place` | Não | Hora, como `19:30`, e lugar |
| `type` | Não | Chave de `types`, que dá o rótulo e o tom |
| `tone` | Não | Tom só deste evento |
| `href` | Não | Endereço. Sem ele, o bloco é um botão |
| `highlight` | Não | Destaque da semana e prioridade no ano |
| `id` | Não | Para o seu código reconhecer o evento |

| Opção | O que muda | Padrão |
|---|---|---|
| `events` e `types` | A lista e os tipos | Vazios |
| `view` e `views` | A visão que abre e as que existem | Mês; as três |
| `date` e `today` | O dia em que abre e o que conta como hoje | O relógio do aparelho |
| `weekStart` | `1` segunda, `0` domingo | `1` |
| `columns` | `busy` alarga o dia mais cheio, `equal` deixa iguais | `busy` |
| `count` | A palavra da contagem, no singular e no plural | evento, eventos |

| Evento | Quando | Detalhe |
|---|---|---|
| `sh:mosaic:change` | Trocou a visão, o período ou o dia | `view`, `date` |
| `sh:mosaic:event` | Tocaram num evento. Cancelar segura o link | `event`, `date` |

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-mosaic-columns` | As sete larguras do mês, a partir do tablet | As que o script calcula, ou iguais |
| `--sh-mosaic-gap` | Vão entre os dias | O do sistema |

No script, `ShalomMosaic` oferece `mount`, `get` e `refresh`. O que `mount` devolve tem `setEvents`, `go` e `state`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-mosaic-calendar` `sh-mosaic-calendar__bands` `sh-mosaic-calendar__body` `sh-mosaic-calendar__cell` `sh-mosaic-calendar__count` `sh-mosaic-calendar__day` `sh-mosaic-calendar__dayblock` `sh-mosaic-calendar__dayhead` `sh-mosaic-calendar__days` `sh-mosaic-calendar__empty` `sh-mosaic-calendar__event` `sh-mosaic-calendar__legend` `sh-mosaic-calendar__legenditem` `sh-mosaic-calendar__list` `sh-mosaic-calendar__month` `sh-mosaic-calendar__monthbutton` `sh-mosaic-calendar__monthcard` `sh-mosaic-calendar__monthlist` `sh-mosaic-calendar__monthname` `sh-mosaic-calendar__more` `sh-mosaic-calendar__name` `sh-mosaic-calendar__nav` `sh-mosaic-calendar__num` `sh-mosaic-calendar__panel` `sh-mosaic-calendar__panelheading` `sh-mosaic-calendar__screen` `sh-mosaic-calendar__title` `sh-mosaic-calendar__toolbar` `sh-mosaic-calendar__views` `sh-mosaic-calendar__week` `sh-mosaic-calendar__weekday` `sh-mosaic-calendar__weekdays` `sh-mosaic-calendar__when` `sh-mosaic-calendar__year`
