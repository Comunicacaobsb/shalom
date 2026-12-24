# Cartão (sh-card)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Junta imagem, texto e ação num bloco só, para listas de coisas parecidas: encontros, células, livros.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/card.html`.

## Exemplo para copiar

```html
<div class="sh-grid sh-grid--auto">
  <article class="sh-card sh-card--interactive">
    <div class="sh-card__media">
      <img src="/fotos/capela-asa-sul.webp" alt="Pessoa com uma vela caminha para a capela, à noite">
    </div>
    <div class="sh-card__body">
      <p class="sh-card__eyebrow">Sexta, 22h</p>
      <h3 class="sh-card__title"><a class="sh-card__link" href="/vigilias/pentecostes">Vigília de Pentecostes</a></h3>
      <p class="sh-card__text">Noite de louvor e adoração na capela da Asa Sul.</p>
      <p class="sh-card__meta">Entrada livre · com Ana Beatriz Moura</p>
    </div>
  </article>
  <article class="sh-card sh-card--interactive">
    <div class="sh-card__media sh-scene" data-sh-viva aria-hidden="true">
      <img class="sh-scene__day" src="/ds/v3/assets/cenas/celula.webp" alt="">
      <img class="sh-scene__night" src="/ds/v3/assets/cenas/celula-noite.webp" alt="">
    </div>
    <div class="sh-card__body">
      <p class="sh-card__eyebrow">Toda quarta, 19h30</p>
      <h3 class="sh-card__title"><a class="sh-card__link" href="/celulas/taguatinga">Célula de jovens</a></h3>
      <p class="sh-card__text">Partilha da Palavra e oração na casa de uma família.</p>
      <p class="sh-card__meta">Taguatinga · com Rafael Nunes</p>
    </div>
  </article>
</div>
```

## Quando usar

**Use quando:**

- vários itens parecidos aparecem lado a lado para a pessoa explorar;
- cada item tem título, um pouco de texto e, se ajudar, imagem.

**Prefira outra peça quando:**

- os itens são muitos e se comparam linha a linha: [Lista](list.md) ou [Tabela](table.md);
- é a entrada de um sistema, com blocos de pesos diferentes: [Bento](bento.md);
- a pessoa escolhe uma opção num formulário: [Opção em cartão](option-card.md);
- é um item da lanchonete com preço: [Item do cardápio](dish.md);
- é uma área de trabalho com ações próprias: [Painel](panel.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-card` | Sim | O bloco, em um `<article>` |
| `sh-card__body` | Sim | O miolo, com o respiro |
| `sh-card__title` | Sim | O nome do item, num título |
| `sh-card__media` | Não | Foto, vídeo ou cena no alto ou ao lado |
| `sh-card__eyebrow` | Não | Rótulo curto acima do título: data ou tipo |
| `sh-card__text` | Não | Uma ou duas frases |
| `sh-card__meta` | Não | Dados curtos no pé do miolo |
| `sh-card__footer` | Não | Faixa de botões, separada pelo respiro, sem linha |
| `sh-card__link` | Se interativo | O único link, que cobre o cartão inteiro |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe ou `sh-card--flat` | Sem contorno e sem sombra. A cor do campo separa | O padrão |
| `sh-card--interactive` | Sobe no ponteiro e o cartão inteiro é clicável | O item abre outra página |
| `sh-card--horizontal` | Imagem ao lado. Empilha quando falta espaço | Lista em uma coluna |
| `sh-card--compact` | Menos respiro | Listas densas e barras laterais |
| `sh-card--raised` | Campo próprio e sombra | Cartão sobre foto ou campo de cor |
| `sh-card--featured` | Campo de cor fria, sem contorno | Um só por lista |
| `sh-card--glass` | Vidro | Só sobre foto ou herói |

```html
<article class="sh-card sh-card--horizontal sh-card--compact">
  <div class="sh-card__media">
    <img src="/fotos/capela-asa-sul.webp" alt="Pessoa com uma vela caminha para a capela, à noite">
  </div>
  <div class="sh-card__body">
    <p class="sh-card__eyebrow">Toda quinta</p>
    <h3 class="sh-card__title">Adoração ao Santíssimo</h3>
    <p class="sh-card__text">A capela fica aberta das 12h às 18h.</p>
  </div>
</article>
```

```html
<div class="sh-grid sh-grid--auto">
<article class="sh-card sh-card--raised">
  <div class="sh-card__body">
    <p class="sh-card__eyebrow">Livraria</p>
    <h3 class="sh-card__title">Livros do mês</h3>
    <p class="sh-card__text">Títulos para a formação das células.</p>
  </div>
</article>
<article class="sh-card sh-card--featured">
  <div class="sh-card__body">
    <p class="sh-card__eyebrow">Este mês</p>
    <h3 class="sh-card__title">Comunhão de bens</h3>
    <p class="sh-card__text">Sua partilha sustenta a evangelização.</p>
  </div>
</article>
</div>
```

```html
<article class="sh-card sh-card--glass">
  <div class="sh-card__body">
    <p class="sh-card__eyebrow">Hoje, 19h</p>
    <h3 class="sh-card__title">Grupo de oração</h3>
    <p class="sh-card__text">Capela da Asa Sul, portas abertas às 18h30.</p>
  </div>
</article>
```

Dentro do vidro, use `sh-btn--primary` ou `sh-btn--secondary`. Não ponha vidro dentro de vidro. Quando o aparelho pede menos transparência, o cartão vira um fundo cheio.

```html
<article class="sh-card">
  <div class="sh-card__body">
    <p class="sh-card__eyebrow">12 a 14 de março</p>
    <h3 class="sh-card__title">Retiro de jovens</h3>
    <p class="sh-card__text">Três dias de oração e convivência. Leve a Bíblia e roupa de cama.</p>
    <p class="sh-card__meta">R$ 180,00 · 40 vagas</p>
  </div>
  <div class="sh-card__footer">
    <button type="button" class="sh-btn sh-btn--primary"><span class="sh-btn__label">Fazer inscrição</span></button>
    <button type="button" class="sh-btn sh-btn--ghost"><span class="sh-btn__label">Ver programação</span></button>
  </div>
</article>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Ponteiro em cima | `sh-card--interactive` | Sobe de leve e ganha sombra |
| Apertado | Automático no interativo | Volta ao lugar |
| Foco do teclado | Automático no interativo | Anel de foco no cartão inteiro |
| Desligado | `aria-disabled="true"` no cartão interativo, e o link sem `href` | Muda o fundo e o cartão deixa de ser clicável. Escreva o motivo no cartão |

```html
<article class="sh-card sh-card--interactive" aria-disabled="true">
  <div class="sh-card__body">
    <p class="sh-card__eyebrow">Vagas esgotadas</p>
    <h3 class="sh-card__title"><a class="sh-card__link" role="link" aria-disabled="true">Retiro de casais</a></h3>
    <p class="sh-card__text">As inscrições deste retiro encerraram.</p>
  </div>
</article>
```

## No celular

- A grade `sh-grid--auto` passa para uma coluna quando falta espaço.
- Com quatro cartões, a grade `sh-grid--auto` se arruma sozinha em quatro, dois ou um por linha, nunca três e um.
- O cartão horizontal empilha sozinho: a imagem fica em cima.
- Sem ponteiro, o cartão não sobe. O toque abre o link.

## Acessibilidade

- O link fica no título, e o texto do link diz para onde vai.
- O anel de foco contorna o cartão todo.
- Foto com informação leva `alt` descritivo. Cena é enfeite e fica com `aria-hidden="true"`.
- O nível do título segue o da página: o exemplo usa `<h3>`, abaixo de um `<h2>`.
- No desligado, o motivo precisa estar escrito, porque a cor sozinha não explica.

## Regras

- **Sempre:** um link só no cartão interativo, com `sh-card__link`.
- **Sempre:** cartões da mesma lista com a mesma estrutura.
- **Nunca:** cartão dentro de cartão. Use [Lista](list.md) ou [Painel](panel.md).
- **Nunca:**`onclick` num `<div>` para o cartão abrir.
- **Nunca:** outro link ou botão dentro do cartão interativo.
- **Nunca:** contorno próprio ou faixa colorida de um lado.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-card-padding` | Respiro do miolo e do rodapé | `var(--sh-space-5)` |
| `--sh-card-gap` | Espaço entre os textos | `var(--sh-space-2)` |
| `--sh-card-bg` | Cor do fundo | `var(--sh-surface-default)` |
| `--sh-card-shadow` | Sombra | `none` |
| `--sh-card-media-ratio` | Proporção da imagem | `16 / 9`, e `4 / 3` no horizontal |
| `--sh-card-media-size` | Largura de partida da imagem no horizontal | `14rem` |
| `--sh-card-body-min` | Largura mínima do texto no horizontal antes de empilhar | `16rem` |
| `--sh-card-border-width` e `--sh-card-border-color` | Contorno, usado pelo vidro | Transparente |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-card` `sh-card--compact` `sh-card--featured` `sh-card--flat` `sh-card--glass` `sh-card--horizontal` `sh-card--interactive` `sh-card--raised` `sh-card__body` `sh-card__eyebrow` `sh-card__footer` `sh-card__link` `sh-card__media` `sh-card__meta` `sh-card__text` `sh-card__title`
