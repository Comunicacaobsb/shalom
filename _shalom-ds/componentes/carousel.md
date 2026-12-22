# Carrossel (sh-carousel)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Uma fileira de fotos ou cartões que a pessoa passa com o dedo ou com as setas, sabendo em qual está. Só anda quando ela pede.

Família: Conteúdo. Script: `/ds/v3/js/shalom-ds-extras.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/carousel.html`.

## Exemplo para copiar

```html
<div class="sh-carousel" data-sh-carousel data-sh-carousel-label="Fotos do retiro" data-sh-carousel-item-name="Foto">
  <ul class="sh-reel sh-carousel__track" data-sh-carousel-track>
    <li class="sh-carousel__slide">
      <figure class="sh-media sh-media--photo">
        <div class="sh-media__frame"><img src="/fotos/retiro-capela.webp" alt="Capela preparada para a adoração"></div>
        <figcaption class="sh-media__caption">Adoração de sexta à noite.</figcaption>
      </figure>
    </li>
    <li class="sh-carousel__slide">
      <figure class="sh-media sh-media--photo">
        <div class="sh-media__frame"><img src="/fotos/retiro-partilha.webp" alt="Jovens sentados em roda no jardim"></div>
        <figcaption class="sh-media__caption">Partilha em grupos no sábado.</figcaption>
      </figure>
    </li>
    <li class="sh-carousel__slide">
      <figure class="sh-media sh-media--photo">
        <div class="sh-media__frame"><img src="/fotos/retiro-louvor.webp" alt="Banda conduzindo o louvor no salão"></div>
        <figcaption class="sh-media__caption">Louvor antes da missa.</figcaption>
      </figure>
    </li>
    <li class="sh-carousel__slide">
      <figure class="sh-media sh-media--photo">
        <div class="sh-media__frame"><img src="/fotos/retiro-envio.webp" alt="Grupo reunido em frente à capela"></div>
        <figcaption class="sh-media__caption">Envio no domingo.</figcaption>
      </figure>
    </li>
  </ul>
  <div class="sh-carousel__controls">
    <div class="sh-carousel__arrows">
      <button type="button" class="sh-btn sh-btn--secondary sh-btn--icon sh-carousel__arrow" data-sh-carousel-prev hidden aria-label="Foto anterior">
        <i data-sh-icon="voltar" class="sh-btn__icon"></i>
      </button>
      <button type="button" class="sh-btn sh-btn--secondary sh-btn--icon sh-carousel__arrow" data-sh-carousel-next hidden aria-label="Próxima foto">
        <i data-sh-icon="avancar" class="sh-btn__icon"></i>
      </button>
    </div>
    <div class="sh-carousel__dots" role="tablist" aria-label="Escolher foto" data-sh-carousel-dots hidden></div>
  </div>
</div>
```

## Quando usar

### Use quando

- São várias fotos ou cartões numa mesma área, e a pessoa quer passar um a um.
- Quem usa o mouse precisa de setas e de saber onde está.

### Prefira outra peça quando

- Basta correr para o lado, sem setas: [Trilho](rail.md).
- É uma novidade curta de cada dia: [Stories](stories.md).
- É uma foto só: [Foto e vídeo](media.md).
- Todos os itens precisam ser vistos e comparados: [Cartão](card.md) numa grade.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-carousel` | Sim | O bloco. Leva `data-sh-carousel` e o nome em `data-sh-carousel-label` |
| `sh-carousel__track` | Sim | A lista que rola. Vai junto de `sh-reel` e leva `data-sh-carousel-track` |
| `sh-carousel__slide` | Sim | Cada item da lista |
| `sh-carousel__controls` | Não | Linha das setas e das bolinhas |
| `sh-carousel__arrows` | Não | Junta as duas setas |
| `sh-carousel__arrow` | Não | Cada seta, um [Botão](btn.md) só com ícone |
| `sh-carousel__dots` | Não | Onde o script cria as bolinhas |
| `sh-carousel__dot` | Não | A bolinha. Não escreva à mão: o script cria |
| `sh-carousel__progress` | Não | Barra fina que mostra o quanto já passou. Vai junto de `sh-progress` |

## Variantes

| Como ligar | O que muda | Quando usar |
|---|---|---|
| Padrão | Cada item tem até `20rem` e o próximo aparece na beirada | Várias fotos ou cartões |
| `--sh-reel-item: 100%` na lista | Um item por vez | Foto grande ou cartaz |
| `sh-progress sh-carousel__progress` | Barra fina embaixo | Muitas fotos |

```html
<ul class="sh-reel sh-carousel__track" data-sh-carousel-track style="--sh-reel-item: 100%">
  <li class="sh-carousel__slide">
    <p>Adoração de sexta à noite.</p>
  </li>
</ul>
```

```html
<div class="sh-progress sh-carousel__progress" data-sh-carousel-progress-wrap hidden aria-hidden="true">
  <span class="sh-progress__label sh-visually-hidden">Fotos vistas</span>
  <div class="sh-progress__track"><div class="sh-progress__fill" data-sh-carousel-progress></div></div>
</div>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| No começo ou no fim | Automático | A seta daquele lado fica desligada. A lista não dá a volta |
| Item atual | Automático, com `aria-selected="true"` | A bolinha se alonga e muda de cor |
| Um item só | Automático | Setas, bolinhas e barra continuam escondidas |
| Sem o script | Automático | A lista continua rolando com o dedo e o mouse. Os controles não aparecem |

## Celular

- A pessoa arrasta com o dedo, e a lista para no começo de um item.
- O próximo item aparece na beirada, sinal de que há mais.
- As setas e as bolinhas quebram de linha se faltar espaço.

## Acessibilidade

- Com `data-sh-carousel-label`, o bloco vira uma região com nome, anunciada como carrossel.
- A lista recebe o foco. As setas do teclado rolam os itens.
- Nas bolinhas, seta para a esquerda e para a direita, Home e End trocam de item.
- As setas são botões: escreva o `aria-label` de cada uma.
- A bolinha se chama “Item 1 de 4”. Para fotos, ponha `data-sh-carousel-item-name="Foto"` no bloco. A forma e a cor mostram a atual.
- A área de toque da bolinha tem 44 de altura e 20 de largura. As setas cobrem quem precisa de alvo maior.
- A barra leva `aria-hidden="true"`: quem informa a posição são as bolinhas.

## Regras

- **Sempre:**`data-sh-carousel-label` com o que há dentro.
- **Sempre:**`alt` em cada foto.
- **Sempre:**`hidden` nas setas, nas bolinhas e na barra. O script mostra.
- **Nunca:** avançar sozinho, por tempo.
- **Nunca:** informação necessária só num item escondido.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-reel-item` | Largura de cada item | `min(20rem, 82%)` |
| `--sh-carousel-gap` | Espaço entre a lista, os controles e a barra | `var(--sh-space-3)` |
| `--sh-carousel-dot-size` | Tamanho da bolinha | `0.5rem` |
| `--sh-carousel-dot-active-size` | Comprimento da bolinha atual | `1.5rem` |
| `--sh-carousel-dot-gap` | Espaço entre bolinhas | `var(--sh-space-3)` |
| `--sh-carousel-dot-bg` | Cor das bolinhas | `var(--sh-border-strong)` |
| `--sh-carousel-dot-bg-active` | Cor da atual | `var(--sh-action-primary-bg)` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-carousel` | No bloco | Liga o script |
| `data-sh-carousel-label` | No bloco | Nome lido pelo leitor de tela |
| `data-sh-carousel-item-name` | No bloco | Palavra do nome de cada bolinha. Padrão: “Item” |
| `data-sh-carousel-track` | Na lista | Marca o que rola |
| `data-sh-carousel-prev` | Na seta | Volta ao ponto anterior da lista |
| `data-sh-carousel-next` | Na seta | Avança ao próximo ponto da lista; no fim, marca o último item |
| `data-sh-carousel-dots` | No bloco das bolinhas | Onde elas são criadas |
| `data-sh-carousel-progress-wrap` | Na barra | O script mostra a barra |
| `data-sh-carousel-progress` | No preenchimento | Recebe o quanto já passou |

| Evento ou função | Quando | O que entrega |
|---|---|---|
| `sh:carousel-change` | Ao carregar e a cada troca de item | `detail.index`, a partir de 0. Sobe pela página |
| `ShalomDSExtras.carousel.goTo(bloco, 2)` | Para ir a um item por código | Leva ao terceiro item |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-carousel` `sh-carousel__arrow` `sh-carousel__arrows` `sh-carousel__controls` `sh-carousel__dot` `sh-carousel__dots` `sh-carousel__progress` `sh-carousel__slide` `sh-carousel__track`
