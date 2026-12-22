# Logotipo (sh-logo)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Põe a marca no tamanho e na cor certos, como assinatura ou como caminho para o início.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/logo.html`.

## Exemplo para copiar

```html
<a class="sh-logo" href="/" aria-label="Comunidade Católica Shalom, página inicial">
  <i data-sh-brand="completo"></i>
</a>
```

## Quando usar

### Use quando

- A marca assina um documento, uma tela de entrada ou uma página de evento.
- Um espaço pequeno precisa dizer que o sistema é da Comunidade.

### Prefira outra peça quando

- A marca está na barra de cima do site: [Cabeçalho](header.md), que já traz o lugar dela.
- A marca está no fim da página: [Rodapé](footer.md).
- O emblema entra como sinal ou enfeite, sem assinar: [Pomba](dove.md).
- Falta a foto de uma pessoa: [Avatar](avatar.md), com as iniciais dela.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-logo` | Sim | Dá a altura e a cor. É `<a href>` quando leva ao início, `<span>` quando só assina |
| O `<i>` da marca | Se for a marca da Comunidade | O desenho oficial: `completo` ou `pomba` |
| `sh-logo__mark` | Se for o emblema sozinho ou empilhado | O emblema |
| `sh-logo__word` | Se a marca vier em dois arquivos | O nome desenhado |

## Variantes

| Classe | Altura | Quando usar |
|---|---|---|
| `sh-logo--sm` | 24 | Nota de rodapé e espaço apertado |
| Sem classe ou `sh-logo--full` | 32 | O padrão. As duas formas dão o mesmo resultado |
| `sh-logo--lg` | 48 | Tela de entrada e capa |

```html
<span class="sh-logo sh-logo--mark" role="img" aria-label="Comunidade Católica Shalom"><i data-sh-brand="pomba" class="sh-logo__mark"></i></span>
```

```html
<span class="sh-logo sh-logo--inverse" role="img" aria-label="Comunidade Católica Shalom"><i data-sh-brand="completo"></i></span>
```

```html
<span class="sh-logo sh-logo--stacked" data-sh-theme="jubileu-25" role="img" aria-label="Shalom Brasília, 25 anos" style="--sh-logo-size: 4.5rem; --sh-logo-word-width: 7.5rem">
  <svg class="sh-logo__mark" viewBox="0 0 1181.78 694.49" aria-hidden="true" focusable="false">
    <!-- o desenho de assets/brand/jubileu-25/logo-small.svg -->
  </svg>
  <svg class="sh-logo__word" viewBox="0 0 1000 698.9" aria-hidden="true" focusable="false">
    <!-- o desenho de assets/brand/jubileu-25/logo-nome.svg -->
  </svg>
</span>
```

| Classe | Como é | Quando usar |
|---|---|---|
| `sh-logo--mark` | Só o emblema, com 40 de altura | Barra recolhida, selo, espaço estreito |
| `sh-logo--inverse` | Tinta de texto inverso | Fundo escuro sem `data-sh-surface`. Num campo com esse atributo, o logotipo já troca de cor sozinho. No claro, some |
| `sh-logo--stacked` | Emblema em cima, nome embaixo | Espaço quadrado, quando a marca tem os dois em arquivos separados. A da Comunidade não tem: use a completa |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parado | `<span>` | Só assina |
| Link | `<a href>` | Toque de 44 por 44, mesmo no pequeno |
| Foco | Automático pelo teclado | Anel de foco em volta |

## Marca de evento

O tema do evento muda cor e medida, não o desenho. `data-sh-brand` traz sempre a marca da Comunidade. A marca da Comunidade nunca é colada. Só a marca de um evento, que o `data-sh-brand` não traz, entra colada: cole o SVG oficial dele dentro de `sh-logo` e troque o `aria-label` junto. Os arquivos ficam em `/ds/v3/assets/brand/`.

| Marca | Pasta e arquivos |
|---|---|
| Comunidade | `logo-shalom.svg` e `logo-shalom-icon.svg` |
| Jubileu de 25 anos | `jubileu-25/`. Para tamanho pequeno, `logo-small.svg` |
| Capela Kyrios | `kyrios/logo.svg` |

Com `<img>` o desenho sai preto, porque a cor não entra no arquivo. Cole o SVG no HTML.

## No celular

- Se a marca completa apertar o que está ao lado, troque pela pomba com `sh-logo--mark`.
- O link continua com 44 de área de toque.

## Acessibilidade

- No link, o `aria-label` diz a marca e o destino: "Comunidade Católica Shalom, página inicial".
- Sem link, use `role="img"` com `aria-label` no `<span>`.
- Se o nome já está escrito ao lado, esconda o logotipo com `aria-hidden="true"`.
- O desenho já entra escondido do leitor de tela.

## Regras

- **Sempre:** o desenho oficial, na proporção dele.
- **Sempre:** a marca completa onde couber, e a pomba onde não couber.
- **Nunca:** uma letra, como "S" ou "SH", no lugar da pomba.
- **Nunca:** girar, espelhar, esticar ou redesenhar a marca.
- **Nunca:** a pomba com menos de 16 de altura.
- **Nunca:** o desenho da marca da Comunidade colado no HTML. Ela entra por `data-sh-brand`, também no cabeçalho e no rodapé.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-logo-size` | Altura; no empilhado, a largura do emblema | `2rem` |
| `--sh-logo-full-size` | Altura com `sh-logo--full` | `2rem` |
| `--sh-logo-mark-size` | Altura com `sh-logo--mark` | `2.5rem` |
| `--sh-logo-sm-size` | Altura com `sh-logo--sm` | `1.5rem` |
| `--sh-logo-lg-size` | Altura com `sh-logo--lg` | `3rem` |
| `--sh-logo-gap` | Vão entre emblema e nome | `var(--sh-space-3)`; no empilhado, `var(--sh-space-2)` |
| `--sh-logo-ink` | Cor da marca | `var(--sh-text-brand)` |
| `--sh-logo-mark-ink` e `--sh-logo-word-ink` | Cor de cada metade | A da marca |
| `--sh-logo-word-width` | Largura do nome no empilhado | 3,4 vezes `--sh-logo-size` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-brand` | `<i>` | Traz o desenho oficial: `completo` ou `pomba` |
| `data-sh-icon-size` | `<i data-sh-brand>` | Altura em pixels do desenho usado fora de `sh-logo` |
| `data-sh-icon-label` | `<i data-sh-brand>` | Dá nome ao desenho, quando não há `sh-logo` com `aria-label` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-logo` `sh-logo--full` `sh-logo--inverse` `sh-logo--lg` `sh-logo--mark` `sh-logo--sm` `sh-logo--stacked` `sh-logo__mark` `sh-logo__word`
