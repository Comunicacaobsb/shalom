# Paginação (sh-pagination)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Divide uma lista longa, como a de inscritos ou de pedidos, em páginas. A pessoa vê onde está e pula para outra.

Família: Estrutura e navegação. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/pagination.html`.

## Exemplo para copiar

```html
<nav aria-label="Páginas dos inscritos no retiro">
  <ul class="sh-pagination">
    <li><a class="sh-pagination__link" aria-label="Página anterior" href="?pagina=1"><i data-sh-icon="voltar" data-sh-icon-size="20"></i></a></li>
    <li><a class="sh-pagination__link" href="?pagina=1" aria-label="Página 1">1</a></li>
    <li><a class="sh-pagination__link" href="?pagina=2" aria-current="page" aria-label="Página 2">2</a></li>
    <li><a class="sh-pagination__link" href="?pagina=3" aria-label="Página 3">3</a></li>
    <li><a class="sh-pagination__link" href="?pagina=4" aria-label="Página 4">4</a></li>
    <li><a class="sh-pagination__link" aria-label="Próxima página" href="?pagina=3"><i data-sh-icon="avancar" data-sh-icon-size="20"></i></a></li>
  </ul>
</nav>
```

## Quando usar

**Use quando:**

- a lista é longa e se lê por partes, como inscritos, pedidos ou doações;
- a pessoa precisa voltar ao mesmo ponto da lista depois.

**Prefira outra peça quando:**

- a pessoa procura um item específico: ofereça antes a [Busca](search.md);
- são os passos de um formulário: [Etapas](stepper.md);
- a ideia é voltar um nível no sistema: [Trilha](breadcrumb.md);
- a lista cabe numa tela: mostre tudo, sem paginar.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-pagination` | Sim | O `<ul>` com os itens, dentro de um `<nav>` com nome |
| `sh-pagination__link` | Sim | Cada número e cada seta, um por `<li>` |
| `sh-pagination__ellipsis` | Se houver páginas puladas | As reticências. Não é clicável e fica escondida do leitor de tela |
| `sh-pagination__link--prev` e `sh-pagination__link--next` | Não | Só identificam as setas para quem lê o código. Não mudam o visual |

## Variantes

Não há classe de variante. O que muda é o conteúdo.

| Forma | Quando usar |
|---|---|
| Todos os números | Poucas páginas, que cabem numa linha |
| Com reticências | Muitas páginas: a primeira, a atual, a última e os vizinhos que couberem |

```html
<nav aria-label="Páginas dos pedidos da livraria">
  <ul class="sh-pagination">
    <li><a class="sh-pagination__link" aria-label="Página anterior" href="?pagina=6"><i data-sh-icon="voltar" data-sh-icon-size="20"></i></a></li>
    <li><a class="sh-pagination__link" href="?pagina=1" aria-label="Página 1">1</a></li>
    <li><span class="sh-pagination__ellipsis" aria-hidden="true">…</span></li>
    <li><a class="sh-pagination__link" href="?pagina=7" aria-current="page" aria-label="Página 7">7</a></li>
    <li><span class="sh-pagination__ellipsis" aria-hidden="true">…</span></li>
    <li><a class="sh-pagination__link" href="?pagina=42" aria-label="Página 42">42</a></li>
    <li><a class="sh-pagination__link" aria-label="Próxima página" href="?pagina=8"><i data-sh-icon="avancar" data-sh-icon-size="20"></i></a></li>
  </ul>
</nav>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Página atual | `aria-current="page"` no link | Fundo cheio na cor de ação. O leitor de tela anuncia a página atual |
| Seta sem destino | `aria-disabled="true"` e `role="link"`, sem `href` | Perde a cor e continua no lugar, para os números não pularem |
| Ponteiro em cima | Automático | Ganha um fundo suave |
| Foco do teclado | Automático | Anel de foco em volta do item |

```html
<nav aria-label="Páginas dos membros da célula">
  <ul class="sh-pagination">
    <li><a class="sh-pagination__link" aria-label="Página anterior" role="link" aria-disabled="true"><i data-sh-icon="voltar" data-sh-icon-size="20"></i></a></li>
    <li><a class="sh-pagination__link" href="?pagina=1" aria-current="page" aria-label="Página 1">1</a></li>
    <li><a class="sh-pagination__link" href="?pagina=2" aria-label="Página 2">2</a></li>
    <li><a class="sh-pagination__link" href="?pagina=3" aria-label="Página 3">3</a></li>
    <li><a class="sh-pagination__link" aria-label="Próxima página" href="?pagina=2"><i data-sh-icon="avancar" data-sh-icon-size="20"></i></a></li>
  </ul>
</nav>
```

## No celular

- Cada item mantém 44 por 44.
- O que não cabe desce para a linha de baixo. Num celular estreito, isso já acontece com sete itens.

## Acessibilidade

- O `<nav>` com `aria-label` diz de que lista são as páginas.
- As setas só têm ícone: o `aria-label` é obrigatório nelas.
- No número, o `aria-label` faz o leitor de tela dizer “Página 3” em vez de só “3”.
- A página atual se reconhece pelo fundo cheio e por `aria-current`.
- A tecla Tab passa por cada link. Enter abre a página.

## Regras

- **Sempre:** um único item com `aria-current="page"`.
- **Sempre:** link com `href` para trocar de página.
- **Nunca:**`href` em seta desligada. O atributo `aria-disabled` sozinho não impede o clique.
- **Nunca:** carregar a próxima página sozinho, sem a pessoa pedir.

## Referência

| Atributo | Onde | O que faz |
|---|---|---|
| `aria-label` | `<nav>`, setas e números | Dá nome |
| `aria-current="page"` | Link da página atual | Marca e pinta o item |
| `aria-disabled="true"` | Seta sem destino | Tira a cor e o ponteiro de clique |
| `aria-hidden="true"` | Reticências | Esconde do leitor de tela |

A peça não tem ajuste próprio nem script.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-pagination` `sh-pagination__ellipsis` `sh-pagination__link` `sh-pagination__link--next` `sh-pagination__link--prev`
