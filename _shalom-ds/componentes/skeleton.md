# Esqueleto (sh-skeleton)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra o desenho do conteúdo enquanto ele não chega, para a pessoa saber o que vai aparecer.

Família: Retorno e camadas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/skeleton.html`.

## Exemplo para copiar

```html
<div>
  <p class="sh-visually-hidden" role="status">Carregando o aviso da vigília</p>
  <div class="sh-stack" aria-busy="true">
    <div class="sh-skeleton sh-skeleton--media" aria-hidden="true"></div>
    <div class="sh-skeleton sh-skeleton--title" aria-hidden="true"></div>
    <div class="sh-skeleton sh-skeleton--text" aria-hidden="true" style="--sh-skeleton-w: 90%"></div>
    <div class="sh-skeleton sh-skeleton--text" aria-hidden="true" style="--sh-skeleton-w: 70%"></div>
  </div>
</div>
```

## Quando usar

### Use quando

- Já se sabe a forma do que vem: cartão, lista, foto com título.
- A espera é curta e o conteúdo vai ocupar o mesmo lugar.

### Prefira outra peça quando

- Não se sabe a forma e a área é grande: [Carregando](loading.md).
- A espera é dentro de um botão ou de uma linha: [Indicador de carga](spinner.md).
- Dá para medir quanto falta: [Progresso](progress.md).
- A busca terminou e não há nada: [Estado vazio](empty.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-skeleton` | Sim | Uma forma. É vazia e leva `aria-hidden="true"` |
| `sh-visually-hidden` | Se for o grupo de formas | Fora das formas, o texto com `role="status"` que diz o que carrega |

A área que vai receber os dados leva `aria-busy="true"`.

## Variantes

```html
<div>
  <p class="sh-visually-hidden" role="status">Carregando as células</p>
  <div class="sh-stack" aria-busy="true">
    <div class="sh-skeleton sh-skeleton--row" aria-hidden="true"></div>
    <div class="sh-skeleton sh-skeleton--row" aria-hidden="true"></div>
    <div class="sh-skeleton sh-skeleton--row" aria-hidden="true"></div>
  </div>
</div>
```

```html
<div>
  <p class="sh-visually-hidden" role="status">Carregando as pessoas da célula</p>
  <div class="sh-stack" aria-busy="true">
    <div class="sh-cluster">
      <div class="sh-skeleton sh-skeleton--avatar" aria-hidden="true"></div>
      <div class="sh-stack" style="flex: 1">
        <div class="sh-skeleton sh-skeleton--text" aria-hidden="true" style="--sh-skeleton-w: 50%"></div>
        <div class="sh-skeleton sh-skeleton--text" aria-hidden="true" style="--sh-skeleton-w: 30%"></div>
      </div>
    </div>
    <div class="sh-cluster">
      <div class="sh-skeleton sh-skeleton--avatar" aria-hidden="true"></div>
      <div class="sh-stack" style="flex: 1">
        <div class="sh-skeleton sh-skeleton--text" aria-hidden="true" style="--sh-skeleton-w: 50%"></div>
        <div class="sh-skeleton sh-skeleton--text" aria-hidden="true" style="--sh-skeleton-w: 30%"></div>
      </div>
    </div>
  </div>
</div>
```

```html
<div>
  <p class="sh-visually-hidden" role="status">Carregando o cartaz da livraria</p>
  <div class="sh-stack" aria-busy="true">
    <div class="sh-skeleton" aria-hidden="true" style="--sh-skeleton-w: 12rem; --sh-skeleton-h: 8rem"></div>
  </div>
</div>
```

| Classe | Forma | Quando usar |
|---|---|---|
| Sem variante | Retângulo de largura total e 1rem de altura | Qualquer outra forma, com os ajustes de largura e altura |
| `sh-skeleton--text` | Linha fina de pontas redondas | Linha de texto. Varie a largura |
| `sh-skeleton--title` | Linha mais alta, com 60% da largura | Título |
| `sh-skeleton--media` | Proporção 16 por 9 | Foto ou vídeo |
| `sh-skeleton--avatar` | 2.5rem, com a forma do avatar | Foto de pessoa |
| `sh-skeleton--row` | Bloco de 3.5rem de altura | Item de lista |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Esperando | Pôr as formas e `aria-busy="true"` na área | Um brilho passa por cima, em repetição |
| Menos movimento | Automático, pela preferência do aparelho | O brilho some e a forma fica |
| Chegou | A aplicação troca as formas pelo conteúdo e tira o `aria-busy` | A peça não sai sozinha |
| Falhou ou passou de 10 segundos | Troque por [Estado de erro](error-state.md) | Explica e oferece tentar de novo |

## No celular

- As formas acompanham a largura de onde estão.
- A forma de foto mantém a proporção de 16 por 9.

## Acessibilidade

- Cada forma leva `aria-hidden="true"`. Sozinhas, não dizem nada ao leitor de tela.
- Escreva um só texto para o grupo, em `sh-visually-hidden` com `role="status"`, fora da área com `aria-busy`.
- Com movimento reduzido, o brilho não aparece.

## Regras

- **Sempre:** formas parecidas com o conteúdo que vem, para a tela não saltar.
- **Sempre:** um texto que diga o que está carregando.
- **Nunca:** esqueleto para uma área que pode vir vazia sem depois mostrar o estado vazio.
- **Nunca:** deixar o esqueleto por mais de 10 segundos sem explicação.
- **Nunca:** texto, botão ou link dentro de `sh-skeleton`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-skeleton-w` | Largura | `100%`; `60%` no título e `2.5rem` na foto de pessoa |
| `--sh-skeleton-h` | Altura | `1rem`; muda conforme a variante |
| `--sh-skeleton-sheen` | Imagem do brilho | `var(--sh-surface-sheen)` ou `var(--sh-gradient-breath)` |
| `--sh-skeleton-sheen-opacity` | Força do brilho | `0.5` |

A peça não tem atributos, script nem eventos próprios.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-skeleton` `sh-skeleton--avatar` `sh-skeleton--media` `sh-skeleton--row` `sh-skeleton--text` `sh-skeleton--title`
