# Lista (sh-list)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra um item por linha, com imagem, título, detalhe e ações. Serve para cuidar de inscritos, servos, avisos e produtos da livraria ou da lanchonete.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/list.html`.

## Exemplo para copiar

```html
<ul class="sh-list" aria-label="Inscritos no retiro">
  <li class="sh-list__row">
    <span class="sh-avatar" aria-hidden="true"><span class="sh-avatar__initials">AL</span></span>
    <div class="sh-list__main">
      <a class="sh-list__title" href="/inscritos/ana-lima">Ana Lima</a>
      <p class="sh-list__sub">Célula Santa Clara</p>
    </div>
    <div class="sh-list__meta"><span class="sh-badge sh-badge--success sh-badge--sm">Pago</span></div>
    <div class="sh-list__actions">
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Editar Ana Lima"><i data-sh-icon="editar" class="sh-btn__icon"></i></button>
    </div>
  </li>
  <li class="sh-list__row">
    <span class="sh-avatar" aria-hidden="true"><span class="sh-avatar__initials">BR</span></span>
    <div class="sh-list__main">
      <a class="sh-list__title" href="/inscritos/bruno-rocha">Bruno Rocha</a>
      <p class="sh-list__sub">Célula São José</p>
    </div>
    <div class="sh-list__meta"><span class="sh-badge sh-badge--warning sh-badge--sm">Falta</span></div>
    <div class="sh-list__actions">
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Editar Bruno Rocha"><i data-sh-icon="editar" class="sh-btn__icon"></i></button>
    </div>
  </li>
</ul>
```

## Quando usar

### Use quando

- Cada item tem um nome, um detalhe e talvez uma ou duas ações.
- A pessoa procura um item e age nele.

### Prefira outra peça quando

- Há várias colunas para comparar: [Tabela](table.md).
- Precisa de busca, filtro, seleção em massa e páginas: [Tabela com filtros](datatable.md).
- São dados de um item só: [Ficha de dados](definition.md).
- O que importa é a ordem no tempo: [Linha do tempo](timeline.md).
- Cada item pede imagem grande: [Cartão](card.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-list` | Sim | A lista. É um `<ul>` ou `<ol>` |
| `sh-list__row` | Sim | A linha. É um `<li>` |
| `sh-list__main` | Sim | A coluna do texto, que ocupa o espaço que sobra |
| `sh-list__title` | Sim | O nome do item. `<a href>` se abre alguma coisa, `<button>` se escolhe com um toque, `<label for>` se marca a caixa da linha, `<span>` se não faz nada |
| `sh-list__sub` | Não | O detalhe, numa linha abaixo do título |
| `sh-list__thumb` | Não | Imagem quadrada antes do texto. Para pessoa, use o [Avatar](avatar.md) no mesmo lugar |
| `sh-list__meta` | Não | Informação curta à direita: selo, data, valor. Não quebra linha |
| `sh-list__actions` | Se a linha tem botões | Os botões da linha, no fim |
| `sh-list__select` | Se a pessoa escolhe linhas | Caixa de marcar nativa, `<input type="checkbox">`, filha direta da linha |
| `sh-list__handle` | Não | Pega para arrastar com o ponteiro |
| `sh-list__group-label` | Se a lista é agrupada | Nome do grupo. É um `<li>` ao lado das linhas |

## Variantes

O nome é um `<button>`, e a linha inteira responde. Use numa Folha, para escolher uma pessoa e fechar. A tela Escala com vagas mostra o caminho todo.

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Respiro padrão, texto quebra em quantas linhas precisar | A maior parte das listas |
| `sh-list--compact` | Menos respiro e menos intervalo | Painel lateral e listas longas |
| `sh-list--grouped` | Espaço e linha fina antes de cada `sh-list__group-label`, menos o primeiro | Itens separados por equipe, dia ou situação |
| `sh-list--truncate` | Título e detalhe em uma linha, com reticências | Quando o começo do texto basta e a pessoa pode abrir o item |

```html
<ul class="sh-list sh-list--grouped" aria-label="Servos do retiro">
  <li class="sh-list__group-label">Cozinha</li>
  <li class="sh-list__row">
    <input class="sh-list__select" type="checkbox" aria-label="Selecionar Carla Mendes" checked>
    <div class="sh-list__main"><span class="sh-list__title">Carla Mendes</span><p class="sh-list__sub">Chega às 14h</p></div>
  </li>
  <li class="sh-list__row">
    <input class="sh-list__select" type="checkbox" aria-label="Selecionar Davi Nogueira">
    <div class="sh-list__main"><span class="sh-list__title">Davi Nogueira</span><p class="sh-list__sub">Chega às 15h</p></div>
  </li>
  <li class="sh-list__group-label">Acolhida</li>
  <li class="sh-list__row">
    <input class="sh-list__select" type="checkbox" aria-label="Selecionar Elisa Prado">
    <div class="sh-list__main"><span class="sh-list__title">Elisa Prado</span><p class="sh-list__sub">Chega às 13h</p></div>
  </li>
</ul>
```

```html
<ul class="sh-list sh-list--compact" aria-label="Ordem dos momentos da vigília">
  <li class="sh-list__row">
    <span class="sh-list__handle" aria-hidden="true"><i data-sh-icon="menu"></i></span>
    <div class="sh-list__main"><span class="sh-list__title">Louvor</span></div>
    <div class="sh-list__actions">
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Mover Louvor para cima" disabled><i data-sh-icon="subir" class="sh-btn__icon"></i></button>
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Mover Louvor para baixo"><i data-sh-icon="descer" class="sh-btn__icon"></i></button>
    </div>
  </li>
  <li class="sh-list__row">
    <span class="sh-list__handle" aria-hidden="true"><i data-sh-icon="menu"></i></span>
    <div class="sh-list__main"><span class="sh-list__title">Palavra</span></div>
    <div class="sh-list__actions">
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Mover Palavra para cima"><i data-sh-icon="subir" class="sh-btn__icon"></i></button>
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Mover Palavra para baixo"><i data-sh-icon="descer" class="sh-btn__icon"></i></button>
    </div>
  </li>
  <li class="sh-list__row">
    <span class="sh-list__handle" aria-hidden="true"><i data-sh-icon="menu"></i></span>
    <div class="sh-list__main"><span class="sh-list__title">Adoração</span></div>
    <div class="sh-list__actions">
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Mover Adoração para cima"><i data-sh-icon="subir" class="sh-btn__icon"></i></button>
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Mover Adoração para baixo" disabled><i data-sh-icon="descer" class="sh-btn__icon"></i></button>
    </div>
  </li>
</ul>
```

### Marcar com um toque

Chamada, conferência, lista de compras: a pessoa toca vinte vezes seguidas. Faça do nome o `<label>` da caixa, com `for`, e a linha inteira marca. O nome já é lido junto com a caixa, sem `aria-label`. Um botão em `sh-list__actions` continua funcionando por cima. Deixe a contagem à vista, em [`sh-form-actions--sticky`](form-actions.md). Com iniciais ou foto, a ordem é caixa, [Avatar](avatar.md), nome.

A tela inteira, com contagem, visitante, concluir e corrigir, é Chamada no celular (`telas/chamada.html`). Copie de lá em vez de juntar as partes.

```html
<ul class="sh-list" aria-label="Chamada da célula">
  <li class="sh-list__row">
    <input class="sh-list__select" type="checkbox" id="ch-ana" name="presentes" value="ana" checked>
    <div class="sh-list__main"><label class="sh-list__title" for="ch-ana">Ana Ribeiro</label><p class="sh-list__sub">Veio nas últimas quatro</p></div>
  </li>
  <li class="sh-list__row">
    <input class="sh-list__select" type="checkbox" id="ch-beto" name="presentes" value="beto">
    <div class="sh-list__main"><label class="sh-list__title" for="ch-beto">Beto Farias</label><p class="sh-list__sub">Faltou na semana passada</p></div>
  </li>
  <li class="sh-list__row">
    <input class="sh-list__select" type="checkbox" id="ch-clara" name="presentes" value="clara">
    <div class="sh-list__main"><label class="sh-list__title" for="ch-clara">Clara Nunes</label><p class="sh-list__sub">Primeira vez como membro</p></div>
  </li>
</ul>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Cursor em cima | Automático, em aparelho com cursor | A linha ganha um fundo leve |
| Selecionada | A caixa `sh-list__select` marcada, ou `data-state="selected"` na linha | Fundo de seleção e nome mais pesado. Com a caixa, é automático |
| Aberta ao lado | `data-state="selected"` na linha e `aria-current="true"` no link dela | Mostra qual linha está no painel ao lado. A cor sozinha não conta para quem usa leitor de tela |
| Arrastando | `data-state="dragging"` na linha, posto pelo seu script | Sombra e fundo elevado |
| Desligada | `aria-disabled="true"` na linha, mais `disabled` na caixa e nos botões | Título e detalhe apagados. O atributo da linha não bloqueia clique |

## Mudar a ordem

A peça não move linhas. A sua página move o `<li>` e põe `data-state="dragging"` enquanto a linha é arrastada.

- Ponha os botões de subir e descer em `sh-list__actions`. São eles que funcionam no teclado, no leitor de tela e no toque.
- Desligue o de subir na primeira linha e o de descer na última.
- A `sh-list__handle` é um atalho para o ponteiro. Deixe com `aria-hidden="true"` e sem `tabindex`, porque o teclado já tem os botões.

## No celular

O nome tem prioridade: quando ele ficaria com menos de 9rem, o selo e o botão descem para a linha de baixo, dentro da mesma linha da lista. Mesmo assim, leve um selo curto e um botão. Se há mais ações, junte num [Menu](menu.md).

## Acessibilidade

- Use `<ul>` e `<li>` de verdade. Dê um nome à lista com `aria-label` ou com um título antes dela.
- Numa lista de links, só o título é clicável, com área de toque de 44 de altura. Numa lista de marcar, com o `<label>` no título, a linha inteira responde.
- Todo botão leva o nome do item no `aria-label`, como "Editar Ana Lima".
- Toda `sh-list__select` tem nome: o `<label for>` no título ou um `aria-label` com o nome do item.
- O estado vem escrito no selo ou no detalhe. A cor do fundo sozinha não conta.
- O foco do título e da pega é visível.

## Regras

- **Sempre:** o título dentro de `sh-list__main`.
- **Sempre:** botões de subir e descer quando a ordem muda.
- **Nunca:**`onclick` na linha. Ele disputa o clique com os botões e não tem nome.
- **Nunca:**`href="#"` num título que não leva a lugar nenhum. Use `<span>`.
- **Nunca:**`<div>` com `role="list"` no lugar de `<ul>`.
- **Já resolvido:** o toque duplo. Com `shalom-ds.js` na página, o botão que muda de nome, como Tirar e Escolher, ignora o segundo toque. No Desfazer, que mantém o nome, ponha `data-sh-once`.
- **Sempre:** selo curto na linha, de uma ou duas palavras. O resto vai no detalhe: selo “Atrasado”, detalhe “Era para 15 de dezembro”.
- **Sempre:** telefone como link `tel:`. Se o nome é um botão que cobre a linha, o telefone fica na Folha que ele abre.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-list-main-min` | Largura que o texto exige antes de mandar o botão para a linha de baixo | `9rem`. Com nome curto e botão pequeno, `7rem` |
| `--sh-list-gap` | Intervalo entre as partes da linha | `var(--sh-space-4)`. Na compacta, `var(--sh-space-3)` |
| `--sh-list-padding` | Respiro de cima e de baixo da linha | `var(--sh-space-3)`. Na compacta, `var(--sh-space-2)` |
| `--sh-list-padding-inline` | Respiro dos lados | `var(--sh-space-1)`. Com caixa de marcar, `var(--sh-space-3)` |
| `--sh-list-thumb-size` | Lado da imagem | `2.75rem` |

| Atributo | Onde | Para quê |
|---|---|---|
| `data-state="selected"` | Na linha | Marca a linha como escolhida |
| `data-state="dragging"` | Na linha | Marca a linha que está sendo arrastada |
| `aria-disabled="true"` | Na linha | Apaga título e detalhe |

A peça não tem script nem eventos próprios.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-list` `sh-list--compact` `sh-list--grouped` `sh-list--truncate` `sh-list__actions` `sh-list__group-label` `sh-list__handle` `sh-list__main` `sh-list__meta` `sh-list__row` `sh-list__select` `sh-list__sub` `sh-list__thumb` `sh-list__title`
