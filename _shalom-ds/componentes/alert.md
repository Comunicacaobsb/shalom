# Aviso (sh-alert)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Uma mensagem que fica na página até o assunto se resolver: um prazo, uma confirmação, um cuidado ou uma falha. O estado aparece no ícone, na cor do campo e nas palavras.

Família: Retorno e camadas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/alert.html`.

## Exemplo para copiar

```html
<div class="sh-alert sh-alert--info" role="status">
  <i data-sh-icon="informacao" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__title">Inscrições do retiro até 20 de março</p>
    <p class="sh-alert__text">Depois dessa data, o nome entra na lista de espera.</p>
  </div>
</div>
```

## Quando usar

### Use quando

- A pessoa precisa ler antes de agir: prazo, documento que falta, mudança de horário.
- A confirmação ou a falha precisa continuar na tela.

### Prefira outra peça quando

- É uma confirmação curta, que pode sumir: [Aviso passageiro](toast.md).
- O erro é de um campo do formulário: [Campo](field.md).
- A parte inteira da tela não carregou: [Estado de erro](error-state.md).
- É só uma palavra de estado, como Pago: [Selo](badge.md).
- A pessoa precisa responder antes de continuar: [Janela](modal.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-alert` | Sim | O campo do aviso. Leva o `role` quando já está na página. Se entra depois, veja Aviso que aparece depois |
| `sh-alert__icon` | Sim | O ícone do tom. Com ele, o estado não depende só da cor |
| `sh-alert__content` | Sim | Empilha título, texto e ações |
| `sh-alert__text` | Sim | A mensagem em frase completa |
| `sh-alert__title` | Não | O resumo, na cor do tom |
| `sh-alert__actions` | Se há o que fazer | Um ou mais `sh-btn sh-btn--sm` |
| `sh-alert__dismiss` | Se pode fechar | O botão de fechar, com `data-sh-dismiss` e `aria-label` |

## Variantes

```html
<div class="sh-alert sh-alert--info" role="status">
  <i data-sh-icon="informacao" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__title">Inscrições do retiro até 20 de março</p>
    <p class="sh-alert__text">Depois dessa data, o nome entra na lista de espera.</p>
  </div>
</div>
<div class="sh-alert sh-alert--success" role="status">
  <i data-sh-icon="pronto" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__title">Inscrição confirmada</p>
    <p class="sh-alert__text">Joana Ribeiro já está na lista da vigília de sexta.</p>
  </div>
</div>
<div class="sh-alert sh-alert--warning" role="status">
  <i data-sh-icon="alerta" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__title">Falta a autorização do responsável</p>
    <p class="sh-alert__text">Quem tem menos de 18 anos entrega a folha assinada até o dia do retiro.</p>
  </div>
</div>
<div class="sh-alert sh-alert--danger" role="alert">
  <i data-sh-icon="erro" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__title">O PIX não foi gerado</p>
    <p class="sh-alert__text">O banco não respondeu. Nada foi cobrado.</p>
    <div class="sh-alert__actions">
      <button type="button" class="sh-btn sh-btn--sm"><span class="sh-btn__label">Gerar o PIX de novo</span></button>
    </div>
  </div>
</div>
```

| Classe | Ícone e `role` | Quando usar |
|---|---|---|
| `sh-alert--info` ou sem classe de tom | `informacao`, `status` | Contexto sem urgência |
| `sh-alert--success` | `pronto`, `status` | Algo deu certo |
| `sh-alert--warning` | `alerta`, `status`. Use `alert` se impede o próximo passo | Cuidado antes de agir |
| `sh-alert--danger` | `erro`, `alert` | Uma ação falhou |

```html
<div class="sh-alert sh-alert--info sh-alert--inline" role="status">
  <i data-sh-icon="informacao" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__text">O cartão tem taxa. O valor aparece antes de pagar.</p>
  </div>
</div>
<div class="sh-alert sh-alert--warning sh-alert--banner" role="status">
  <i data-sh-icon="alerta" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__text">A livraria fecha mais cedo neste domingo, às 18h.</p>
  </div>
</div>
```

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-alert--inline` | Respiro e raio menores | Dentro de um formulário ou de um bloco pequeno |
| `sh-alert--banner` | Sem raio, de ponta a ponta | No topo da página, para o que vale em todo o site |

## Estados

```html
<div class="sh-alert sh-alert--success" role="status" data-sh-dismissible>
  <i data-sh-icon="pronto" class="sh-alert__icon"></i>
  <div class="sh-alert__content">
    <p class="sh-alert__title">Pedido da lanchonete recebido</p>
    <p class="sh-alert__text">Retire no balcão depois da Santa Missa.</p>
  </div>
  <button type="button" class="sh-alert__dismiss" data-sh-dismiss aria-label="Fechar aviso do pedido">
    <i data-sh-icon="fechar"></i>
  </button>
</div>
```

| Estado | Como ligar | O que acontece |
|---|---|---|
| Pode fechar | `data-sh-dismissible` no aviso e um botão `sh-alert__dismiss` com `data-sh-dismiss`. Precisa de `/ds/v3/js/shalom-ds.js` | O clique esconde o aviso |
| Fechado | `hidden` | Sai da tela e continua na página. Para mostrar de novo, tire o `hidden` |

## Aviso que aparece depois

O `role` fica em um lugar só. No erro ao enviar, quem faz o leitor de tela ler é o foco, que vai para o resumo: o aviso fica sem `role`. Na confirmação que toma o lugar do formulário, o foco vai para o título, e isso já faz o leitor de tela ler: não ponha `role`.

### Resumo dos erros no topo do formulário

```html
<form class="sh-stack" id="insc" action="#" method="post" data-sh-form data-sh-summary="A inscrição não foi enviada">
  <div class="sh-field sh-field--required">
    <label class="sh-field__label" for="insc-nome">Nome</label>
    <input class="sh-input" id="insc-nome" name="nome" type="text" autocomplete="name" required data-sh-error="Escreva o seu nome." aria-describedby="insc-nome-erro">
    <p class="sh-field__error" id="insc-nome-erro" aria-live="polite"></p>
  </div>
  <div class="sh-field sh-field--required">
    <label class="sh-field__label" for="insc-fone">Telefone</label>
    <input class="sh-input" id="insc-fone" name="fone" type="tel" autocomplete="tel" required data-sh-error="Escreva o DDD e o número." aria-describedby="insc-fone-erro">
    <p class="sh-field__error" id="insc-fone-erro" aria-live="polite"></p>
  </div>
  <div class="sh-form-actions"><div class="sh-form-actions__group">
    <button type="submit" class="sh-btn sh-btn--primary"><span class="sh-btn__label">Enviar inscrição</span></button>
  </div></div>
</form>
```

O `data-sh-form` monta o resumo sozinho, com um link para cada campo, e leva o foco para ele. O título vem de `data-sh-summary`. Conforme a pessoa corrige, cada linha sai do resumo. Precisa de `/ds/v3/js/shalom-ds-form.js`. Não escreva esse resumo à mão.

### Confirmação no lugar do formulário

```html
<form class="sh-stack" id="pres" data-sh-form>
  <div class="sh-field sh-field--required">
    <label class="sh-field__label" for="pres-nome">Seu nome</label>
    <input class="sh-input" id="pres-nome" name="nome" type="text" autocomplete="name" required data-sh-error="Escreva o seu nome." aria-describedby="pres-nome-erro">
    <p class="sh-field__error" id="pres-nome-erro" aria-live="polite"></p>
  </div>
  <button type="submit" class="sh-btn sh-btn--primary"><span class="sh-btn__label">Confirmar presença</span></button>
</form>
<template id="pres-pronto">
  <div class="sh-alert sh-alert--success">
    <i data-sh-icon="pronto" class="sh-alert__icon"></i>
    <div class="sh-alert__content">
      <h3 class="sh-alert__title" tabindex="-1">Presença confirmada</h3>
      <p class="sh-alert__text">A vigília é na sexta, às 20h, na sede.</p>
    </div>
  </div>
</template>
<script>
  (function () {
    var formulario = document.getElementById('pres');
    formulario.addEventListener('submit', function (event) {
      event.preventDefault(); // Envie os dados e só então mostre a confirmação.
      var aviso = document.getElementById('pres-pronto').content.cloneNode(true).firstElementChild;
      formulario.replaceWith(aviso);
      ShalomIcons.refresh(aviso);
      aviso.querySelector('.sh-alert__title').focus();
    });
  }());
</script>
```

## No celular

O aviso ocupa a largura disponível, o texto quebra e os botões passam para a linha de baixo quando não cabem.

Em tela com barra presa no pé (`sh-form-actions--sticky`), o aviso que aparece depois de um toque vai no topo do miolo, e o foco vai ao título dele, com `tabindex="-1"`. Perto do botão, a barra cobre o aviso e a pessoa acha que nada aconteceu. O modelo é a tela Chamada no celular (`telas/chamada.html`).

## Acessibilidade

- O ícone já entra escondido do leitor de tela. O texto precisa dizer o estado sozinho.
- Escreva o `role`: `status` espera o leitor de tela terminar, `alert` interrompe. Deixe `alert` para o que falhou ou impede o próximo passo.
- Para anunciar um aviso que surge depois, deixe na página, desde o começo, uma caixa vazia com o `role` e ponha o aviso dentro dela, sem outro `role`. Se o aviso toma o lugar do formulário, leve o foco ao título, sem `role`.
- O botão de fechar tem área de toque de 44 por 44 e precisa de `aria-label` dizendo o que fecha.
- Se o foco estava dentro do aviso fechado, ele passa para o elemento que envolve o aviso.

## Regras

- **Sempre:** ícone, cor do tom e palavra, os três.
- **Sempre:** no erro, diga o que aconteceu e o que fazer.
- **Nunca:** aviso de erro que some sozinho.
- **Nunca:** contorno ou faixa colorida de um lado. O campo de cor já separa.
- **Nunca:** vários avisos empilhados para o mesmo assunto. Junte em um.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-alert-bg` | Cor do campo | Cor do tom |
| `--sh-alert-ink` | Cor do título | Cor do tom |
| `--sh-alert-padding` | Respiro | `var(--sh-space-4)`; `var(--sh-space-3)` no `sh-alert--inline` |

| Atributo, evento ou função | Para quê |
|---|---|
| `data-sh-dismissible` | Marca o bloco que o botão fecha |
| `data-sh-dismiss` | No botão. Vazio, fecha o bloco marcado ou o aviso em volta. Com um seletor, fecha o alvo |
| `sh:dismiss` | Evento disparado antes de fechar. `event.detail.trigger` é o botão. `preventDefault()` mantém o aviso |
| `ShalomDS.dismiss(elemento)` | Fecha pelo programa |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-alert` `sh-alert--banner` `sh-alert--danger` `sh-alert--info` `sh-alert--inline` `sh-alert--success` `sh-alert--warning` `sh-alert__actions` `sh-alert__content` `sh-alert__dismiss` `sh-alert__icon` `sh-alert__text` `sh-alert__title`
