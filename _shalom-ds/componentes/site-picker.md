# Troca de site (sh-site-picker)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra qual site ou evento a pessoa está editando no painel e deixa trocar. Fica na barra de cima.

Família: Estrutura e navegação. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/site-picker.html`.

## Exemplo para copiar

```html
<div class="sh-site-picker">
  <i data-sh-icon="site" class="sh-site-picker__icon"></i>
  <div class="sh-select sh-select--sm" data-sh-select>
    <label class="sh-visually-hidden" for="site-em-edicao">Site em edição</label>
    <input type="hidden" id="site-em-edicao" name="site" value="santa-maria">
    <div data-sh-option data-sh-value="asa-sul">Shalom Asa Sul</div>
    <div data-sh-option data-sh-value="taguatinga">Shalom Taguatinga</div>
    <div data-sh-option data-sh-value="santa-maria" aria-selected="true">Shalom Santa Maria</div>
    <div data-sh-option data-sh-value="retiro">Retiro de jovens 2027</div>
  </div>
</div>
```

## Quando usar

**Use quando:**

- o painel administra mais de um site ou evento;
- a escolha vale para a tela inteira e precisa ficar à vista.

**Prefira outra peça quando:**

- a escolha é um campo de formulário: [Seleção](select.md);
- são duas a quatro opções curtas, com espaço na barra: [Alternador](segmented.md);
- o que se abre é o perfil de quem entrou: [Menu da pessoa](user-menu.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-site-picker` | Sim | Junta o ícone e a lista e limita a largura |
| `sh-select` | Sim | A lista que abre, com `data-sh-select` |
| `label` escondido | Sim | Dá nome à lista para o leitor de tela |
| `input type="hidden"` | Sim | Guarda o site escolhido. Precisa de `name` |
| Opções da lista | Sim | Um `div` por site, com `data-sh-option` e `data-sh-value` |
| `sh-site-picker__icon` | Não | Ícone de contexto, na cor suave |

## Variantes

| Forma | Como ligar | Quando usar |
|---|---|---|
| Pequena | `sh-select--sm` | Na barra de cima. É a forma do exemplo |
| Com busca | `data-sh-searchable` | Muitos sites e eventos |

```html
<div class="sh-site-picker">
  <i data-sh-icon="site" class="sh-site-picker__icon"></i>
  <div class="sh-select sh-select--sm" data-sh-select data-sh-searchable>
    <label class="sh-visually-hidden" for="site-com-busca">Site em edição</label>
    <input type="hidden" id="site-com-busca" name="site" value="asa-sul">
    <div data-sh-option data-sh-value="asa-sul" aria-selected="true">Shalom Asa Sul</div>
    <div data-sh-option data-sh-value="taguatinga">Shalom Taguatinga</div>
    <div data-sh-option data-sh-value="santa-maria">Shalom Santa Maria</div>
    <div data-sh-option data-sh-value="retiro">Retiro de jovens 2027</div>
    <div data-sh-option data-sh-value="vigilia">Vigília de Pentecostes</div>
    <div data-sh-option data-sh-value="livraria">Livraria da missão</div>
    <div data-sh-option data-sh-value="lanchonete">Lanchonete da missão</div>
  </div>
</div>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Fechado | Automático | Mostra o site atual |
| Aberto | Clique, Enter, Espaço ou seta | A lista abre embaixo, ou em cima se não couber |
| Escolhido | `aria-selected="true"` na opção e o mesmo valor no campo escondido | A opção leva a marca de escolhida |
| Opção desligada | `aria-disabled="true"` na opção | Não pode ser escolhida |
| Desligado | `disabled` no campo escondido | O botão não abre |

```html
<div class="sh-site-picker">
  <i data-sh-icon="site" class="sh-site-picker__icon"></i>
  <div class="sh-select sh-select--sm" data-sh-select>
    <label class="sh-visually-hidden" for="site-unico">Site em edição</label>
    <input type="hidden" id="site-unico" name="site" value="asa-sul" disabled>
    <div data-sh-option data-sh-value="asa-sul" aria-selected="true">Shalom Asa Sul</div>
  </div>
</div>
```

## No celular

- A peça encolhe junto com a barra de cima.
- O botão pequeno é mais baixo que o padrão e mantém a área de toque de 44.
- Use nomes curtos: eles são lidos num espaço estreito.

## Acessibilidade

- O script cria um botão de papel `combobox` e uma lista `listbox`, com `aria-expanded` e `aria-selected`.
- Setas, Enter, Espaço, Home e End abrem a lista e movem a escolha. Digitar o começo do nome salta até ele.
- Esc fecha sem trocar. Tab confirma a opção em destaque e sai, então a troca também acontece por Tab.
- O `label` é obrigatório. O ícone é enfeite e o leitor de tela pula.
- Sem o script não aparece lista nenhuma. Se a troca for essencial, ofereça links para os sites.

## Regras

- **Sempre:** um site já escolhido ao abrir a tela.
- **Sempre:** avise antes de trocar se houver alteração sem salvar. Use `preventDefault()` no evento para segurar a troca.
- **Nunca:**`<select>` do navegador no lugar.
- **Nunca:** mais de uma troca de site na mesma tela.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-site-picker-w` | Largura máxima | `16rem` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-select` | `sh-select` | Monta a lista |
| `data-sh-option` e `data-sh-value` | Cada site | Opção e valor |
| `data-sh-searchable` | `sh-select` | Campo de busca no topo da lista |
| `data-sh-placeholder` | `sh-select` | Texto quando nada está escolhido |

| Evento | Quando | Detalhe |
|---|---|---|
| `sh:select:change` | Antes de trocar. `preventDefault()` mantém o site atual | `value`, `label`, `previous`, `multiple` |
| `sh:select:open` | Antes de abrir | Sem dados |
| `sh:select:close` | Ao fechar | Sem dados |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-site-picker` `sh-site-picker__icon`
