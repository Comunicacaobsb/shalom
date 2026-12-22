# Foto e vídeo (sh-media)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra uma foto ou um vídeo na proporção certa, com legenda e crédito. O espaço fica reservado antes de o arquivo chegar, e a página não pula.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/media.html`.

## Exemplo para copiar

```html
<figure class="sh-media">
  <div class="sh-media__frame">
    <img src="/fotos/manha-na-catedral.webp" alt="Três pessoas caminham para a Catedral, ao lado de um ipê amarelo">
  </div>
  <figcaption class="sh-media__caption">
    Domingo de manhã, na Catedral.
    <span class="sh-media__credit">Ilustração: Marina Teles</span>
  </figcaption>
</figure>
```

## Quando usar

### Use quando

- Uma foto ou um vídeo faz parte do conteúdo.
- A imagem precisa de legenda, crédito ou proporção certa.

### Prefira outra peça quando

- É a imagem de fundo do começo da página: [Abertura](hero.md).
- São várias fotos numa mesma área: [Carrossel](carousel.md).
- É um vídeo ou formulário de outro site: [Conteúdo externo](embed.md).
- É a foto de uma pessoa ao lado do nome: [Avatar](avatar.md).
- A pessoa envia fotos: [Envio de mídia](uploader.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-media` | Sim | O conjunto. É um `<figure>` |
| `sh-media__frame` | Sim | O quadro que dá a proporção. Leva um `<img>`, `<video>` ou `<iframe>` |
| `sh-media__caption` | Não | A legenda, num `<figcaption>` |
| `sh-media__credit` | Não | Quem fez a imagem. Fica dentro da legenda |
| `sh-media__overlay` | Não | Véu com texto claro sobre a foto, dentro do quadro |
| `sh-media__eyebrow` | Não | Linha curta dentro do véu |
| `sh-media__headline` | Não | Título dentro do véu |

## Variantes

| Classe | Proporção | Quando usar |
|---|---|---|
| Sem classe | 16 por 9 | Vídeo e foto no meio do texto |
| `sh-media--square` | 1 por 1 | Grade de fotos e retrato de pessoa |
| `sh-media--portrait` | 4 por 5 | Cartaz de evento |
| `sh-media--poster` | 3 por 4 | Cartaz mais alto |
| `sh-media--photo` | 3 por 2 | Foto de câmera, como a fachada de um centro |
| `sh-media--wide` | 21 por 9 | Faixa larga |
| `sh-media--story` | 9 por 16 | Vídeo ou arte feita para o celular |
| `sh-media--free` | A do arquivo | Imagem que não pode mudar de forma |

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-media--contain` | Mostra a imagem inteira, com o fundo da marca nas sobras | Cartaz e arte com texto |
| `sh-media--raised` | Sombra em volta do quadro | Foto que precisa se destacar da página |
| `sh-media--flush` | Canto reto | Imagem encostada na borda de um bloco |
| `sh-media--zoom` | A foto aproxima de leve com o cursor ou com o foco em algo de dentro | Foto que é link. Não vale em tela de toque nem com menos movimento |

### Texto sobre a foto

```html
<figure class="sh-media sh-media--portrait">
  <div class="sh-media__frame">
    <img src="/fotos/vigilia.webp" alt="">
    <div class="sh-media__overlay">
      <p class="sh-media__eyebrow">Sábado, 22h</p>
      <p class="sh-media__headline">Vigília de Pentecostes</p>
    </div>
  </div>
</figure>
```

## Vídeo

O vídeo entra no mesmo quadro, com controles à vista, legenda falada em arquivo e sem começar sozinho.

```html
<figure class="sh-media">
  <div class="sh-media__frame">
    <video controls preload="metadata" poster="/fotos/envio.webp">
      <source src="/videos/envio.mp4" type="video/mp4">
      <track kind="captions" src="/videos/envio.vtt" srclang="pt-BR" label="Português">
    </video>
  </div>
  <figcaption class="sh-media__caption">Missa de envio dos missionários.</figcaption>
</figure>
```

## Estados

A Mídia não tem estados. Enquanto a imagem carrega, a moldura já ocupa o espaço e a página não pula.

## Celular

- O quadro ocupa a largura da coluna e mantém a proporção.
- Faixa em `sh-media--wide` fica muito baixa. Confira se o assunto da foto ainda aparece.
- Escolha o ponto da foto que o corte preserva com `--sh-media-position`.
- Texto sobre a foto precisa ser curto, para caber no véu.

## Acessibilidade

- `alt` descreve o que se vê, sem repetir a legenda. Imagem só decorativa leva `alt=""`.
- `<figure>` e `<figcaption>` ligam a legenda à imagem para o leitor de tela.
- O crédito fica escrito na legenda. O atributo `title` não aparece no toque.
- No vídeo, ofereça legenda em `<track>` e deixe os controles.
- O texto fica na faixa de baixo, onde o véu é cheio e o branco passa de 4,5 para 1 mesmo sobre foto branca. Texto longo sobe para a parte clara: encurte.

## Regras

- **Sempre:**`alt` em toda imagem.
- **Sempre:** um só item dentro do quadro, além do véu.
- **Sempre:** cartaz com texto em `sh-media--contain` quando a proporção não bate.
- **Nunca:** vídeo que começa sozinho.
- **Nunca:** informação que só existe dentro da imagem, como data e local de um cartaz.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-media-ratio` | Proporção do quadro | `16 / 9` |
| `--sh-media-fit` | Como a imagem preenche o quadro | `cover` |
| `--sh-media-position` | Ponto da imagem que o corte preserva | `center` |
| `--sh-media-bg` | Fundo do quadro | `var(--sh-surface-sunken)` |
| `--sh-media-gap` | Espaço entre o quadro e a legenda | `var(--sh-space-2)` |
| `--sh-media-radius` e `--sh-media-corner` | Raio e canto, sempre os dois juntos | `var(--sh-radius-media)` e `var(--sh-corner-media)` |
| `--sh-media-shadow` | Sombra do quadro | `none` |
| `--sh-media-overlay-padding` | Respiro do texto sobre a foto | `var(--sh-space-5)` |
| `--sh-media-overlay-bg` | Cor por cima de toda a foto | `transparent` |
| `--sh-media-overlay-stop` | Até onde o véu fica cheio, de baixo para cima | `42%` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-media` `sh-media--contain` `sh-media--flush` `sh-media--free` `sh-media--photo` `sh-media--portrait` `sh-media--poster` `sh-media--raised` `sh-media--square` `sh-media--story` `sh-media--wide` `sh-media--zoom` `sh-media__caption` `sh-media__credit` `sh-media__eyebrow` `sh-media__frame` `sh-media__headline` `sh-media__overlay`
