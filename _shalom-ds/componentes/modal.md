# Janela (sh-modal)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Uma caixa no meio da tela com uma pergunta que precisa de resposta antes de continuar, como confirmar uma exclusão, ou um registro curto, de até três campos. Enquanto está aberta, o resto da página fica parado.

Família: Retorno e camadas. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/modal.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn" data-sh-open="#excluir-inscricao">
  <i data-sh-icon="excluir" class="sh-btn__icon"></i>
  <span class="sh-btn__label">Excluir inscrição</span>
</button>

<dialog class="sh-modal sh-modal--sm" id="excluir-inscricao" aria-labelledby="excluir-inscricao-titulo" aria-describedby="excluir-inscricao-texto">
  <div class="sh-modal__box">
    <header class="sh-modal__head">
      <h2 class="sh-modal__title" id="excluir-inscricao-titulo">Excluir a inscrição de Joana Ribeiro?</h2>
      <button type="button" class="sh-modal__close" data-sh-close aria-label="Fechar"><i data-sh-icon="fechar"></i></button>
    </header>
    <div class="sh-modal__body">
      <p id="excluir-inscricao-texto">Ela sai da lista do retiro de setembro e a vaga volta a ficar livre. Não dá para desfazer.</p>
    </div>
    <footer class="sh-modal__foot">
      <button type="button" class="sh-btn sh-btn--ghost sh-modal__foot-start" data-sh-close autofocus>Manter inscrição</button>
      <button type="button" class="sh-btn sh-btn--danger" data-sh-close>Excluir inscrição</button>
    </footer>
  </div>
</dialog>
```

## Quando usar

### Use quando

- A pessoa precisa responder antes de seguir: excluir, sair sem salvar.
- A ação não tem volta e merece uma segunda confirmação.
- A pessoa registra algo curto, de até três campos, sem sair da tela.

### Prefira outra peça quando

- É ver detalhes ou escolher algo no celular: [Folha](sheet.md).
- É um menu ou um conjunto de filtros que vem da borda: [Gaveta](drawer.md).
- É um conteúdo pequeno preso ao botão: [Painel ancorado](popover.md).
- É só avisar que deu certo: [Aviso passageiro](toast.md).
- O formulário tem mais de três campos: use uma página própria.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-modal` | Sim | O `<dialog>`. Leva `id` e `aria-labelledby` |
| `sh-modal__box` | Sim | A caixa branca, com a sombra |
| `sh-modal__head` | Sim | O topo, com o título e o fechar |
| `sh-modal__title` | Sim | O nome da janela, de preferência a própria pergunta |
| `sh-modal__lede` | Não | Uma linha de contexto sob o título. Título e linha vão juntos num `<div>` |
| `sh-modal__close` | Sim | O botão de fechar, com `aria-label` |
| `sh-modal__body` | Sim | O conteúdo. É a parte que rola |
| `sh-modal__foot` | Se há decisão | Os botões, com a ação principal por último |
| `sh-modal__foot-start` | Não | Vai no botão de desistir e o empurra para o começo do rodapé |

## Variantes

| Classe | Largura máxima | Quando usar |
|---|---|---|
| `sh-modal--sm` | 24rem | Uma pergunta curta |
| Sem classe ou `sh-modal--md` | 34rem | A maioria dos casos |
| `sh-modal--lg` | 48rem | Texto mais longo, com `sh-prose` dentro do corpo |
| `sh-modal--full` | A tela inteira | O conteúdo precisa de todo o espaço |

Com `data-sh-backdrop="static"` no `<dialog>`, o clique no fundo é ignorado, e o que a pessoa digitou não se perde por um toque sem querer. Os botões e a tecla `Esc` continuam fechando.

```html
<button type="button" class="sh-btn" data-sh-open="#anotar-presenca"><span class="sh-btn__label">Anotar visitante</span></button>
<dialog class="sh-modal sh-modal--sm" id="anotar-presenca" aria-labelledby="anotar-presenca-t">
  <form class="sh-modal__box" method="dialog" data-sh-form>
    <header class="sh-modal__head"><h2 class="sh-modal__title" id="anotar-presenca-t">Anotar visitante</h2><button type="button" class="sh-modal__close" data-sh-close aria-label="Fechar"><i data-sh-icon="fechar"></i></button></header>
    <div class="sh-modal__body">
      <div class="sh-stack">
        <div class="sh-field sh-field--required">
          <label class="sh-field__label" for="visitante-nome">Nome</label>
          <input class="sh-input" id="visitante-nome" name="nome" type="text" autocomplete="off" required autofocus data-sh-error="Escreva o nome." aria-describedby="visitante-nome-erro">
          <p class="sh-field__error" id="visitante-nome-erro" aria-live="polite"></p>
        </div>
        <div class="sh-field sh-field--required">
          <label class="sh-field__label" for="visitante-celula">Quem convidou</label>
          <input class="sh-input" id="visitante-celula" name="convidou" type="text" autocomplete="off" required data-sh-error="Escreva quem convidou." aria-describedby="visitante-celula-erro">
          <p class="sh-field__error" id="visitante-celula-erro" aria-live="polite"></p>
        </div>
      </div>
    </div>
    <footer class="sh-modal__foot"><button type="button" class="sh-btn sh-btn--ghost sh-modal__foot-start" data-sh-close>Voltar</button><button type="submit" class="sh-btn sh-btn--primary">Salvar visitante</button></footer>
  </form>
</dialog>
```

Com `data-sh-form`, o envio confere os campos, escreve cada erro embaixo do campo dele e leva o foco ao primeiro. Corrigiu, o erro some. Certo, o `method="dialog"` fecha a janela, e ela abre limpa na vez seguinte. Precisa de `/ds/v3/js/shalom-ds-form.js`. Tudo o que ele confere está em [Campo](field.md).

O `autofocus` no primeiro campo leva o cursor para ele quando a janela abre. Sem isso, o foco para no botão de fechar.

Leia os valores dentro do `submit`: depois de fechar, os campos já estão limpos. Com telefone e nome repetido, veja a tela Chamada no celular (`telas/chamada.html`).

```js
const form = document.querySelector('#anotar-presenca form');

form.addEventListener('submit', () => {
  guardar(ShalomDSForm.values(form)); // só chega aqui quando está certo
});

// A regra que é só desta tela: devolve a frase do erro, ou '' quando está certo.
ShalomDSForm.rule(form, 'nome', (v) => jaAnotado(v.nome) ? 'Esse nome já está na lista. Acrescente o sobrenome.' : '');
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Aberta | `data-sh-open="#id"` no botão, ou `ShalomSurface.open('#id')` | O script chama `showModal()`, põe `open` e `data-state="open"` e trava a rolagem da página |
| Fechando | `data-sh-close`, clique no fundo ou `Esc` | `data-state="closing"` roda a saída e só então o `<dialog>` fecha |
| Fechada | Sem `open` | Não aparece. O foco volta ao botão que abriu e a rolagem é liberada |
| Fundo fixo | `data-sh-backdrop="static"` | O clique fora não fecha |

## No celular

- A janela serve no celular do mesmo jeito: continua no centro, com uma margem em volta, e usa a largura toda que sobra. Não troque por outra peça.
- Quando o conteúdo é alto, o corpo rola e o topo e o rodapé ficam parados.
- No rodapé, os botões passam para a linha de baixo quando não cabem lado a lado.

## Acessibilidade

Já vem pronto:

- O foco fica preso dentro da janela e o resto da página não responde.
- A tecla `Esc` fecha.
- Ao fechar, o foco volta para quem abriu. Se esse botão saiu da tela, porque a linha foi excluída, por exemplo, o foco vai para o título da página.
- O botão de fechar tem área de toque de 44 por 44.

Quem monta precisa fazer:

- Ligar o `aria-labelledby` ao `id` do título.
- Dar `aria-label` ao botão de fechar.
- Pôr `autofocus` no botão de desistir quando a outra ação apaga algo.

## Regras

- **Sempre:** título que diz o que vai acontecer e botão com o mesmo verbo.
- **Sempre:** um jeito visível de desistir.
- **Sempre:**`<dialog>` aberto pelo script. Só com o atributo `open` no HTML, o foco não fica preso.
- **Nunca:** abrir uma janela sozinha, sem a pessoa pedir.
- **Nunca:** formulário com mais de três campos dentro da janela. Use uma página própria.

## Referência

A peça precisa de `shalom-ds-surface.js`. Sem ele, o botão não abre nada.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-modal-width` | Largura máxima da caixa | 34rem |
| `--sh-modal-inset` | Margem entre a caixa e a borda da tela | `var(--sh-space-4)` |
| `--sh-overlay-bg` | Fundo da caixa | `var(--sh-surface-raised)` |
| `--sh-overlay-border` | Cor de uma linha em volta da caixa. A sombra é que separa | `transparent` |
| `--sh-overlay-padding` | Respiro do topo, do corpo e do rodapé | `var(--sh-space-5)` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-open="#id"` | No botão | Abre a janela com esse `id` |
| `data-sh-close` | Num botão dentro da janela | Fecha a janela em que está. Com `="#id"`, fecha a indicada |
| `data-sh-backdrop="static"` | No `<dialog>` | O clique no fundo não fecha |
| `data-state` | No `<dialog>` | Posto pelo script. Não escreva à mão |

| Evento ou função | Quando | Detalhe |
|---|---|---|
| `sh:open` | Antes de abrir | `detail.trigger` é o botão. `preventDefault()` impede a abertura |
| `sh:close` | Antes de fechar | `detail.reason` é `escape` no `Esc` e `script` nos outros casos. `preventDefault()` mantém aberta |
| `ShalomSurface.open(alvo, gatilho)` | Pelo código da página | Abre e devolve o foco ao gatilho no fim |
| `ShalomSurface.close(alvo)` | Pelo código da página | Fecha com a mesma saída |
| `ShalomSurface.close(alvo, { focus: destino })` | Quando o próximo passo está em outro lugar | Fecha e leva o foco ao elemento ou seletor indicado, como a linha que acabou de mudar |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-modal` `sh-modal--full` `sh-modal--lg` `sh-modal--md` `sh-modal--sm` `sh-modal__body` `sh-modal__box` `sh-modal__close` `sh-modal__foot` `sh-modal__foot-start` `sh-modal__head` `sh-modal__lede` `sh-modal__title`
