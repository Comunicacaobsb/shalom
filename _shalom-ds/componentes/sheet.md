# Folha (sh-sheet)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Uma folha que sobe de baixo, para escolher algo ou ver detalhes sem sair da tela. Também pode entrar pelos lados.

Família: Retorno e camadas. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/sheet.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn" data-sh-open="#escolher-hora">
  <i data-sh-icon="relogio" class="sh-btn__icon"></i>
  <span class="sh-btn__label">Escolher o meu horário</span>
</button>

<dialog class="sh-sheet" id="escolher-hora" aria-labelledby="escolher-hora-titulo">
  <div class="sh-sheet__box">
    <span class="sh-sheet__grip" aria-hidden="true"></span>
    <header class="sh-sheet__head">
      <div>
        <h2 class="sh-sheet__title" id="escolher-hora-titulo">Seu horário na vigília</h2>
        <p class="sh-sheet__lede">Sexta, 18 de setembro, na capela</p>
      </div>
      <button type="button" class="sh-sheet__close" data-sh-close aria-label="Fechar"><i data-sh-icon="fechar"></i></button>
    </header>
    <div class="sh-sheet__body">
      <fieldset class="sh-fieldset">
        <legend class="sh-fieldset__legend">Horários com vaga</legend>
        <div class="sh-fieldset__body sh-fieldset__body--options">
          <label class="sh-radio">
            <input class="sh-radio__input" type="radio" name="hora" value="22h" checked>
            <span class="sh-radio__box"></span>
            <span class="sh-radio__label">Das 22h às 23h</span>
            <span class="sh-radio__hint">Com Lúcia Prado</span>
          </label>
          <label class="sh-radio">
            <input class="sh-radio__input" type="radio" name="hora" value="23h">
            <span class="sh-radio__box"></span>
            <span class="sh-radio__label">Das 23h à meia-noite</span>
            <span class="sh-radio__hint">Ainda sem ninguém</span>
          </label>
        </div>
      </fieldset>
    </div>
    <footer class="sh-sheet__foot">
      <button type="button" class="sh-btn sh-btn--ghost sh-sheet__foot-start" data-sh-close>Voltar</button>
      <button type="button" class="sh-btn sh-btn--primary" data-sh-close>Guardar horário</button>
    </footer>
  </div>
</dialog>
```

## Quando usar

### Use quando

- A pessoa escolhe algo no celular sem perder a tela em que está.
- Os detalhes de um item cabem numa camada: um pedido, uma inscrição.

### Prefira outra peça quando

- Precisa de resposta antes de continuar, ou é registrar algo curto, de até três campos: [Janela](modal.md). No celular ela serve igual.
- É um menu ou um conjunto de filtros que vem da borda: [Gaveta](drawer.md).
- É um conteúdo pequeno preso ao botão: [Painel ancorado](popover.md).
- São poucas opções curtas, que cabem à vista: [Escolha única](radio.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-sheet` | Sim | O `<dialog>`. Leva `id` e `aria-labelledby` |
| `sh-sheet__box` | Sim | A folha, com a sombra |
| `sh-sheet__grip` | Não | O traço no alto, só enfeite. Some nas folhas laterais |
| `sh-sheet__head` | Sim | O topo, com o título e o fechar |
| `sh-sheet__title` | Sim | O nome da folha |
| `sh-sheet__lede` | Não | Uma linha de contexto sob o título. Título e linha vão juntos num `<div>` |
| `sh-sheet__close` | Sim | O botão de fechar, com `aria-label` |
| `sh-sheet__body` | Sim | O conteúdo. É a parte que rola |
| `sh-sheet__foot` | Se há decisão | Os botões, com a ação principal por último |
| `sh-sheet__foot-start` | Não | Vai no botão de desistir e o empurra para o começo do rodapé |

## Variantes

| Classe | Entra por | Tamanho | Quando usar |
|---|---|---|---|
| Sem classe | Baixo | Até 40rem de largura e 86% da altura | Escolher e ver detalhes no celular. É o padrão |
| `sh-sheet--start` | Começo da linha, à esquerda em português | Altura toda, até 24rem de largura | Detalhe de um item, do lado esquerdo |
| `sh-sheet--end` | Fim da linha, à direita em português | Altura toda, até 24rem de largura | Detalhe de um item escolhido numa lista |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Aberta | `data-sh-open="#id"` no botão, ou `ShalomSurface.open('#id')` | O script chama `showModal()`, põe `open` e `data-state="open"` e trava a rolagem da página |
| Fechando | `data-sh-close`, clique no fundo ou `Esc` | `data-state="closing"`: a folha sai pelo lado por onde entrou e o `<dialog>` fecha |
| Fechada | Sem `open` | O foco volta ao botão que abriu e a rolagem é liberada |
| Fundo fixo | `data-sh-backdrop="static"` no `<dialog>` | O clique fora não fecha |

## No celular

- A folha de baixo ocupa a largura toda e para em 86% da altura. A faixa de cima mostra que a tela continua ali.
- Quando o conteúdo é alto, o corpo rola e o topo e o rodapé ficam parados.
- O rodapé some quando nenhum botão dele está à vista. Serve para a folha que muda de estado: esconda o botão com `hidden`, e a faixa vai junto.
- Arrastar a folha não fecha. Quem fecha é o botão, o toque no fundo ou a tecla `Esc`.

## Acessibilidade

Já vem pronto:

- O foco fica preso na folha e o resto da página não responde.
- A tecla `Esc` fecha.
- Ao fechar, o foco volta para quem abriu.
- O botão de fechar tem área de toque de 44 por 44.

Quem monta precisa fazer:

- Ligar o `aria-labelledby` ao `id` do título.
- Dar `aria-label` ao botão de fechar.
- Pôr `aria-hidden="true"` no traço do alto.

## Regras

- **Sempre:** o botão de fechar. O traço do alto não é um controle.
- **Sempre:**`<dialog>` aberto pelo script, com `data-sh-open`.
- **Nunca:** abrir sozinha, sem a pessoa pedir.
- **Nunca:** formulário longo dentro da folha. Para registrar até três campos, use a [Janela](modal.md). Mais que isso, uma página própria.

## Referência

A peça precisa de `shalom-ds-surface.js`. Sem ele, o botão não abre nada.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-sheet-width` | Largura máxima | 40rem embaixo, 24rem nos lados |
| `--sh-sheet-height` | Altura máxima da folha de baixo | 86% |
| `--sh-overlay-bg` | Fundo da folha | `var(--sh-surface-raised)` |
| `--sh-overlay-border` | Cor de uma linha em volta da folha. A sombra é que separa | `transparent` |
| `--sh-overlay-padding` | Respiro do topo, do corpo e do rodapé | `var(--sh-space-5)` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-open="#id"` | No botão | Abre a folha com esse `id` |
| `data-sh-close` | Num botão dentro da folha | Fecha a folha em que está. Com `="#id"`, fecha a indicada |
| `data-sh-backdrop="static"` | No `<dialog>` | O clique no fundo não fecha |
| `data-state` | No `<dialog>` | Posto pelo script. Não escreva à mão |

| Evento ou função | Quando | Detalhe |
|---|---|---|
| `sh:open` | Antes de abrir | `detail.trigger` é o botão. `preventDefault()` impede a abertura |
| `sh:close` | Antes de fechar | `detail.reason` é `escape` no `Esc` e `script` nos outros casos. `preventDefault()` mantém aberta |
| `ShalomSurface.open(alvo, gatilho)` | Pelo código da página | Abre e devolve o foco ao gatilho no fim |
| `ShalomSurface.close(alvo)` | Pelo código da página | Fecha com a mesma saída |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-sheet` `sh-sheet--end` `sh-sheet--start` `sh-sheet__body` `sh-sheet__box` `sh-sheet__close` `sh-sheet__foot` `sh-sheet__foot-start` `sh-sheet__grip` `sh-sheet__head` `sh-sheet__lede` `sh-sheet__title`
