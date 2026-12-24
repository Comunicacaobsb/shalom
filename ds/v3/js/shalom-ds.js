/* ==========================================================================
   Shalom DS — comportamento
   Vanilla, sem dependência, sem build, ~3 KB. Carregue com `defer`:

     <script src="/ds/v3/js/shalom-ds.js" defer></script>

   PROGRESSIVO. Nada aqui é necessário para o CSS funcionar. Sem este arquivo,
   um alerta dispensável apenas não dispensa, um chip de filtro apenas não
   alterna sozinho e o contador de caracteres apenas não conta. Nenhum
   componente fica ilegível, invisível ou inacessível por falta de JS.

   DELEGAÇÃO. Tudo escuta no `document`. Elemento inserido depois (fetch,
   render de SPA, template clonado) funciona sem re-inicializar nada.

   --------------------------------------------------------------------------
   CONTRATO — a API é o atributo no HTML
   --------------------------------------------------------------------------

   1. dismiss — fecha um bloco dispensável
      <div class="sh-alert sh-alert--success" role="status">
        …
        <button class="sh-alert__dismiss" data-sh-dismiss aria-label="Dispensar aviso">…</button>
      </div>

      data-sh-dismiss             fecha o ancestral [data-sh-dismissible] ou,
                                  na falta dele, o .sh-alert mais próximo
      data-sh-dismiss="#id"       fecha o alvo do seletor (qualquer seletor CSS)
      data-sh-dismissible         marca explícita do bloco a fechar

      Fecha com o atributo [hidden] — o elemento continua no DOM, mantendo a
      região viva estável para o leitor de tela. Se o foco estava dentro do
      bloco, ele volta para o pai (que recebe tabindex="-1" temporário), nunca
      para o topo da página. Emite `sh:dismiss` (bubbles), cancelável: chamar
      preventDefault() no listener impede o fechamento.

   2. toggle — alterna um botão de dois estados (chip de filtro, favoritar)
      <button class="sh-chip" data-sh-toggle aria-pressed="false">Servos</button>

      Alterna aria-pressed. Emite `sh:toggle` com detail { pressed }.
      Botão [disabled] ou [aria-disabled="true"] é ignorado.

   3. counter — contagem de caracteres de um campo
      <div class="sh-field" data-sh-counter>
        <label class="sh-field__label" for="x">Mensagem</label>
        <textarea class="sh-input" id="x" maxlength="280"></textarea>
        <p class="sh-field__counter" aria-hidden="true">0/280</p>
      </div>

      Lê `maxlength` do controle (ou data-sh-counter="280"). Atualiza o
      .sh-field__counter a cada `input` e na carga. Ao passar do limite —
      possível apenas sem maxlength — marca data-state="error" no campo e
      aria-invalid no controle; ao voltar ao limite, desfaz só o que ele
      mesmo marcou (erro posto pela aplicação ou pelo servidor fica). O
      contador é ruído para leitor de tela:
      mantenha-o aria-hidden="true"; o limite vai dito no .sh-field__hint.
      Também recalcula depois de form.reset().

   4. toque duplo: não precisa escrever nada
      Quem toca duas vezes seguidas quer uma coisa só. Se no lugar do dedo
      apareceu outro botão, ou o mesmo botão mudou de nome ("Tirar" virou
      "Escolher"), o segundo toque é ignorado por 0,4 segundo. O botão que
      envia o formulário também vale uma vez. Mais, menos e setas continuam
      respondendo a cada toque.
      data-sh-once                no botão de mesmo nome que soma o que faz, como
                                  Desfazer e Continuar: toque duplo vale um.
      data-sh-double-tap="allow"  em volta do que precisa responder a cada toque.
                                  No <html>, desliga a trava: serve para teste
                                  automático, que clica mais rápido que gente.

   --------------------------------------------------------------------------
   API de programa (opcional)
   --------------------------------------------------------------------------
     ShalomDS.version                 string
     ShalomDS.dismiss(el)             fecha um bloco por código
     ShalomDS.refresh(root = document) recalcula os contadores de uma subárvore
     ShalomDS.transition(fn, opções)  troca de tela ou de tema animada
                                      (View Transitions, DEC-052). fn muda o
                                      DOM; { origin: botão } revela o tema
                                      novo num círculo que nasce do botão.
                                      Sem suporte ou com movimento reduzido,
                                      só chama fn. Devolve uma Promise que
                                      resolve quando o DOM já mudou.
   ========================================================================== */

(function (window, document) {
  'use strict';

  var VERSION = '2.0.0';

  /* ---------------------------------------------------------------- util */

  function closest(el, selector) {
    return el && el.closest ? el.closest(selector) : null;
  }

  function emit(el, name, detail) {
    var ev = new CustomEvent(name, {
      bubbles: true,
      cancelable: true,
      detail: detail || {}
    });
    return el.dispatchEvent(ev);
  }

  function motionMs(el) {
    var values = (window.getComputedStyle(el).transitionDuration || '').split(',').map(function (value) {
      var text = value.trim();
      if (text.slice(-2) === 'ms') return parseFloat(text) || 0;
      if (text.slice(-1) === 's') return (parseFloat(text) || 0) * 1000;
      return 0;
    });
    return Math.max.apply(Math, values);
  }

  /* -------------------------------------------------------------- dismiss */

  var dismiss = {
    TRIGGER: '[data-sh-dismiss]',

    target: function (trigger) {
      var selector = trigger.getAttribute('data-sh-dismiss');
      if (selector) return document.querySelector(selector);
      return closest(trigger, '[data-sh-dismissible]') ||
             closest(trigger, '.sh-alert');
    },

    close: function (block, trigger) {
      if (!block || block.hidden) return false;
      if (!emit(block, 'sh:dismiss', { trigger: trigger || null })) return false;

      // Devolve o foco antes de esconder: foco preso em [hidden] é foco perdido.
      var active = document.activeElement;
      if (active && block.contains(active)) {
        var host = block.parentElement || document.body;
        if (!host.hasAttribute('tabindex')) {
          host.setAttribute('tabindex', '-1');
          host.addEventListener('blur', function once() {
            host.removeAttribute('tabindex');
            host.removeEventListener('blur', once);
          });
        }
        host.focus({ preventScroll: true });
      }

      if (block.getAttribute('data-state') === 'closing') return false;
      block.setAttribute('data-state', 'closing');
      var done = false;
      var finish = function () {
        if (done) return;
        done = true;
        block.removeEventListener('transitionend', onEnd);
        block.hidden = true;
        block.removeAttribute('data-state');
      };
      var onEnd = function (event) {
        if (event.target === block && event.propertyName === 'opacity') finish();
      };
      /* Sem transição (sh-alert) não há o que esperar. */
      var ms = motionMs(block);
      if (ms < 1) { finish(); return true; }
      block.addEventListener('transitionend', onEnd);
      window.setTimeout(finish, ms + 80);
      return true;
    },

    onClick: function (event) {
      var trigger = closest(event.target, dismiss.TRIGGER);
      if (!trigger) return;
      event.preventDefault();
      dismiss.close(dismiss.target(trigger), trigger);
    }
  };

  /* --------------------------------------------------------------- toggle */

  var toggle = {
    TRIGGER: '[data-sh-toggle]',

    onClick: function (event) {
      var trigger = closest(event.target, toggle.TRIGGER);
      if (!trigger) return;
      if (trigger.disabled || trigger.getAttribute('aria-disabled') === 'true') return;

      var pressed = trigger.getAttribute('aria-pressed') === 'true';
      trigger.setAttribute('aria-pressed', String(!pressed));
      emit(trigger, 'sh:toggle', { pressed: !pressed });
    }
  };

  /* -------------------------------------------------------------- counter */

  function restore(el, attr, key, mine) {
    if (el[key] === undefined) return;
    if (el.getAttribute(attr) !== mine) { delete el[key]; return; } // a aplicação trocou
    if (el[key] === null) el.removeAttribute(attr);
    else el.setAttribute(attr, el[key]);
    delete el[key];
  }

  var counter = {
    FIELD: '[data-sh-counter]',
    CONTROL: 'input, textarea',
    OUTPUT: '.sh-field__counter',

    update: function (field) {
      var control = field.querySelector(counter.CONTROL);
      var output = field.querySelector(counter.OUTPUT);
      if (!control || !output) return;

      var declared = field.getAttribute('data-sh-counter');
      var max = parseInt(declared, 10);
      if (isNaN(max)) max = parseInt(control.getAttribute('maxlength'), 10);

      var length = control.value.length;
      output.textContent = isNaN(max) ? String(length) : length + '/' + max;

      var over = !isNaN(max) && length > max;
      // shState / shInvalid: o que havia antes de o contador marcar o erro.
      if (over) {
        if (field.getAttribute('data-state') !== 'error') {
          field.shState = field.getAttribute('data-state');
          field.setAttribute('data-state', 'error');
        }
        if (control.getAttribute('aria-invalid') !== 'true') {
          control.shInvalid = control.getAttribute('aria-invalid');
          control.setAttribute('aria-invalid', 'true');
        }
      } else {
        restore(field, 'data-state', 'shState', 'error');
        restore(control, 'aria-invalid', 'shInvalid', 'true');
      }
    },

    onInput: function (event) {
      var field = closest(event.target, counter.FIELD);
      if (field) counter.update(field);
    },

    refresh: function (root) {
      var fields = (root || document).querySelectorAll(counter.FIELD);
      for (var i = 0; i < fields.length; i++) counter.update(fields[i]);
    }
  };

  /* ------------------------------------------------------------ transição */

  /* Troca de tela numa SPA e troca de tema (DEC-052). As animações moram em
     foundations/layout.css; aqui só se abre a transição e, no tema, se
     desenha o círculo. Um número de geração impede que o fim de uma troca
     antiga limpe o atributo de uma troca nova. */
  var vtGeracao = 0;

  function cssTempo(nome, padrao) {
    var valor = window.getComputedStyle(document.documentElement).getPropertyValue(nome).trim();
    if (valor.slice(-2) === 'ms') return parseFloat(valor) || padrao;
    if (valor.slice(-1) === 's') return (parseFloat(valor) || 0) * 1000 || padrao;
    return padrao;
  }

  function transition(update, options) {
    options = options || {};
    var root = document.documentElement;
    var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduzir || typeof document.startViewTransition !== 'function') {
      return Promise.resolve().then(update);
    }
    var origem = options.origin && options.origin.getBoundingClientRect ? options.origin : null;
    var geracao = ++vtGeracao;
    root.setAttribute('data-sh-vt', origem ? 'theme' : 'page');
    var vt = document.startViewTransition(update);
    if (origem) {
      var caixa = origem.getBoundingClientRect();
      var x = caixa.left + caixa.width / 2;
      var y = caixa.top + caixa.height / 2;
      var raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      var curva = window.getComputedStyle(root).getPropertyValue('--sh-motion-ease-move').trim() || 'ease-in-out';
      vt.ready.then(function () {
        root.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + raio + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: cssTempo('--sh-motion-expressive', 640), easing: curva, pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () {});
    }
    var limpar = function () { if (geracao === vtGeracao) root.removeAttribute('data-sh-vt'); };
    vt.finished.then(limpar, limpar);
    return vt.updateCallbackDone;
  }

  /* ----------------------------------------------------------------- init */

  /* O segundo toque de um toque duplo cai no que apareceu embaixo do dedo:
     abre e já escolhe, tira e já repõe. Na captura da janela, ninguém recebe.
     Teclado, código e o clique que o rótulo repassa ao campo não contam. */
  var toque = { vez: 0, contada: 0, em: -1e9, x: 0, y: 0, alvo: null, nome: '' };
  function nomeDe(el) {
    return (el.getAttribute('aria-label') || (el.matches('input, dialog') ? '' : el.textContent)).trim();
  }
  function tocado(event) {
    var alvo = event.target.closest && event.target.closest('button, a[href], label, input, summary, [role="button"], [role="option"], [role="tab"]');
    /* O fundo da janela também é um toque: ele fecha, e embaixo pode haver um botão. */
    return (alvo && alvo.localName === 'label' && alvo.control) || alvo || (event.target.localName === 'dialog' ? event.target : null);
  }
  function repetido(event, alvo) {
    return !!toque.alvo && !(event.target.closest && event.target.closest('[data-sh-double-tap="allow"]')) && event.timeStamp - toque.em < 400 && Math.abs(event.clientX - toque.x) < 20 && Math.abs(event.clientY - toque.y) < 20 &&
      (alvo !== toque.alvo || nomeDe(alvo) !== toque.nome || (alvo.type === 'submit' && !!alvo.form) || alvo.hasAttribute('data-sh-once'));
  }
  function onRepeatedTap(event) {
    if (!event.detail || toque.vez === toque.contada) return;
    toque.contada = toque.vez;
    var alvo = tocado(event);
    if (repetido(event, alvo)) {
      event.preventDefault(); event.stopImmediatePropagation();
      toque.em = event.timeStamp;
      return;
    }
    toque.alvo = alvo; toque.nome = alvo ? nomeDe(alvo) : '';
    toque.em = event.timeStamp; toque.x = event.clientX; toque.y = event.clientY;
  }
  /* O dedo que desce de novo também tiraria o foco de onde a tela acabou de pô-lo. */
  window.addEventListener('mousedown', function (event) { if (repetido(event, tocado(event))) event.preventDefault(); }, true);
  window.addEventListener('pointerdown', function () { toque.vez++; }, true);
  window.addEventListener('click', onRepeatedTap, true);

  document.addEventListener('click', dismiss.onClick);
  document.addEventListener('click', toggle.onClick);
  document.addEventListener('input', counter.onInput);
  /* form.reset() não emite input. Um tique depois o valor já voltou. */
  document.addEventListener('reset', function (event) {
    window.setTimeout(function () {
      if (!event.defaultPrevented) counter.refresh();
    }, 0);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { counter.refresh(); });
  } else {
    counter.refresh();
  }

  /* Pedaço novo de tela (React, fetch, template): cada peça se monta sozinha,
     se o script dela estiver na página. Ícone, formulário e aviso já cuidam de
     si. Só olha o que entrou, então mudança dentro de uma peça não a refaz. */
  var AO_ENTRAR = {
    ShalomDS: '[data-sh-counter]',
    ShalomDSNavigation: '[role="tablist"]',
    ShalomDSAdmin: '.sh-app-shell',
    ShalomDSData: '.sh-calendar',
    ShalomSurface: '[data-sh-copy-button]',
    ShalomDSExtras: '[data-sh-countdown], [data-sh-carousel], [data-sh-share]',
    ShalomDSIntegrations: '[data-sh-cart-bar]',
    ShalomExpressive: '[data-sh-glow], [data-sh-swap], [data-sh-story]',
    ShalomChapel: '[data-sh-vitral], [data-sh-vitral-art], [data-sh-olive]',
    ShalomMosaic: '[data-sh-mosaic-calendar]'
  };
  if (window.MutationObserver) {
    new MutationObserver(function (mudancas) {
      var novos = [];
      mudancas.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.isConnected) novos.push(n); });
      });
      Object.keys(AO_ENTRAR).forEach(function (nome) {
        if (!window[nome]) return;
        var raizes = [];
        novos.forEach(function (n) {
          var raiz = n.matches(AO_ENTRAR[nome]) ? n.parentNode : n.querySelector(AO_ENTRAR[nome]) ? n : null;
          if (raiz && raizes.indexOf(raiz) < 0) raizes.push(raiz);
        });
        raizes.forEach(function (raiz) { window[nome].refresh(raiz); });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  window.ShalomDS = {
    version: VERSION,
    dismiss: function (el) { return dismiss.close(el, null); },
    refresh: function (root) { counter.refresh(root); },
    transition: transition
  };

}(window, document));
