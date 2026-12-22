# Painel (sh-panel)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Junta numa área o que a pessoa trabalha de uma vez: um título, o conteúdo e as ações dele. O painel não é clicável; para isso existe o cartão.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/panel.html`.

## Exemplo para copiar

```html
<section class="sh-panel" data-sh-surface="panel" aria-labelledby="retiro-titulo">
  <div class="sh-panel__head">
    <h2 class="sh-panel__title" id="retiro-titulo">Retiro de jovens</h2>
    <div class="sh-panel__actions">
      <button type="button" class="sh-btn sh-btn--sm">
        <i data-sh-icon="editar" class="sh-btn__icon"></i>
        <span class="sh-btn__label">Editar retiro</span>
      </button>
    </div>
  </div>
  <div class="sh-panel__body">
    <dl class="sh-definition">
      <div class="sh-definition__item">
        <dt>Data</dt>
        <dd>12 a 14 de março</dd>
      </div>
      <div class="sh-definition__item">
        <dt>Coordenação</dt>
        <dd>Marina Teles e Davi Rocha</dd>
      </div>
      <div class="sh-definition__item">
        <dt>Inscritos</dt>
        <dd>42 confirmados e 3 aguardando pagamento</dd>
      </div>
    </dl>
  </div>
  <div class="sh-panel__foot">
    <a class="sh-btn sh-btn--primary" href="/inscricoes">
      <span class="sh-btn__label">Ver inscrições</span>
    </a>
  </div>
</section>
```

## Quando usar

### Use quando

- Uma área de trabalho tem título, conteúdo e ações próprias.
- A tela do sistema junta assuntos diferentes: inscrições, escala, pagamentos.

### Prefira outra peça quando

- São itens parecidos, com imagem, para a pessoa escolher um: [Cartão](card.md).
- É a tela inicial, com um assunto por bloco: [Bento](bento.md).
- São partes do mesmo assunto, uma de cada vez: [Abas](tabs.md).
- É uma mensagem de atenção ou de erro: [Aviso](alert.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-panel` | Sim | A área. Separa do fundo pela cor do campo |
| `sh-panel__head` | Não | Linha do título e das ações |
| `sh-panel__title` | Se houver `sh-panel__head` | O título, num `h2`, `h3` ou `h4` de verdade |
| `sh-panel__actions` | Não | Ações que valem para o painel todo, ao lado do título |
| `sh-panel__body` | Sim | O conteúdo. É ele que dá o respiro |
| `sh-panel__foot` | Não | Ação que fecha o painel, separada pelo respiro |

## Variantes

| Classe | `data-sh-surface` no mesmo elemento | Quando usar |
|---|---|---|
| Sem classe | `panel` | O padrão |
| `sh-panel--sunken` | `sunken` | Bloco secundário, ou um painel dentro de outro |
| `sh-panel--inverse` | `inverse`, obrigatório | Bloco escuro de destaque |
| `sh-panel--brand` | `brand`, obrigatório | Chamada da própria comunidade |
| `sh-panel--danger` | Não leva | Ação que apaga algo. Campo na cor de perigo, sem contorno |
| `sh-panel--compact` | Combina com qualquer uma | Barra lateral e tela com muita informação |

## Estados

O Painel não tem estados. Se a área inteira abre e fecha, use a [Sanfona](accordion.md). Se espera dados, ponha um [Esqueleto](skeleton.md) dentro dele.

## Celular

- O painel ocupa a largura da coluna.
- As ações descem para baixo do título quando não cabem ao lado.
- Os botões do pé quebram de linha.
- Para ganhar largura, use `sh-panel--compact`.

## Acessibilidade

- O título é um heading: o leitor de tela pula de painel em painel. Escolha o nível sem pular degrau.
- O painel não recebe foco nem clique. Quem age são os botões e links de dentro.
- Com `<section>`, ligue o nome da área ao título com `aria-labelledby`.
- No `sh-panel--inverse` e no `sh-panel--brand`, o atributo `data-sh-surface` troca a cor do texto, do link e do foco. Só a classe troca o fundo, e o texto pode sumir nele.
- No `sh-panel--danger`, o título e o botão dizem o que será apagado. A cor sozinha não basta.

## Regras

- **Sempre:** a classe de superfície junto com o `data-sh-surface` no inverso e no de marca.
- **Sempre:** o conteúdo dentro de `sh-panel__body`.
- **Nunca:**`<p>` ou `<span>` no lugar do título.
- **Nunca:** o painel inteiro como link. Para isso, use o [Cartão](card.md).
- **Nunca:** contorno, sombra ou faixa colorida por conta própria.
- **Opcional:**`data-sh-surface="panel"` no painel comum. Ele não muda o desenho: avisa às peças de dentro em que fundo elas estão.
- **Sem margem à mão:** texto de apoio, busca, lista e formulário soltos no `sh-panel__body` já guardam respiro entre si. `--sh-panel-gap` muda a medida.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-panel-bg` | Fundo | `var(--sh-surface-default)` |
| `--sh-panel-fg` | Cor do texto | `var(--sh-text-default)` |
| `--sh-panel-border` | Cor do contorno | `var(--sh-border-subtle)`, que no claro e no escuro da página é transparente |
| `--sh-panel-padding` | Respiro do título, do conteúdo e do pé | `var(--sh-space-5)`. No compacto, `var(--sh-space-4)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-panel` `sh-panel--brand` `sh-panel--compact` `sh-panel--danger` `sh-panel--inverse` `sh-panel--sunken` `sh-panel__actions` `sh-panel__body` `sh-panel__foot` `sh-panel__head` `sh-panel__title`
