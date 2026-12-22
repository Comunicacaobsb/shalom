# Trilha (sh-breadcrumb)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra o caminho até a página atual, com volta para cada nível acima.

Família: Estrutura e navegação. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/breadcrumb.html`.

## Exemplo para copiar

```html
<nav aria-label="Trilha">
  <ol class="sh-breadcrumb">
    <li class="sh-breadcrumb__item"><a class="sh-breadcrumb__link" href="/">Início</a></li>
    <li class="sh-breadcrumb__sep" aria-hidden="true">/</li>
    <li class="sh-breadcrumb__item"><a class="sh-breadcrumb__link" href="/eventos">Eventos</a></li>
    <li class="sh-breadcrumb__sep" aria-hidden="true">/</li>
    <li class="sh-breadcrumb__item" aria-current="page">Retiro de jovens</li>
  </ol>
</nav>
```

## Quando usar

### Use quando

- A página fica dois ou mais níveis abaixo do começo.
- A pessoa pode ter chegado por um link direto e precisa saber onde está.

### Prefira outra peça quando

- São os lugares principais do sistema: [Navegação](nav.md).
- São partes do mesmo assunto na mesma tela: [Abas](tabs.md).
- São etapas de uma inscrição: [Etapas](stepper.md).
- São páginas de uma mesma lista: [Paginação](pagination.md).
- Só há um nível para voltar: use o `sh-back-link`, nesta página.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-breadcrumb` | Sim | O `<ol>` dos níveis, dentro de um `<nav aria-label="Trilha">` |
| `sh-breadcrumb__item` | Sim | Um `<li>` por nível. O último leva `aria-current="page"` e não tem link |
| `sh-breadcrumb__link` | Sim | O link de cada nível acima do atual |
| `sh-breadcrumb__sep` | Sim | Um `<li aria-hidden="true">` com a barra, só entre dois níveis. O CSS não desenha o separador sozinho |
| `sh-back-link` | Se a tela volta um só nível | O link de voltar |
| `<span>` com o texto | Sim | O destino, escrito. Não leva classe |
| `sh-back-link__icon` | Não | A seta, com o ícone `voltar` |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Nível atual | `aria-current="page"` no `sh-breadcrumb__item` | Texto forte, sem link |
| Nível acima | `sh-breadcrumb__link` com `href` | Texto apagado, clicável |
| Cursor em cima | Automático | Na trilha, cor da marca e sublinhado. No link de voltar, cor da marca e a seta anda um pouco |
| Foco | Automático, pelo teclado | Anel de foco |

## Voltar um nível

O `sh-back-link` é uma linha só: seta e nome do destino. Fica no alto da página, no lugar da trilha, quando há um único caminho de volta.

```html
<a class="sh-back-link" href="/eventos">
  <i data-sh-icon="voltar" class="sh-back-link__icon"></i>
  <span>Voltar para Eventos</span>
</a>
```

## No celular

A trilha quebra de linha quando não cabe, e nenhum nível é escondido. Com nomes longos, prefira o `sh-back-link`.

## Acessibilidade

- A lista ordenada informa quantos níveis há e a ordem entre eles.
- O separador leva `aria-hidden="true"` para o leitor de tela não dizer “barra”.
- `aria-current="page"` anuncia o nível atual.
- Os links têm área de toque de 44px, e o link de voltar tem 44px de altura.
- Quem monta dá o `aria-label` ao `<nav>`.

## Regras

- **Sempre:** nomes iguais aos títulos das páginas de destino.
- **Sempre:** o destino no link de voltar, como “Voltar para Eventos”.
- **Nunca:** link no nível atual.
- **Nunca:** separador antes do primeiro nível ou depois do último.
- **Nunca:** só “Voltar”.

## Referência

A peça não tem ajuste `--sh-*` próprio, script nem eventos.

| Atributo | Onde | O que faz |
|---|---|---|
| `aria-label` | `<nav>` | Nomeia a trilha |
| `aria-current="page"` | `sh-breadcrumb__item` | Marca o nível atual |
| `aria-hidden="true"` | `sh-breadcrumb__sep` | Tira a barra da leitura |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-breadcrumb` `sh-breadcrumb__item` `sh-breadcrumb__link` `sh-breadcrumb__sep` `sh-back-link` `sh-back-link__icon`
