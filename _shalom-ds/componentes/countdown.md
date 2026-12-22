# Contagem regressiva (sh-countdown)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra quanto falta para começar um evento ou fechar as inscrições. A data também vem escrita por extenso.

Família: Eventos e vendas. Script: `/ds/v3/js/shalom-ds-extras.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/countdown.html`.

## Exemplo para copiar

```html
<div class="sh-countdown" data-sh-countdown data-sh-countdown-target="2027-02-06T08:00:00-03:00">
  <p class="sh-countdown__summary">O retiro de Carnaval começa em <time datetime="2027-02-06T08:00:00-03:00">6 de fevereiro de 2027, às 8h</time></p>
  <div class="sh-countdown__clock" aria-hidden="true">
    <div class="sh-countdown__block"><span class="sh-countdown__value" data-sh-countdown-unit="days">00</span><span class="sh-countdown__label">dias</span></div>
    <div class="sh-countdown__block"><span class="sh-countdown__value" data-sh-countdown-unit="hours">00</span><span class="sh-countdown__label">horas</span></div>
    <div class="sh-countdown__block"><span class="sh-countdown__value" data-sh-countdown-unit="minutes">00</span><span class="sh-countdown__label">min</span></div>
    <div class="sh-countdown__block"><span class="sh-countdown__value" data-sh-countdown-unit="seconds">00</span><span class="sh-countdown__label">seg</span></div>
  </div>
  <p class="sh-countdown__ended" hidden>O retiro de Carnaval já começou.</p>
</div>
```

## Quando usar

### Use quando

- Falta pouco para um retiro, uma vigília ou o fim das inscrições, e o tempo ajuda a decidir.
- A página é de um evento com dia e hora marcados.

### Prefira outra peça quando

- Basta dizer a data e o local: [Ficha de dados](definition.md).
- O que conta são as vagas ou o valor já arrecadado: [Progresso](progress.md).
- São várias datas em ordem: [Linha do tempo](timeline.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-countdown` | Sim | O bloco. Leva o atributo `data-sh-countdown` e a data em `data-sh-countdown-target` |
| `sh-countdown__summary` | Sim | A data por extenso, em `<time>`. É o que o leitor de tela lê |
| `sh-countdown__clock` | Sim | O relógio, sempre com `aria-hidden="true"` |
| `sh-countdown__block` | Sim | Um número e o seu nome |
| `sh-countdown__value` | Sim | O número. Leva `data-sh-countdown-unit` |
| `sh-countdown__label` | Sim | dias, horas, min ou seg |
| `sh-countdown__ended` | Sim | A frase do fim. Começa com `hidden` |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Número no tamanho padrão | A contagem de uma página de evento |
| `sh-countdown--lg` | Número e blocos maiores | Abertura da página, com a contagem em destaque |
| `sh-countdown--compact` | Número menor e menos respiro | Dentro de um cartão ou numa coluna estreita |

Os blocos que você não quiser ficam de fora. Comece sempre pelos dias: as horas vão de 0 a 23, os minutos e os segundos de 0 a 59.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Contando | Data no futuro | Os números se atualizam a cada segundo |
| Encerrado | A data chega ou já passou | O script esconde o relógio, mostra a frase do fim, para de contar e emite `sh:countdown-end` |
| Sem JavaScript ou data inválida | Automático | Os números ficam como estão escritos no HTML. A frase com a data continua valendo |

## No celular

Os blocos quebram para a linha de baixo quando não cabem. No tamanho grande, eles encolhem para os quatro ficarem na mesma linha.

## Acessibilidade

- O relógio fica fora do leitor de tela, para ele não narrar os segundos. Por isso a frase com a data precisa estar completa.
- Não ponha `aria-live` no bloco.
- A frase do fim precisa fazer sentido sozinha.

## Regras

- **Sempre:** data com fuso, como `2027-02-06T08:00:00-03:00`.
- **Sempre:** a data por extenso na frase, igual à do atributo.
- **Nunca:** o relógio sem `aria-hidden="true"`.
- **Nunca:** pressa inventada: a data é a do evento de verdade.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-countdown-gap` | Espaço entre frase, relógio e fim | `var(--sh-space-3)` |
| `--sh-countdown-block-gap` | Espaço entre os blocos | `var(--sh-space-5)` |
| `--sh-countdown-block-min` | Largura mínima do bloco | `3.75rem` |
| `--sh-countdown-value-size` | Tamanho do número | `var(--sh-font-size-display-sm)` |
| `--sh-countdown-summary-ink` | Cor da frase | `var(--sh-text-muted)` |
| `--sh-countdown-summary-strong` | Cor da data na frase | `var(--sh-text-default)` |
| `--sh-countdown-label-ink` | Cor do nome da unidade | `var(--sh-text-muted)` |

| Atributo ou evento | Onde | O que faz |
|---|---|---|
| `data-sh-countdown` | Bloco | Marca o bloco para o script |
| `data-sh-countdown-target` | Bloco | Data e hora ISO 8601 com fuso. Obrigatório |
| `data-sh-countdown-unit` | Número | `days`, `hours`, `minutes` ou `seconds` |
| `sh:countdown-end` | Bloco | Evento do fim. Não dá para cancelar |

```js
document.querySelector('[data-sh-countdown]').addEventListener('sh:countdown-end', function () {
  document.getElementById('botao-inscrever').disabled = true;
});
```

Um bloco criado depois de a página abrir começa a contar sozinho.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-countdown` `sh-countdown--compact` `sh-countdown--lg` `sh-countdown__block` `sh-countdown__clock` `sh-countdown__ended` `sh-countdown__label` `sh-countdown__summary` `sh-countdown__value`
