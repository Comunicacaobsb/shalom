# Linha do tempo (sh-timeline)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra o que já aconteceu e o que vem, em ordem. Serve para o andamento de uma inscrição, a programação de um retiro ou o histórico de um pedido.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/timeline.html`.

## Exemplo para copiar

```html
<ol class="sh-timeline" aria-label="Sua inscrição no retiro">
  <li class="sh-timeline__item" data-state="done">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-01-08">8 de janeiro</time>
    <h3 class="sh-timeline__title">Inscrição enviada</h3>
    <p class="sh-timeline__text">Recebemos os seus dados.</p>
    <span class="sh-badge sh-badge--success sh-badge--sm sh-timeline__state">Concluído</span>
  </li>
  <li class="sh-timeline__item" aria-current="step">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-01-12">12 de janeiro</time>
    <h3 class="sh-timeline__title">Pagamento</h3>
    <p class="sh-timeline__text">Falta o PIX da inscrição.</p>
    <span class="sh-badge sh-badge--accent sh-badge--sm sh-timeline__state">Etapa atual</span>
  </li>
  <li class="sh-timeline__item">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-02-06">6 de fevereiro</time>
    <h3 class="sh-timeline__title">Chegada ao retiro</h3>
    <p class="sh-timeline__text">Na portaria da chácara, com documento.</p>
  </li>
</ol>
```

## Quando usar

### Use quando

- A ordem no tempo é o que importa: etapas de um processo, horários de um evento, histórico.
- A pessoa precisa ver onde está e o que falta.

### Prefira outra peça quando

- A pessoa preenche um formulário em partes: [Etapas](stepper.md).
- São passos para começar, sem data: [Bento](bento.md), num `<ol>` com `sh-bento--steps`.
- São itens sem ordem de tempo: [Lista](list.md).
- O que importa é quanto falta, em número: [Progresso](progress.md).
- Os eventos precisam de um mês à vista: [Calendário](calendar.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-timeline` | Sim | A linha. É um `<ol>` |
| `sh-timeline__item` | Sim | Um passo. É um `<li>` |
| `sh-timeline__marker` | Sim | A bolinha que mostra o estado e sustenta o trilho. Vazia, com `aria-hidden="true"` |
| `sh-timeline__date` | Sim | Dia ou hora, num `<time>` com `datetime` |
| `sh-timeline__title` | Sim | O nome do passo, num título que respeite a ordem da página |
| `sh-timeline__text` | Não | Uma ou duas frases |
| `sh-timeline__state` | Se o passo tem estado | O estado por escrito, num [Selo](badge.md) |
| `sh-timeline__day` | Se há mais de um dia | Nome do dia, num `<li>` ao lado dos passos |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Data pequena em maiúsculas, título e texto | Andamento e histórico |
| `sh-timeline--program` | Hora em destaque, título maior e mais respiro entre os passos | Programação de retiro, acampamento ou festa |
| `sh-timeline--compact` | Bolinha menor e menos respiro | Dentro de painel ou [Folha](sheet.md) |

```html
<ol class="sh-timeline sh-timeline--program" aria-label="Programação do retiro">
  <li class="sh-timeline__day">Sábado</li>
  <li class="sh-timeline__item" data-state="done">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-02-06T08:00">08h00</time>
    <h3 class="sh-timeline__title">Acolhida</h3>
    <p class="sh-timeline__text">Na portaria da chácara.</p>
    <span class="sh-badge sh-badge--success sh-badge--sm sh-timeline__state">Concluído</span>
  </li>
  <li class="sh-timeline__item" aria-current="step">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-02-06T09:00">09h00</time>
    <h3 class="sh-timeline__title">Louvor</h3>
    <p class="sh-timeline__text">No salão.</p>
    <span class="sh-badge sh-badge--accent sh-badge--sm sh-timeline__state">Agora</span>
  </li>
  <li class="sh-timeline__day">Domingo</li>
  <li class="sh-timeline__item">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-02-07T07:30">07h30</time>
    <h3 class="sh-timeline__title">Missa</h3>
    <p class="sh-timeline__text">Na capela.</p>
  </li>
  <li class="sh-timeline__item" data-state="cancelled">
    <span class="sh-timeline__marker" aria-hidden="true"></span>
    <time class="sh-timeline__date" datetime="2027-02-07T11:00">11h00</time>
    <h3 class="sh-timeline__title">Trilha</h3>
    <p class="sh-timeline__text">Saída adiada pela chuva.</p>
    <span class="sh-badge sh-badge--danger sh-badge--sm sh-timeline__state">Cancelado</span>
  </li>
</ol>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Futuro | Nenhum atributo | Bolinha vazia |
| Concluído | `data-state="done"` | Bolinha cheia e trilho na cor da marca até o passo seguinte |
| Atual | `aria-current="step"` | Bolinha maior, cheia, com anel, na cor de destaque. A data ganha a mesma cor |
| Cancelado | `data-state="cancelled"` | Bolinha vazia na cor de perigo e título riscado |

Cada passo tem um estado só: não junte `data-state` com `aria-current`.

## No celular

Continua em uma coluna, com o trilho à esquerda. Títulos e textos quebram em mais linhas.

## Acessibilidade

- O `<ol>` diz ao leitor de tela que há uma ordem e quantos itens existem. Dê um nome com `aria-label` ou com um título antes.
- Todo `<time>` leva `datetime`, mesmo com a data escrita por extenso.
- A bolinha é escondida do leitor de tela. Escreva o estado em `sh-timeline__state`.
- O passo atual leva `aria-current="step"`.

## Regras

- **Sempre:** passos na ordem em que acontecem.
- **Sempre:** o estado escrito, além da cor e da forma.
- **Nunca:** dois passos atuais na mesma linha.
- **Nunca:** classe própria como `is-current`. O estado vem do atributo.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-timeline-rail` | Largura da coluna do trilho | `1.5rem`. Na compacta, `1.25rem` |
| `--sh-timeline-marker-size` | Tamanho da bolinha | `0.875rem`. Compacta, `0.75rem`. No passo atual, `1.125rem` |
| `--sh-timeline-marker-top` | Altura da bolinha em relação à data | `0.3rem`. No passo atual, `0.18rem` |
| `--sh-timeline-gap` | Espaço entre passos | `var(--sh-space-6)`. Compacta, `var(--sh-space-4)`. Programação, `var(--sh-space-8)` |
| `--sh-timeline-item-gap` | Espaço entre data, título e texto | `var(--sh-space-1)`. Programação, `var(--sh-space-2)` |

Ajuste no `<ol>`. A peça não tem script nem eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-timeline` `sh-timeline--compact` `sh-timeline--program` `sh-timeline__date` `sh-timeline__day` `sh-timeline__item` `sh-timeline__marker` `sh-timeline__state` `sh-timeline__text` `sh-timeline__title`
