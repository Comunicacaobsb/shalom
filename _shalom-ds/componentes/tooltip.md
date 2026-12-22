# Dica (sh-tooltip)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Uma explicação curta que aparece quando a pessoa passa o cursor ou chega com o teclado. Só complementa: o que é preciso saber fica escrito na tela.

Família: Retorno e camadas. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/tooltip.html`.

## Exemplo para copiar

```html
<div class="sh-cluster">
  <span>Comunhão de bens: oferta deste mês</span>
  <span class="sh-tooltip" data-position="top">
    <button type="button" class="sh-btn sh-btn--icon" aria-label="O que é a comunhão de bens" aria-describedby="dica-comunhao">
      <i data-sh-icon="ajuda" class="sh-btn__icon"></i>
    </button>
    <span class="sh-tooltip__bubble" role="tooltip" id="dica-comunhao">A oferta mensal que sustenta a missão.</span>
  </span>
</div>
```

## Quando usar

### Use quando

- Um botão só com ícone merece uma explicação para quem usa mouse ou teclado.
- Uma palavra da missão pede uma frase de apoio, sem ocupar a tela.

### Prefira outra peça quando

- A explicação tem link, botão ou campo: [Painel ancorado](popover.md).
- É a dica de um campo de formulário, que precisa ficar à vista: [Campo](field.md).
- A pessoa precisa ler para não errar: [Aviso](alert.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-tooltip` | Sim | O invólucro em volta do botão e da dica |
| `sh-tooltip__bubble` | Sim | A dica. Leva `role="tooltip"` e um `id` |

Dentro do invólucro vai também o gatilho: um botão ou um link, com `aria-describedby` apontando para o `id` da dica.

## Variantes

| Classe ou atributo | O que muda | Quando usar |
|---|---|---|
| `data-position="top"` ou nenhum | Acima. É o padrão | A maioria dos casos |
| `data-position="bottom"` | Abaixo | Gatilho no alto da tela |
| `data-position="start"` ou `"end"` | Ao lado, antes ou depois | Gatilho com espaço livre ao lado. Sem espaço, a dica vai para baixo |
| `sh-tooltip--instant` | Sem a espera do cursor | Fileira de botões só com ícone |
| `sh-tooltip--wide` | Até 26rem de largura, em vez de 18rem | Duas frases curtas |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Cursor | Passar o mouse no gatilho | Aparece depois de 400 milissegundos. O cursor pode entrar na dica sem ela sumir |
| Foco | Chegar com o teclado | Aparece na hora |
| Dispensada | `Esc`, que põe `data-dismissed="true"` | Some. Volta a valer quando o cursor ou o foco saem |
| Perto da borda | Automático | O script empurra a dica para dentro da tela, por `--sh-tooltip-shift` |

## No celular

- Não há cursor, e o toque nem sempre dá foco ao botão. Conte que a dica pode não aparecer.
- Escreva na tela tudo o que a pessoa precisa saber para decidir.
- A dica nunca passa da largura da tela.

## Acessibilidade

Já vem pronto:

- Aparece com o cursor e com o foco.
- Continua aberta enquanto o cursor está sobre ela.
- A tecla `Esc` dispensa a dica sem tirar o foco. Dentro de uma janela ou folha, fecha só a dica.

Quem monta precisa fazer:

- Ligar o gatilho à dica com `aria-describedby`.
- Usar um gatilho que recebe foco: botão ou link.
- Dar `aria-label` ao botão só com ícone. A dica descreve, mas não dá o nome.

## Regras

- **Sempre:** texto curto, de uma ou duas frases.
- **Sempre:**`role="tooltip"` na dica e `aria-describedby` no gatilho.
- **Nunca:** link, botão ou campo dentro da dica. O teclado não chega neles.
- **Nunca:** a dica como única fonte de uma informação.
- **Nunca:** o atributo `title` junto, que repete o texto em outra caixa.

## Referência

Sem `shalom-ds-surface.js`, a dica continua aparecendo, mas o `Esc` não a dispensa e, perto da borda, ela pode ficar cortada.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-tooltip-width` | Largura máxima | 18rem |
| `--sh-tooltip-delay` | Espera com o cursor | 400ms |
| `--sh-tooltip-delay-focus` | Espera com o foco | 0ms |
| `--sh-tooltip-gap` | Distância do gatilho | `var(--sh-space-2)` |
| `--sh-tooltip-bg` | Fundo da dica | `var(--sh-surface-inverse)` |
| `--sh-tooltip-fg` | Cor do texto | `var(--sh-text-inverse)` |
| `--sh-tooltip-border` | Cor da linha em volta | Transparente |

`--sh-tooltip-shift` é escrito pelo script. Não defina à mão.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-tooltip` `sh-tooltip--instant` `sh-tooltip--wide` `sh-tooltip__bubble`
