# Calendário (sh-calendar)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra em que dias há horário e deixa a pessoa escolher um, como para marcar uma formação ou um atendimento.

Família: Dados. Script: `/ds/v3/js/shalom-ds-data.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/calendar.html`.

## Exemplo para copiar

```html
<section class="sh-calendar" data-sh-view="month" data-sh-anchor="2027-01-13" aria-label="Agenda de formação pessoal">
 <header class="sh-calendar__toolbar">
  <h2 class="sh-calendar__title" id="agenda-titulo">Janeiro de 2027</h2>
  <div class="sh-calendar__nav">
   <button type="button" class="sh-btn sh-btn--ghost sh-btn--sm sh-btn--icon sh-calendar__prev" aria-label="Mês anterior"><i data-sh-icon="voltar" class="sh-btn__icon"></i></button>
   <button type="button" class="sh-btn sh-btn--ghost sh-btn--sm sh-calendar__today"><span class="sh-btn__label">Hoje</span></button>
   <button type="button" class="sh-btn sh-btn--ghost sh-btn--sm sh-btn--icon sh-calendar__next" aria-label="Próximo mês"><i data-sh-icon="avancar" class="sh-btn__icon"></i></button>
  </div>
 </header>
 <div class="sh-calendar__gridwrap">
  <table class="sh-calendar__grid" role="grid" aria-labelledby="agenda-titulo">
   <thead role="rowgroup">
    <tr class="sh-calendar__weekdays" role="row">
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="domingo">dom</abbr></th>
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="segunda">seg</abbr></th>
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="terça">ter</abbr></th>
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="quarta">qua</abbr></th>
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="quinta">qui</abbr></th>
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="sexta">sex</abbr></th>
     <th class="sh-calendar__weekday" role="columnheader" scope="col"><abbr title="sábado">sáb</abbr></th>
    </tr>
   </thead>
   <tbody role="rowgroup">
    <!-- as outras semanas se repetem como esta -->
    <tr class="sh-calendar__week" role="row">
     <td class="sh-calendar__day" role="gridcell" tabindex="-1" data-sh-date="2027-01-10" aria-label="Domingo, 10 de janeiro. Já passou."><span class="sh-calendar__daynum">10</span></td>
     <td class="sh-calendar__day" role="gridcell" tabindex="-1" data-sh-date="2027-01-11" aria-label="Segunda, 11 de janeiro. Já passou."><span class="sh-calendar__daynum">11</span></td>
     <td class="sh-calendar__day" role="gridcell" tabindex="-1" data-sh-date="2027-01-12" aria-label="Terça, 12 de janeiro. Já passou."><span class="sh-calendar__daynum">12</span><span class="sh-calendar__marks" aria-hidden="true"><span class="sh-calendar__mark" data-sh-slot-state="past"></span></span></td>
     <td class="sh-calendar__day" role="gridcell" tabindex="0" data-sh-date="2027-01-13" aria-current="date" aria-selected="true" aria-label="Quarta, 13 de janeiro. Você tem formação marcada."><span class="sh-calendar__daynum">13</span><span class="sh-calendar__marks" aria-hidden="true"><span class="sh-calendar__mark" data-sh-slot-state="mine"></span><span class="sh-calendar__mark" data-sh-slot-state="busy"></span></span></td>
     <td class="sh-calendar__day" role="gridcell" tabindex="-1" data-sh-date="2027-01-14" aria-label="Quinta, 14 de janeiro. 2 horários livres."><span class="sh-calendar__daynum">14</span><span class="sh-calendar__marks" aria-hidden="true"><span class="sh-calendar__mark" data-sh-slot-state="free"></span></span><span class="sh-calendar__count"><span class="sh-calendar__countnum">2</span> <span class="sh-calendar__countword">livres</span></span></td>
     <td class="sh-calendar__day" role="gridcell" tabindex="-1" data-sh-date="2027-01-15" aria-label="Sexta, 15 de janeiro. Sem horário."><span class="sh-calendar__daynum">15</span></td>
     <td class="sh-calendar__day" role="gridcell" tabindex="-1" data-sh-date="2027-01-16" aria-label="Sábado, 16 de janeiro. 1 horário livre."><span class="sh-calendar__daynum">16</span><span class="sh-calendar__marks" aria-hidden="true"><span class="sh-calendar__mark" data-sh-slot-state="free"></span></span><span class="sh-calendar__count"><span class="sh-calendar__countnum">1</span> <span class="sh-calendar__countword">livre</span></span></td>
    </tr>
   </tbody>
  </table>
 </div>
 <section class="sh-calendar__daypanel" aria-labelledby="agenda-dia">
  <h3 class="sh-calendar__dayheading" id="agenda-dia">Quarta, 13 de janeiro</h3>
  <ul class="sh-calendar__slots">
   <li><button class="sh-calendar__slot" type="button" data-sh-slot-state="mine"><time class="sh-calendar__slottime" datetime="2027-01-13T19:00">19h00</time><span class="sh-calendar__slotstate">Sua formação</span></button></li>
   <li><span class="sh-calendar__slot" aria-disabled="true" data-sh-slot-state="busy"><time class="sh-calendar__slottime" datetime="2027-01-13T20:00">20h00</time><span class="sh-calendar__slotstate">Ocupado</span></span></li>
  </ul>
 </section>
 <footer class="sh-calendar__legend">
  <span class="sh-calendar__legenditem" data-sh-slot-state="free">Livre</span>
  <span class="sh-calendar__legenditem" data-sh-slot-state="mine">Sua formação</span>
  <span class="sh-calendar__legenditem" data-sh-slot-state="busy">Ocupado</span>
 </footer>
 <p class="sh-calendar__status" aria-live="polite" aria-atomic="true"></p>
</section>
```

## Quando usar

### Use quando

- A pessoa precisa ver de uma vez em que dias há vaga: formação, atendimento, reserva de sala.
- Ela escolhe o dia e, dentro dele, um dos horários livres.

### Prefira outra peça quando

- É um campo de dia ou de hora num formulário: [Data e hora](date.md), que se desenha sozinha.
- São as horas da Adoração, num dia ou na semana inteira: [Vitral das horas](chapel.md). A receita da semana está lá. O calendário é para marcar data e horário de outras coisas.
- É ver em que dia e hora há mais gente: [Mapa de ocupação](heat.md).
- São poucas datas em ordem, só para ler: [Lista](list.md).
- É o que já aconteceu: [Linha do tempo](timeline.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-calendar` | Sim | O conjunto, com `data-sh-view` e `data-sh-anchor` |
| `sh-calendar__toolbar` e `sh-calendar__title` | Sim | Título e botões. O título dá nome à grade |
| `sh-calendar__nav`, `sh-calendar__prev`, `sh-calendar__today` e `sh-calendar__next` | Se dá para trocar de período | Anterior, hoje e próximo |
| `sh-calendar__views` | Se houver mais de uma visão | [Alternador](segmented.md) com `month`, `week` e `day` |
| `sh-calendar__filters` e `sh-calendar__filterlabel` | Se houver mais de uma pessoa, turma ou sala | O filtro e o que se filtra |
| `sh-calendar__gridwrap`, `sh-calendar__grid`, `sh-calendar__weekdays`, `sh-calendar__weekday`, `sh-calendar__week`, `sh-calendar__day` e `sh-calendar__daynum` | Se não for só visão de dia | A `<table role="grid">`. O dia leva `data-sh-date` e `aria-label` |
| `sh-calendar__dayname` | Se houver visão de semana | O nome do dia, quando a semana vira lista |
| `sh-calendar__marks`, `sh-calendar__mark`, `sh-calendar__count`, `sh-calendar__countnum` e `sh-calendar__countword` | Não | Um sinal por estado e quantos horários livres, sempre com o número |
| `sh-calendar__daypanel`, `sh-calendar__dayheading`, `sh-calendar__slots`, `sh-calendar__slot`, `sh-calendar__slottime` e `sh-calendar__slotstate` | Se houver horários | A lista do dia. Horário é `<button>` se dá para tocar, `<span aria-disabled="true">` se não. A hora vai num `<time datetime>` e o estado, escrito |
| `sh-calendar__slotwho` | Se houver mais de uma pessoa | O nome, em todos os horários, com a [Avatar](avatar.md) em `aria-hidden` |
| `sh-calendar__daystrip`, `sh-calendar__daystriplabel`, `sh-calendar__daystriplist`, `sh-calendar__daystripday`, `sh-calendar__daystripname` e `sh-calendar__daystripnum` | Se houver visão de dia | A tira de sete dias, num `<nav>` com rótulo à vista. Cada dia é um botão com `aria-pressed` |
| `sh-calendar__legend` e `sh-calendar__legenditem` | Se houver marcas | Diz em palavra o que cada sinal significa |
| `sh-calendar__status` | Sim | Região que o leitor de tela anuncia. Fica no fim |

## Variantes

| Visão | O que aparece | O que o seu código desenha |
|---|---|---|
| `data-sh-view="month"` | A grade do mês e a lista do dia | As semanas |
| `data-sh-view="week"` | Só a semana do dia escolhido | Os horários dentro de cada `sh-calendar__day`, numa `sh-calendar__slots` |
| `data-sh-view="day"` | A tira de sete dias e a lista, sem grade | A tira e a `sh-calendar__daypanel` |

Trocar de visão não redesenha sozinho: ajuste também o título e o `aria-label` das setas.

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-calendar--compact` | Sem contagem e sem lista do dia | Espaço pequeno, só para situar |
| `sh-calendar--readonly` | Os dias não reagem ao ponteiro | Calendário que só informa. Não escute os eventos de dia |
| `sh-calendar--sticky` | A barra fica parada no alto enquanto a página rola | Calendário longo, como a semana no celular |

## Estados

| Estado do dia | Como ligar | O que acontece |
|---|---|---|
| Hoje | `aria-current="date"` | O número ganha fundo cheio |
| Escolhido | `aria-selected="true"` | Fundo de seleção e peso no número, sem contorno |
| Fora do mês | `aria-disabled="true"` | Apagado, sem marcas, e as setas do teclado pulam |
| Resumo do dia | `data-sh-day-state`: `past`, `mine`, `has-free`, `full` ou `none` | Guarda o resumo para o seu código. Não muda o desenho |

| Estado do horário | `data-sh-slot-state` | Sinal |
|---|---|---|
| Livre | `free` | Bolinha cheia |
| Seu | `mine` | Bolinha com anel |
| Ocupado | `busy` | Traço |
| Bloqueado | `blocked` | Duas linhas |
| Já passou | `past` | Ponto apagado |
| Sem horário | `none` | Sem sinal |

## Teclado

| Tecla | Onde | O que faz |
|---|---|---|
| Setas, Home e End | Grade | Anda por dia e semana. Com Ctrl, Home e End vão às pontas da grade |
| PageUp e PageDown | Grade | Pede o período anterior ou seguinte. Com Shift, o ano |
| Enter ou Espaço | Grade | Escolhe o dia e vai para o primeiro horário |
| Setas | Tira de dias e lista do dia | Percorre. Seta para baixo, na tira, entra nos horários |
| Esc | Lista do dia | Volta para o dia |
| M, S, D e H | Calendário | Mês, Semana, Dia e hoje |

## No celular

A lista do dia desce para baixo da grade. Em área estreita, a contagem mostra só o número. Em área menor que 42rem, a semana vira uma lista, um dia por linha, com o nome do dia. Cada dia continua com 44 de altura; se a grade não couber, ela rola para o lado.

## Acessibilidade

- Escreva os papéis: `role="grid"`, `"rowgroup"`, `"row"`, `"columnheader"` e `"gridcell"`.
- Cada dia tem `aria-label` com o dia por extenso e o que há nele. As marcas vão com `aria-hidden`.
- Um só dia do calendário tem `tabindex="0"`; os outros, `-1`. O script mantém isso.
- O horário indisponível é um `<span aria-disabled="true">`: as setas chegam nele e o leitor de tela lê o motivo.
- Cada estado tem forma própria e palavra na legenda. O texto passa de 5 para 1 no tema base claro.
- A troca de dia e de visão é anunciada pela `sh-calendar__status`.
- Os atalhos de uma letra só valem com o foco dentro do calendário e fora de campo de texto. Conte que eles existem numa [Dica](tooltip.md).

## Regras

- **Sempre:** redesenhe a partir de `data-sh-anchor`. Trocar de visão não pode levar a pessoa de volta para hoje.
- **Sempre:** chame `ShalomDSData.refresh()` depois de redesenhar.
- **Sempre:** o nome de quem atende em todos os horários quando há mais de uma pessoa.
- **Nunca:** estado só por cor.
- **Nunca:** este calendário como campo de formulário. O campo é [Data e hora](date.md).

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-calendar-cell-min`, `-gap`, `-radius` e `-corner` | Tamanho, vão, raio e canto dos dias | Os do sistema |
| `--sh-calendar-day-bg`, `-selected-bg` e `-today-bg` | Fundo do dia parado, do escolhido e de hoje. Para o contorno, troque `-bg` por `-border` no parado e no escolhido. Para o texto, troque por `-fg` no parado e no de hoje | Os do tema |
| `--sh-calendar-sticky-top` e `-sticky-offset` | Onde a barra parada fica e a folga para o dia focado | `0px` |

| Atributo | Onde | Para quê |
|---|---|---|
| `data-sh-view` | `sh-calendar` | `month`, `week` ou `day` |
| `data-sh-who` | Horário | `1`, `2` ou `3`: cor da avatar, como reforço do nome |

| Evento | Quando | Detalhe |
|---|---|---|
| `sh:calendar:day` | Um dia foi escolhido. Pode ser cancelado | `day`, `date`, `anchor` (ainda a anterior) |
| `sh:calendar:slot` | Um horário disponível foi tocado | `slot`, `state`, `datetime`, `who`, `anchor` |
| `sh:calendar:view` | A visão vai mudar. Pode ser cancelado | `view`, `previous`, `anchor` |
| `sh:calendar:move` | Pediram outro período | `direction` (-1, 0 ou 1), `unit` (`day`, `week`, `month`, `year` ou `today`), `anchor` |

No script, `ShalomDSData` também oferece `focusDay`, `selectDay`, `focusAnchor`, `setView`, `anchor`, `announce`, `refresh` e `checkView`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-calendar` `sh-calendar--compact` `sh-calendar--readonly` `sh-calendar--sticky` `sh-calendar__count` `sh-calendar__countnum` `sh-calendar__countword` `sh-calendar__day` `sh-calendar__dayheading` `sh-calendar__dayname` `sh-calendar__daynum` `sh-calendar__daypanel` `sh-calendar__daystrip` `sh-calendar__daystripday` `sh-calendar__daystriplabel` `sh-calendar__daystriplist` `sh-calendar__daystripname` `sh-calendar__daystripnum` `sh-calendar__filterlabel` `sh-calendar__filters` `sh-calendar__grid` `sh-calendar__gridwrap` `sh-calendar__legend` `sh-calendar__legenditem` `sh-calendar__mark` `sh-calendar__marks` `sh-calendar__nav` `sh-calendar__slot` `sh-calendar__slots` `sh-calendar__slotstate` `sh-calendar__slottime` `sh-calendar__slotwho` `sh-calendar__status` `sh-calendar__title` `sh-calendar__toolbar` `sh-calendar__views` `sh-calendar__week` `sh-calendar__weekday` `sh-calendar__weekdays`
