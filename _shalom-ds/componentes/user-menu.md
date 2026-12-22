# Menu da pessoa (sh-user-menu)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

A foto de quem entrou, com nome e papel. Ao toque, abre o perfil, o que é da pessoa e a saída.

Família: Estrutura e navegação. Script: `/ds/v3/js/shalom-ds-navigation.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/user-menu.html`.

## Exemplo para copiar

```html
<div class="sh-user-menu">
  <button type="button" class="sh-user-menu__trigger" aria-haspopup="menu" aria-expanded="false" data-sh-menu-toggle="#menu-conta">
    <span class="sh-avatar sh-avatar--sm" aria-hidden="true"><span class="sh-avatar__initials">MR</span></span>
    <span class="sh-user-menu__info">
      <span class="sh-user-menu__name">Marta Ribeiro</span>
      <span class="sh-user-menu__role">Coordenadora de célula</span>
    </span>
    <i data-sh-icon="descer" class="sh-user-menu__caret"></i>
  </button>
  <div class="sh-menu sh-menu--end" id="menu-conta" role="menu" aria-label="Minha conta" hidden>
    <p class="sh-user-menu__identity" aria-hidden="true">
      <span class="sh-user-menu__name">Marta Ribeiro</span>
      <span class="sh-user-menu__role">Coordenadora de célula</span>
    </p>
    <a class="sh-menu__item" role="menuitem" href="/perfil"><i data-sh-icon="perfil" class="sh-menu__icon"></i>Meu perfil</a>
    <a class="sh-menu__item" role="menuitem" href="/inscricoes"><i data-sh-icon="inscricoes" class="sh-menu__icon"></i>Minhas inscrições</a>
    <hr class="sh-menu__separator" role="separator">
    <button type="button" class="sh-menu__item sh-menu__item--danger" role="menuitem"><i data-sh-icon="sair" class="sh-menu__icon"></i>Sair</button>
  </div>
</div>
```

## Quando usar

### Use quando

- A pessoa entrou no sistema e precisa chegar ao perfil e sair.
- No alto do painel, na [Casca do sistema](app-shell.md).

### Prefira outra peça quando

- São ações sobre um item, sem identidade: [Menu](menu.md).
- É só mostrar quem é a pessoa, sem ações: [Avatar](avatar.md).
- São os lugares do sistema: [Navegação](nav.md).
- Ninguém entrou ainda: um [Botão](btn.md) “Entrar”.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-user-menu` | Sim | O bloco, em volta do botão e do menu |
| `sh-user-menu__trigger` | Sim | O `<button>` que abre o menu |
| `sh-avatar` | Sim | A foto ou as iniciais, no [Avatar](avatar.md) pequeno |
| `sh-user-menu__info` | Se o botão não tiver `aria-label` | Nome e papel no botão. É o nome que o leitor de tela fala |
| `sh-user-menu__name` | Sim | O nome, no botão e no menu |
| `sh-user-menu__role` | Não | O papel na missão |
| `sh-user-menu__caret` | Não | A seta, que vira com o menu aberto |
| `sh-menu` | Sim | O [Menu](menu.md) com as ações, ligado ao botão pelo `id` |
| `sh-user-menu__identity` | Sim | Nome e papel dentro do menu, para quando o botão mostra só a foto |

## Variantes

| Situação | O que muda | Quando usar |
|---|---|---|
| Sem classe | Foto, nome, papel e seta | Onde há largura |
| `sh-user-menu--compact` | Só a foto. O nome vai para dentro do menu | No cabeçalho, ao lado de outras ações |
| Compacto sem `sh-user-menu__info` | Igual à vista. O nome vem do `aria-label` do botão | Quando não dá para escrever o bloco de nome |
| Tela abaixo de `30rem` | Foto e seta. O nome vai para o menu | Automático |
| [Casca do sistema](app-shell.md) recolhida, no computador | O nome sai do botão e vai para o menu | Automático |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parado | `aria-expanded="false"` | Sem fundo |
| Cursor em cima e apertado | Automático | Fundo suave, mais forte no toque |
| Aberto | `aria-expanded="true"`, trocado pelo script | Fundo marcado, seta virada, foco no primeiro item |
| Foco pelo teclado | Automático | Anel de foco |

## Celular

- Abaixo de 480px o botão fica só com a foto e a seta. Nome e papel aparecem no alto do menu aberto.
- O menu abre abaixo do botão e vira para cima quando não cabe, como no pé do menu lateral.

## Acessibilidade

- Escreva `aria-haspopup="menu"` e `aria-expanded="false"` no HTML. O script só troca o segundo.
- Com o menu aberto: setas andam entre os itens, `Home` e `End` vão às pontas, `Esc` fecha e devolve o foco ao botão, `Tab` fecha.
- Clicar fora fecha. Abrir um menu fecha o outro.
- Mesmo escondido da vista, o bloco de nome continua no nome do botão.
- O `sh-user-menu__identity` leva `aria-hidden="true"`: o leitor de tela já ouviu o nome no botão.
- Nome comprido é cortado no botão e aparece inteiro dentro do menu.

## Regras

- **Sempre:** “Sair” por último, depois de um separador, com `sh-menu__item--danger`.
- **Sempre:**`sh-user-menu__identity` dentro do menu.
- **Sempre:**`aria-label` no botão sem `sh-user-menu__info`.
- **Nunca:** o botão no pé da tela: o menu abre para baixo e fica fora da vista.
- **Nunca:** o e-mail no lugar do nome.

## Referência

| Atributo ou evento | Onde | O que faz |
|---|---|---|
| `data-sh-menu-toggle="#id"` | Botão | Abre e fecha o menu daquele `id` |
| `sh:menu-open` | `sh-menu` | Antes de abrir. `detail.trigger` é o botão. `preventDefault()` impede |
| `sh:menu-close` | `sh-menu` | Antes de fechar. `preventDefault()` impede |
| `ShalomDSNavigation.closeAllMenus()` | Script | Fecha o menu aberto |

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-menu-min-width` | Largura mínima do menu | `12rem` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-user-menu` `sh-user-menu--compact` `sh-user-menu__caret` `sh-user-menu__identity` `sh-user-menu__info` `sh-user-menu__name` `sh-user-menu__role` `sh-user-menu__trigger`
