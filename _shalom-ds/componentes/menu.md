# Menu (sh-menu)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Guarda várias ações sobre a mesma coisa atrás de um botão. Abre com um toque e fecha com Esc ou tocando fora.

Família: Ações. Script: `/ds/v3/js/shalom-ds-navigation.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/menu.html`.

## Exemplo para copiar

```html
<div style="position: relative; display: inline-block">
  <button type="button" class="sh-btn" aria-haspopup="menu" aria-expanded="false" data-sh-menu-toggle="#acoes-inscricao">
    <span class="sh-btn__label">Ações da inscrição</span>
    <i data-sh-icon="descer" class="sh-btn__icon"></i>
  </button>
  <div class="sh-menu" id="acoes-inscricao" role="menu" aria-label="Ações da inscrição de Ana Ribeiro" hidden>
    <a class="sh-menu__item" role="menuitem" href="/ds/v3/"><i data-sh-icon="editar" class="sh-menu__icon"></i>Editar inscrição</a>
    <button type="button" class="sh-menu__item" role="menuitem"><i data-sh-icon="baixar" class="sh-menu__icon"></i>Baixar comprovante</button>
    <hr class="sh-menu__separator" role="separator">
    <button type="button" class="sh-menu__item sh-menu__item--danger" role="menuitem"><i data-sh-icon="excluir" class="sh-menu__icon"></i>Excluir inscrição</button>
  </div>
</div>
```

## Quando usar

### Use quando

- São várias ações sobre o mesmo item, como uma inscrição ou uma célula.
- As ações são curtas e usadas de vez em quando.

### Prefira outra peça quando

- É uma ação só, ou a mais usada: [Botão](btn.md), à vista.
- É escolher um valor num formulário: [Seleção](select.md).
- É o menu de quem entrou: [Menu da pessoa](user-menu.md).
- O painel tem campos ou texto: [Painel ancorado](popover.md).
- No celular, a lista é longa: [Folha](sheet.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| Botão que abre | Sim | Leva `data-sh-menu-toggle` com `#` e o `id` do menu. Leva também `aria-haspopup="menu"` e `aria-expanded="false"` |
| `sh-menu` | Sim | A caixa que abre. Leva `id`, `role="menu"`, nome e `hidden`. Vem logo depois do botão |
| `sh-menu__item` | Sim | Cada ação, com `role="menuitem"`. `<a>` para ir a outra página, `<button>` para agir |
| `sh-menu__icon` | Não | Ícone antes do texto |
| `sh-menu__separator` | Não | Linha que separa grupos de ações |
| `sh-menu__group` | Não | Junta ações de um assunto, com `role="group"` |
| `sh-menu__group-label` | Se houver grupo com título | O título do grupo, ligado por `aria-labelledby` |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Só `sh-menu` | Alinha pelo começo do botão. De 12rem a 20rem de largura | O padrão |
| `sh-menu--end` | Alinha pelo fim do botão | Botão encostado na direita |
| `sh-menu--wide` | Mínimo de 18rem | Textos mais longos |
| `sh-menu--with-icons` | Alinha o texto de quem não tem ícone com o dos outros | Lista que mistura itens com e sem ícone |

```html
<div class="sh-menu sh-menu--end" id="acoes-escala" role="menu" aria-label="Ações da escala" hidden>
  <button type="button" class="sh-menu__item" role="menuitem">Imprimir escala</button>
</div>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Fechado | `hidden` no menu | Não aparece |
| Aberto | Toque no botão | Tira o `hidden`, põe `aria-expanded="true"` e foca o primeiro item. Abrir outro menu fecha este |
| Item desabilitado | `aria-disabled="true"` | Perde a cor e as setas pulam. O toque ainda chega ao seu script: ignore |
| Item de perigo | `sh-menu__item--danger` | Texto e ícone na cor de perigo |

## No celular

O menu abre embaixo do botão, com no máximo 90% da largura da tela. Cada item tem 44 de altura. Quando falta espaço embaixo, ele vira para cima (em navegador sem posicionamento por âncora, abre sempre embaixo).

## Acessibilidade

- Enter, Espaço, seta para baixo ou toque no botão abrem.
- Com o menu aberto, setas para cima e para baixo andam pelos itens; Home e End vão ao primeiro e ao último.
- Esc fecha e devolve o foco ao botão. Tab fecha e segue adiante. Tocar fora também fecha.
- Dê nome ao menu com `aria-label`. No botão só com ícone, também.

## Regras

- **Sempre:** um `id` por menu, igual ao do `data-sh-menu-toggle` do botão.
- **Sempre:** o menu logo depois do botão, os dois numa caixa com `position: relative`.
- **Sempre:** confirme antes de apagar, numa [Janela](modal.md).
- **Nunca:** menu dentro de menu, nem campo de formulário dentro dele.
- **Nunca:** a ação principal da tela escondida no menu.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-menu-min-width` | Largura mínima | `12rem`, ou `18rem` no largo |
| `--sh-menu-bg` | Fundo | `var(--sh-surface-raised)` |
| `--sh-menu-shadow` | Sombra | `var(--sh-shadow-float)` |
| `--sh-menu-radius` e `--sh-menu-corner` | Raio e canto, os dois juntos | `var(--sh-radius-surface)` e `var(--sh-corner-surface)` |

| Atributo, evento ou chamada | Onde | Para quê |
|---|---|---|
| `data-sh-menu-toggle` | No botão | Abrir e fechar o menu apontado |
| `sh:menu-open` | Sai do menu | Antes de abrir. `detail.trigger` é o botão. `preventDefault()` impede |
| `sh:menu-close` | Sai do menu | Antes de fechar. `preventDefault()` mantém aberto |
| `ShalomDSNavigation.closeAllMenus()` | No seu script | Fechar o menu aberto. O foco volta ao botão se estava no menu |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-menu` `sh-menu--end` `sh-menu--wide` `sh-menu--with-icons` `sh-menu__group` `sh-menu__group-label` `sh-menu__icon` `sh-menu__item` `sh-menu__item--danger` `sh-menu__separator`
