# Expressão (sh-morph)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Cinco gestos para momentos que merecem: a janela que nasce do botão, a palavra que troca, as folhas que abrem, o pronto desenhado e a espera calma.

Família: Bento e expressão. Script: `/ds/v3/js/shalom-ds-expressive.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/expressive.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn sh-btn--primary" data-sh-morph="#ficha">
  <span class="sh-btn__label">Confirmar presença</span>
</button>
<dialog class="sh-morph" id="ficha" aria-labelledby="ficha-t">
  <div class="sh-morph__in">
    <div class="sh-morph__head">
      <h2 class="sh-heading-3" id="ficha-t">Formação de 12 de janeiro</h2>
      <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon" data-sh-morph-close aria-label="Fechar">
        <i data-sh-icon="fechar" class="sh-btn__icon"></i>
      </button>
    </div>
    <p>Às 19h, no Centro de Evangelização, com Lúcia.</p>
    <button type="button" class="sh-btn sh-btn--primary" data-sh-morph-close>
      <span class="sh-btn__label">Vou participar</span>
    </button>
  </div>
</dialog>
```

## Quando usar

### Use quando

- Um momento merece um gesto: a ação principal de um evento, a inscrição concluída, a saudação do início.
- A decisão é curta, de um passo, e a pessoa não deve perder o lugar.

### Prefira outra peça quando

- É uma pergunta que precisa de resposta, como confirmar uma exclusão: [Janela](modal.md).
- É só confirmar que um campo foi salvo: [Aviso passageiro](toast.md).
- É a espera de uma lista ou tabela: [Esqueleto](skeleton.md).
- São perguntas e respostas: [Sanfona](accordion.md).

## Anatomia

São cinco gestos independentes. Use só o que a tela pede.

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-morph` | Se usar a janela | O `<dialog>` que nasce do botão, com `id` e `aria-labelledby` |
| `sh-morph__in` | Sim | O conteúdo da janela |
| `sh-morph__head` | Não | Título de um lado e fechar do outro |
| `sh-swap` | Se trocar palavra | Guarda as duas palavras, cada uma num `<span>` |
| `sh-fan` | Se usar folhas | O conjunto de folhas, com `data-sh-fan` |
| `sh-fan__leaf` | Sim | Uma folha: `<button>` com `aria-expanded` |
| `sh-fan__name` | Sim | O ícone e o nome, sempre à vista |
| `sh-fan__text` | Não | A frase que aparece na folha aberta |
| `sh-fan__scene` | Não | As imagens de dia e de noite da folha |
| `sh-done` | Se mostrar o pronto | O desenho, um `<svg>` com `aria-hidden="true"` |
| `sh-done__ring` | Sim | O traço do círculo |
| `sh-done__check` | Sim | O traço do certo |
| `sh-pulse` | Se mostrar a espera | Um ícone que pulsa, com o texto ao lado |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Janela aberta | `data-sh-morph="#id"` no botão | A janela cresce do botão e o fundo escurece |
| Janela fechada | `data-sh-morph-close`, Esc ou clique no fundo | A janela volta para o botão |
| Segunda palavra | Cursor sobre a palavra, ou sobre o bloco, link ou botão em volta. Também `data-sh-side="b"` | A primeira sobe e a segunda entra, letra por letra |
| Folha aberta | `aria-expanded="true"` | Cresce e mostra a frase. As outras encolhem |
| Pronto | Automático quando o desenho aparece | O círculo e o certo são traçados uma vez |
| Espera | Automático | A parte clara do ícone pulsa até o elemento sair |

## Palavra que troca

Uma saudação que guarda outra. Passe o cursor sobre ela. No toque a palavra não troca.

```html
<h1 class="sh-heading-1"><span class="sh-swap" data-sh-swap><span>Bom dia</span><span>Shalom</span></span>, Dora</h1>
```

## Folhas que abrem

Apresenta de três a cinco caminhos do mesmo peso. Uma folha fica aberta, e o toque, Enter ou espaço abre outra.

```html
<div class="sh-fan" data-sh-fan>
  <button type="button" class="sh-fan__leaf sh-tile--warm" aria-expanded="true">
    <span class="sh-fan__scene">
      <img class="sh-scene__day" src="/ds/v3/assets/cenas/celula.webp" alt="">
      <img class="sh-scene__night" src="/ds/v3/assets/cenas/celula-noite.webp" alt="">
    </span>
    <span class="sh-fan__text">Toda semana, numa casa perto de você.</span>
    <span class="sh-fan__name"><i data-sh-icon="celulas" data-sh-icon-size="24"></i>Células</span>
  </button>
  <button type="button" class="sh-fan__leaf sh-tile--cool" aria-expanded="false">
    <span class="sh-fan__scene">
      <img class="sh-scene__day" src="/ds/v3/assets/cenas/oracao.webp" alt="">
      <img class="sh-scene__night" src="/ds/v3/assets/cenas/oracao-noite.webp" alt="">
    </span>
    <span class="sh-fan__text">Louvor e partilha, aos sábados.</span>
    <span class="sh-fan__name"><i data-sh-icon="oracao" data-sh-icon-size="24"></i>Grupo de oração</span>
  </button>
  <button type="button" class="sh-fan__leaf sh-tile--blush" aria-expanded="false">
    <span class="sh-fan__scene">
      <img class="sh-scene__day" src="/ds/v3/assets/cenas/providencia.webp" alt="">
      <img class="sh-scene__night" src="/ds/v3/assets/cenas/providencia-noite.webp" alt="">
    </span>
    <span class="sh-fan__text">Colocar em comum o que se tem.</span>
    <span class="sh-fan__name"><i data-sh-icon="providencia" data-sh-icon-size="24"></i>Providência</span>
  </button>
  <button type="button" class="sh-fan__leaf sh-tile--quiet" aria-expanded="false">
    <span class="sh-fan__scene">
      <img class="sh-scene__day" src="/ds/v3/assets/cenas/evangelizacao.webp" alt="">
      <img class="sh-scene__night" src="/ds/v3/assets/cenas/evangelizacao-noite.webp" alt="">
    </span>
    <span class="sh-fan__text">Ir ao encontro de quem está longe.</span>
    <span class="sh-fan__name"><i data-sh-icon="caminho" data-sh-icon-size="24"></i>Missão</span>
  </button>
</div>
```

## Pronto desenhado

Fecha algo que custou esforço: inscrição, doação, ficha completa. O desenho é escrito na página, como abaixo.

```html
<div class="sh-cluster">
  <svg class="sh-done" viewBox="0 0 48 48" aria-hidden="true">
    <path class="sh-done__ring" pathLength="1" d="M42 22a18 18 0 1 1-9-13.6"/>
    <path class="sh-done__check" pathLength="1" d="m15 24 7 7 19-20"/>
  </svg>
  <p role="status"><strong>Inscrição feita.</strong><br>O comprovante foi para o seu e-mail.</p>
</div>
```

## Espera calma

Para esperas de mais de um segundo, quando a tela pode ter um tom mais sereno.

```html
<p class="sh-pulse" role="status">
  <i data-sh-icon="oracao" data-sh-icon-size="28"></i>Buscando as formações
</p>
```

## Luz e onda

Com o script da peça, todo `sh-btn` solta uma onda (`sh-ripple`) no ponto tocado. Não escreva essa parte. A luz que segue o cursor nos blocos é ligada por `data-sh-glow`, explicada no [Bento](bento.md).

## No celular

- A janela ocupa a largura da tela menos uma margem, no centro. Se o conteúdo for alto, rola por dentro.
- Abaixo de 48rem as folhas empilham, e a aberta cresce para baixo.
- A palavra que troca depende de cursor. No toque fica a primeira.
- A luz não aparece no toque. A onda aparece.

## Acessibilidade

- A janela é um `<dialog>` aberto como janela: prende o foco, fecha com Esc e devolve o foco ao botão. Ligue o título por `aria-labelledby`.
- Na palavra que troca, o leitor de tela lê sempre a primeira. Não ponha na segunda uma informação que falta em outro lugar.
- As folhas são botões com `aria-expanded`. A frase da folha fechada fica fora do leitor de tela.
- O desenho do pronto é enfeite. Quem informa é a frase, com `role="status"`.
- A espera sempre tem texto, com `role="status"`.
- Com movimento reduzido, a janela abre sem viagem, a troca e as folhas mudam na hora, o pronto já aparece desenhado, a espera fica parada e a onda e a luz não existem.

## Regras

- **Sempre:** um gesto por tela, no máximo dois.
- **Sempre:** a frase ao lado do pronto e da espera.
- **Sempre:** uma folha aberta desde o começo.
- **Nunca:** tarefa longa ou confirmação de risco na janela que nasce do botão.
- **Nunca:** mais de uma palavra que troca por página, nem fora de título.
- **Nunca:** informação principal na frase escondida da folha.

## Referência

A janela e a palavra que troca precisam de `shalom-ds-expressive.js`. As folhas também, para abrir. A espera precisa de `shalom-ds-icons.js` para desenhar o ícone. O pronto funciona só com CSS.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-fan-height` | Altura das folhas a partir de 48rem | 24rem |
| `--sh-done-size` | Tamanho do pronto | 4.5rem |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-morph="#id"` | Botão | Abre a janela a partir dele |
| `data-sh-morph-close` | Botão dentro da janela | Fecha. Não envia formulário sozinho |
| `data-sh-swap` | `sh-swap` | Prepara as duas palavras |
| `data-sh-side="b"` | `sh-swap` | Mostra a segunda palavra |
| `data-sh-fan` | `sh-fan` | Abre a folha tocada e fecha as outras |
| `data-sh-theme-toggle` | Botão | Alterna claro e escuro, com o novo tema nascendo do botão. Atualiza `aria-pressed` e não guarda a escolha |

| Evento | Quando | Dados |
|---|---|---|
| `sh:morph-open` | A janela abre. Sai do `<dialog>` | Nenhum |
| `sh:morph-close` | A janela termina de fechar | Nenhum |
| `sh:theme` | O tema muda pelo botão. Sai do `<html>` | `theme`: `light` ou `dark` |

Por programa: `ShalomExpressive.morph.open(botao, janela)`, `ShalomExpressive.morph.close(janela)` e `ShalomExpressive.setTheme(tema, botao)`. O que é inserido depois se monta sozinho. O script cria `sh-swap__l` em cada letra e `sh-morph__skin` durante a viagem da janela: não escreva essas partes.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-morph` `sh-morph__head` `sh-morph__in` `sh-morph__skin` `sh-swap` `sh-swap__l` `sh-fan` `sh-fan__leaf` `sh-fan__name` `sh-fan__scene` `sh-fan__text` `sh-done` `sh-done__check` `sh-done__ring` `sh-pulse` `sh-ripple`
