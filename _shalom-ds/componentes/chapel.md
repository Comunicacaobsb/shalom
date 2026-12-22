# Vitral das horas (sh-vitral)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra as horas de Adoração como vidros da capela. Quanto mais completa a hora, mais aceso o vidro.

Família: Bento e expressão. Script: `/ds/v3/js/shalom-ds-chapel.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/chapel.html`.

## Exemplo para copiar

```html
<section data-sh-theme="kyrios" aria-labelledby="escala-t"
         style="padding: var(--sh-space-5); border-radius: var(--sh-radius-surface); corner-shape: var(--sh-corner-surface); background-color: var(--sh-surface-page); color: var(--sh-text-default)">
  <h2 class="sh-heading-3" id="escala-t">Adoração de terça</h2>
  <div class="sh-vitral" role="group" aria-label="Horas de adoração de terça, das 14h às 22h"
       data-sh-vitral="14-22"
       data-sh-vitral-state="2,1,0,2,1,2,2,2"
       data-sh-vitral-mine="21"></div>
  <h3 class="sh-heading-4">Horas em texto</h3>
  <ul>
    <li>14h: completa</li>
    <li>15h: falta uma pessoa</li>
    <li>16h: livre</li>
    <li>17h: completa</li>
    <li>18h: falta uma pessoa</li>
    <li>19h: completa</li>
    <li>20h: completa</li>
    <li>21h: sua hora</li>
  </ul>
</section>
```

## Quando usar

### Use quando

- A pessoa vê as horas de um dia de Adoração ou Vigília e escolhe uma.
- A tela é de oração e usa o tema da Capela.

### Prefira outra peça quando

- A pessoa precisa dos nomes e detalhes de cada hora: [Lista](list.md).
- É marcar data e horário de outra coisa, como formação ou atendimento: [Calendário](calendar.md). A semana da capela não vai para lá: veja a receita nesta página.
- É uma escala de trabalho, com filtro e edição: [Tabela com filtros](datatable.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-vitral` | Sim | O conjunto das horas, vazio no HTML, com `role="group"` e `aria-label` |
| `sh-vitral__hour` | Não, o script cria | Um botão por hora, com o vidro, a hora e a situação |
| `sh-vitral__glass` | Não, o script cria | O desenho do vidro |
| `sh-vitral__lead` | Não, o script cria | O chumbo entre as ondas |
| `sh-chapel-letter` | Não | Um título na letra da Capela |

## Variantes

```html
<div data-sh-theme="kyrios">
  <span data-sh-vitral-art="6-14" style="--sh-vitral-height: 6rem; overflow: clip; border-radius: var(--sh-radius-surface); corner-shape: var(--sh-corner-surface)"></span>
</div>
```

```html
<div data-sh-theme="kyrios" style="padding: var(--sh-space-5); border-radius: var(--sh-radius-surface); corner-shape: var(--sh-corner-surface); background-color: var(--sh-surface-page); color: var(--sh-text-default)">
  <p class="sh-chapel-letter">Quinta, 21h</p>
  <p>Marta estará com você.</p>
</div>
```

```html
<div data-sh-theme="kyrios" style="padding: var(--sh-space-5); border-radius: var(--sh-radius-surface); corner-shape: var(--sh-corner-surface); background-color: var(--sh-surface-page); color: var(--sh-text-default)">
  <svg data-sh-olive viewBox="0 0 240 300" aria-hidden="true" style="inline-size: 8rem; color: var(--sh-text-brand)"></svg>
</div>
```

| Peça | Quando usar |
|---|---|
| `data-sh-vitral` | A escala da Capela, na Adoração e na Vigília |
| `data-sh-vitral-art` | Lembrança da Capela em outra tela, como o início. Um por tela |
| `sh-chapel-letter` | Um título por tela, com 32px ou mais, nunca todo em maiúsculas |
| `data-sh-olive` | Enfeite da madeira do presbitério, em telas de oração |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Livre | `0` na posição da hora | Vidro apagado e o texto “livre” |
| Falta uma | `1` | Vidro a meia-luz e o texto “falta 1” |
| Completa | `2` | Vidro aceso, só com a hora. Duas pessoas completam uma hora |
| Sua hora | A hora em `data-sh-vitral-mine` | O texto vira “você”. A luz continua a do estado |
| Escolhida | Toque na hora, ou `data-sh-vitral-hour` | A hora ganha fundo cheio e `aria-pressed="true"` |
| Primeira vez | Automático | Os vidros acendem em sequência quando aparecem na tela |

## No celular

- O script conta a largura da própria peça: até 480px são 4 horas por linha, até 780px são 8, e acima disso todas numa linha só.
- O vidro fica mais alto quando há menos linhas.
- O vitral quebra em várias faixas. A resposta ao toque numa hora abre numa [Folha](sheet.md): escrita embaixo do vitral, ela ficaria fora da tela.

## A semana da capela

A semana é uma [Lista](list.md) com os sete dias. Cada linha leva o dia, quantas horas esperam alguém e o caminho para o dia. Uma hora espera alguém quando está livre ou quando falta uma pessoa.

```html
<ul class="sh-list" aria-label="Semana da capela, de 11 a 17 de janeiro">
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-11">Segunda, 11 de janeiro</a>
      <p class="sh-list__sub">5 horas esperam alguém</p>
    </div>
  </li>
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-12">Terça, 12 de janeiro</a>
      <p class="sh-list__sub">3 horas esperam alguém</p>
    </div>
  </li>
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-13">Quarta, 13 de janeiro</a>
      <p class="sh-list__sub">Todas as horas completas</p>
    </div>
  </li>
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-14">Quinta, 14 de janeiro</a>
      <p class="sh-list__sub">4 horas esperam alguém</p>
    </div>
  </li>
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-15">Sexta, 15 de janeiro</a>
      <p class="sh-list__sub">2 horas esperam alguém</p>
    </div>
  </li>
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-16">Sábado, 16 de janeiro</a>
      <p class="sh-list__sub">6 horas esperam alguém</p>
    </div>
  </li>
  <li class="sh-list__row">
    <div class="sh-list__main">
      <a class="sh-list__title" href="/capela/2027-01-17">Domingo, 17 de janeiro</a>
      <p class="sh-list__sub">1 hora espera alguém</p>
    </div>
  </li>
</ul>
```

O dia abre o Vitral com a lista de horas em texto embaixo. A lista continua lá, mesmo com a Folha.

A semana e o dia cabem na mesma tela: a Lista em cima, o Vitral do dia escolhido embaixo. A linha do dia aberto leva `data-state="selected"`, e o link dela, `aria-current="true"`.

A resposta ao toque numa hora abre na Folha, no celular e no computador. As horas em texto ficam numa [Sanfona](accordion.md) fechada, “Todas as horas em lista”. O modelo Adoração e Vigília traz tudo montado. A Folha precisa de `/ds/v3/js/shalom-ds-surface.js`.

```html
<dialog class="sh-sheet" id="hora-escolhida" aria-labelledby="hora-escolhida-titulo">
  <div class="sh-sheet__box">
    <span class="sh-sheet__grip" aria-hidden="true"></span>
    <header class="sh-sheet__head">
      <h2 class="sh-sheet__title" id="hora-escolhida-titulo">Hora escolhida</h2>
      <button type="button" class="sh-sheet__close" data-sh-close aria-label="Fechar"><i data-sh-icon="fechar"></i></button>
    </header>
    <div class="sh-sheet__body">
      <p data-fala></p>
    </div>
  </div>
</dialog>
```

```js
const vitral = document.querySelector('[data-sh-vitral]');
const folha = document.querySelector('#hora-escolhida');
const situacao = ['Ainda sem ninguém.', 'Falta uma pessoa.', 'Hora completa.'];

vitral.addEventListener('sh:vitral-select', (evento) => {
  const { hour, state } = evento.detail;
  const texto = 'Das ' + hour + 'h às ' + (hour + 1) + 'h. ' + situacao[state];
  folha.querySelector('[data-fala]').textContent = texto;
  ShalomSurface.open(folha, vitral.querySelector('[aria-pressed="true"]'));
});
```

## Quem ainda não tem hora

O bloco “Sua hora” nunca some. Para quem ainda não assumiu nenhuma, ele convida e leva ao vitral.

```html
<article class="sh-tile sh-tile--warm sh-tile--large">
  <p class="sh-tile__meta">Sua hora</p>
  <h2 class="sh-tile__title">Você ainda não tem uma hora</h2>
  <p class="sh-tile__text">8 horas desta quinta esperam alguém.</p>
  <div class="sh-tile__actions"><a class="sh-btn sh-btn--primary sh-btn--sm" href="#vitral"><span class="sh-btn__label">Escolher uma hora</span></a></div>
</article>
```

## Acessibilidade

- Cada hora é um botão com nome completo, como “15h às 16h, falta uma pessoa” ou “21h às 22h, sua hora”.
- Os desenhos ficam fora do leitor de tela.
- A escala precisa de nome: `aria-label` no `sh-vitral`.
- Sem JavaScript o vitral fica vazio. A lista de horas em texto é a versão completa e fica na página.
- Com movimento reduzido, os vidros já aparecem acesos.

## Regras

- **Sempre:** o tema da Capela em volta. As cores do vidro são as do vitral e não mudam com o evento.
- **Sempre:** a lista de horas em texto junto do vitral.
- **Sempre:** hora vazia é convite, com a palavra “livre”.
- **Nunca:** vermelho ou “ausente” para hora sem ninguém.
- **Nunca:** informar só pela luz do vidro.
- **Nunca:** mudar o espaço entre as letras da `sh-chapel-letter`.

## Referência

O tema precisa do arquivo `/ds/v3/tokens/themes/kyrios.css`, depois do `shalom-ds.css`. A tela inteira de Adoração leva `data-sh-theme="kyrios"` no `<html>`. A letra da Capela aparece onde a fonte está instalada. Nos outros aparelhos entra a Fraunces.

| Atributo | O que faz |
|---|---|
| `data-sh-vitral="6-22"` | Das 6h às 22h. A última hora começa às 21h |
| `data-sh-vitral-state` | Um número por hora, separados por vírgula |
| `data-sh-vitral-mine` | As horas de quem está vendo, separadas por vírgula |
| `data-sh-vitral-hour` | A hora escolhida |
| `data-sh-vitral-art="6-14"` | Só o desenho, num `<span>` vazio |
| `data-sh-olive` | Desenha o ramo num `<svg>` vazio |

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-vitral-height` | Altura do desenho. O que você definir vence o do script | 6.5rem no desenho solto; na escala, de 6.5rem a 14rem |
| `--sh-vitral-cols` | Horas por linha na escala. O que você definir vence | O script escolhe: nunca mais que o total de horas, nem botão com menos de 44px |
| `--sh-vitral-lead` | Cor do chumbo | `var(--sh-surface-default)` |
| `--sh-chapel-letter-size` | Tamanho da letra da Capela | De 2.25rem a 3.25rem, conforme o espaço |

| Evento | Quando | Dados |
|---|---|---|
| `sh:vitral-select` | A pessoa escolhe uma hora | `hour`, a hora, e `state`, de 0 a 2 |

```js
var vitral = document.querySelector('[data-sh-vitral]');
vitral.addEventListener('sh:vitral-select', function (e) {
  console.log(e.detail.hour, e.detail.state);
});

// Depois de mudar os atributos, repinte:
vitral.dataset.shVitralState = '2,2,0,2,1,2,2,2';
ShalomChapel.update(vitral);
```

Vitral inserido por script se monta sozinho. O script escolhe o número de colunas e a altura da escala quando você não os define.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-vitral` `sh-vitral__glass` `sh-vitral__hour` `sh-vitral__lead` `sh-chapel-letter`
