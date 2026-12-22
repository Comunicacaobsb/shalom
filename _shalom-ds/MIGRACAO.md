# Da versão 2 para a 3

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

As classes são as mesmas. Uma tela da versão 2 abre na 3 e já ganha o desenho novo; o trabalho é rever a composição.

## O que muda sozinho

Só de trocar o arquivo, a tela inteira passa a ter:

- campos de cor no lugar de contorno em cartão, painel, aba e aviso;
- canto squircle em botão, campo, bloco, foto e avatar;
- fundos bem claros em azul, mel e damasco no lugar do cinza, com um escuro próprio;
- sombra só no que flutua;
- nenhum efeito de cursor no celular.

## O que sai

Uma classe, e as cores internas dos temas antigos.

| Saiu | Use |
|---|---|
| `sh-media--framed` | `sh-media`, que já traz o canto e o campo de cor |
| `--sh-jub-*`, `--sh-ky-*` e `--sh-ac-*` | O papel: `--sh-text-accent`, `--sh-surface-default`. Eram cores de dentro do tema, e página nenhuma devia usar |

```bash
grep -rnE "sh-media--framed|--sh-(jub|ky|ac)-" src/
```

## O que entra

É com estas peças que a tela muda de cara:

| No lugar de | Entra |
|---|---|
| Cartões iguais em fila | [Bento](componentes/bento.md), com um bloco cheio e outros pequenos |
| Margem e largura no CSS da tela | [Página](componentes/page.md) |
| Menu escondido no celular | [Navegação](componentes/nav.md) com `sh-nav--bottom` |
| Grade que não cabe no celular | [Trilho](componentes/rail.md) |
| Ícones de outra biblioteca | Ícones da casa, com `data-sh-icon` |
| Estado vazio só com texto | [Estado vazio](componentes/empty.md) com cena |

## Tela por tela

1. **Ponha a versão 3 ao lado da 2.** Ela fica em `/ds/v3/`. Quem não mudou continua igual.
2. **Troque o endereço** do CSS e dos scripts só na tela que vai mudar. Nunca misture arquivos das duas versões na mesma página.
3. **Parta da tela-modelo** mais parecida e leve o conteúdo para ela.
4. **Troque os ícones** pelos da casa.
5. **Confira** com o conferidor e olhe no celular, no computador, no claro e no escuro.
6. **Apague a versão 2** só quando nenhuma tela usar mais.

```html
<!-- antes -->
<link rel="stylesheet" href="/ds/v2/shalom-ds.css">

<!-- depois -->
<link rel="stylesheet" href="/ds/v3/shalom-ds.css">
```

## Se der errado

A volta é trocar o endereço de novo. Por isso a versão 2 fica no lugar até o fim.

## A ordem dos sistemas

Portal, depois Inscrições, depois o site. O motivo e a lista completa estão em Sistemas e ordem.
