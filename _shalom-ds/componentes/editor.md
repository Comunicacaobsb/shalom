# Editor de texto (sh-editor)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Para escrever um texto com negrito, lista e link, como a descrição de um retiro. O texto aparece no editor do mesmo jeito que será publicado.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/editor.html`.

## Exemplo para copiar

```html
<div class="sh-field">
  <span class="sh-field__label" id="descricao-rotulo">Descrição do retiro</span>
  <div class="sh-editor">
    <div class="sh-editor__toolbar ql-toolbar" id="descricao-barra" role="group" aria-label="Formatação">
      <span class="ql-formats">
        <button type="button" class="ql-bold" aria-label="Negrito" aria-pressed="false"></button>
        <button type="button" class="ql-italic" aria-label="Itálico" aria-pressed="false"></button>
      </span>
      <span class="ql-formats">
        <button type="button" class="ql-list" value="ordered" aria-label="Lista numerada" aria-pressed="false"></button>
        <button type="button" class="ql-list" value="bullet" aria-label="Lista com marcadores" aria-pressed="false"></button>
      </span>
      <span class="ql-formats">
        <button type="button" class="ql-link" aria-label="Link" aria-pressed="false"></button>
      </span>
    </div>
    <div class="sh-editor__surface ql-container" id="descricao-texto">
<p>O retiro começa na sexta à noite, com acolhida e jantar.</p>
<p>Leve <strong>Bíblia</strong>, roupa de cama e um agasalho.</p>
    </div>
    <div class="sh-editor__footer">
      <p class="sh-editor__count" id="descricao-contagem">19 palavras</p>
      <p class="sh-editor__status" id="descricao-situacao" data-state="saved" role="status">
        <i data-sh-icon="pronto" class="sh-icon--sm"></i> Salvo às 14h32
      </p>
    </div>
  </div>
  <input type="hidden" name="descricao" id="descricao-valor">
</div>
```

## Quando usar

### Use quando

- Quem administra escreve um texto que vai ser publicado com parágrafos, listas e links.
- A formatação faz parte do conteúdo: aviso, descrição de evento, reflexão.

### Prefira outra peça quando

- É texto sem formatação, mesmo com várias linhas: [Entrada de texto](input.md).
- É só mostrar um texto já escrito: [Texto corrido](prose.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-editor` | Sim | A moldura, com o contorno de campo e o anel de foco |
| `sh-editor__toolbar` | Sim | A barra de botões. Leva a classe `ql-toolbar` do Quill |
| `sh-editor__surface` | Sim | Onde o Quill monta a área de escrita. Leva a classe `ql-container` |
| `sh-editor__footer` | Não | O rodapé, com contagem e situação |
| `sh-editor__count` | Não | A contagem de palavras ou de letras |
| `sh-editor__status` | Se o texto salva sozinho | Diz se salvou, se está salvando ou se falhou |
| `sh-field__label` | Se não houver outro título visível | O nome do campo, ligado por `aria-labelledby` |

## Variantes

Não há classe de variante. O que muda é a lista de botões: ponha só os que o texto publicado aceita. O sistema dá estilo a estes, feitos pelo Quill:

| Controle | Marcação | Quando usar |
|---|---|---|
| Negrito e itálico | `ql-bold` e `ql-italic` | Quase sempre |
| Listas | `ql-list` com `value="ordered"` ou `value="bullet"` | Programação, o que levar |
| Link | `ql-link` | Quando o texto aponta para outra página |
| Sublinhado, riscado, citação, imagem, limpar | `ql-underline`, `ql-strike`, `ql-blockquote`, `ql-image`, `ql-clean` | Só se o conteúdo pedir |
| Lista de estilos de parágrafo | `ql-picker`, que o Quill cria | Textos longos com subtítulos |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Vazio | Classe `ql-blank`, posta pelo Quill, com `data-placeholder` | Mostra o texto de apoio |
| Foco | Automático | A moldura muda de cor e ganha o anel de foco |
| Botão ligado | `ql-active`, posto pelo Quill, ou `aria-pressed="true"` | Fundo de seleção e contorno |
| Botão desligado | `disabled` | Perde a cor |
| Salvo | `data-state="saved"` em `sh-editor__status` | Texto na cor de sucesso |
| Salvando | `data-state="saving"` | Texto apagado |
| Falha | `data-state="error"` | Texto na cor de perigo |

A moldura não tem desenho próprio de erro de preenchimento. Se o campo for obrigatório, mostre a mensagem em `sh-field__error`, logo abaixo do editor.

## Celular

Os botões quebram de linha quando não cabem. Cada um desenha 28 e responde em 44. A área de escrita mantém a altura mínima, e o teclado abre ao tocar nela.

## Acessibilidade

- Cada botão precisa de `aria-label`, porque só tem desenho.
- A área de escrita precisa de nome: ligue o rótulo com `aria-labelledby`. Um `<label for>` não funciona, porque não é um campo do navegador.
- Mantenha `aria-pressed` igual ao botão ligado, como no script do exemplo.
- Com `role="status"`, a mudança de salvamento é anunciada.
- A situação sempre tem palavra junto da cor.

## Regras

- **Sempre:**`sh-prose` na área de escrita e no texto publicado.
- **Sempre:** limpar o HTML no servidor antes de publicar.
- **Sempre:** levar o texto para um campo escondido quando ele vai num formulário.
- **Nunca:** botão de uma formatação que o texto publicado não mostra.
- **Nunca:** um visual próprio para a barra. O sistema já veste as classes do Quill.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-editor-min-height` | Altura mínima da área de escrita | `14rem` |

| Classe ou atributo | Quem escreve | O que faz |
|---|---|---|
| `ql-toolbar` e `ql-container` | Você, e o Quill confirma | Ligam o visual da barra e da área antes e depois da montagem |
| `ql-formats` | Você | Agrupa botões, com uma linha fina entre os grupos |
| `ql-editor` | O Quill | A área onde se escreve |
| `data-state` | A sua página, em `sh-editor__status` | `saved`, `saving` ou `error` |

A peça não tem eventos próprios. Use os do Quill. A caixa que o Quill abre para digitar o link não recebe o visual do sistema.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-editor` `sh-editor__count` `sh-editor__footer` `sh-editor__status` `sh-editor__surface` `sh-editor__toolbar`
