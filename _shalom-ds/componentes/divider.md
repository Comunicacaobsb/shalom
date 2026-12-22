# Divisor (sh-divider)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Separa dois assuntos com uma linha fina. Use pouco: o espaço quase sempre basta.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/divider.html`.

## Exemplo para copiar

```html
<p>A célula se reúne toda quinta, às 20h, na casa da Joana Alves.</p>
<hr class="sh-divider">
<p>O retiro de casais é em março. As inscrições abrem em janeiro.</p>
```

## Quando usar

### Use quando

- Dois assuntos seguidos no mesmo campo se confundem só com o espaço.
- Um total precisa se separar dos itens.

### Prefira outra peça quando

- O espaço resolve: use o intervalo de `sh-stack`.
- São linhas parecidas, uma embaixo da outra: [Lista](list.md), que já traz a linha fina.
- São blocos vizinhos: separe pela cor do campo, com [Bento](bento.md).
- Você quer o emblema em outro lugar: [Pomba](dove.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-divider` | Sim | A linha. É `<hr>`; com a pomba, é uma `<div>` |
| `sh-divider__dove` | Se for `sh-divider--dove` | A pomba no meio da linha |

## Variantes

```html
<div class="sh-cluster" style="--sh-cluster-align: stretch">
  <span>Vigília</span>
  <hr class="sh-divider sh-divider--vertical" aria-orientation="vertical">
  <span>Sexta</span>
  <hr class="sh-divider sh-divider--vertical" aria-orientation="vertical">
  <span>22h</span>
</div>
```

```html
<p>Fim da programação do retiro.</p>
<div class="sh-divider sh-divider--dove" role="separator" aria-hidden="true">
  <i data-sh-brand="pomba" class="sh-divider__dove"></i>
</div>
<p>Comunhão de bens: a partilha sustenta a missão.</p>
```

| Classe | Como é | Quando usar |
|---|---|---|
| Sem classe ou `sh-divider--subtle` | Linha fina e leve | O padrão. As duas formas dão o mesmo resultado |
| `sh-divider--strong` | Linha mais marcada | Antes de um total ou de um resumo |
| `sh-divider--vertical` | Em pé | Entre itens lado a lado, dentro de `sh-cluster` com `--sh-cluster-align: stretch` |
| `sh-divider--dove` | Linha aberta no meio pela pomba | Abrir ou fechar uma parte importante da página. Uma por página |

## Estados

O Divisor não tem estados. É desenho: não recebe foco nem toque.

## No celular

- A linha acompanha a largura do campo.
- A linha em pé continua em pé. Se os itens quebrarem de linha, troque por uma pilha com a linha deitada.

## Acessibilidade

- `<hr>` já é lido como separador.
- Na linha em pé, ponha `aria-orientation="vertical"`.
- A versão com a pomba é enfeite: leva `aria-hidden="true"` e não substitui um título.
- A linha não é o único sinal de que o assunto mudou. Use título quando a parte tiver nome.

## Regras

- **Sempre:** tente o espaço antes da linha.
- **Sempre:** no máximo uma linha com pomba por página.
- **Nunca:** linha ao lado de um bloco para destacar aviso, citação ou item atual.
- **Nunca:** girar, espelhar ou animar a pomba.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-divider-width` | Espessura | `var(--sh-border-width-hair)` |
| `--sh-divider-color` | Cor | `var(--sh-border-hair)` |
| `--sh-divider-space` | Espaço em volta | `var(--sh-space-6)` deitada, `var(--sh-space-4)` em pé |
| `--sh-dove-size` | Tamanho da pomba | `var(--sh-icon-size-md)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-divider` `sh-divider--dove` `sh-divider--strong` `sh-divider--subtle` `sh-divider--vertical` `sh-divider__dove`
