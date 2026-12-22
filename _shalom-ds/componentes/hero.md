# Abertura (sh-hero)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

O primeiro bloco de uma página: diz do que ela trata, mostra uma imagem e oferece o próximo passo.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/hero.html`.

## Exemplo para copiar

```html
<section class="sh-hero sh-hero--cover" data-sh-surface="inverse">
  <div class="sh-hero__media">
    <img src="/fotos/retiro-jovens.webp" alt="" fetchpriority="high" decoding="async">
  </div>
  <div class="sh-hero__scrim" aria-hidden="true"></div>
  <div class="sh-hero__inner">
    <p class="sh-hero__eyebrow">Retiro de jovens · 12 a 14 de março</p>
    <h1 class="sh-hero__title">Fica conosco, Senhor</h1>
    <p class="sh-hero__sub">Três dias de oração, partilha e adoração. Vagas para quem tem de 16 a 29 anos.</p>
    <div class="sh-hero__actions">
      <a class="sh-btn sh-btn--primary sh-btn--lg" href="/inscricao">
        <span class="sh-btn__label">Fazer inscrição</span>
      </a>
      <a class="sh-btn" href="/programacao">
        <span class="sh-btn__label">Ver a programação</span>
      </a>
    </div>
  </div>
</section>
```

## Quando usar

### Use quando

- A página precisa se apresentar: um evento, um centro, um serviço.
- Há uma ação que a pessoa deve ver logo ao chegar.

### Prefira outra peça quando

- É uma tela de trabalho dentro do sistema: [Casca do sistema](app-shell.md).
- É uma foto no meio do conteúdo, com legenda: [Foto e vídeo](media.md).
- São várias fotos: [Carrossel](carousel.md).
- É uma área com título e ações no meio da tela: [Painel](panel.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-hero` | Sim | O bloco de abertura |
| `sh-hero__inner` | Sim | A coluna do texto e das ações |
| `sh-hero__title` | Sim | O título da página, num `h1` |
| `sh-hero__media` | Se for `sh-hero--cover` ou `sh-hero--split` | A foto ou o vídeo |
| `sh-hero__scrim` | Se for `sh-hero--cover` | Véu que escurece a foto para o texto aparecer. Leva `aria-hidden="true"` |
| `sh-hero__eyebrow` | Não | Linha curta acima do título: assunto, data |
| `sh-hero__sub` | Não | Uma ou duas frases de apoio |
| `sh-hero__actions` | Não | Os botões ou links |
| `sh-hero__meta` | Não | Lista de dados curtos: data, local, valor |
| `sh-hero__cue` | Não | Seta que leva ao conteúdo abaixo, no fim do bloco |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Bloco centrado na altura, sem fundo próprio | Base para as outras |
| `sh-hero--cover` | Foto no fundo inteiro e texto claro embaixo | Evento e entrada do site. Pede `data-sh-surface="inverse"` |
| `sh-hero--split` | Texto e imagem lado a lado. Empilha quando falta largura | Explicar um serviço ou pedir uma doação |
| `sh-hero--event` | Texto centrado, fundo suave da marca, sem foto | Evento que ainda não tem foto |
| `sh-hero--plain` | Só texto, sobre o fundo da página | Página interna |
| `sh-hero--compact` | Menos respiro e título menor. Combina com as outras | Abertura que não pode tomar a tela |
| `sh-hero--rounded` | Cantos arredondados no bloco | Abertura dentro de uma coluna, sem encostar nas bordas |
| `sh-hero__eyebrow--glass` | Sobrancelha em pílula de vidro com um ponto | Só sobre foto |

## Estados

A abertura não muda de estado. Quem reage são os botões, os links e a seta.

| Estado | Como ligar | O que acontece |
|---|---|---|
| Foco na seta | Automático, pelo teclado | Aparece o anel de foco |
| Seta em movimento | Automático | Sobe e desce devagar. Para quando o aparelho pede menos movimento |
| Vidro sem transparência | Automático, pela preferência do aparelho | A pílula de vidro fica opaca |

## Celular

- `sh-hero--split` empilha o texto em cima da imagem.
- Os botões quebram de linha.
- Na foto de fundo, o corte muda. Escolha o ponto que fica à vista com `--sh-hero-media-position`.
- O véu fica cheio em toda a área do texto e só afina no respiro do topo.

## Acessibilidade

- O título é um heading de verdade. Uma abertura por página, com um `h1`.
- A foto de fundo é decorativa e leva `alt=""`. No lado a lado, descreva a imagem se ela informa.
- O que a foto mostra de importante, como data e local, vai escrito no texto.
- O texto branco sobre o véu passa de 4,5 para 1 mesmo sobre foto branca.
- A seta é um link e precisa de `aria-label` com o destino. A área de toque dela tem 44 de altura.
- O véu leva `aria-hidden="true"`.

## Regras

- **Sempre:**`sh-hero__scrim` quando há texto sobre foto.
- **Sempre:** um só botão cheio na abertura.
- **Sempre:** foto de verdade em `sh-hero__media`, com o assunto fora do canto onde o texto fica.
- **Nunca:** texto escrito dentro da própria imagem.
- **Nunca:** baixar `--sh-hero-scrim-opacity`. O texto perde contraste.
- **Nunca:** mais de uma abertura com `h1` na página.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-hero-min` | Altura mínima sobre foto | `28rem`. No compacto, `18rem` |
| `--sh-hero-title-size` | Tamanho do título | `var(--sh-font-size-display-lg)`. Menor nas variantes |
| `--sh-hero-padding-block` | Respiro em cima e embaixo | `var(--sh-space-section)` |
| `--sh-hero-padding-inline` | Respiro dos lados | `var(--sh-gutter)` |
| `--sh-hero-gap` | Espaço entre as partes | `var(--sh-space-4)` |
| `--sh-hero-width` | Largura da coluna de texto | `var(--sh-container)` |
| `--sh-hero-justify` | Posição vertical do conteúdo. Sobre foto é sempre embaixo | `center` |
| `--sh-hero-radius` | Raio do bloco | `0` |
| `--sh-hero-bg` | Fundo do bloco | Transparente |
| `--sh-hero-media-ratio` | Proporção da imagem no lado a lado | `4 / 3` |
| `--sh-hero-media-position` | Ponto da foto que o corte preserva | `center` |
| `--sh-hero-split-min` | Largura mínima de cada coluna antes de empilhar | `20rem` |
| `--sh-hero-eyebrow-ink` | Cor da sobrancelha | `var(--sh-text-accent)` |
| `--sh-hero-scrim-bg` | Cor do véu | `var(--sh-surface-scrim)` |
| `--sh-hero-scrim-opacity` | Força do véu | `1` |
| `--sh-hero-scrim-stop` | Até onde o véu fica cheio, de baixo para cima. Acima disso ele afina até a metade. Baixe só se o texto ficar abaixo desse ponto | Altura toda menos o respiro do topo |
| `--sh-hero-scrim-inline` | Segundo véu, do lado esquerdo, para o texto | `transparent` |
| `--sh-hero-scrim-inline-stop` | Onde o véu lateral termina | `62%` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-hero` `sh-hero--compact` `sh-hero--cover` `sh-hero--event` `sh-hero--plain` `sh-hero--rounded` `sh-hero--split` `sh-hero__actions` `sh-hero__cue` `sh-hero__eyebrow` `sh-hero__eyebrow--glass` `sh-hero__inner` `sh-hero__media` `sh-hero__meta` `sh-hero__scrim` `sh-hero__sub` `sh-hero__title`
