# Mapa de ocupação (sh-heat)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra em que dia e hora há mais gente. Cada horário tem uma cor de acordo com a ocupação e o número escrito.

Família: Dados. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/heat.html`.

## Exemplo para copiar

```html
<div class="sh-stack">
<div class="sh-heat-wrap">
  <div class="sh-heat">
    <div class="sh-heat__header">
      <span class="sh-heat__corner"><span class="sh-visually-hidden">Horário</span></span>
      <span class="sh-heat__day">Dom</span>
      <span class="sh-heat__day">Seg</span>
      <span class="sh-heat__day">Ter</span>
      <span class="sh-heat__day">Qua</span>
      <span class="sh-heat__day">Qui</span>
      <span class="sh-heat__day">Sex</span>
      <span class="sh-heat__day">Sáb</span>
    </div>
    <!-- uma linha por horário. Os outros horários se repetem como esta, um embaixo do outro -->
    <div class="sh-heat__row">
      <span class="sh-heat__time">21h</span>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="75"><span class="sh-visually-hidden">Domingo, 21h, </span><span class="sh-heat__pct">80%</span></button>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="25"><span class="sh-visually-hidden">Segunda, 21h, </span><span class="sh-heat__pct">45%</span></button>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="25"><span class="sh-visually-hidden">Terça, 21h, </span><span class="sh-heat__pct">38%</span></button>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="25"><span class="sh-visually-hidden">Quarta, 21h, </span><span class="sh-heat__pct">42%</span></button>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="25"><span class="sh-visually-hidden">Quinta, 21h, </span><span class="sh-heat__pct">48%</span></button>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="25"><span class="sh-visually-hidden">Sexta, 21h, </span><span class="sh-heat__pct">35%</span></button>
      <button type="button" class="sh-heat__cell" data-sh-heat-level="100"><span class="sh-visually-hidden">Sábado, 21h, </span><span class="sh-heat__pct">100%</span>
        <span class="sh-heat__weeks" aria-hidden="true"><span class="sh-heat__week" data-sh-heat-week-state="full"></span><span class="sh-heat__week" data-sh-heat-week-state="full"></span><span class="sh-heat__week" data-sh-heat-week-state="full"></span><span class="sh-heat__week" data-sh-heat-week-state="partial"></span></span></button>
    </div>
  </div>
</div>
<ul class="sh-heat-legend" aria-label="Legenda da ocupação">
  <li class="sh-heat-legend__item">
    <span class="sh-heat-legend__swatch" data-sh-heat-level="0" aria-hidden="true"></span>
    <span class="sh-heat-legend__label">0 a 24% · Vazio</span>
  </li>
  <li class="sh-heat-legend__item">
    <span class="sh-heat-legend__swatch" data-sh-heat-level="25" aria-hidden="true"></span>
    <span class="sh-heat-legend__label">25 a 49% · Baixo</span>
  </li>
  <li class="sh-heat-legend__item">
    <span class="sh-heat-legend__swatch" data-sh-heat-level="50" aria-hidden="true"></span>
    <span class="sh-heat-legend__label">50 a 74% · Médio</span>
  </li>
  <li class="sh-heat-legend__item">
    <span class="sh-heat-legend__swatch" data-sh-heat-level="75" aria-hidden="true"></span>
    <span class="sh-heat-legend__label">75 a 99% · Bom</span>
  </li>
  <li class="sh-heat-legend__item">
    <span class="sh-heat-legend__swatch" data-sh-heat-level="100" aria-hidden="true"></span>
    <span class="sh-heat-legend__label">100% · Cheio</span>
  </li>
  <li class="sh-heat-legend__item">
    <span class="sh-heat-legend__swatch" data-sh-heat-level="blocked" aria-hidden="true"></span>
    <span class="sh-heat-legend__label">Capela fechada</span>
  </li>
</ul>
</div>
```

## Quando usar

### Use quando

- A pessoa precisa comparar vários dias e horários de uma vez, como numa escala de Adoração.
- A pergunta é em que hora há mais gente ou onde falta gente.

### Prefira outra peça quando

- É uma medida só, de quanto já foi feito: [Progresso](progress.md).
- São valores que a pessoa vai ler, ordenar ou filtrar linha a linha: [Tabela](table.md).
- É escolher uma data ou um horário num mês: [Calendário](calendar.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-heat` | Sim | A grade de horários e dias |
| `sh-heat-wrap` | Se for a grade | Deixa a grade rolar de lado sem empurrar a página |
| `sh-heat__header` | Se for a grade | A linha com os nomes dos dias |
| `sh-heat__corner` | Se for a grade | O canto sobre os horários, com o nome "Horário" escondido |
| `sh-heat__day` | Se for a grade | O nome de um dia |
| `sh-heat__row` | Sim | Um horário com as suas células |
| `sh-heat__time` | Sim | A hora da linha |
| `sh-heat__cell` | Sim | Um horário de um dia. É `<a href>` ou `<button>` quando a pessoa age, e `<span>` quando só lê |
| `sh-heat__pct` | Sim | O percentual ou a palavra, escrito |
| `sh-heat__weeks` | Não | Fila de bolinhas na célula, uma por semana do mês. Só enfeita o que o texto já disse |
| `sh-heat__week` | Se houver `sh-heat__weeks` | Uma semana: `data-sh-heat-week-state` vale `full`, `partial` ou `empty` |
| `sh-heat-legend` | Não | A legenda, numa lista à parte. Ponha sempre que a grade aparecer para quem não a conhece |
| `sh-heat-legend__item` | Sim | Um nível |
| `sh-heat-legend__swatch` | Sim | A amostra da cor, com `data-sh-heat-level` e `aria-hidden="true"` |
| `sh-heat-legend__label` | Sim | A faixa em número e a palavra |

## Variantes

Quem monta a página escolhe a variante. A peça não troca sozinha conforme a largura da tela.

```html
<ol class="sh-heat sh-heat--week" aria-label="Ocupação de terça-feira">
  <li class="sh-heat__row">
    <span class="sh-heat__time">5h</span>
    <span class="sh-heat__cell" data-state="blocked"><span class="sh-visually-hidden">Terça, 5h, </span><span class="sh-heat__pct">Capela fechada</span></span>
  </li>
  <li class="sh-heat__row">
    <span class="sh-heat__time">13h</span>
    <button class="sh-heat__cell" data-sh-heat-level="50" type="button"><span class="sh-visually-hidden">Terça, 13h, </span><span class="sh-heat__pct">58% preenchido</span></button>
  </li>
  <li class="sh-heat__row">
    <span class="sh-heat__time">21h</span>
    <button class="sh-heat__cell" data-sh-heat-level="25" type="button"><span class="sh-visually-hidden">Terça, 21h, </span><span class="sh-heat__pct">38% preenchido</span></button>
  </li>
</ol>
```

```html
<div class="sh-heat-wrap">
  <div class="sh-heat sh-heat--compact" style="--sh-heat-cols: 3">
    <div class="sh-heat__header">
      <span class="sh-heat__corner"><span class="sh-visually-hidden">Horário</span></span>
      <span class="sh-heat__day">Sex</span>
      <span class="sh-heat__day">Sáb</span>
      <span class="sh-heat__day">Dom</span>
    </div>
    <div class="sh-heat__row">
      <span class="sh-heat__time">13h</span>
      <span class="sh-heat__cell" data-sh-heat-level="50"><span class="sh-visually-hidden">Sexta, 13h, </span><span class="sh-heat__pct">52%</span></span>
      <span class="sh-heat__cell" data-sh-heat-level="75"><span class="sh-visually-hidden">Sábado, 13h, </span><span class="sh-heat__pct">78%</span></span>
      <span class="sh-heat__cell" data-sh-heat-level="75"><span class="sh-visually-hidden">Domingo, 13h, </span><span class="sh-heat__pct">88%</span></span>
    </div>
    <div class="sh-heat__row">
      <span class="sh-heat__time">21h</span>
      <span class="sh-heat__cell" data-sh-heat-level="25"><span class="sh-visually-hidden">Sexta, 21h, </span><span class="sh-heat__pct">35%</span></span>
      <span class="sh-heat__cell" data-sh-heat-level="100"><span class="sh-visually-hidden">Sábado, 21h, </span><span class="sh-heat__pct">100%</span></span>
      <span class="sh-heat__cell" data-sh-heat-level="75"><span class="sh-visually-hidden">Domingo, 21h, </span><span class="sh-heat__pct">80%</span></span>
    </div>
  </div>
</div>
```

| Classe | Como é | Quando usar |
|---|---|---|
| Sem variante | Grade de horas por dias, dentro de `sh-heat-wrap` | Ver a semana inteira |
| `sh-heat--week` | Lista `<ol>`, uma faixa larga por horário, sem rolagem de lado | Celular, um dia por vez |
| `sh-heat--compact` | Células mais baixas e texto menor | Resumo num painel pequeno, com células de leitura. Se forem clicáveis, as áreas de toque vizinhas se sobrepõem |

## Estados

São cinco níveis, e o fechado fica fora da escala. Quem monta calcula a faixa e escreve o atributo: a peça não lê o número.

| Estado | Como ligar | O que acontece |
|---|---|---|
| Vazio, de 0 a 24% | `data-sh-heat-level="0"` | Cor de perigo |
| Baixo, de 25 a 49% | `data-sh-heat-level="25"` | Mistura de perigo e aviso |
| Médio, de 50 a 74% | `data-sh-heat-level="50"` | Cor de aviso |
| Bom, de 75 a 99% | `data-sh-heat-level="75"` | Mistura de aviso e sucesso |
| Cheio, 100% | `data-sh-heat-level="100"` | Cor de sucesso |
| Fechado | `data-state="blocked"` na célula de leitura, `disabled` no botão | Fundo apagado e texto suave. No botão, o cursor mostra que não dá para clicar |
| Passando o mouse ou apertando | Automático, só em link e botão | A célula ganha um realce por dentro |
| Foco pelo teclado | Automático, só em link e botão | Anel de foco em volta da célula |

## No celular

- A grade rola de lado dentro de `sh-heat-wrap`. Uma sombra na borda avisa que há mais dias.
- Para não rolar de lado, monte `sh-heat--week` com um dia por vez e deixe a troca de dia visível, por exemplo com [Alternador](segmented.md).
- A legenda quebra em mais de uma linha.

## Acessibilidade

- O nível vem escrito na célula. A cor só reforça.
- Comece cada célula com o dia e a hora em `sh-visually-hidden`: o leitor de tela lê "Terça, 13h, 58%". A grade não tem papéis de tabela, então esse texto é o que situa a pessoa.
- O texto de cada nível usa uma cor medida contra o fundo da célula, com pelo menos 4,5 para 1. O limite da célula usa a mesma cor do texto.
- A célula tem pelo menos 44 de altura. No resumo, são 36, e o link ou botão mantém a área de toque de 44.
- As bolinhas de semana e as amostras da legenda são decorativas: levam `aria-hidden="true"`.

## Regras

- **Sempre:** o percentual ou a palavra escritos em `sh-heat__pct`.
- **Sempre:** o dia e a hora em `sh-visually-hidden` dentro da célula.
- **Sempre:** a faixa em número e a palavra na legenda.
- **Nunca:** nível 0 para horário fechado. Fechado não tem ocupação a medir.
- **Nunca:** botão ou link numa célula que não faz nada.
- **Nunca:** cores próprias nos níveis sem medir o contraste de novo.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-heat-cols` | Quantas colunas de dia | `7` |
| `--sh-heat-label-col` | Largura da coluna de horário | `3.75rem` |
| `--sh-heat-cell-size` | Altura mínima da célula. No resumo, ponha na própria célula | `var(--sh-touch-target)`, ou `2.25rem` no resumo |
| `--sh-heat-wrap-bg` | Fundo da área que rola e das sombras de borda | `var(--sh-surface-default)` |
| `--sh-heat-0-bg` e `--sh-heat-0-fg` | Fundo e texto do nível 0, sempre os dois juntos | Cores de perigo |
| `--sh-heat-25-bg` e `--sh-heat-25-fg` | Fundo e texto do nível 25, sempre os dois juntos | Metade perigo, metade aviso |
| `--sh-heat-50-bg` e `--sh-heat-50-fg` | Fundo e texto do nível 50, sempre os dois juntos | Cores de aviso |
| `--sh-heat-75-bg` e `--sh-heat-75-fg` | Fundo e texto do nível 75, sempre os dois juntos | Metade aviso, metade sucesso |
| `--sh-heat-100-bg` e `--sh-heat-100-fg` | Fundo e texto do nível 100, sempre os dois juntos | Cores de sucesso |

| Atributo | Onde vai | Valores |
|---|---|---|
| `data-sh-heat-level` | Célula e amostra da legenda | `0`, `25`, `50`, `75`, `100`. Na amostra, também `blocked` |
| `data-state="blocked"` | Célula | Horário fechado |
| `data-sh-heat-week-state` | `sh-heat__week` | `full`, `partial`, `empty` |

A peça não tem script nem eventos próprios.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-heat` `sh-heat--compact` `sh-heat--week` `sh-heat__cell` `sh-heat__corner` `sh-heat__day` `sh-heat__header` `sh-heat__pct` `sh-heat__row` `sh-heat__time` `sh-heat__week` `sh-heat__weeks` `sh-heat-wrap` `sh-heat-legend` `sh-heat-legend__item` `sh-heat-legend__label` `sh-heat-legend__swatch`
