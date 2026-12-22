# Rodapé (sh-footer)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Fecha a página com a marca, os links e o contato. Tem três formatos: mapa do site, compacto e editorial.

Família: Estrutura e navegação. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/footer.html`.

## Exemplo para copiar

```html
<footer class="sh-footer sh-footer--sitemap" data-sh-surface="inverse">
  <div class="sh-footer__columns">
    <div class="sh-footer__col sh-footer__col--brand">
      <a class="sh-footer__logo" href="/" aria-label="Comunidade Católica Shalom, página inicial"><i data-sh-brand="completo"></i></a>
      <p class="sh-footer__note">Missão Brasília. Células, retiros, vigílias e livraria.</p>
    </div>
    <nav class="sh-footer__col" aria-labelledby="rodape-participar">
      <p class="sh-footer__col-title" id="rodape-participar">Participar</p>
      <a class="sh-footer__link" href="/celulas">Células</a>
      <a class="sh-footer__link" href="/retiros">Retiros</a>
      <a class="sh-footer__link" href="/vigilias">Vigílias</a>
    </nav>
    <nav class="sh-footer__col" aria-labelledby="rodape-servicos">
      <p class="sh-footer__col-title" id="rodape-servicos">Serviços</p>
      <a class="sh-footer__link" href="/livraria">Livraria</a>
      <a class="sh-footer__link" href="/lanchonete">Lanchonete</a>
      <a class="sh-footer__link" href="/comunhao-de-bens">Comunhão de bens</a>
    </nav>
    <nav class="sh-footer__col" aria-labelledby="rodape-contato">
      <p class="sh-footer__col-title" id="rodape-contato">Contato</p>
      <a class="sh-footer__link" href="mailto:contato@exemplo.org">E-mail</a>
      <a class="sh-footer__link" href="tel:+5561900000000">(61) 9 0000-0000</a>
    </nav>
  </div>
  <div class="sh-footer__legal">
    <p>© 2026 Comunidade Católica Shalom · Missão Brasília</p>
    <p><a class="sh-footer__link" href="/privacidade">Privacidade</a></p>
  </div>
</footer>
```

## Quando usar

**Use quando:**

- a página é aberta ao público e a pessoa procura caminhos no fim dela;
- um formulário ou uma página de evento precisa se encerrar com a marca e o contato.

**Prefira outra peça quando:**

- a tela é de sistema com menu lateral: a [Casca do sistema](app-shell.md) já fecha a tela, sem rodapé;
- os links são o caminho principal do site: [Cabeçalho](header.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-footer` | Sim | O `<footer>`, com `data-sh-surface="inverse"` no mesmo elemento |
| `sh-footer__logo` | Sim | Link para o início, com `aria-label` e um `<i data-sh-brand="completo">` dentro. Não pede `sh-logo`. A marca aparece uma vez só |
| `sh-footer__link` | Sim | Todo link do rodapé. Dá a área de toque e o sublinhado |
| `sh-footer__columns` | Se mapa do site | A grade das colunas |
| `sh-footer__col` | Se mapa do site | Cada coluna. Com links, é um `<nav>` com nome |
| `sh-footer__col--brand` | Se mapa do site | A coluna da marca |
| `sh-footer__col-title` | Se mapa do site | Título da coluna, ligado por `aria-labelledby` |
| `sh-footer__note` | Não | Uma frase sob a marca. Só tem estilo dentro da coluna da marca |
| `sh-footer__bar` | Se compacto | A linha única |
| `sh-footer__links` | Se compacto | Os links no meio da linha |
| `sh-footer__copy` | Não | Direito autoral no compacto |
| `sh-footer__inner` | Se editorial | A coluna com marca, frase e contato |
| `sh-footer__statement` | Se editorial | A frase em destaque |
| `sh-footer__eyebrow` | Não | Rótulo curto que diz o que a frase é |
| `sh-footer__line` | Não | Contato numa linha, que quebra sozinha |
| `sh-footer__legal` | Não | Linha final do mapa do site e do editorial |

## Variantes

| Classe | Como é | Quando usar |
|---|---|---|
| `sh-footer--sitemap` | Colunas de links, com a marca na primeira | Site institucional e páginas abertas com muito conteúdo |
| `sh-footer--compact` | Uma linha com marca, links e direito autoral | Telas de trabalho, painel e formulário |
| `sh-footer--editorial` | Marca, uma frase grande e o contato | Página de evento e encerramento de uma celebração |

```html
<footer class="sh-footer sh-footer--compact" data-sh-surface="inverse">
  <div class="sh-footer__bar">
    <a class="sh-footer__logo" href="/" aria-label="Comunidade Católica Shalom, página inicial"><i data-sh-brand="completo"></i></a>
    <nav class="sh-footer__links" aria-label="Rodapé">
      <a class="sh-footer__link" href="/ajuda">Ajuda</a>
      <a class="sh-footer__link" href="/privacidade">Privacidade</a>
      <a class="sh-footer__link" href="mailto:contato@exemplo.org">Falar com a secretaria</a>
    </nav>
    <p class="sh-footer__copy">© 2026 Comunidade Católica Shalom · Missão Brasília</p>
  </div>
</footer>
```

```html
<footer class="sh-footer sh-footer--editorial" data-sh-surface="inverse">
  <div class="sh-footer__inner">
    <a class="sh-footer__logo" href="/" aria-label="Comunidade Católica Shalom, página inicial"><i data-sh-brand="completo"></i></a>
    <p class="sh-footer__eyebrow">Mote do jubileu de 25 anos</p>
    <p class="sh-footer__statement">Fecundos pelo Coração do Kyrios</p>
    <p class="sh-footer__line">
      <span>Missão Brasília</span>
      <a class="sh-footer__link" href="mailto:contato@exemplo.org">E-mail</a>
      <a class="sh-footer__link" href="tel:+5561900000000">(61) 9 0000-0000</a>
    </p>
  </div>
  <div class="sh-footer__legal">
    <p>© 2026 Comunidade Católica Shalom · Missão Brasília</p>
    <p><a class="sh-footer__link" href="/privacidade">Privacidade</a></p>
  </div>
</footer>
```

## Estados

O rodapé é parado. Só os links mudam.

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parado | Automático | O link já aparece sublinhado |
| Ponteiro em cima | Automático | O texto do link ganha a cor forte |
| Foco do teclado | Automático | Anel de foco em volta do link |

## No celular

- As colunas do mapa do site se empilham conforme a largura acaba.
- No compacto, os links e o direito autoral descem para as linhas de baixo.
- No editorial, o contato quebra em mais de uma linha.

## Acessibilidade

- O `<footer>` já é uma região da página. Não precisa de `role`.
- Cada `<nav>` tem nome, por `aria-labelledby` ou `aria-label`.
- O link da marca leva `aria-label`. O desenho que o script põe dentro já fica fora do leitor de tela.
- Todo link tem 44 de área de toque, mesmo o de palavra curta.
- Contraste medido no formato mapa do site e nos outros dois: o menor par de texto deu 6,3 para 1 (tema base no escuro), nos quatro temas, no claro e no escuro.

## Regras

- **Sempre:**`data-sh-surface="inverse"` no próprio `<footer>`. É dele que vêm o fundo e as cores do texto.
- **Sempre:** um formato só por página, escolhido pelo tipo da página.
- **Nunca:** a marca duas vezes no mesmo rodapé.
- **Nunca:** cor própria no texto ou no link.
- **Nunca:** rodapé montado por script.
- **Nunca:** o desenho da marca colado no HTML. Ela entra por `data-sh-brand`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-footer-padding` | Respiro de cima e de baixo | `var(--sh-space-10)` no mapa do site e no editorial, `var(--sh-space-3)` no compacto, `var(--sh-space-12)` sem variante |
| `--sh-footer-logo-size` | Altura da marca | `2.5rem` no editorial, `1.75rem` nos outros dois, `2rem` sem variante |
| `--sh-footer-statement-size` | Tamanho da frase do editorial | `var(--sh-font-size-display-sm)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-footer` `sh-footer--compact` `sh-footer--editorial` `sh-footer--sitemap` `sh-footer__bar` `sh-footer__col` `sh-footer__col--brand` `sh-footer__col-title` `sh-footer__columns` `sh-footer__copy` `sh-footer__eyebrow` `sh-footer__inner` `sh-footer__legal` `sh-footer__line` `sh-footer__link` `sh-footer__links` `sh-footer__logo` `sh-footer__note` `sh-footer__statement`
