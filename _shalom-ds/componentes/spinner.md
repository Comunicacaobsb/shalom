# Indicador de carga (sh-spinner)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Um arco que gira para mostrar que algo está em andamento. Cabe dentro de um botão ou de uma linha.

Família: Retorno e camadas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/spinner.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn sh-btn--primary" data-loading="true" aria-busy="true">
  <span class="sh-spinner sh-btn__spinner" aria-hidden="true"></span>
  <span class="sh-btn__label">Salvando a presença</span>
</button>
```

## Quando usar

### Use quando

- A espera é curta e pequena: dentro de um botão, de uma linha ou ao lado de um item.
- Não dá para medir quanto falta.

### Prefira outra peça quando

- A área é grande e não se sabe a forma do que vem: [Carregando](loading.md).
- Já se sabe a forma do conteúdo: [Esqueleto](skeleton.md).
- Dá para medir quanto falta: [Progresso](progress.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-spinner` | Sim | O arco que gira |
| `sh-visually-hidden` | Se o sinal estiver sozinho | O texto que o leitor de tela lê, dentro do sinal com `role="status"` |

## Variantes

```html
<div class="sh-cluster">
<span class="sh-spinner sh-spinner--sm" role="status">
  <span class="sh-visually-hidden">Carregando a escala</span>
</span>
<span class="sh-spinner sh-spinner--md" role="status">
  <span class="sh-visually-hidden">Carregando os eventos</span>
</span>
<span class="sh-spinner sh-spinner--lg" role="status">
  <span class="sh-visually-hidden">Carregando a livraria</span>
</span>
</div>
```

```html
<p role="status">
  <span class="sh-spinner sh-spinner--inline" aria-hidden="true"></span>
  Enviando o comprovante da Maria Teixeira
</p>
```

| Classe | Tamanho | Quando usar |
|---|---|---|
| Sem classe ou `sh-spinner--md` | 24 | O padrão |
| `sh-spinner--sm` | 16 | Linha de lista, miniatura de arquivo |
| `sh-spinner--lg` | 32 | Sozinho no meio de um espaço |
| `sh-spinner--inline` | O tamanho da letra | No meio de um texto |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Girando | Pôr a peça na tela | Gira até a aplicação tirar |
| Dentro do botão | `data-loading="true"` e `aria-busy="true"` no botão | O ícone do botão sai, o arco aparece na cor do texto e o cursor mostra espera |
| Terminou | A aplicação tira o sinal e, no botão, os dois atributos | A peça não sai sozinha |

## No celular

- O tamanho não muda.
- Ele não é área de toque: não clique nele.

## Acessibilidade

- Sozinho, leva `role="status"` e um texto em `sh-visually-hidden` que diz o que carrega.
- Com texto à vista, o sinal leva `aria-hidden="true"` e o texto é quem avisa.
- No botão, o texto continua na tela e diz a ação.
- Com movimento reduzido no aparelho, o arco fica parado. Por isso o texto é obrigatório.

## Regras

- **Sempre:** um texto que diga o que carrega, à vista ou escondido.
- **Sempre:** no botão, ignore um segundo clique enquanto a ação não termina. A peça não bloqueia sozinha.
- **Nunca:** o sinal como único conteúdo de uma área por mais de 10 segundos. Explique e ofereça tentar de novo, com [Estado de erro](error-state.md).
- **Nunca:** vários sinais girando juntos numa lista. Use um para a área.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-spinner-size` | Largura e altura | `var(--sh-icon-size-lg)` |
| `--sh-spinner-width` | Espessura do arco | `var(--sh-border-width-thick)` |
| `--sh-spinner-color` | Cor do arco | `var(--sh-text-accent)`. No botão, a cor do texto |

A peça não tem atributos, script nem eventos próprios.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-spinner` `sh-spinner--inline` `sh-spinner--lg` `sh-spinner--md` `sh-spinner--sm`
