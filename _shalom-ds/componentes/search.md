# Busca (sh-search)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Procura por nome ou código numa lista. Um botão limpa o que foi digitado, e o número de resultados aparece logo abaixo.

Família: Formulário. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/search.html`.

## Exemplo para copiar

```html
<div class="sh-field">
  <label class="sh-field__label" for="busca-retiro">Buscar inscrição do retiro</label>
  <div class="sh-search">
    <i data-sh-icon="buscar" class="sh-search__icon"></i>
    <input class="sh-input sh-search__input" type="search" id="busca-retiro" name="busca"
           placeholder="Nome ou código" autocomplete="off" aria-describedby="busca-retiro-status">
    <button type="button" class="sh-search__clear" data-sh-search-clear aria-label="Limpar busca">
      <i data-sh-icon="fechar"></i>
    </button>
    <p class="sh-search__status" id="busca-retiro-status" role="status" aria-live="polite"></p>
  </div>
</div>
```

## Quando usar

### Use quando

- A lista é longa e a pessoa sabe o que procura: um nome, um código, um título da livraria.
- O resultado aparece na mesma tela, abaixo do campo.

### Prefira outra peça quando

- É escolher um valor de uma lista para o formulário: [Seleção](select.md), que tem filtro próprio.
- É separar a lista por poucas categorias: [Filtro em pílula](chip.md).
- É uma tabela de trabalho com busca, filtros e páginas: [Tabela com filtros](datatable.md), que já traz esta peça.
- É um dado que a pessoa informa, e nada é procurado: [Entrada de texto](input.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-search` | Sim | A moldura que posiciona a lupa e o botão de limpar |
| `sh-search__icon` | Sim | A lupa, dentro do campo. É decorativa |
| `sh-search__input` | Sim | O `<input type="search">`, com `placeholder`. Abre espaço para a lupa e o botão |
| `sh-input` | Sim | Vai no mesmo `<input>`. Dá fundo, contorno, altura, foco e erro |
| `sh-search__clear` | Sim | O botão de limpar, com `data-sh-search-clear` e `aria-label` |
| `sh-search__status` | Se a busca filtra algo na tela | Diz quantos resultados há. Vazio, não ocupa espaço |
| `sh-field__label` | Se não houver `aria-label` no campo | O nome da busca |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem variante | Campo com a altura padrão | Barras de ferramentas, listas e painéis |
| `sh-search--lg` | Campo de 52 de altura | Quando procurar é a ação principal da tela, como o catálogo da livraria |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Vazia | Automático, enquanto só o `placeholder` aparece | O botão de limpar fica invisível e fora do Tab |
| Preenchida | Automático, quando há texto | O botão de limpar aparece |
| Com resultado | Texto em `sh-search__status` | A linha aparece abaixo do campo e é anunciada |
| Desligada | `disabled` no `<input>` e no botão | O campo perde a cor. O script não limpa campo desligado. Se houver texto, o botão continua à vista, por isso desligue os dois |
| Com erro | `aria-invalid="true"` no `<input>` ou `data-state="error"` no `sh-field` | Contorno na cor de perigo |

## Celular

Ocupa a largura do lugar onde está. `type="search"` faz o teclado mostrar a tecla de buscar. O botão de limpar tem a área de toque de 44 por 44.

## Acessibilidade

- `type="search"` já diz que é um campo de busca. Não acrescente `role="searchbox"`.
- O campo precisa de nome: um rótulo ligado por `for` ou `aria-label`. O `placeholder` não substitui.
- Com `sh-search__status` ligado por `aria-describedby` e com `role="status"`, o número de resultados é anunciado sem tirar o foco do campo.
- Depois de limpar, o foco volta para o campo.
- O X próprio do navegador fica escondido, para não haver dois.
- Sem o script, só o botão de limpar deixa de funcionar.

## Regras

- **Sempre:** um `placeholder` no campo. Sem ele, o botão de limpar aparece mesmo com o campo vazio.
- **Sempre:**`sh-input` junto de `sh-search__input`.
- **Sempre:** diga na tela quando nada foi encontrado.
- **Nunca:**`placeholder` como único nome do campo.
- **Nunca:** anuncie resultado a cada tecla numa busca por rede. Escreva o número quando a resposta chegar.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-input-size` | Altura do campo. A lupa e o botão ficam presos à metade da altura padrão, então use a variante pronta | `var(--sh-touch-target)`, ou `3.25rem` em `sh-search--lg` |

| Atributo ou evento | Onde | O que faz |
|---|---|---|
| `data-sh-search-clear` | No botão | Ao tocar, esvazia o campo, dispara `input` e devolve o foco |
| `sh:search:clear` | Em `sh-search`, sobe na página | Sai antes de limpar, com o texto em `detail.value`. `preventDefault()` mantém o texto |
| `input` | No `<input>` | Dispara ao digitar e ao limpar. É o que a sua busca escuta |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-search` `sh-search--lg` `sh-search__clear` `sh-search__icon` `sh-search__input` `sh-search__status`
