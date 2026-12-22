# Texto corrido (sh-prose)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Para artigo, reflexão ou regra: títulos, parágrafos, listas e citações com bom ritmo de leitura.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/prose.html`.

## Exemplo para copiar

```html
<article class="sh-prose">
  <h2 class="sh-prose__title">Antes do retiro</h2>
  <p class="sh-prose__lede">Três cuidados para chegar com o coração disposto.</p>
  <p>O retiro começa no sábado, às 8h, na chácara. Chegue um pouco antes para deixar as malas e encontrar a sua célula.</p>
  <ul class="sh-prose__list">
    <li>Separe a Bíblia e um caderno.</li>
    <li>Avise a equipe se tiver alguma restrição de comida.</li>
    <li>Deixe o celular guardado durante a oração.</li>
  </ul>
  <blockquote class="sh-prose__quote">
    <p>A paz esteja convosco.</p>
    <cite class="sh-prose__cite">João 20,19</cite>
  </blockquote>
  <p class="sh-prose__note">Dúvidas sobre o retiro? Fale com quem coordena a sua célula.</p>
</article>
```

## Quando usar

### Use quando

- A pessoa vai ler um texto de vários parágrafos.
- O texto tem subtítulos, listas ou uma citação.
- O conteúdo vem de um editor e precisa sair formatado.

### Prefira outra peça quando

- São perguntas que se abrem uma a uma: [Sanfona](accordion.md).
- São dados curtos em pares: [Ficha de dados](definition.md).
- É uma mensagem sobre o que acabou de acontecer: [Aviso](alert.md).
- A pessoa vai escrever o texto: [Editor de texto](editor.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-prose` | Sim | A coluna do texto. Limita a largura da linha e dá o espaço entre os blocos |
| `sh-prose__title` | Não | O título do texto, num `<h2>` ou `<h3>` |
| `sh-prose__subtitle` | Não | Abre uma parte do texto, um nível abaixo do título |
| `sh-prose__lede` | Não | A frase de abertura, um pouco maior |
| `sh-prose__list` | Não | Lista com marcadores. Com `sh-prose__list--ordered` num `<ol>`, numerada |
| `sh-prose__quote` | Não | Citação, num `<blockquote>`. É a letra da oração |
| `sh-prose__cite` | Se a citação tem fonte | De onde vem a citação, num `<cite>` |
| `sh-prose__note` | Não | Um aparte curto, num campo de cor |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem variante | Linha de cerca de 66 caracteres | O uso comum |
| `sh-prose--narrow` | Linha de cerca de 44 | Coluna lateral e textos curtos |
| `sh-prose--wide` | Linha de cerca de 81 | Regulamento ou texto longo em tela grande |
| `sh-prose--center` | Tudo no centro | Título com uma citação curta. Evite em parágrafos e listas |
| `sh-prose--loose` | Mais espaço entre os blocos | Textos de oração e de reflexão |

```html
<div class="sh-prose">
  <h2 class="sh-prose__title">Comunhão de bens</h2>
  <p>É a partilha que sustenta a missão. Cada pessoa oferece o que pode, com liberdade.</p>
  <h3 class="sh-prose__subtitle">Como participar</h3>
  <ol class="sh-prose__list sh-prose__list--ordered">
    <li>Escolha um valor que caiba no seu mês.</li>
    <li>Entregue na secretaria ou envie por PIX.</li>
    <li>Guarde o <a href="/comunhao/comprovantes">comprovante</a>.</li>
  </ol>
</div>
```

## Texto vindo de editor

O HTML de um editor ou de um Markdown não traz classes nas partes. Ponha só `sh-prose` em volta: títulos, parágrafos, listas, links, citações e tabelas saem formatados. Detalhe em Tipografia.

```html
<div class="sh-prose">
  <h2>Célula de acolhida</h2>
  <p>A célula se reúne às <strong>quartas-feiras</strong>, na casa de uma das famílias.</p>
  <ul>
    <li>Louvor e oração.</li>
    <li>Partilha da Palavra.</li>
  </ul>
</div>
```

## Estados

O texto não tem estados. Os links dentro dele têm os do navegador, com o foco do sistema.

## No celular

A coluna ocupa a largura que houver. Os títulos diminuem junto com a tela. Uma tabela larga vinda de editor precisa caber na coluna: para dados, use a [Tabela](table.md).

## Acessibilidade

- Título e subtítulo são títulos de verdade, sem pular nível.
- Citação em `<blockquote>` e fonte em `<cite>`. A aspa grande é só desenho.
- Link no meio do texto é sublinhado, então não depende só da cor. Escreva no link para onde ele leva.
- Lista em `<ul>` ou `<ol>`, para o leitor de tela contar os itens.

## Regras

- **Sempre:** parágrafos curtos, um assunto em cada.
- **Sempre:** a fonte junto da citação.
- **Nunca:**`sh-prose` dentro de outro `sh-prose`.
- **Nunca:** tamanho de letra, largura ou cor próprios. Use as variantes e os ajustes.
- **Nunca:**`sh-prose__quote` para destacar aviso ou preço.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-prose-gap` | Espaço entre os blocos | `var(--sh-space-4)`. No `sh-prose--loose`, `var(--sh-space-6)` |
| `--sh-prose-width` | Largura máxima da coluna | `var(--sh-measure)` |

A peça não tem script, atributos nem eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-prose` `sh-prose--center` `sh-prose--loose` `sh-prose--narrow` `sh-prose--wide` `sh-prose__cite` `sh-prose__lede` `sh-prose__list` `sh-prose__list--ordered` `sh-prose__note` `sh-prose__quote` `sh-prose__subtitle` `sh-prose__title`
