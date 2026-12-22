# Seleção (sh-select)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Escolhe uma opção entre muitas, como a célula ou o centro. A lista abre no lugar, e digitar as primeiras letras leva direto à opção.

Família: Formulário. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/select.html`.

## Exemplo para copiar

```html
<div class="sh-field sh-field--required">
  <label class="sh-field__label" for="celula">Sua célula</label>
  <div class="sh-select" data-sh-select data-sh-placeholder="Escolha a célula">
    <input type="hidden" id="celula" name="celula" value="" required aria-describedby="celula-dica celula-erro">
    <div data-sh-option data-sh-value="santa-clara">Santa Clara</div>
    <div data-sh-option data-sh-value="santa-teresinha">Santa Teresinha</div>
    <div data-sh-option data-sh-value="sao-francisco">São Francisco</div>
    <div data-sh-option data-sh-value="sao-joao-paulo">São João Paulo II</div>
    <div data-sh-option data-sh-value="sao-jose">São José</div>
    <div data-sh-option data-sh-value="sao-pedro">São Pedro</div>
  </div>
  <p class="sh-field__hint" id="celula-dica">A que você frequenta hoje.</p>
  <p class="sh-field__error" id="celula-erro" aria-live="polite"></p>
</div>
```

## Quando usar

### Use quando

- Há mais de cinco opções e só uma vale: célula, centro, cidade, turno.
- A lista é de nomes curtos, sem preço nem explicação.

### Prefira outra peça quando

- É um dia ou uma hora: [Data e hora](date.md) escreve os horários e desliga os que passaram.
- São de duas a cinco opções curtas: [Escolha única](radio.md).
- Cada opção precisa de descrição ou preço: [Opção em cartão](option-card.md).
- Valem várias e são poucas: [Caixa de marcar](checkbox.md). Com muitas, use `data-sh-multiple`.
- É trocar a visão do mesmo conteúdo: [Alternador](segmented.md).
- São ações, e nada fica escolhido: [Menu](menu.md).

## Anatomia

Você escreve o bloco, o campo escondido e as opções. O script monta o botão e a lista.

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-select` | Sim | O bloco, com o atributo `data-sh-select` |
| `<input type="hidden">` | Sim | Guarda o valor que o formulário envia. Precisa de `name`, ou a lista não é montada |
| Cada opção | Sim | Um `<div>` com `data-sh-option` e o valor em `data-sh-value` |
| `sh-select__trigger` | Não, o script cria | O botão que abre a lista |
| `sh-select__value` | Não, o script cria | O texto da opção escolhida ou o de exemplo |
| `sh-select__caret` | Não, o script cria | A seta. Vira quando a lista abre |
| `sh-select__popover` | Não, o script cria | A caixa que flutua com a lista |
| `sh-select__search` | Não, o script cria com `data-sh-searchable` | O campo de busca no topo da lista |
| `sh-select__empty` | Não, o script cria | O texto quando a busca não acha nada |
| `sh-select__listbox` | Não, o script cria | A lista, com rolagem própria |
| `sh-select__option` e `sh-select__option-label` | Não, o script cria | A linha de cada opção e o texto dela |
| `sh-select__group` e `sh-select__group-label` | Não, o script cria a partir de `<optgroup>` | Um conjunto de opções e o nome dele |
| `sh-select__native` | Não, o script cria | Marca o `<select>` de uma tela antiga, que o script troca pela peça |
| `sh-select__check` | Não, o script cria | A marca da opção escolhida |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-select--sm` | 39 de altura, com área de toque de 44 | Filtro em barra de ferramentas ou tabela |
| Sem classe | 44 de altura | Todo formulário |
| `sh-select--lg` | 52 de altura, letra maior | A escolha principal de uma página de evento |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Sem escolha | `value=""` no campo escondido e `data-sh-placeholder` no bloco | Mostra o texto de exemplo, mais claro. Sem o atributo, mostra "Selecione" |
| Já escolhido | `value` no campo escondido, ou `aria-selected="true"` na opção | Mostra o nome da opção, que fica marcada na lista |
| Opção desligada | `aria-disabled="true"` ou `data-sh-disabled` na opção | Fica apagada e o teclado pula |
| Desligado | `disabled` no campo escondido | O botão perde a cor e não abre |
| Erro | `data-state="error"` no `sh-field` e texto em `sh-field__error`. Para o leitor de tela, também `aria-invalid="true"` no campo escondido | Contorno na cor de perigo |
| Aberto | Automático | A seta vira. A lista abre para baixo, ou para cima quando não cabe |

## Teclado

Com a lista fechada:

| Tecla | O que faz |
|---|---|
| Enter, Espaço, seta para baixo ou para cima | Abre na opção escolhida |
| Home ou End | Abre na primeira ou na última |
| Letras | Abre na opção que começa com o que foi digitado |

Com a lista aberta:

| Tecla | O que faz |
|---|---|
| Setas para cima e para baixo | Andam uma opção, sem dar a volta |
| Page Up e Page Down | Andam dez |
| Home e End | Vão à primeira e à última |
| Enter ou Espaço | Escolhe e fecha |
| Alt e seta para cima | Escolhe e fecha |
| Alt e seta para baixo, ou Esc | Fecha sem mudar |
| Tab | Escolhe a opção em foco, fecha e segue para o próximo campo |
| Letras | Saltam para a opção, sem escolher |

A busca por letra ignora acento e maiúscula: "sao" acha "São Francisco". Depois de 0,6 segundo sem tecla, a busca recomeça. Clicar fora fecha sem mudar.

## No celular

- A lista abre presa ao campo, na largura dele. Não vira folha de baixo.
- Cada opção tem pelo menos 44 de altura.
- A lista tem altura máxima e rola por dentro.
- Sem espaço embaixo, abre para cima.

## Acessibilidade

- O botão é um `combobox` e a lista é um `listbox`, com `aria-expanded`, `aria-selected` e a opção em foco anunciada.
- Ligue o nome com `<label for>` no `id` do campo escondido. O script usa esse nome no botão e na lista. Sem ele, o leitor de tela só ouve o valor.
- Para a dica e o erro serem anunciados, dê um `id` a eles e ponha em `aria-describedby` no campo escondido. O script leva a ligação para o botão.
- A opção escolhida tem marca, contorno e letra mais forte, além da cor.
- Com `required` no campo escondido e `data-sh-form` no formulário, o envio sem escolha mostra a frase de `data-sh-error` e leva o foco ao botão.

## Regras

- **Sempre:**`<label for>` com o mesmo `id` do campo escondido.
- **Sempre:**`name` e `value` no campo escondido, mesmo vazio.
- **Sempre:**`required` no campo obrigatório, e conferir de novo no servidor.
- **Nunca:**`<select>` do navegador.
- **Nunca:** uma opção vazia como "Selecione". Use `data-sh-placeholder`.
- **Nunca:** lista de várias escolhas para poucas opções. Use [Caixa de marcar](checkbox.md).
- **Nunca:** escrever o botão ou a lista à mão: o script monta.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-select-size` | Altura do botão | `var(--sh-touch-target)` |
| `--sh-select-padding-inline` | Respiro dos lados | `var(--sh-space-3)` |
| `--sh-select-font-size` | Tamanho do texto | `var(--sh-font-size-md)` |
| `--sh-select-bg` | Fundo do botão | `var(--sh-surface-field)` |
| `--sh-select-border` | Cor do contorno | `var(--sh-border-control)` |
| `--sh-select-popover-max` | Altura máxima da lista | `17rem` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-select` | No bloco | Manda o script montar a lista |
| `data-sh-placeholder` | No bloco | Texto enquanto nada foi escolhido |
| `data-sh-option` | Em cada opção | Marca a opção |
| `data-sh-value` | Em cada opção | Valor enviado |
| `data-sh-searchable` | No bloco | Campo de busca no topo da lista. Use com mais de dez opções |
| `data-sh-multiple` | No bloco | Várias escolhas. O campo escondido recebe os valores separados por vírgula. Aceita `data-sh-searchable` |
| `data-sh-count-label` | No bloco | Texto do botão com várias escolhidas. Padrão: `{n} selecionados` |
| `data-sh-search-label` | No bloco | Nome e texto de exemplo da busca |
| `data-sh-empty` | No bloco | Texto quando a busca não acha nada |

| Evento, no `sh-select` | Quando | O que dá para fazer |
|---|---|---|
| `sh:select:open` | Antes de abrir | `preventDefault()` mantém fechada |
| `sh:select:change` | Antes de trocar o valor | `detail` traz `value`, `label` e `previous`. `preventDefault()` mantém o anterior |
| `sh:select:close` | Ao fechar | Só avisa |
| `input` e `change` | Depois da troca, no campo escondido | Ler o novo valor |

| Método | O que faz |
|---|---|
| `ShalomDSForm.select(el)` | Devolve `open()`, `close()`, `value` e `setValue(valor)` da lista |
| `ShalomDSForm.refresh(raiz)` | Redesenha depois de mudar `data-state` por código. Uma opção que entra ou sai, o valor, `disabled`, `required` e `aria-invalid` do campo escondido são acompanhados sozinhos |

Uma lista que entra depois na página é montada sozinha. Incluir ou tirar opções também dispensa código. Só quando a lista inteira muda, como as cidades de outro estado, troque o bloco `sh-select` inteiro, para não ficar um valor que não existe mais. Limpar o formulário (`reset`) volta o valor inicial.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-select` `sh-select--lg` `sh-select--sm` `sh-select__caret` `sh-select__check` `sh-select__empty` `sh-select__group` `sh-select__group-label` `sh-select__listbox` `sh-select__native` `sh-select__option` `sh-select__option-label` `sh-select__popover` `sh-select__search` `sh-select__trigger` `sh-select__value`
