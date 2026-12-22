# Filtro em pílula (sh-chip)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Filtro que liga e desliga com um toque. Cada pílula vale sozinha: dá para ligar várias ao mesmo tempo. A ligada enche de cor.

Família: Ações. Script: `/ds/v3/js/shalom-ds.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/chip.html`.

## Exemplo para copiar

```html
<div class="sh-cluster" role="group" aria-label="Filtrar células por dia">
  <button type="button" class="sh-chip" data-sh-toggle aria-pressed="true">Terça</button>
  <button type="button" class="sh-chip" data-sh-toggle aria-pressed="false">Quarta</button>
  <button type="button" class="sh-chip" data-sh-toggle aria-pressed="false">Quinta</button>
</div>
```

## Quando usar

### Use quando

- A pessoa filtra uma lista por dia, grupo ou situação, e o resultado muda na hora.
- Dá para combinar vários filtros.
- É preciso mostrar um filtro aplicado e deixar tirar.

### Prefira outra peça quando

- É trocar a visão, uma por vez: [Alternador](segmented.md).
- A palavra só informa e não se toca: [Selo](badge.md).
- É uma escolha de formulário, que vale depois de salvar: [Caixa de marcar](checkbox.md).
- É uma ação, como salvar ou inscrever: [Botão](btn.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-chip` | Sim | A pílula, com o nome escrito dentro. No filtro, é um `<button>`. Na que se remove, é um `<span>` |
| `sh-chip__icon` | Não | Um ícone de ação antes do nome |
| `sh-chip__remove` | Se o filtro puder ser tirado | O botão de tirar, dentro da pílula em `<span>` |

## Variantes

| Forma | Como é | Quando usar |
|---|---|---|
| Sem classe extra | 36 de altura, com área de toque de 44 | O padrão |
| `sh-chip--sm` | 32 de altura e letra menor | Barra com muitos filtros |
| Com `sh-chip__icon` | Ícone antes do nome | Quando o ícone ajuda a reconhecer |
| Com `sh-chip__remove` | Nome e botão de tirar | Mostrar um filtro já aplicado |

```html
<span class="sh-chip" data-sh-dismissible>
  Taguatinga
  <button type="button" class="sh-chip__remove" data-sh-dismiss aria-label="Tirar o filtro Taguatinga">
    <i data-sh-icon="fechar" data-sh-icon-size="16"></i>
  </button>
</span>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Desligada | `aria-pressed="false"` | Fundo suave, sem contorno |
| Ligada | `aria-pressed="true"`. Numa lista de escolha, `aria-selected="true"` | Enche com a cor principal |
| Desabilitada | `disabled`, ou `aria-disabled="true"` | Perde a cor e não muda com o toque |
| Removida | Toque em `sh-chip__remove` | A pílula some e recebe `hidden`. O foco vai para a caixa em volta |

## No celular

Com `sh-cluster`, as pílulas passam para a linha de baixo quando não cabem. O desenho é o mesmo, e o toque continua com 44.

## Acessibilidade

- Espaço e Enter ligam e desligam, porque a pílula é um botão.
- O leitor de tela fala o estado por `aria-pressed`. Deixe o nome igual ligado ou desligado.
- Dê um nome ao grupo com `role="group"` e `aria-label`.
- O botão de tirar precisa de `aria-label` dizendo qual filtro sai.
- Se o resultado muda na hora, mostre quantos itens ficaram numa área com `role="status"`.

## Regras

- **Sempre:**`aria-pressed` desde o início, mesmo desligada.
- **Sempre:** no ícone, use um de ação, como `filtrar`.
- **Nunca:** um botão dentro de outro. A pílula removível é um `<span>`.
- **Nunca:** classe como `is-active` para marcar a ligada.
- **Nunca:** cor própria para cada filtro. A cor diz só se está ligado.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-chip-size` | Altura do desenho | `2.25rem` |
| `--sh-chip-padding-inline` | Respiro dos lados | `var(--sh-space-4)` |
| `--sh-chip-font-size` | Tamanho do texto | `var(--sh-font-size-sm)` |
| `--sh-chip-bg`, `--sh-chip-fg`, `--sh-chip-border` e `--sh-chip-bg-hover` | Cores. Os estados já trocam sozinhos | Cores do tema |

| Atributo, evento ou chamada | Onde | Para quê |
|---|---|---|
| `data-sh-toggle` | Na pílula | O toque troca `aria-pressed` sozinho |
| `data-sh-dismissible` e `data-sh-dismiss` | Na pílula removível e no botão de tirar | Tirar a pílula da tela |
| `sh:toggle` | Sai da pílula | Filtrar a lista. `detail.pressed` diz se ligou |
| `sh:dismiss` | Sai da pílula removida | Tirar o filtro da busca. `preventDefault()` mantém a pílula |
| `ShalomDS.dismiss(pilula)` | No seu script | Tirar por código |

```js
document.addEventListener('sh:toggle', function (evento) {
  var nome = evento.target.textContent.trim();
  filtrar(nome, evento.detail.pressed);
});
```

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-chip` `sh-chip--sm` `sh-chip__icon` `sh-chip__remove`
