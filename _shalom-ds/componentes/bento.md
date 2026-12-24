# Bento (sh-bento)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Junta assuntos diferentes numa grade de blocos que se encaixam. Um é cheio, com ilustração, e os outros são pequenos. São 2 colunas no celular, 4 no tablet e 6 no computador: conte as casas de cada linha, porque nenhuma pode sobrar. No celular, o último bloco pequeno que ficaria sozinho fecha a linha.

Família: Bento e expressão. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/bento.html`.

## Exemplo para copiar

```html
<div class="sh-bento" style="--sh-bento-cols-lg: 4">
  <article class="sh-tile sh-tile--cool sh-tile--large">
    <div class="sh-scene sh-scene--bottom" data-sh-viva aria-hidden="true">
      <img class="sh-scene__day" src="/ds/v3/assets/cenas/celula.webp" alt="">
      <img class="sh-scene__night" src="/ds/v3/assets/cenas/celula-noite.webp" alt="">
    </div>
    <p class="sh-tile__meta">Sua célula</p>
    <h3 class="sh-tile__title"><a class="sh-tile__link" href="/celulas">Hoje, às 20h</a></h3>
  </article>
  <a class="sh-tile sh-tile--quiet" href="/providencia">
    <i data-sh-icon="comprovante" data-sh-icon-size="30" class="sh-tile__icon"></i>
    <h3 class="sh-tile__title">Comunhão de bens</h3>
    <p class="sh-tile__meta">Falta dezembro</p>
  </a>
  <a class="sh-tile sh-tile--warm" href="/livraria">
    <i data-sh-icon="livraria" data-sh-icon-size="30" class="sh-tile__icon"></i>
    <h3 class="sh-tile__title">Livraria</h3>
    <p class="sh-tile__meta">1 livro reservado</p>
  </a>
  <a class="sh-tile sh-tile--blush sh-tile--wide" href="/pessoas/aniversarios">
    <i data-sh-icon="acolhida" data-sh-icon-size="30" class="sh-tile__icon"></i>
    <h3 class="sh-tile__title">Aniversários</h3>
    <p class="sh-tile__meta">Marta e mais dois</p>
  </a>
</div>
```

## Quando usar

### Use quando

- A tela reúne assuntos diferentes: início, abertura de módulo, página de evento.
- Um dos assuntos é mais importante que os outros agora.

### Prefira outra peça quando

- São muitos itens parecidos: [Trilho](rail.md).
- A pessoa compara itens do mesmo tipo: [Tabela com filtros](datatable.md).
- São três ou quatro itens de mesmo peso, com uma frase cada um: [Cartão](card.md), numa `sh-grid`.
- É leitura corrida: use texto comum.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-bento` | Sim | A grade. Os blocos são filhos diretos dela |
| `sh-tile` | Sim | O bloco. É `<a>`, `<button>`, `<article>` ou `<div>` |
| `sh-tile__title` | Não | O nome do assunto |
| `sh-tile__meta` | Não | Um dado curto, em cinza |
| `sh-tile__text` | Não | Uma frase, com o mesmo estilo do dado |
| `sh-tile__value` | Não | Um número grande |
| `sh-tile__icon` | Não | O ícone, que empurra o texto para baixo |
| `sh-tile__link` | Se o bloco tem outros controles | O link do título, esticado sobre o bloco todo |
| `sh-tile__above` | Se há um botão sobre o link esticado | Põe o botão por cima do link |
| `sh-tile__actions` | Não | Fila de botões no pé do bloco |
| `sh-tile__push` | Não | Empurra a parte para o pé do bloco |
| `sh-scene` | Não | A ilustração do bloco |
| `sh-scene__day` | Se há cena | A imagem do tema claro. Sozinha, escurece um pouco no escuro |
| `sh-scene__night` | Não | A imagem do tema escuro |

## Variantes

| Classe | Ocupa | Para quê |
|---|---|---|
| Sem classe | 1 por 1 | Ícone, nome e um dado. Uma frase não cabe: no celular ela quebra a cada duas palavras |
| `sh-tile--wide` | 2 por 1 | Frase curta, lista de duas linhas |
| `sh-tile--tall` | 1 por 2 | Ilustração de pé |
| `sh-tile--large` | 2 por 2 | O bloco cheio da dobra |
| `sh-tile--full` | A linha inteira | Abertura |
| `sh-tile--md-2` | 2 colunas, de 48rem a 72rem | Fechar no tablet a linha que ficaria com um vão |
| `sh-tile--md-4` | A linha inteira, de 48rem a 72rem | O bloco que sobrou sozinho no tablet |
| `sh-tile--lg-2` | 2 colunas, a partir de 72rem | Ajustar a largura só no computador |
| `sh-tile--lg-3` | 3 colunas, a partir de 72rem | Duas metades na grade de 6 |
| `sh-tile--lg-4` | 4 colunas, a partir de 72rem | O assunto principal da linha |

### Só dois blocos

Diga duas colunas no tablet e no computador, sem classe de largura em nenhum bloco. A conta das classes é por coluna: numa grade de duas, `sh-tile--lg-2` ocupa a linha inteira e empilha os blocos. Um número que só informa, sem pedir decisão, fica melhor em [Número](stat.md).

```html
<div class="sh-bento" style="--sh-bento-cols-md: 2; --sh-bento-cols-lg: 2">
  <div class="sh-tile sh-tile--cool"><p class="sh-tile__value">9 de 12</p><p class="sh-tile__meta">da célula vieram</p></div>
  <div class="sh-tile sh-tile--warm"><p class="sh-tile__value">2</p><p class="sh-tile__meta">visitantes</p></div>
</div>
```

```html
<div class="sh-bento">
  <a class="sh-tile sh-tile--cool sh-tile--wide sh-tile--lg-4" href="/avisos"><h3 class="sh-tile__title">Avisos</h3><p class="sh-tile__meta">2 novos</p></a>
  <a class="sh-tile sh-tile--warm sh-tile--wide sh-tile--lg-2" href="/agenda"><h3 class="sh-tile__title">Agenda</h3><p class="sh-tile__meta">3 nesta semana</p></a>
</div>
```

| Classe | Como é | Quando usar |
|---|---|---|
| `sh-tile--hero` | Texto primeiro e cena embaixo. Texto à esquerda e cena à direita a partir de 64rem na linha inteira, e a partir de 48rem no bloco menor | A abertura de um módulo ou evento, junto de `sh-tile--full` |
| `sh-tile--media` | A imagem ocupa o bloco inteiro, sem respiro | Foto ou obra, sem texto por cima. A imagem leva `alt` |
| `sh-tile__ornament` | Meio apagado, no canto de cima à direita | Telas de oração. O ramo do exemplo usa `data-sh-olive` e `shalom-ds-chapel.js` |

| Classe | Cor | Quando usar |
|---|---|---|
| `sh-tile--cool` | Azul | O bloco principal, informação |
| `sh-tile--warm` | Mel | Convite, acolhida, o que é de hoje |
| Sem classe ou `sh-tile--quiet` | Neutro | O padrão, para a maioria |
| `sh-tile--blush` | Damasco | Pessoas, aniversário, doação |
| `sh-tile--deep` | Noite | Oração. Um por tela. O texto clareia sozinho |

| Classe | Onde a cena fica |
|---|---|
| `sh-scene` | Cobre o bloco inteiro. Só em bloco sem texto por cima do desenho |
| `sh-scene--bottom` | Embaixo, no espaço que o texto deixa, até 62% da altura. O desenho entra inteiro |
| `sh-scene--end` | À direita, em 55% da largura. O texto fica nos 52% da esquerda |
| `sh-scene--whole` | Embaixo do texto, inteira e encostada à direita |

Cada cena já sabe como entrar: `evento` e `providencia` vão de ponta a ponta, e as outras entram inteiras. Escolha o lugar e pare aí. Não escreva `--sh-scene-fit` nem `--sh-scene-focus` na página.

## Receitas

### Passos numerados

Uma lista `<ol>` com `sh-bento--steps`. No celular, um passo embaixo do outro. A partir de 48rem, todos na mesma linha, com larguras iguais. De dois a quatro passos: com mais, use uma lista.

```html
<ol class="sh-bento sh-bento--steps">
  <li class="sh-tile sh-tile--cool">
    <p class="sh-tile__value">1</p>
    <h3 class="sh-tile__title">Escreva</h3>
    <p class="sh-tile__text">Conte o que quer pôr em oração.</p>
  </li>
  <li class="sh-tile sh-tile--warm">
    <p class="sh-tile__value">2</p>
    <h3 class="sh-tile__title">Envie</h3>
    <p class="sh-tile__text">O pedido chega a quem reza na capela.</p>
  </li>
  <li class="sh-tile sh-tile--blush">
    <p class="sh-tile__value">3</p>
    <h3 class="sh-tile__title">Reze junto</h3>
    <p class="sh-tile__text">Venha à adoração quando puder.</p>
  </li>
</ol>
```

### Três números

Quatro colunas, com o terceiro bloco em `sh-tile--wide`. No celular ficam dois em cima e um na largura toda, sem buraco. Só para números que pedem uma decisão.

```html
<div class="sh-bento" style="--sh-bento-cols-md: 4; --sh-bento-cols-lg: 4">
  <div class="sh-tile sh-tile--cool">
    <p class="sh-tile__value">128</p>
    <h3 class="sh-tile__title">Inscritos</h3>
  </div>
  <div class="sh-tile sh-tile--warm">
    <p class="sh-tile__value">32</p>
    <h3 class="sh-tile__title">Vagas livres</h3>
  </div>
  <div class="sh-tile sh-tile--blush sh-tile--wide">
    <p class="sh-tile__value">9</p>
    <h3 class="sh-tile__title">Pagamentos a conferir</h3>
  </div>
</div>
```

### Confirmação de envio

Entra no lugar do formulário, sozinha, sem a grade. Depois da troca, leve o foco para o título: por isso ele tem `tabindex="-1"`. O caso inteiro está no modelo Formulário simples.

```html
<section class="sh-tile sh-tile--cool sh-tile--hero sh-tile--full" aria-labelledby="recebido">
  <div class="sh-scene" data-sh-viva aria-hidden="true">
    <img class="sh-scene__day" src="/ds/v3/assets/cenas/oracao.webp" alt="">
    <img class="sh-scene__night" src="/ds/v3/assets/cenas/oracao-noite.webp" alt="">
  </div>
  <h2 class="sh-tile__title" id="recebido" tabindex="-1">Recebemos o seu pedido</h2>
  <p class="sh-tile__text">Ele já está com quem reza na capela.</p>
  <div class="sh-tile__actions">
    <a class="sh-btn" href="/adoracao"><span class="sh-btn__label">Ver a adoração</span></a>
  </div>
</section>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parado | Bloco sem link nem botão | Só mostra |
| Com o cursor | Automático no bloco que se toca | Sobe um pouco, ganha sombra e a cena aproxima |
| Apertado | Automático | Encolhe de leve |
| Com foco | Teclado | Anel de foco em volta do bloco inteiro |
| Luz | `data-sh-glow` na grade ou num bloco | Uma claridade segue o cursor. Precisa de `shalom-ds-expressive.js`. Não aparece no toque nem com movimento reduzido |

## No celular

- A grade tem 2 colunas. A partir de 48rem passa a 4, e a partir de 72rem, a 6.
- O bloco pequeno continua pequeno: não vira faixa da largura da tela. Só o último, quando sobraria sozinho, fecha a linha.
- Tudo o que a pessoa precisa saber já está escrito. O toque responde com um aperto.

## Acessibilidade

- O bloco que se toca é um link só: a própria `<a>`, ou `sh-tile__link` no título, que estica a área de toque sem o leitor de tela ler o bloco todo como link.
- A ordem no código é a ordem de leitura. A grade pode encaixar um bloco pequeno num espaço vago, então o mais importante vem primeiro.
- A cena é decorativa: `aria-hidden="true"` na `sh-scene` e `alt=""` nas imagens.
- A luz é enfeite e fica fora do leitor de tela.
- Com movimento reduzido, o bloco não sobe nem encolhe.

## Regras

- **Sempre:** um bloco cheio, com cena, por dobra. Os outros mostram ícone, nome e um dado.
- **Sempre:** cores diferentes em blocos vizinhos.
- **Nunca:** mais de um bloco da cor noite por tela.
- **Nunca:** contorno ou sombra própria no bloco.
- **Nunca:** um link ou botão dentro de um bloco que já é `<a>` ou `<button>`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-bento-cols` | Colunas no celular | 2 |
| `--sh-bento-cols-md` | Colunas a partir de 48rem | 4 |
| `--sh-bento-cols-lg` | Colunas a partir de 72rem | 6 |
| `--sh-bento-row` | Altura mínima da linha. A partir de 48rem, só vale escrito no `style` da grade | 7rem, e 8.5rem a partir de 48rem |
| `--sh-bento-gap` | Espaço entre os blocos | `var(--sh-space-3)`, e 0.875rem a partir de 72rem |
| `--sh-tile-bg` | Fundo do bloco | `var(--sh-tile-quiet)` |
| `--sh-tile-padding` | Respiro interno | Cresce com o bloco e com a tela |
| `--sh-tile-radius` | Raio do canto | `var(--sh-radius-xl)`, e `var(--sh-radius-surface)` a partir de 48rem |
| `--sh-tile-gap` | Espaço entre as partes | `var(--sh-space-1)` |
| `--sh-tile-title-size` | Tamanho do título | Cresce com o bloco |
| `--sh-scene-focus` | O ponto da cena que não pode ser cortado. Só para imagem sua: as cenas do sistema já trazem o seu | Vem com a cena |
| `--sh-scene-size` | O máximo que a cena ocupa, embaixo ou à direita. Na abertura, a largura da cena ao lado do texto | 62% embaixo, 55% à direita e na abertura, 58% na abertura de linha inteira |
| `--sh-scene-min` | Altura mínima da cena de baixo. Se o texto cresce, o bloco cresce junto | 6.5rem |
| `--sh-scene-size-sm` | Altura da cena na abertura, no celular | 8.5rem, e 14rem na de linha inteira |
| `--sh-scene-size-md` | Altura da cena na abertura de linha inteira, de 48rem a 64rem | 20rem |
| `--sh-scene-fit` | `contain` mostra o desenho inteiro e `cover` cobre a área. Só para imagem sua: as cenas do sistema já trazem o seu | Vem com a cena |
| `--sh-tile-hero-size` | Altura mínima da abertura, com a cena ao lado | 15rem |
| `--sh-tile-hero-size-sm` | Altura mínima da abertura empilhada | 15rem |
| `--sh-tile-hero-padding` | Respiro da abertura de linha inteira, a partir de 64rem | `var(--sh-space-10)` |
| `--sh-tile-hero-text` | Largura do texto da abertura | 34ch, e no máximo 48% com a cena ao lado |
| `--sh-tile-ornament-size` | Tamanho do ornamento | 10rem |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-glow` | `sh-bento` ou `sh-tile` | Liga a luz que segue o cursor. O script cria o `sh-glow` em cada bloco |

Grade inserida por script ganha a luz sozinha. Se só um bloco novo entra numa grade que já estava na tela, ele fica sem a luz.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-bento` `sh-bento--steps` `sh-tile` `sh-tile--blush` `sh-tile--cool` `sh-tile--deep` `sh-tile--full` `sh-tile--hero` `sh-tile--large` `sh-tile--lg-2` `sh-tile--lg-3` `sh-tile--lg-4` `sh-tile--md-2` `sh-tile--md-4` `sh-tile--media` `sh-tile--quiet` `sh-tile--tall` `sh-tile--warm` `sh-tile--wide` `sh-tile__above` `sh-tile__actions` `sh-tile__icon` `sh-tile__link` `sh-tile__meta` `sh-tile__ornament` `sh-tile__push` `sh-tile__text` `sh-tile__title` `sh-tile__value` `sh-scene` `sh-scene--bottom` `sh-scene--end` `sh-scene--whole` `sh-scene__day` `sh-scene__night`
