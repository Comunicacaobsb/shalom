# Tokens do Shalom DS

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Página e componente usam o **papel**, nunca a rampa. Os papéis mudam sozinhos com o tema e com o escuro. Token que não está nesta lista não existe.

## Escalas

| Para | Tokens |
|---|---|
| Espaço | `--sh-space-0` `--sh-space-1` `--sh-space-2` `--sh-space-3` `--sh-space-4` `--sh-space-5` `--sh-space-6` `--sh-space-8` `--sh-space-10` `--sh-space-12` `--sh-space-16` `--sh-space-20` `--sh-space-24` `--sh-space-32` `--sh-space-px` `--sh-space-section` |
| Tamanho de letra | `--sh-font-size-2xs` `--sh-font-size-dense` `--sh-font-size-xs` `--sh-font-size-sm` `--sh-font-size-md` `--sh-font-size-lg` `--sh-font-size-xl` `--sh-font-size-2xl` `--sh-font-size-h4` `--sh-font-size-h3` `--sh-font-size-h2` `--sh-font-size-display-sm` `--sh-font-size-display-md` `--sh-font-size-display-lg` `--sh-font-size-display-xl`. Prefira as classes `sh-display-sm` `sh-heading-1` `sh-heading-2` `sh-heading-3` `sh-heading-4` `sh-body-lg` `sh-body` `sh-body-sm` `sh-caption` `sh-eyebrow` |
| Letra | `--sh-font-sans` `--sh-font-mono` `--sh-font-accent`. A última só na oração |
| Altura de linha | `--sh-leading-none` `--sh-leading-normal` `--sh-leading-relaxed` `--sh-leading-snug` `--sh-leading-tight` |
| Largura de leitura | `--sh-measure-narrow` `--sh-measure-wide` `--sh-measure` |
| Largura da página | `--sh-container-prose` `--sh-container-text` `--sh-container` `--sh-container-wide` `--sh-container-admin`. Prefira `sh-page`, que já cuida da largura e da margem (`--sh-gutter`) |
| Sombra | `--sh-shadow-float` no que flutua sobre a página, `--sh-shadow-none` para tirar. Bloco e painel parados não têm sombra |
| Área de toque | `--sh-touch-target` |
| Ordem das camadas | `--sh-layer-base` `--sh-layer-dropdown` `--sh-layer-header` `--sh-layer-modal` `--sh-layer-popover` `--sh-layer-raised` `--sh-layer-scrim` `--sh-layer-sticky` `--sh-layer-toast` `--sh-layer-tooltip` |

## Superfície

O fundo de uma área. Troca com o tema e com o escuro.

| Token | Use para |
|---|---|
| `--sh-surface-page` | Fundo da página inteira |
| `--sh-surface-default` | Painel, lista, tabela e cartão sobre a página |
| `--sh-surface-sunken` | Área rebaixada: trilho de abas, cabeçalho de tabela, código |
| `--sh-surface-raised` | O que flutua: menu, modal, folha, cartão de entrada |
| `--sh-surface-subtle` | Destaque leve de uma área, sem ser aviso |
| `--sh-surface-inverse` | Bloco noturno de página: rodapé, faixa de encerramento |
| `--sh-surface-brand` | Fundo na cor principal. O texto em cima usa text-on-brand |
| `--sh-surface-brand-subtle` | Tom claro da cor principal: avatar, marca de item |
| `--sh-surface-accent` | Fundo na cor da luz, raro. O texto em cima usa text-on-accent |
| `--sh-surface-accent-subtle` | Tom claro da cor da luz |
| `--sh-surface-accent-border` | Contorno que acompanha surface-accent, quando a peça já o usa |
| `--sh-surface-field` | Fundo de onde se escreve |
| `--sh-surface-marked` | Opção marcada dentro de um trilho |
| `--sh-surface-selected` | Linha, opção ou dia selecionado |
| `--sh-surface-hover` | Véu ao passar o cursor |
| `--sh-surface-active` | Véu ao apertar |
| `--sh-surface-disabled` | Fundo de controle desligado |
| `--sh-surface-tone` | Véu neutro sobre qualquer fundo: selo, etiqueta |
| `--sh-surface-scrim` | Véu escuro sobre foto, para o texto claro ser lido |
| `--sh-surface-sheen` | Brilho do esqueleto de carregamento |
| `--sh-surface-page-texture` | Textura do fundo da página. Hoje só a Capela usa |

## Campo de cor do bloco

O fundo de um bloco do bento. Prefira a classe: sh-tile--cool, --warm, --quiet, --blush ou --deep.

| Token | Use para |
|---|---|
| `--sh-tile-cool` | Azul claro. O campo mais comum, com ou sem cena |
| `--sh-tile-warm` | Mel. Acolhida, convite, trecho do dia |
| `--sh-tile-quiet` | Neutro. O padrão: número, atalho, bloco sem ilustração |
| `--sh-tile-blush` | Damasco. Pessoas, aniversário, um por dobra |
| `--sh-tile-deep` | Noite. Vigília, adoração, urgência, um por dobra |
| `--sh-tile-on-deep` | Texto sobre tile-deep |
| `--sh-tile-on-deep-muted` | Texto de apoio sobre tile-deep |

## Texto

A cor da letra. Todo par com a superfície dele passa de 4,5 para 1.

| Token | Use para |
|---|---|
| `--sh-text-strong` | Título, nome, número em destaque |
| `--sh-text-default` | Texto corrido |
| `--sh-text-muted` | Texto de apoio: data, legenda, contexto |
| `--sh-text-placeholder` | Exemplo dentro do campo vazio |
| `--sh-text-disabled` | Só em controle desligado |
| `--sh-text-link` | Link no meio do texto |
| `--sh-text-link-hover` | Link com o cursor em cima |
| `--sh-text-link-visited` | Link já visitado, em texto longo |
| `--sh-text-brand` | Palavra ou número na cor principal |
| `--sh-text-accent` | Detalhe curto na cor da luz. Nunca parágrafo |
| `--sh-text-success` | Resultado bom, junto de uma palavra que diga isso |
| `--sh-text-warning` | Atenção, junto de uma palavra que diga isso |
| `--sh-text-danger` | Erro, junto de uma palavra que diga isso |
| `--sh-text-info` | Informação neutra |
| `--sh-text-inverse` | Texto sobre surface-inverse |
| `--sh-text-on-brand` | Texto sobre surface-brand |
| `--sh-text-on-brand-muted` | Apoio sobre surface-brand |
| `--sh-text-on-brand-link` | Link sobre surface-brand |
| `--sh-text-on-brand-link-hover` | Link com o cursor, sobre surface-brand |
| `--sh-text-on-accent` | Texto sobre surface-accent |
| `--sh-text-on-scrim` | Texto sobre foto com véu. Não muda no escuro |

## Contorno e linha

Quase nada leva contorno. Bloco se separa pela cor do campo.

| Token | Use para |
|---|---|
| `--sh-border-control` | Contorno de campo de formulário |
| `--sh-border-indicator` | Contorno da caixa de marcar e do rádio |
| `--sh-border-hair` | Linha fina entre linhas de tabela ou lista |
| `--sh-border-strong` | Contorno de controle que precisa aparecer mais |
| `--sh-border-brand` | Contorno do que está selecionado |
| `--sh-border-accent` | Contorno da etapa atual, na cor da luz |
| `--sh-border-disabled` | Contorno de campo desligado |
| `--sh-border-success` | Campo ou aviso com resultado bom |
| `--sh-border-warning` | Campo ou aviso de atenção |
| `--sh-border-danger` | Campo com erro |
| `--sh-border-info` | Aviso informativo |
| `--sh-border-inverse` | Linha sobre surface-inverse |
| `--sh-border-on-brand` | Transparente. Existe para quem ainda lê o nome |
| `--sh-border-on-brand-strong` | Linha sobre surface-brand |
| `--sh-border-subtle` | Transparente. Existe para quem ainda lê o nome |
| `--sh-border-default` | Transparente. Existe para quem ainda lê o nome |

## Ação

As cores de botão. Use a classe sh-btn; o token serve para uma peça nova do sistema.

| Token | Use para |
|---|---|
| `--sh-action-primary-bg` | Fundo da ação principal |
| `--sh-action-primary-bg-hover` | O mesmo, com o cursor |
| `--sh-action-primary-bg-active` | O mesmo, ao apertar |
| `--sh-action-primary-fg` | Texto e ícone sobre esse fundo |
| `--sh-action-primary-border` | Contorno dela. Na maioria dos temas é transparente |
| `--sh-action-secondary-bg` | Fundo da ação secundária |
| `--sh-action-secondary-bg-hover` | O mesmo, com o cursor |
| `--sh-action-secondary-bg-active` | O mesmo, ao apertar |
| `--sh-action-secondary-fg` | Texto e ícone sobre esse fundo |
| `--sh-action-secondary-border` | Contorno dela. Na maioria dos temas é transparente |
| `--sh-action-ghost-bg` | Fundo da ação discreta |
| `--sh-action-ghost-bg-hover` | O mesmo, com o cursor |
| `--sh-action-ghost-bg-active` | O mesmo, ao apertar |
| `--sh-action-ghost-fg` | Texto e ícone sobre esse fundo |
| `--sh-action-ghost-border` | Contorno dela. Na maioria dos temas é transparente |
| `--sh-action-accent-bg` | Fundo da ação de doação ou convite |
| `--sh-action-accent-bg-hover` | O mesmo, com o cursor |
| `--sh-action-accent-bg-active` | O mesmo, ao apertar |
| `--sh-action-accent-fg` | Texto e ícone sobre esse fundo |
| `--sh-action-accent-border` | Contorno dela. Na maioria dos temas é transparente |
| `--sh-action-danger-bg` | Fundo da ação que apaga |
| `--sh-action-danger-bg-hover` | O mesmo, com o cursor |
| `--sh-action-danger-bg-active` | O mesmo, ao apertar |
| `--sh-action-danger-fg` | Texto e ícone sobre esse fundo |
| `--sh-action-danger-border` | Contorno dela. Na maioria dos temas é transparente |
| `--sh-action-disabled-bg` | Fundo da ação desligada |
| `--sh-action-disabled-fg` | Texto da ação desligada |
| `--sh-action-disabled-border` | Contorno da ação desligada |
| `--sh-action-primary-bg-on-scrim` | Versão sobre foto. Entra sozinha dentro de data-sh-surface="scrim" |
| `--sh-action-primary-bg-hover-on-scrim` | Versão sobre foto. Entra sozinha dentro de data-sh-surface="scrim" |
| `--sh-action-primary-bg-active-on-scrim` | Versão sobre foto. Entra sozinha dentro de data-sh-surface="scrim" |
| `--sh-action-primary-fg-on-scrim` | Versão sobre foto. Entra sozinha dentro de data-sh-surface="scrim" |
| `--sh-action-primary-border-on-scrim` | Versão sobre foto. Entra sozinha dentro de data-sh-surface="scrim" |

## Aviso e estado

Sempre com palavra ou ícone junto. A cor sozinha não diz nada.

| Token | Use para |
|---|---|
| `--sh-feedback-success-surface` | Fundo claro do aviso: deu certo |
| `--sh-feedback-success-text` | Texto sobre esse fundo |
| `--sh-feedback-success-border` | Contorno, só em campo |
| `--sh-feedback-success-solid` | Fundo cheio: ponto, contador, barra |
| `--sh-feedback-success-on-solid` | Texto sobre o fundo cheio |
| `--sh-feedback-warning-surface` | Fundo claro do aviso: atenção |
| `--sh-feedback-warning-text` | Texto sobre esse fundo |
| `--sh-feedback-warning-border` | Contorno, só em campo |
| `--sh-feedback-warning-solid` | Fundo cheio: ponto, contador, barra |
| `--sh-feedback-warning-on-solid` | Texto sobre o fundo cheio |
| `--sh-feedback-danger-surface` | Fundo claro do aviso: erro |
| `--sh-feedback-danger-text` | Texto sobre esse fundo |
| `--sh-feedback-danger-border` | Contorno, só em campo |
| `--sh-feedback-danger-solid` | Fundo cheio: ponto, contador, barra |
| `--sh-feedback-danger-on-solid` | Texto sobre o fundo cheio |
| `--sh-feedback-info-surface` | Fundo claro do aviso: informação |
| `--sh-feedback-info-text` | Texto sobre esse fundo |
| `--sh-feedback-info-border` | Contorno, só em campo |
| `--sh-feedback-info-solid` | Fundo cheio: ponto, contador, barra |
| `--sh-feedback-info-on-solid` | Texto sobre o fundo cheio |

## Foco

O anel de quem navega pelo teclado. Vem pronto em toda peça.

| Token | Use para |
|---|---|
| `--sh-focus-ring` | O anel inteiro, para usar em box-shadow |
| `--sh-focus-color` | A cor do anel |
| `--sh-focus-halo` | A folga entre a peça e o anel |
| `--sh-focus-on-brand` | O anel sobre fundo na cor principal |
| `--sh-focus-width` | Espessura do anel |
| `--sh-focus-offset` | Distância entre a peça e o anel |

## Ícone

As duas cores de todo ícone de assunto.

| Token | Use para |
|---|---|
| `--sh-icon-ink` | A tinta, que desenha |
| `--sh-icon-light` | A luz, que acende um detalhe |

## Dia e noite

Escolhem qual imagem aparece em cada esquema.

| Token | Use para |
|---|---|
| `--sh-scheme-day` | Vai no display da imagem de dia |
| `--sh-scheme-night` | Vai no display da imagem de noite |
| `--sh-scheme-dim` | Quanto escurecer a imagem que não tem versão de noite |

## Luz do cursor

A claridade que segue o ponteiro no bloco. A classe sh-glow já usa os três.

| Token | Use para |
|---|---|
| `--sh-glow-rgb` | A cor da luz |
| `--sh-glow-strength` | A força dela |
| `--sh-glow-delay` | O atraso em relação ao cursor |

## Raio

A curva do canto. Anda sempre com o canto de mesmo nome.

| Token | Use para |
|---|---|
| `--sh-radius-control` | Botão, item de menu, controle |
| `--sh-radius-field` | Campo de formulário |
| `--sh-radius-surface` | Painel, bloco, modal |
| `--sh-radius-media` | Foto e vídeo |
| `--sh-radius-indicator` | Caixa de marcar e selo pequeno |
| `--sh-radius-pill` | Etiqueta e trilho em pílula |
| `--sh-radius-circle` | Só story, rádio, chave e bolinha |

## Canto

O desenho da curva. É o que faz o canto squircle.

| Token | Use para |
|---|---|
| `--sh-corner-control` | Vai em corner-shape, junto de radius-control |
| `--sh-corner-field` | Vai em corner-shape, junto de radius-field |
| `--sh-corner-surface` | Vai em corner-shape, junto de radius-surface |
| `--sh-corner-media` | Vai em corner-shape, junto de radius-media |
| `--sh-corner-indicator` | Vai em corner-shape, junto de radius-indicator |
| `--sh-corner-pill` | Vai em corner-shape, junto de radius-pill |
| `--sh-corner-circle` | Vai em corner-shape, junto de radius-circle |

## Movimento

Escolha pelo que está acontecendo, nunca pelo número.

| Token | Use para |
|---|---|
| `--sh-motion-press` | Aperto de um controle |
| `--sh-motion-feedback` | Cor, fundo e sombra ao passar, focar ou apertar |
| `--sh-motion-state` | Um controle troca de estado: chave, marcação, acordeão |
| `--sh-motion-enter` | Entrada do que é pequeno: menu, dica, aviso |
| `--sh-motion-exit` | Saída do que é pequeno |
| `--sh-motion-overlay-enter` | Entrada de modal, folha e gaveta |
| `--sh-motion-overlay-exit` | Saída de modal, folha e gaveta |
| `--sh-motion-page-enter` | A página nova chega |
| `--sh-motion-page-exit` | A página antiga sai |
| `--sh-motion-expressive` | Momento raro: abertura, história que se abre |
| `--sh-motion-loop` | Base do que se repete enquanto carrega |
| `--sh-motion-stagger` | Intervalo entre itens que chegam em sequência |
| `--sh-motion-rise` | Quanto o elemento sobe ao chegar |
| `--sh-motion-nudge` | Quanto a seta anda ao passar o cursor |
| `--sh-motion-scale-enter` | Tamanho de onde o menu parte |
| `--sh-motion-scale-press` | Tamanho do botão apertado |
| `--sh-motion-ease-feedback` | Curva da troca de cor |
| `--sh-motion-ease-enter` | Curva da entrada |
| `--sh-motion-ease-exit` | Curva da saída |
| `--sh-motion-ease-move` | Curva de quem vai de um lugar a outro |
| `--sh-motion-ease-drawer` | Curva de folha e gaveta |
| `--sh-motion-ease-spring` | Curva com um leve balanço, só na expressão |

## Peso da letra

Dois pesos de ênfase, além do texto comum.

| Token | Use para |
|---|---|
| `--sh-weight-strong` | Título, nome de campo, botão, link de navegação |
| `--sh-weight-stronger` | Item atual, valor, total |

## Vidro

Só sobre foto. A classe da peça já traz tudo.

| Token | Use para |
|---|---|
| `--sh-glass-veil` | Fundo do controle de vidro sobre foto |
| `--sh-glass-veil-hover` | O mesmo, com o cursor |
| `--sh-glass-veil-active` | O mesmo, ao apertar |
| `--sh-glass-solid` | Fundo cheio, para o aparelho sem desfoque |
| `--sh-glass-ink` | Texto e ícone sobre o vidro |
| `--sh-glass-border` | Fio claro em volta |
| `--sh-glass-keyline` | Fio escuro por fora |
| `--sh-glass-sheen` | Brilho no alto da peça |
| `--sh-glass-shadow` | Sombra da peça |
| `--sh-glass-blur` | Quanto desfoca |
| `--sh-glass-saturate` | Quanto aviva a cor da foto |
| `--sh-glass-filter` | O filtro pronto, para backdrop-filter |
| `--sh-glass-surface` | Vidro claro de barra que fica sobre a página |
| `--sh-glass-surface-solid` | Fundo cheio dessa barra |
| `--sh-glass-veil-on-veil` | Versão para quando já há véu na foto. Entra sozinha |
| `--sh-glass-veil-hover-on-veil` | Versão para quando já há véu na foto. Entra sozinha |
| `--sh-glass-veil-active-on-veil` | Versão para quando já há véu na foto. Entra sozinha |
| `--sh-glass-solid-on-veil` | Versão para quando já há véu na foto. Entra sozinha |
| `--sh-glass-border-on-veil` | Versão para quando já há véu na foto. Entra sozinha |
| `--sh-glass-keyline-on-veil` | Versão para quando já há véu na foto. Entra sozinha |

## Luz da cena

A claridade dentro da ilustração viva. Só o sistema usa, em sh-viva; a página não pinta nada com estas cores.

| Token | Use para |
|---|---|
| `--sh-scene-light` | Luz da vela, da janela e da lâmpada na cena viva |
| `--sh-scene-spot` | Claridade que acende atrás do desenho com o mouse |
| `--sh-scene-light-level` | Quanto a luz da cena pesa: inteira no claro, pouco mais da metade no escuro |

## Vitral da Capela

As nove cores do vitral de verdade. Só dentro de sh-vitral.

| Token | Use para |
|---|---|
| `--sh-vitral-1` | Vidro do vitral |
| `--sh-vitral-2` | Vidro do vitral |
| `--sh-vitral-3` | Vidro do vitral |
| `--sh-vitral-4` | Vidro do vitral |
| `--sh-vitral-5` | Vidro do vitral |
| `--sh-vitral-6` | Vidro do vitral |
| `--sh-vitral-7` | Vidro do vitral |
| `--sh-vitral-8` | Vidro do vitral |
| `--sh-vitral-9` | Vidro do vitral |

## Pomba

Tinta da pomba quando ela é marca d'água ou selo.

| Token | Use para |
|---|---|
| `--sh-dove-ink` | A pomba do selo |
| `--sh-dove-watermark` | A silhueta de fundo |
| `--sh-dove-opacity` | A força da silhueta |

## Tom

A base dos véus neutros.

| Token | Use para |
|---|---|
| `--sh-tone-rgb` | Três números, para rgb(var(--sh-tone-rgb) / 0.1). Prefira surface-tone, surface-hover ou border-hair |

## Não use direto

Estes existem só para dar valor aos papéis (R06 e R28): rampas `--sh-navy-*` `--sh-ember-*` `--sh-neutral-*` `--sh-success-*` `--sh-warning-*` `--sh-danger-*` `--sh-info-*` `--sh-night-*` `--sh-wash-*` `--sh-ink-*`, raios por tamanho (`--sh-radius-sm` a `--sh-radius-3xl`), `--sh-duration-*` e `--sh-ease-*`.
