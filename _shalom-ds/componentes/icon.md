# Ícone (sh-icon)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Como pôr um ícone na tela: o nome, o tamanho e a cor.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/icon.html`.

## Exemplo para copiar

```html
<div class="sh-cluster">
  <button type="button" class="sh-btn sh-btn--primary">
    <i data-sh-icon="inscricoes" class="sh-btn__icon"></i>
    <span class="sh-btn__label">Inscrever no retiro</span>
  </button>
  <button type="button" class="sh-btn sh-btn--icon" aria-label="Buscar pessoa">
    <i data-sh-icon="buscar" class="sh-btn__icon"></i>
  </button>
  <span class="sh-cluster" style="--sh-cluster-gap: var(--sh-space-2)">
    <i data-sh-icon="local"></i> Capela do centro
  </span>
</div>
```

## Quando usar

### Use quando

- O desenho ajuda a achar uma ação ou um lugar: um botão, um item do menu, um dado.
- A mensagem precisa de um reforço que não dependa só da cor.

### Prefira outra peça quando

- É o emblema da Comunidade: [Pomba](dove.md) ou [Logotipo](logo.md).
- É um desenho grande que conta uma situação: [Estado vazio](empty.md), com uma cena.
- É o rosto ou o nome de uma pessoa: [Avatar](avatar.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `<i data-sh-icon>` | Sim | O lugar do ícone, já no tamanho certo. O script põe o desenho dentro |
| `sh-icon` | Se for `<svg>` próprio | O desenho já vem com ela. No `<i>`, só para usar `data-sh-play` |
| `sh-icon__ink` | Não | O traço principal, dentro do desenho. Você não escreve |
| `sh-icon__light` | Não | O detalhe de luz, dentro do desenho. Você não escreve |

## Variantes

| Como pedir | Tamanho | Quando usar |
|---|---|---|
| `sh-icon--sm` | 16 | Texto pequeno, selo, linha densa |
| Sem nada | 20 | O padrão. Em botão, o botão cuida |
| `sh-icon--lg` | 24 | Menu e barra de ferramentas |
| `sh-icon--xl` | 32 | Destaque num bloco |
| `data-sh-icon-size="48"` | O número, em pixels | Acima de 28 entra o desenho com mais detalhe. Para ícone grande, use este atributo |

| Desenho | Classe que vem nele | De onde vem a cor |
|---|---|---|
| Lugares, vida da missão, coisas e estados | `sh-icon--duo` | Duas cores do tema: `--sh-icon-ink` no traço e `--sh-icon-light` no detalhe |
| Ações, como buscar, fechar e seta | `sh-icon--solo` | Uma cor só, a do texto em volta |
| Qualquer um dentro de botão, filtro ligado, botão flutuante ou item atual |  | A cor do texto |

Para um desenho seu, fora da lista, use `<svg class="sh-icon">`. A classe `sh-icon--inline` baixa o ícone para alinhar com a frase, no `<svg>` e no `<i data-sh-icon>`.

```html
<svg class="sh-icon sh-icon--lg sh-icon--inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 12h16M12 4v16"/></svg>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parado | Nada | O desenho fica quieto |
| Ponteiro ou foco | Automático dentro de link, botão ou bloco com link | O detalhe de luz se mexe uma vez. Cada desenho tem o seu gesto |
| Tocar o gesto | `class="sh-icon"` e `data-sh-play` no `<i>` | Toca uma vez, sem ponteiro. Para repetir, tire e ponha o atributo |
| Seta que anda | `data-sh-nudge` com `forward`, `back` ou `up` | Anda um pouco no sentido dela |
| Menos movimento | Ajuste do aparelho | O gesto do desenho não toca |

## Nomes

São 84. O nome vai em `data-sh-icon`. Faltou um? Use o mais próximo em sentido e avise.

### Lugares do Portal

### Vida da missão

### Coisas do dia a dia

### Estados

### Ações

## No celular

- O ícone tem o mesmo tamanho nas duas telas.
- O gesto ao passar o ponteiro não acontece no toque. Nada depende dele.

## Acessibilidade

- Sem rótulo, o ícone é decorativo e o leitor de tela pula.
- Se o ícone é a única pista, ponha `data-sh-icon-label` com o nome.
- Em botão só com ícone, o nome vai no botão, com `aria-label`, e o ícone fica sem rótulo.
- Estado não se diz só com ícone. Escreva a palavra junto.

## Regras

- **Sempre:** um nome da lista, por `data-sh-icon`.
- **Sempre:** o nome do lugar escrito junto do ícone no menu.
- **Nunca:** ícone dentro de caixinha colorida.
- **Nunca:** SVG de ícone colado no HTML, biblioteca de ícones de fora ou emoji.
- **Nunca:** a pomba como ícone. Ela entra por `data-sh-brand`.
- **Nunca:**`sh-icon` no `<i data-sh-icon>`. O desenho já chega com ela, e a classe em dobro faz a seta que gira voltar ao lugar. A única exceção é o `data-sh-play`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-icon-size` | Lado do ícone | `var(--sh-icon-size-md)` |
| `--sh-icon-ink` | Cor do traço nos desenhos de duas cores | A do tema |
| `--sh-icon-light` | Cor do detalhe | A do tema |
| `--sh-icon-stroke` | Espessura em `<svg>` próprio feito de linha | `1.75` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-icon` | `<i>` | Nome do desenho |
| `data-sh-icon-size` | `<i>` | Lado em pixels. Acima de 28, desenho detalhado |
| `data-sh-icon-label` | `<i>` | Dá nome ao ícone para o leitor de tela |
| `data-sh-play` | `<i class="sh-icon">` | Toca o gesto do desenho |
| `data-sh-nudge` | `<i>` | Seta que anda no ponteiro e no foco |

Ícone que chega depois se monta sozinho, e trocar o nome no atributo troca o desenho.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-icon` `sh-icon--duo` `sh-icon--inline` `sh-icon--lg` `sh-icon--sm` `sh-icon--solo` `sh-icon--xl` `sh-icon__ink` `sh-icon__light`
