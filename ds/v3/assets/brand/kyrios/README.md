# assets/brand/kyrios

O logo da **Capela Kyrios**, a capela de Adoração e Vigília da Missão Shalom Brasília (Asa Sul).
Acompanha o tema `kyrios` (`tokens/themes/kyrios.css`).

| Arquivo | O que é | viewBox | Quando usar |
|---|---|---|---|
| `logo.svg` | "Kyrios" em traço manuscrito, "CAPELA" em versais acima e a cruz de ouro com ramo de oliveira. | `0 0 1023.86 680.64` | Cabeçalho das telas da Capela, página pública da Adoração, material da Capela. |

## Cor

- **Ouro `#d4b605`**: é o da marca e fica fixo, em qualquer tema e esquema. É o único hex da Capela fora de
  `tokens/themes/kyrios.css`, e não carrega texto.
- **Tinta**: `currentColor`. Inline, o logo segue o `color` de quem o usa; dentro do tema `kyrios` isso é
  `--sh-text-strong`, então ele clareia no escuro sozinho. Como `<img>`, sai na tinta da Capela, `#2A1F17`, e
  por isso só serve sobre fundo claro.

```html
<!-- inline: segue o tema -->
<span style="color: var(--sh-text-strong)"><!-- conteúdo de logo.svg --></span>

<!-- imagem: só sobre fundo claro -->
<img src="/ds/v3/assets/brand/kyrios/logo.svg" alt="Capela Kyrios" width="132" height="88">
```

## Origem

Mesma geometria do original entregue para o protótipo da Capela (27/10/2026), guardado no Portal em
`docs/prototipos/img/kyrios.svg`. No original a tinta era `#06343f`; aqui ela passou a `currentColor`, como o
componente `LogoKyrios` do Portal já fazia.
