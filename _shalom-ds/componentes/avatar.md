# Avatar (sh-avatar)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra quem é a pessoa: a foto ou, sem foto, as iniciais. Várias juntas formam um grupo.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/avatar.html`.

## Exemplo para copiar

```html
<div class="sh-cluster">
  <span class="sh-avatar" aria-hidden="true"><span class="sh-avatar__initials">JA</span></span>
  <div>
    <p class="sh-title-sm">Joana Alves</p>
    <p class="sh-body-sm sh-text-muted">Coordena a célula São José</p>
  </div>
</div>
```

## Quando usar

### Use quando

- Uma pessoa aparece numa lista, numa escala ou no topo de um perfil, ao lado do nome.
- Várias pessoas de uma equipe precisam caber em pouco espaço.

### Prefira outra peça quando

- É a conta de quem entrou, com menu de sair: [Menu da pessoa](user-menu.md).
- É uma imagem grande, com legenda ou crédito: [Foto e vídeo](media.md).
- Cada pessoa tem dado e ação na mesma linha: monte com [Lista](list.md) e ponha o avatar dentro.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-avatar` | Sim | A moldura. É `<span>` quando só mostra, `<a href>` ou `<button>` quando se toca |
| `sh-avatar__img` | Se houver foto | A foto, cortada para preencher a moldura |
| `sh-avatar__initials` | Se não houver foto | Uma ou duas letras, mostradas em maiúsculas |
| `sh-avatar-group` | Se forem várias pessoas | A lista que sobrepõe os avatares. É `<ul>` com um `<li>` por pessoa |
| `sh-avatar-group__more` | Se sobrar gente | O último da fila, com o número de quem ficou de fora |

Cada avatar leva a foto ou as iniciais, nunca as duas.

## Variantes

| Classe | Lado | Quando usar |
|---|---|---|
| `sh-avatar--sm` | 32 | Linha densa e menu |
| Sem classe ou `sh-avatar--md` | 40 | A maioria dos casos |
| `sh-avatar--lg` | 48 | Cartão de pessoa |
| `sh-avatar--xl` | 64 | Topo de perfil |

| Classe | Como é | Quando usar |
|---|---|---|
| Sem classe | Fundo suave da marca | O padrão |
| `sh-avatar--accent` | Cor de destaque | Marcar um papel, como quem prega. Escreva o papel ao lado do nome |
| `sh-avatar--inverse` | Cores invertidas | Destacar uma pessoa entre as demais |
| `sh-avatar--square` | Canto menor, proporcional ao tamanho | Quando a foto pede mais quadro, como a de um grupo ou de um lugar |

```html
<ul class="sh-avatar-group" aria-label="Equipe da vigília: Joana, Marcos, Ana e mais 7 pessoas">
  <li><span class="sh-avatar" aria-hidden="true"><img class="sh-avatar__img" src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23184e7f'/%3E%3Ccircle cx='32' cy='25' r='12' fill='%23fae088'/%3E%3Cpath d='M9 64c0-13 10-23 23-23s23 10 23 23Z' fill='%23fbc456'/%3E%3C/svg%3E" alt=""></span></li>
  <li><span class="sh-avatar" aria-hidden="true"><img class="sh-avatar__img" src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2347698c'/%3E%3Ccircle cx='32' cy='25' r='12' fill='%23fae088'/%3E%3Cpath d='M9 64c0-13 10-23 23-23s23 10 23 23Z' fill='%23fbc456'/%3E%3C/svg%3E" alt=""></span></li>
  <li><span class="sh-avatar" aria-hidden="true"><img class="sh-avatar__img" src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2312314f'/%3E%3Ccircle cx='32' cy='25' r='12' fill='%23fae088'/%3E%3Cpath d='M9 64c0-13 10-23 23-23s23 10 23 23Z' fill='%23fbc456'/%3E%3C/svg%3E" alt=""></span></li>
  <li><span class="sh-avatar sh-avatar-group__more" aria-hidden="true"><span class="sh-avatar__initials">+7</span></span></li>
</ul>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parado | `<span>` | Só mostra a pessoa |
| Clicável | `<a href>` ou `<button type="button">` | Recebe o Tab e responde ao toque |
| Ponteiro em cima | Automático no clicável | O contorno vira a cor da marca |
| Foco | Automático pelo teclado | Anel de foco por cima dos vizinhos do grupo |

## No celular

- O tamanho não muda com a tela. Para economizar espaço, use `sh-avatar--sm`.
- O grupo não quebra linha sozinho. Mostre poucas pessoas e some o resto em `sh-avatar-group__more`.

## Acessibilidade

- Com as iniciais ao lado do nome, o avatar leva `aria-hidden="true"`: o leitor de tela já lê o nome.
- Foto sozinha: `alt` com o nome da pessoa. Foto ao lado do nome escrito: `alt=""`.
- O grupo leva `aria-label` no `<ul>` dizendo quem está nele, porque os avatares ficam escondidos do leitor.
- Avatar clicável precisa de `aria-label` com o destino ou a ação. A área de toque é de 44 em qualquer tamanho.

## Regras

- **Sempre:** o nome escrito junto das iniciais. Duas letras não identificam ninguém.
- **Sempre:** foto e nome inventados em exemplo, teste e protótipo.
- **Nunca:** avatar como o único jeito de dizer quem é responsável por um horário ou tarefa.
- **Nunca:** círculo ou raio próprios por CSS da página.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-avatar-size` | Lado do avatar | `2.5rem` |
| `--sh-avatar-font-size` | Tamanho das iniciais | `var(--sh-font-size-sm)` |
| `--sh-avatar-bg` | Fundo | `var(--sh-surface-brand-subtle)` |
| `--sh-avatar-fg` | Cor das iniciais | `var(--sh-text-brand)` |
| `--sh-avatar-border` | Cor do contorno fino | `var(--sh-border-subtle)`, que é transparente |
| `--sh-avatar-radius` e `--sh-avatar-corner` | Raio e canto, sempre os dois juntos | `var(--sh-radius-pill)` e `var(--sh-corner-control)` |
| `--sh-avatar-overlap` | Quanto um cobre o outro no grupo | `0.85rem` com foto. Com iniciais é menor, conforme o tamanho, para as letras não serem cobertas |
| `--sh-avatar-ring` | Anel que separa os vizinhos no grupo. Use a cor do campo de trás | `var(--sh-surface-default)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-avatar` `sh-avatar--accent` `sh-avatar--inverse` `sh-avatar--lg` `sh-avatar--md` `sh-avatar--sm` `sh-avatar--square` `sh-avatar--xl` `sh-avatar__img` `sh-avatar__initials` `sh-avatar-group` `sh-avatar-group__more`
