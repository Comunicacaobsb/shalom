/* ==========================================================================
   Shalom DS — comportamento dos formulários (Lote B)
   Vanilla, sem dependência, sem build. Carregue com `defer`, DEPOIS de
   shalom-ds.js (não depende dele, mas a ordem mantém a leitura óbvia):

     <script src="/ds/v3/js/shalom-ds.js" defer></script>
     <script src="/ds/v3/js/shalom-ds-form.js" defer></script>

   PROGRESSIVO. Sem este arquivo:
     · sh-select 2.0 usa trigger/listbox ARIA e input type="hidden";
     · sh-file mostra o <input type="file"> nativo e o arquivo é escolhido;
     · sh-quantity continua editável pelo <input type="number">;
     · sh-search perde só o botão de limpar (o campo continua buscando);
     · sh-checkbox, sh-radio, sh-switch, sh-segmented e sh-option-card não
       precisam de JS em momento algum — são controles nativos com desenho
       próprio, e setas, Espaço, foco e envio são do navegador.

   DELEGAÇÃO. Tudo escuta no `document`. O que exige construção de DOM
   (select, file) ou acerto de estado (quantity) acontece na carga e por um
   MutationObserver enxuto, então um bloco inserido por fetch ou por template
   também funciona sozinho.

   --------------------------------------------------------------------------
   CONTRATO — a API é o atributo no HTML
   --------------------------------------------------------------------------

   1. sh-select — listbox própria, input oculto como valor do formulário

      <div class="sh-select" data-sh-select>
        <input type="hidden" id="uf" name="uf" value="df" required>
        <div data-sh-option data-sh-value="df" aria-selected="true">Distrito Federal</div>
        <div data-sh-option data-sh-value="go">Goiás</div>
      </div>

      data-sh-select                 monta o combobox
      data-sh-searchable             acrescenta campo de filtro
        (ou a classe .sh-select--searchable)
      data-sh-search-label="…"       nome e texto de exemplo do filtro
      data-sh-empty="…"              texto quando o filtro não acha nada
      aria-describedby no hidden     passa para o botão criado
      required no hidden             o navegador barra o envio sem escolha
      form.reset()                   volta ao valor inicial
      data-sh-placeholder="…"        texto quando nada está escolhido
      data-sh-count-label="{n} selecionados"   rótulo do múltiplo
      data-sh-multiple                 serializa valores separados por vírgula
      data-sh-option                   opção declarativa com data-sh-value

      Protocolo de teclado (fechado): ↓ ↑ Enter Espaço Alt+↓ abrem;
      Home/End abrem no primeiro/último; digitar salta para a opção.
      (aberto): ↓ ↑ Home End PageUp PageDown movem; Enter confirma;
      Espaço confirma (fora do modo com filtro); Esc fecha sem mudar;
      Tab confirma e sai; Alt+↑ confirma e fecha; digitar salta.
      Clique fora fecha. Rolagem acompanha a opção ativa.

      ARIA: role="combobox" + aria-expanded + aria-controls +
      aria-activedescendant no elemento que tem o foco; role="listbox" com
      role="option" e aria-selected; aria-multiselectable no múltiplo.

      Eventos: sh:select:open, sh:select:close, sh:select:change
      (cancelável — preventDefault() mantém o valor anterior).
      O input oculto recebe `input` e `change` reais. O adaptador de <select>
      legado permanece deprecated e só é usado por markup 1.x.

   2. sh-quantity — stepper

      <div class="sh-quantity" data-sh-quantity>
        <button type="button" class="sh-quantity__minus" aria-label="Diminuir…">
        <input class="sh-quantity__value" type="number" min="0" max="10" value="1">
        <button type="button" class="sh-quantity__plus" aria-label="Aumentar…">
        <span class="sh-quantity__status sh-visually-hidden" role="status" aria-live="polite"></span>
      </div>

      Respeita min, max e step do input. Desabilita o botão que passaria do
      limite. Marca data-state="idle"|"active" no bloco (active = acima do
      mínimo). Atualiza __status, que é o que o leitor de tela ouve quando o
      foco está no botão. Evento: sh:quantity:change (cancelável).

   3. sh-file — soltar, escolher, listar

      <div class="sh-file" data-sh-file data-sh-max-size="5242880">
        <input class="sh-file__input" type="file" id="comp" accept=".pdf,image/*" multiple>
        <label class="sh-file__drop" for="comp">…</label>
        <ul class="sh-file__list"></ul>
      </div>

      accept                     vale também para o que é arrastado. O
                                 recusado aparece no .sh-field__error;
                                 data-sh-accept-error troca o texto.

      Linhas de arquivos já salvos, escritas no HTML, ficam na lista; remover
      uma delas tira a linha e emite sh:file:change.

      data-sh-max-size="bytes"   limite por arquivo. Quem passa do limite
                                 entra na lista marcado com data-state="error",
                                 o .sh-field recebe data-state="error" e o
                                 <input> recebe aria-invalid="true". A frase
                                 vai no .sh-field__error, se houver (com
                                 data-sh-keep, o texto dele não é trocado).

      O arquivo grande NÃO é removido da lista. Isto é deliberado: mexer no
      FileList por baixo de quem escolheu o arquivo esconde o problema em vez
      de mostrá-lo.
      Só o botão "remover" de cada item reescreve o FileList de verdade, via
      DataTransfer — porque aí a remoção foi pedida.

      Com arquivo recusado o envio fica seguro, e o submit não chega à página.
      Para mostrar os outros erros na mesma hora, escute sh:file:blocked no
      formulário e chame a sua validação; com preventDefault, o foco também
      fica por sua conta.

      form.reset() limpa a lista e o erro.

      Arrastar marca data-state="dragover".
      Eventos: sh:file:change com detail { files, rejected };
      sh:file:blocked, no <form>, com detail { input }.

   4. sh-date — o dia, e a hora que anda com ele

      <div class="sh-date" data-sh-date data-sh-min="hoje">
        <input type="hidden" id="dia" name="dia" required>      valor: 2027-01-12
      </div>
      <div class="sh-select" data-sh-select data-sh-hours="07:00 22:00"
           data-sh-day="#dia" data-sh-min="#comeca">
        <input type="hidden" id="termina" name="termina" required>  valor: 19:30
      </div>

      O dia é a Seleção com um mês no lugar da lista: mesmo botão, mesmo erro,
      mesmo campo escondido. O mês se desenha sozinho.
      data-sh-min, data-sh-max   no dia: "hoje", "amanha", uma data ISO ou o
                                 "#id" de outro dia. Fora do limite não dá para
                                 escolher.
      data-sh-hours="de até"     na Seleção: o script escreve os horários.
      data-sh-step="30"          de quantos em quantos minutos.
      data-sh-min="#comeca"      na hora: só o que vem depois dela.
      data-sh-day="#dia"         na hora: se o dia é hoje, o que passou não vale.
                                 Passaram todas? O dia "hoje" já não se escolhe.
      Escolha que o outro campo tornou impossível é limpa, com `change` real.

      <input class="sh-input" inputmode="numeric" data-sh-format="data">
      Data que se sabe de cor, como nascimento: as barras entram sozinhas.
      ShalomDSForm.date('05/03/1990') devolve '1990-03-05', ou '' se não existe.

   5. O formulário que se confere

      <form class="sh-stack" data-sh-form data-sh-summary="O aviso ainda não foi publicado">
        … sh-field com required e data-sh-error="Escreva o título."
        <div class="sh-field" data-sh-when="quando=marcado">…</div>
      </form>

      Ao enviar, confere tudo, escreve cada erro no .sh-field__error do campo,
      junta todos num resumo no topo e leva o foco para lá. Corrigiu, o erro
      sai do campo e do resumo. O `submit` só chega à página quando está certo:
        form.addEventListener('submit', function (e) { e.preventDefault(); envia(); });
      Confere: required (também em rádio, Seleção e dia), minlength, pattern,
      e-mail, telefone, data digitada e arquivo recusado.
      data-sh-error              a frase do campo vazio. Fica em qualquer controle.
      data-sh-error-format       a frase do campo preenchido errado.
      data-sh-one                no sh-fieldset de caixas: marque pelo menos uma.
      data-sh-when="nome=valor"  o bloco só aparece com essa resposta (vários
                                 valores com |). Escondido, não é cobrado nem enviado.
      ShalomDSForm.rule(form, 'termina', function (v) { return v.… ? '' : 'Frase do erro.'; })
                                 regra da sua tela. `v` traz os valores por nome.
      ShalomDSForm.values(form)  os valores por nome, para enviar: '19:30'. Caixa
                                 e arquivo são listas; o arquivo recusado não vem.
      ShalomDSForm.text(form)    os mesmos nomes, como a pessoa leu, para a prévia
                                 e a confirmação: 'Salão', 'Terça, 12 de janeiro',
                                 '19h30'. Serve também para um valor só:
                                 ShalomDSForm.text('19:30') devolve '19h30'.

      data-sh-summary            o título do resumo no topo. Sem ele não há resumo,
                                 e o foco vai ao primeiro campo errado: é o certo
                                 até três campos, como numa janela ou na entrada.
      Numa janela, <form method="dialog" data-sh-form>: certo, ela fecha. O botão
      que desiste é type="button" com data-sh-close, ou leva formnovalidate. Ao
      fechar, limpa sozinho: leia os valores no `submit`, não depois.

   6. Link do resumo de erros

      <a href="#dia"> dentro de um .sh-alert leva o foco ao controle, mesmo
      quando o id é do campo escondido, da moldura .sh-field ou do grupo.

   7. sh-search — limpar

      <button type="button" class="sh-search__clear" data-sh-search-clear
              aria-label="Limpar busca">

      Limpa o .sh-search__input do mesmo bloco, dispara `input` e devolve o
      foco ao campo. Campo desligado não é limpo. Evento: sh:search:clear (cancelável).

   --------------------------------------------------------------------------
   API de programa (opcional)
   --------------------------------------------------------------------------
     ShalomDSForm.version
     ShalomDSForm.refresh(root = document)   monta/atualiza uma subárvore
     ShalomDSForm.select(el)                 { open, close, value, setValue }
     ShalomDSForm.rule, values, text, date   ver o item 5
   ========================================================================== */

(function (window, document) {
  'use strict';

  var VERSION = '2.0.0';
  var seq = 0;

  /* ---------------------------------------------------------------- util */

  function closest(el, selector) {
    return el && el.closest ? el.closest(selector) : null;
  }

  function emit(el, name, detail) {
    return el.dispatchEvent(new CustomEvent(name, {
      bubbles: true, cancelable: true, detail: detail || {}
    }));
  }

  function uid(prefix) {
    seq += 1;
    return prefix + '-' + seq;
  }

  function ensureId(el, prefix) {
    if (!el.id) el.id = uid(prefix);
    return el.id;
  }

  /* Comparação de texto para o typeahead: sem acento, sem caixa. "sao" acha
     "São Paulo", que é como as pessoas realmente digitam com pressa. */
  function fold(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function svgIcon(className, path) {
    return '<svg class="sh-icon ' + className + '" viewBox="0 0 24 24" ' +
           'fill="none" stroke="currentColor" stroke-width="2" ' +
           'stroke-linecap="round" stroke-linejoin="round" ' +
           'aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';
  }

  var PATH_CARET = 'm6 9 6 6 6-6';
  var PATH_CHECK = 'M20 6 9 17l-5-5';
  var PATH_X     = 'M18 6 6 18M6 6l12 12';

  /* O React anota todo `campo.value = x` e, por já conhecer o valor, ignora o
     evento que vem depois: o onChange não dispara. Pelo protótipo ele não anota. */
  function writeValue(control, value) {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(control), 'value').set.call(control, value);
  }

  function fireNative(control) {
    control.dispatchEvent(new Event('input',  { bubbles: true }));
    control.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /* ======================================================================
     sh-select
     ====================================================================== */

  var openSelect = null;   /* só um combobox aberto por vez, por definição */

  var select = {
    HOST: '.sh-select[data-sh-select]',

    /* ------------------------------------------------------- construção */

    build: function (host) {
      if (host.hasAttribute('data-sh-enhanced')) return;
      /* Migração 1.x apenas: o contrato normativo 2.0 começa no hidden. */
      var native = host.querySelector('select');
      if (!native) return select.buildCustom(host);

      native.classList.add('sh-select__native');
      var id = ensureId(native, 'sh-select');
      var multiple = native.multiple;
      var searchable = host.classList.contains('sh-select--searchable') ||
        host.hasAttribute('data-sh-searchable');

      /* Rótulo: o <label for> apontava para o nativo, que agora é invisível.
         Focar um elemento invisível é pior que não focar nada — o `for` sai
         e o clique passa a ser tratado aqui. O nome acessível continua
         garantido por aria-labelledby. */
      var label = document.querySelector('label[for="' + id + '"]');
      var labelId = '';
      if (label) {
        labelId = ensureId(label, id + '-label');
        label.removeAttribute('for');
        label.setAttribute('data-sh-select-label', id);
      }

      var triggerId = id + '-trigger';
      var listboxId = id + '-listbox';

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'sh-select__trigger';
      trigger.id = triggerId;
      trigger.setAttribute('role', 'combobox');
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', listboxId);
      trigger.setAttribute('aria-labelledby',
        (labelId ? labelId + ' ' : '') + triggerId);
      if (native.disabled) trigger.disabled = true;
      if (native.required) trigger.setAttribute('aria-required', 'true');
      trigger.innerHTML =
        '<span class="sh-select__value"></span>' +
        svgIcon('sh-select__caret', PATH_CARET);

      var popover = document.createElement('div');
      popover.className = 'sh-select__popover';
      popover.hidden = true;

      var search = searchable ? select.searchBox(host, listboxId, popover) : null;

      var listbox = document.createElement('div');
      listbox.className = 'sh-select__listbox';
      listbox.id = listboxId;
      listbox.setAttribute('role', 'listbox');
      listbox.setAttribute('tabindex', '-1');
      if (labelId) listbox.setAttribute('aria-labelledby', labelId);
      if (multiple) listbox.setAttribute('aria-multiselectable', 'true');
      popover.appendChild(listbox);

      var empty = select.emptyMessage(host, popover);

      host.appendChild(trigger);
      host.appendChild(popover);

      var state = {
        host: host, native: native, trigger: trigger, popover: popover,
        listbox: listbox, search: search, empty: empty,
        multiple: multiple, searchable: searchable,
        options: [], active: -1, buffer: '', bufferAt: 0
      };
      host._shSelect = state;

      select.renderOptions(state);
      select.paint(state);
      host.setAttribute('data-sh-enhanced', '');
    },

    searchBox: function (host, listboxId, popover) {
      var search = document.createElement('input');
      search.type = 'text';
      search.className = 'sh-select__search';
      search.setAttribute('role', 'searchbox');
      search.setAttribute('autocomplete', 'off');
      search.setAttribute('aria-controls', listboxId);
      search.setAttribute('aria-autocomplete', 'list');
      search.setAttribute('aria-label',
        host.getAttribute('data-sh-search-label') || 'Filtrar opções');
      search.placeholder = host.getAttribute('data-sh-search-label') || 'Filtrar…';
      popover.appendChild(search);
      return search;
    },

    emptyMessage: function (host, popover) {
      var empty = document.createElement('p');
      empty.className = 'sh-select__empty';
      empty.hidden = true;
      empty.textContent = host.getAttribute('data-sh-empty') ||
                          'Nenhuma opção encontrada';
      popover.appendChild(empty);
      return empty;
    },

    /* O input hidden fica fora da validação do navegador, e o botão
       type="button" também. Quem carrega o `required` é este campo sem name,
       transparente, no lugar do botão: o navegador consegue focá-lo, mostra o
       aviso nele e barra o envio. */
    validator: function (state) {
      var field = state.native;
      var proxy = state.proxy;
      if (!proxy) {
        if (!field.required) return;
        proxy = state.proxy = document.createElement('input');
        proxy.className = 'sh-select__validator';
        proxy.tabIndex = -1;
        proxy.autocomplete = 'off';
        proxy.inputMode = 'none';
        proxy.style.cssText = 'position:absolute;inline-size:100%;block-size:var(--sh-touch-target);' +
          'margin:0;padding:0;border:0;background:transparent;color:transparent;' +
          'caret-color:transparent;pointer-events:none;' +
          'border-radius:var(--sh-radius-control);corner-shape:var(--sh-corner-control)';
        proxy.setAttribute('aria-labelledby', state.trigger.getAttribute('aria-labelledby'));
        if (field.getAttribute('form')) proxy.setAttribute('form', field.getAttribute('form'));
        proxy.addEventListener('beforeinput', function (event) { event.preventDefault(); });
        /* Só existe para o leitor de tela enquanto o navegador o foca no aviso. */
        proxy.setAttribute('aria-hidden', 'true');
        proxy.addEventListener('focus', function () { proxy.removeAttribute('aria-hidden'); });
        proxy.addEventListener('blur', function () { proxy.setAttribute('aria-hidden', 'true'); });
        state.host.insertBefore(proxy, state.trigger);
      }
      proxy.required = field.required;
      proxy.disabled = field.disabled;
      proxy.value = field.value;
    },

    /* Contrato normativo 2.0: input hidden como valor do formulário e opções
       próprias em [data-sh-option]. O caminho com select acima é compatibilidade
       de migração 1.x e não deve ser usado em documentação/provas. */
    buildCustom: function (host) {
      if (host.hasAttribute('data-sh-enhanced')) return;
      var field = host.querySelector('input[type="hidden"][name]');
      if (!field) return;
      var ehDia = host.matches(date.HOST);
      if (ehDia) host.classList.add('sh-select');
      if (host.hasAttribute('data-sh-hours')) hours.fill(host);
      var id = ensureId(field, 'sh-select');
      var label = document.querySelector('label[for="' + id + '"]');
      var labelId = label ? ensureId(label, id + '-label') : '';
      if (label) { label.removeAttribute('for'); label.setAttribute('data-sh-select-label', id); }
      var multiple = host.hasAttribute('data-sh-multiple');
      var trigger = document.createElement('button');
      var listboxId = id + '-listbox';
      trigger.type = 'button'; trigger.className = 'sh-select__trigger'; trigger.id = id + '-trigger';
      trigger.setAttribute('role', 'combobox'); trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false'); trigger.setAttribute('aria-controls', listboxId);
      trigger.setAttribute('aria-labelledby', (labelId ? labelId + ' ' : '') + trigger.id);
      if (field.disabled) trigger.disabled = true;
      if (field.required) trigger.setAttribute('aria-required', 'true');
      trigger.innerHTML = '<span class="sh-select__value"></span>' + svgIcon('sh-select__caret', PATH_CARET);
      var popover = document.createElement('div'); popover.className = 'sh-select__popover'; popover.hidden = true;
      if (ehDia) { date.build(host, field, trigger, popover); return; }
      var listbox = document.createElement('div'); listbox.className = 'sh-select__listbox'; listbox.id = listboxId;
      listbox.setAttribute('role', 'listbox'); listbox.setAttribute('tabindex', '-1');
      if (labelId) listbox.setAttribute('aria-labelledby', labelId);
      if (multiple) listbox.setAttribute('aria-multiselectable', 'true');
      var searchable = host.classList.contains('sh-select--searchable') ||
        host.hasAttribute('data-sh-searchable') || host.hasAttribute('data-sh-hours');
      var search = searchable ? select.searchBox(host, listboxId, popover) : null;
      popover.appendChild(listbox);
      var empty = select.emptyMessage(host, popover);
      host.appendChild(trigger); host.appendChild(popover);
      var state = { host: host, native: field, trigger: trigger, popover: popover, listbox: listbox,
        search: search, empty: empty, multiple: multiple, searchable: searchable, options: [], active: -1,
        buffer: '', bufferAt: 0, custom: true };
      select.readOptions(state);
      host._shSelect = state; select.paint(state); host.setAttribute('data-sh-enhanced', '');
      /* Em hidden, .value grava no próprio atributo: o reset do formulário não
         tem para onde voltar, por isso o valor inicial fica guardado aqui. */
      state.initial = field.value;
      /* Pelo mesmo motivo, mudança por código aparece como mutação. */
      if (typeof MutationObserver !== 'undefined') {
        new MutationObserver(function () { select.paint(state); }).observe(field, {
          attributeFilter: ['value', 'disabled', 'required', 'aria-invalid', 'aria-describedby']
        });
        new MutationObserver(function (records) {
          var mudou = records.some(function (r) {
            return Array.from(r.addedNodes).concat(Array.from(r.removedNodes)).some(function (n) {
              return n.nodeType === 1 && n.matches('[data-sh-option]');
            });
          });
          if (!mudou) return;
          select.readOptions(state);
          select.paint(state);
        }).observe(host, { childList: true });
      }
    },

    /* Copia os [data-sh-option] para a lista. Roda na montagem e sempre que a
       página põe ou tira uma opção. */
    readOptions: function (state) {
      var host = state.host, field = state.native, listbox = state.listbox, multiple = state.multiple;
      var id = listbox.id.replace(/-listbox$/, '');
      listbox.textContent = ''; state.options = []; state.active = -1;
      var source = host.querySelectorAll('[data-sh-option]');
      /* Sem opção ainda (elas chegam depois), o valor que já veio não se perde. */
      if (!source.length) return;
      for (var i = 0; i < source.length; i++) {
        var sourceOption = source[i];
        var el = document.createElement('div'); el.className = 'sh-select__option'; el.id = id + '-opt-' + i;
        el.setAttribute('role', 'option'); el.dataset.value = sourceOption.getAttribute('data-sh-value') || '';
        el.setAttribute('aria-selected', sourceOption.getAttribute('aria-selected') === 'true' ? 'true' : 'false');
        if (sourceOption.getAttribute('aria-disabled') === 'true' || sourceOption.hasAttribute('data-sh-disabled')) el.setAttribute('aria-disabled', 'true');
        el.innerHTML = '<span class="sh-select__option-label"></span>' + svgIcon('sh-select__check', PATH_CHECK);
        el.firstChild.textContent = sourceOption.textContent.trim(); listbox.appendChild(el); sourceOption.hidden = true;
        state.options.push({ el: el, value: el.dataset.value, text: fold(el.textContent), label: el.textContent.trim(), selected: el.getAttribute('aria-selected') === 'true' });
      }
      var initial = String(field.value || '').split(',').filter(Boolean);
      for (var s = 0; s < state.options.length; s++) {
        state.options[s].selected = initial.indexOf(state.options[s].value) !== -1 ||
          (initial.length === 0 && state.options[s].selected);
      }
      if (!multiple) {
        var firstSelected = state.options.find(function (item) { return item.selected; });
        state.options.forEach(function (item) { item.selected = firstSelected ? item === firstSelected : false; });
        field.value = firstSelected ? firstSelected.value : '';
      } else {
        field.value = state.options.filter(function (item) { return item.selected; }).map(function (item) { return item.value; }).join(',');
      }
    },

    /* Compatibilidade 1.x: espelha opções legadas em role=option/role=group.
       O contrato 2.0 não define optgroup; refresh() só atende migração. */
    renderOptions: function (state) {
      var listbox = state.listbox;
      listbox.textContent = '';
      state.options = [];

      var i = 0;
      function addOption(nativeOption, container) {
        var el = document.createElement('div');
        el.className = 'sh-select__option';
        el.id = state.native.id + '-opt-' + (i++);
        el.setAttribute('role', 'option');
        el.setAttribute('aria-selected', nativeOption.selected ? 'true' : 'false');
        if (nativeOption.disabled) el.setAttribute('aria-disabled', 'true');
        el.dataset.value = nativeOption.value;
        el.innerHTML =
          '<span class="sh-select__option-label"></span>' +
          svgIcon('sh-select__check', PATH_CHECK);
        el.firstChild.textContent = nativeOption.textContent;
        container.appendChild(el);
        state.options.push({ el: el, native: nativeOption, text: fold(nativeOption.textContent) });
      }

      var children = state.native.children;
      for (var c = 0; c < children.length; c++) {
        var node = children[c];
        if (node.tagName === 'OPTGROUP') {
          var group = document.createElement('div');
          group.className = 'sh-select__group';
          group.setAttribute('role', 'group');
          group.setAttribute('aria-label', node.label);
          var gl = document.createElement('span');
          gl.className = 'sh-select__group-label';
          gl.setAttribute('aria-hidden', 'true');
          gl.textContent = node.label;
          group.appendChild(gl);
          for (var g = 0; g < node.children.length; g++) addOption(node.children[g], group);
          listbox.appendChild(group);
        } else if (node.tagName === 'OPTION') {
          addOption(node, listbox);
        }
      }
    },

    /* O hidden é a fonte do valor no contrato 2.0; o branch native atende só
       a compatibilidade de migração 1.x. */
    paint: function (state) {
      if (state.date) { date.paint(state); return; }
      if (state.custom) {
        var values = String(state.native.value || '').split(',').filter(Boolean);
        for (var sync = 0; sync < state.options.length; sync++) {
          state.options[sync].selected = values.indexOf(state.options[sync].value) !== -1;
        }
      }
      var chosen = [];
      for (var i = 0; i < state.options.length; i++) {
        var o = state.options[i];
        var selected = state.custom ? o.selected : o.native.selected;
        var value = state.custom ? o.value : o.native.value;
        var on = selected && value !== '';
        o.el.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (on) chosen.push(state.custom ? o.label : o.native.textContent);
      }

      var placeholder = state.host.getAttribute('data-sh-placeholder') || '';
      var text;
      if (chosen.length === 0) {
        var first = state.custom ? null : state.native.options[state.native.selectedIndex];
        text = placeholder || (first ? first.textContent : '') || 'Selecione';
        state.trigger.setAttribute('data-placeholder', 'true');
      } else if (chosen.length === 1) {
        text = chosen[0];
        state.trigger.removeAttribute('data-placeholder');
      } else {
        var tpl = state.host.getAttribute('data-sh-count-label') || '{n} selecionados';
        text = tpl.replace('{n}', String(chosen.length));
        state.trigger.removeAttribute('data-placeholder');
      }
      state.trigger.querySelector('.sh-select__value').textContent = text;
      select.paintState(state);
    },

    /* Erro, desligado, obrigatório e descrição: igual na lista e no dia. */
    paintState: function (state) {
      if (state.native.getAttribute('aria-invalid') === 'true' || state.host.getAttribute('data-state') === 'error') {
        state.trigger.setAttribute('aria-invalid', 'true');
      } else {
        state.trigger.removeAttribute('aria-invalid');
      }
      state.trigger.disabled = state.native.disabled;
      if (state.custom) {
        var describedBy = state.native.getAttribute('aria-describedby');
        if (describedBy) state.trigger.setAttribute('aria-describedby', describedBy);
        else state.trigger.removeAttribute('aria-describedby');
        if (state.native.required) state.trigger.setAttribute('aria-required', 'true');
        else state.trigger.removeAttribute('aria-required');
        select.validator(state);
      }
    },

    /* ------------------------------------------------------ abrir/fechar */

    open: function (state, startAt) {
      if (state.trigger.disabled) return;
      if (openSelect && openSelect !== state) select.close(openSelect, false);
      if (!emit(state.host, 'sh:select:open', {})) return;

      state.popover.hidden = false;
      state.trigger.setAttribute('aria-expanded', 'true');
      openSelect = state;
      if (state.host.hasAttribute('data-sh-hours')) hours.limit(state);
      if (state.date) { date.open(state); return; }
      select.place(state);

      if (state.searchable) {
        state.search.value = '';
        select.filter(state, '');
        state.search.focus();
      }
      var index = typeof startAt === 'number' ? startAt : select.selectedIndex(state);
      select.setActive(state, select.nearestEnabled(state, index, 1));
    },

    close: function (state, focusTrigger) {
      if (state.popover.hidden) return;
      emit(state.host, 'sh:select:close', {});
      state.popover.hidden = true;
      state.trigger.setAttribute('aria-expanded', 'false');
      state.trigger.removeAttribute('aria-activedescendant');
      if (state.search) state.search.removeAttribute('aria-activedescendant');
      select.setActive(state, -1);
      if (state.searchable) select.filter(state, '');
      if (openSelect === state) openSelect = null;
      if (focusTrigger !== false) state.trigger.focus();
    },

    /* Vira para cima quando não cabe embaixo — sem biblioteca de
       posicionamento e sem depender de anchor-position, que ainda não está
       em todos os motores. */
    place: function (state) {
      var rect = state.trigger.getBoundingClientRect();
      var height = state.popover.offsetHeight || 272;
      var below = window.innerHeight - rect.bottom;
      if (below < height + 8 && rect.top > below) {
        state.popover.setAttribute('data-placement', 'top');
      } else {
        state.popover.removeAttribute('data-placement');
      }
    },

    /* ------------------------------------------------------- navegação */

    visible: function (state) {
      var list = [];
      for (var i = 0; i < state.options.length; i++) {
        if (!state.options[i].el.hidden) list.push(i);
      }
      return list;
    },

    selectedIndex: function (state) {
      for (var i = 0; i < state.options.length; i++) {
        if (state.custom ? state.options[i].selected : state.options[i].native.selected) return i;
      }
      return 0;
    },

    /* A partir de `from`, o primeiro índice visível e habilitado no sentido
       `step`. Dá a volta na lista: é o que faz o typeahead reencontrar a
       primeira opção depois da última. */
    nearestEnabled: function (state, from, step) {
      var list = select.visible(state);
      if (!list.length) return -1;
      var dir = step > 0 ? 1 : -1;
      var pos = list.indexOf(from);
      if (pos === -1) pos = dir > 0 ? 0 : list.length - 1;
      for (var n = 0; n < list.length; n++) {
        var p = (pos + dir * n) % list.length;
        if (p < 0) p += list.length;
        var i = list[p];
        if (state.options[i].el.getAttribute('aria-disabled') !== 'true') return i;
      }
      return -1;
    },

    setActive: function (state, index) {
      var owner = state.searchable && !state.popover.hidden ? state.search : state.trigger;
      for (var i = 0; i < state.options.length; i++) {
        state.options[i].el.removeAttribute('data-active');
      }
      state.active = index;
      if (index < 0 || !state.options[index]) {
        owner.removeAttribute('aria-activedescendant');
        return;
      }
      var el = state.options[index].el;
      el.setAttribute('data-active', 'true');
      owner.setAttribute('aria-activedescendant', el.id);
      if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    },

    /* Varredura SEM dar a volta, dentro dos limites da lista. É o que separa
       "seguir para a próxima" de "voltar ao topo": em ↓ na última opção, a
       lista fica parada (APG), e é isso que o teste de teclado verifica. */
    scan: function (state, list, from, dir) {
      for (var p = from; p >= 0 && p < list.length; p += dir) {
        if (state.options[list[p]].el.getAttribute('aria-disabled') !== 'true') return p;
      }
      return -1;
    },

    move: function (state, step) {
      var list = select.visible(state);
      if (!list.length) return;
      var dir = step > 0 ? 1 : -1;
      var span = Math.abs(step);
      var pos = list.indexOf(state.active);

      if (pos === -1) {
        var entry = select.scan(state, list, dir > 0 ? 0 : list.length - 1, dir);
        if (entry !== -1) select.setActive(state, list[entry]);
        return;
      }

      var cur = pos, moved = 0;
      for (var p = pos + dir; p >= 0 && p < list.length; p += dir) {
        if (state.options[list[p]].el.getAttribute('aria-disabled') === 'true') continue;
        cur = p;
        if (++moved === span) break;
      }
      if (cur !== pos) select.setActive(state, list[cur]);
    },

    edge: function (state, which) {
      var list = select.visible(state);
      if (!list.length) return;
      var p = which === 'end'
        ? select.scan(state, list, list.length - 1, -1)
        : select.scan(state, list, 0, 1);
      if (p !== -1) select.setActive(state, list[p]);
    },

    /* --------------------------------------------------------- escolha */

    commit: function (state, index, keepOpen) {
      var option = state.options[index];
      if (!option || option.el.getAttribute('aria-disabled') === 'true') return;

      var previous = state.native.value;
      var nextValue = state.custom ? option.value : option.native.value;
      if (!emit(state.host, 'sh:select:change', {
        value: nextValue, label: state.custom ? option.label : option.native.textContent,
        previous: previous, multiple: state.multiple
      })) return;

      if (state.multiple) {
        if (state.custom) option.selected = !option.selected;
        else option.native.selected = !option.native.selected;
      } else {
        if (state.custom) {
          state.options.forEach(function (item) { item.selected = false; });
          option.selected = true; state.native.value = option.value;
        }
        else writeValue(state.native, option.native.value);
      }
      /* paint() lê o hidden: ele é gravado antes. */
      if (state.custom && state.multiple) {
        state.native.value = state.options.filter(function (item) { return item.selected; }).map(function (item) { return item.value; }).join(',');
      }
      select.paint(state);
      fireNative(state.native);

      if (!state.multiple && keepOpen !== true) select.close(state, true);
    },

    /* ---------------------------------------------------------- filtro */

    filter: function (state, term) {
      var folded = fold(term);
      if (state.host.hasAttribute('data-sh-hours')) folded = folded.replace(':', 'h').replace(/^0(?=\d)/, '').replace(/h0+$/, 'h');
      var shown = 0;
      for (var i = 0; i < state.options.length; i++) {
        var hit = !folded || state.options[i].text.indexOf(folded) !== -1;
        state.options[i].el.hidden = !hit;
        if (hit) shown++;
      }
      /* Os grupos somem junto com o último filho visível. */
      var groups = state.listbox.querySelectorAll('.sh-select__group');
      for (var g = 0; g < groups.length; g++) {
        groups[g].hidden = !groups[g].querySelector('.sh-select__option:not([hidden])');
      }
      state.empty.hidden = shown > 0;
      /* Enter e Tab confirmam a ativa: ela nunca pode estar fora do filtro. */
      var current = state.options[state.active];
      if (!state.popover.hidden && (!current || current.el.hidden)) {
        select.setActive(state, select.nearestEnabled(state, -1, 1));
      }
    },

    /* ------------------------------------------------------- typeahead */

    typeahead: function (state, char) {
      var now = Date.now();
      if (now - state.bufferAt > 600) state.buffer = '';
      state.bufferAt = now;
      state.buffer += fold(char);

      var list = select.visible(state);
      var start = list.indexOf(state.active);
      for (var n = 1; n <= list.length; n++) {
        var i = list[(start + n + list.length) % list.length];
        var o = state.options[i];
        if (o.el.getAttribute('aria-disabled') === 'true') continue;
        if (o.text.indexOf(state.buffer) === 0) {
          if (state.popover.hidden) select.open(state, i);
          else select.setActive(state, i);
          return;
        }
      }
    },

    /* --------------------------------------------------------- eventos */

    stateOf: function (node) {
      var host = closest(node, '.sh-select');
      return host && host._shSelect ? host._shSelect : null;
    },

    onClick: function (event) {
      var label = closest(event.target, '[data-sh-select-label]');
      if (label) {
        var owner = document.getElementById(label.getAttribute('data-sh-select-label'));
        var st = owner && select.stateOf(owner);
        if (st) { event.preventDefault(); st.trigger.focus(); return; }
      }

      var trigger = closest(event.target, '.sh-select__trigger');
      if (trigger) {
        var s1 = select.stateOf(trigger);
        if (!s1) return;
        if (s1.popover.hidden) select.open(s1);
        else select.close(s1, true);
        return;
      }

      var option = closest(event.target, '.sh-select__option');
      if (option) {
        var s2 = select.stateOf(option);
        if (!s2) return;
        var index = s2.options.findIndex(function (o) { return o.el === option; });
        select.setActive(s2, index);
        select.commit(s2, index);
        /* O clique leva o foco para a lista, onde o teclado não é ouvido. */
        if (s2.multiple && !s2.popover.hidden) (s2.search || s2.trigger).focus();
      }
    },

    onKeydown: function (event) {
      var node = event.target;
      var state = select.stateOf(node);
      if (!state) return;
      /* Depois do aviso de obrigatório, qualquer tecla leva ao botão e abre. */
      if (node === state.proxy) {
        if (event.key !== 'Tab' && event.key !== 'Shift') {
          event.preventDefault();
          state.trigger.focus();
          select.open(state);
        }
        return;
      }
      if (state.date && node !== state.trigger) { date.onKeydown(event, state); return; }
      var onTrigger = node === state.trigger;
      var onSearch = state.search && node === state.search;
      if (!onTrigger && !onSearch) return;

      var key = event.key;
      var open = !state.popover.hidden;

      if (key === 'Escape') {
        if (open) { event.preventDefault(); select.close(state, true); }
        return;
      }
      if (key === 'Tab') {
        if (open) {
          if (state.active >= 0 && !state.multiple) select.commit(state, state.active, true);
          select.close(state, false);
        }
        return;
      }

      if (!open) {
        if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ' ||
            key === 'Spacebar') {
          event.preventDefault();
          select.open(state);
          return;
        }
        if (key === 'Home' || key === 'End') {
          event.preventDefault();
          select.open(state);
          select.edge(state, key === 'End' ? 'end' : 'start');
          return;
        }
        if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          event.preventDefault();
          select.typeahead(state, key);
        }
        return;
      }

      switch (key) {
        case 'ArrowDown':
          event.preventDefault();
          if (event.altKey) { select.close(state, true); break; }
          select.move(state, 1);
          break;
        case 'ArrowUp':
          event.preventDefault();
          if (event.altKey) {
            if (state.active >= 0 && !state.multiple) select.commit(state, state.active, true);
            select.close(state, true);
            break;
          }
          select.move(state, -1);
          break;
        case 'PageDown': event.preventDefault(); select.move(state, 10); break;
        case 'PageUp':   event.preventDefault(); select.move(state, -10); break;
        case 'Home':     event.preventDefault(); select.edge(state, 'start'); break;
        case 'End':      event.preventDefault(); select.edge(state, 'end'); break;
        case 'Enter':
          event.preventDefault();
          if (state.active >= 0) select.commit(state, state.active);
          break;
        case ' ':
        case 'Spacebar':
          /* Com filtro aberto, Espaço é texto. Sem filtro, é confirmação. */
          if (onSearch) return;
          event.preventDefault();
          if (state.active >= 0) select.commit(state, state.active);
          break;
        default:
          if (!onSearch && key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
            event.preventDefault();
            select.typeahead(state, key);
          }
      }
    },

    onInput: function (event) {
      var node = event.target;
      if (!node.classList || !node.classList.contains('sh-select__search')) return;
      var state = select.stateOf(node);
      if (state) select.filter(state, node.value);
    },

    /* O hidden pode ser mudado por fora (reset de formulário ou script).
       Quando isso acontece o desenho segue o valor canônico do hidden. */
    onNativeChange: function (event) {
      var node = event.target;
      if (node.tagName !== 'SELECT' && !(node.matches && node.matches('input[type="hidden"]'))) return;
      var state = select.stateOf(node);
      if (state && node === state.native) select.paint(state);
    },

    onReset: function (event) {
      var form = event.target;
      /* Depois do tique: outro ouvinte ainda pode cancelar o reset. */
      setTimeout(function () {
        if (event.defaultPrevented) return;
        var hosts = document.querySelectorAll(select.HOST + ',' + date.HOST);
        for (var i = 0; i < hosts.length; i++) {
          var state = hosts[i]._shSelect;
          if (state && state.custom && state.native.form === form) {
            state.native.value = state.initial;
            select.paint(state);
          }
        }
      });
    },

    onDocPointer: function (event) {
      if (!openSelect) return;
      if (openSelect.host.contains(event.target)) return;
      select.close(openSelect, false);
    }
  };

  /* ======================================================================
     sh-date: o dia, e a hora que anda com ele
     ====================================================================== */

  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var PATH_ANTES = 'm15 6-6 6 6 6';
  var PATH_DEPOIS = 'm9 6 6 6-6 6';

  function doisDigitos(n) { return (n < 10 ? '0' : '') + n; }
  function paraIso(d) { return d.getFullYear() + '-' + doisDigitos(d.getMonth() + 1) + '-' + doisDigitos(d.getDate()); }
  function deIso(iso) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!p) return null;
    var d = new Date(+p[1], +p[2] - 1, +p[3]);
    return paraIso(d) === iso ? d : null;
  }
  function somaDias(iso, n) { var d = deIso(iso); d.setDate(d.getDate() + n); return paraIso(d); }
  function valorDe(ref) { var c = document.getElementById(ref.slice(1)); return c ? c.value : ''; }

  var date = {
    HOST: '.sh-date[data-sh-date]',

    /* "hoje", "amanha", ISO ou "#id" de outro dia. Vazio: sem limite. */
    limit: function (host, attr) {
      var v = host.getAttribute(attr) || '';
      if (v === 'hoje') return attr !== 'data-sh-min' || hours.left(host) ? paraIso(new Date()) : somaDias(paraIso(new Date()), 1);
      if (v === 'amanha') return somaDias(paraIso(new Date()), 1);
      if (v.charAt(0) === '#') v = valorDe(v);
      return deIso(v) ? v : '';
    },

    allowed: function (state, iso) {
      var min = date.limit(state.host, 'data-sh-min'), max = date.limit(state.host, 'data-sh-max');
      return !(min && iso < min) && !(max && iso > max);
    },

    build: function (host, field, trigger, popover) {
      var id = trigger.id.replace(/-trigger$/, '');
      popover.id = id + '-mes';
      popover.setAttribute('role', 'dialog');
      popover.setAttribute('aria-label', 'Escolher o dia');
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', popover.id);
      host.appendChild(trigger); host.appendChild(popover);
      var state = { host: host, native: field, trigger: trigger, popover: popover, options: [], active: -1,
        buffer: '', bufferAt: 0, custom: true, date: true, initial: field.value };
      host._shSelect = state; date.paint(state); host.setAttribute('data-sh-enhanced', '');
      host.addEventListener('focusout', function (event) {
        if (!popover.hidden && event.relatedTarget && !host.contains(event.relatedTarget)) select.close(state, false);
      });
      if (typeof MutationObserver !== 'undefined') {
        new MutationObserver(function () { date.paint(state); }).observe(field, {
          attributeFilter: ['value', 'disabled', 'required', 'aria-invalid', 'aria-describedby']
        });
      }
    },

    /* Perto de hoje: "Terça, 12 de janeiro". Longe, onde o ano faz falta:
       "12 de janeiro de 2029". Assim cabe no campo estreito. */
    text: function (iso) {
      var d = deIso(iso), agora = new Date();
      if (!d) return '';
      var meses = (d.getFullYear() - agora.getFullYear()) * 12 + d.getMonth() - agora.getMonth();
      var dia = d.getDate() + ' de ' + MESES[d.getMonth()], nome = DIAS[d.getDay()];
      if (Math.abs(meses) > 9) return dia + ' de ' + d.getFullYear();
      return nome.charAt(0).toUpperCase() + nome.slice(1) + ', ' + dia;
    },

    paint: function (state) {
      var texto = date.text(state.native.value);
      if (texto) state.trigger.removeAttribute('data-placeholder');
      else state.trigger.setAttribute('data-placeholder', 'true');
      state.trigger.querySelector('.sh-select__value').textContent =
        texto || state.host.getAttribute('data-sh-placeholder') || 'Escolha o dia';
      select.paintState(state);
    },

    open: function (state) {
      var min = date.limit(state.host, 'data-sh-min'), max = date.limit(state.host, 'data-sh-max');
      var alvo = deIso(state.native.value) ? state.native.value : paraIso(new Date());
      if (min && alvo < min) alvo = min;
      if (max && alvo > max) alvo = max;
      date.render(state, alvo, true);
      select.place(state);
    },

    /* Desenha o mês de `iso` e deixa esse dia como o ponto do teclado. */
    render: function (state, iso, focar) {
      var alvo = deIso(iso), ano = alvo.getFullYear(), mes = alvo.getMonth();
      var hoje = paraIso(new Date()), pop = state.popover;
      state.cursor = iso;
      if (!pop.firstChild) {
        pop.innerHTML = '<div class="sh-date__head">' +
          '<button type="button" class="sh-date__move" data-sh-move="-1" aria-label="Mês anterior">' + svgIcon('', PATH_ANTES) + '</button>' +
          '<p class="sh-date__title" aria-live="polite"></p>' +
          '<button type="button" class="sh-date__move" data-sh-move="1" aria-label="Próximo mês">' + svgIcon('', PATH_DEPOIS) + '</button></div>' +
          '<table class="sh-date__grid" role="grid"><thead><tr>' + DIAS.map(function (d) {
            return '<th scope="col" abbr="' + d + '">' + d.slice(0, 3) + '</th>';
          }).join('') + '</tr></thead><tbody></tbody></table>';
        pop.querySelector('.sh-date__title').id = pop.id + '-titulo';
        pop.querySelector('.sh-date__grid').setAttribute('aria-labelledby', pop.id + '-titulo');
      }
      var titulo = MESES[mes].charAt(0).toUpperCase() + MESES[mes].slice(1) + ' de ' + ano;
      var h = pop.querySelector('.sh-date__title');
      if (h.textContent !== titulo) h.textContent = titulo;
      [-1, 1].forEach(function (passo) {
        var beira = passo < 0 ? paraIso(new Date(ano, mes, 0)) : paraIso(new Date(ano, mes + 1, 1));
        var limite = date.limit(state.host, passo < 0 ? 'data-sh-min' : 'data-sh-max');
        var fora = limite && (passo < 0 ? beira < limite : beira > limite);
        pop.querySelector('[data-sh-move="' + passo + '"]').setAttribute('aria-disabled', fora ? 'true' : 'false');
      });
      var linhas = '', dia = 1 - new Date(ano, mes, 1).getDay(), fim = new Date(ano, mes + 1, 0).getDate();
      while (dia <= fim) {
        linhas += '<tr>';
        for (var c = 0; c < 7; c++, dia++) {
          if (dia < 1 || dia > fim) { linhas += '<td></td>'; continue; }
          var este = ano + '-' + doisDigitos(mes + 1) + '-' + doisDigitos(dia);
          linhas += '<td role="gridcell" aria-selected="' + (este === state.native.value) + '"><button type="button" class="sh-date__day" data-sh-value="' + este + '"' +
            ' tabindex="' + (este === iso ? 0 : -1) + '" aria-label="' + DIAS[c] + ', ' + dia + ' de ' + MESES[mes] + '"' +
            (este === hoje ? ' aria-current="date"' : '') + (date.allowed(state, este) ? '' : ' aria-disabled="true"') + '>' + dia + '</button></td>';
        }
        linhas += '</tr>';
      }
      pop.querySelector('tbody').innerHTML = linhas;
      if (focar) pop.querySelector('[data-sh-value="' + iso + '"]').focus({ preventScroll: true });
    },

    /* Muda de mês sem perder o dia: 31 de janeiro vira 28 de fevereiro. */
    move: function (state, passo, focar) {
      var d = deIso(state.cursor), dia = d.getDate();
      d.setDate(1); d.setMonth(d.getMonth() + passo);
      d.setDate(Math.min(dia, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
      date.go(state, paraIso(d), focar);
    },

    /* O teclado para no limite, em vez de passear por dias que não valem. */
    go: function (state, iso, focar) {
      var min = date.limit(state.host, 'data-sh-min'), max = date.limit(state.host, 'data-sh-max');
      if (min && iso < min) iso = min;
      if (max && iso > max) iso = max;
      date.render(state, iso, focar);
    },

    choose: function (state, iso) {
      if (!date.allowed(state, iso)) return;
      if (!emit(state.host, 'sh:select:change', { value: iso, label: date.text(iso), previous: state.native.value, multiple: false })) return;
      state.native.value = iso;
      date.paint(state);
      fireNative(state.native);
      select.close(state, true);
    },

    onClick: function (event) {
      var state = select.stateOf(event.target);
      if (!state || !state.date) return;
      var seta = closest(event.target, '.sh-date__move'), dia = closest(event.target, '.sh-date__day');
      if (seta && seta.getAttribute('aria-disabled') !== 'true') date.move(state, +seta.getAttribute('data-sh-move'), false);
      if (dia) date.choose(state, dia.getAttribute('data-sh-value'));
    },

    onKeydown: function (event, state) {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); select.close(state, true); return; }
      if (!closest(event.target, '.sh-date__day')) return;
      var semana = deIso(state.cursor).getDay();
      var passo = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -semana, End: 6 - semana }[event.key];
      if (passo !== undefined) date.go(state, somaDias(state.cursor, passo), true);
      else if (event.key === 'PageUp' || event.key === 'PageDown') date.move(state, (event.key === 'PageUp' ? -1 : 1) * (event.shiftKey ? 12 : 1), true);
      else return;
      event.preventDefault();
    }
  };

  var hours = {
    /* Escreve as opções; daí em diante é uma Seleção como as outras. */
    fill: function (host) {
      if (host.querySelector('[data-sh-option]')) return;
      var faixa = (host.getAttribute('data-sh-hours') || '').match(/\d{1,2}:\d{2}/g) || ['00:00', '23:30'];
      var min = function (h) { return +h.split(':')[0] * 60 + +h.split(':')[1]; };
      var passo = Math.max(5, parseInt(host.getAttribute('data-sh-step'), 10) || 30);
      for (var m = min(faixa[0]); m <= min(faixa[1] || '23:59'); m += passo) {
        var el = document.createElement('div'), h = Math.floor(m / 60), r = m % 60;
        el.setAttribute('data-sh-option', '');
        el.setAttribute('data-sh-value', doisDigitos(h) + ':' + doisDigitos(r));
        el.textContent = h + 'h' + (r ? doisDigitos(r) : '');
        host.appendChild(el);
      }
    },

    now: function () { var d = new Date(); return doisDigitos(d.getHours()) + ':' + doisDigitos(d.getMinutes()); },

    /* Quem começa precisa deixar hora para terminar: a última do par não serve de começo. */
    ceiling: function (host) {
      var campo = host.querySelector('input[type="hidden"]');
      var par = campo && campo.id && document.querySelector('[data-sh-hours][data-sh-min="#' + CSS.escape(campo.id) + '"]');
      var opcoes = par && par._shSelect && !par._shSelect.native.disabled && !par.closest('[hidden]') ? par._shSelect.options : [];
      return opcoes.length ? opcoes[opcoes.length - 1].value : '';
    },

    limit: function (state) {
      var host = state.host, de = host.getAttribute('data-sh-min') || '', dia = host.getAttribute('data-sh-day') || '';
      var piso = de.charAt(0) === '#' ? valorDe(de) : de, teto = hours.ceiling(host);
      if (dia && valorDe(dia) === paraIso(new Date()) && hours.now() > piso) piso = hours.now();
      state.options.forEach(function (o) {
        if ((piso && o.value <= piso) || (teto && o.value >= teto)) o.el.setAttribute('aria-disabled', 'true');
        else o.el.removeAttribute('aria-disabled');
      });
    },

    /* Ainda dá para escolher hoje? Só se cada hora ligada a este dia tiver uma que não passou. */
    left: function (host) {
      var campo = host.querySelector('input[type="hidden"]');
      if (!campo || !campo.id) return true;
      return Array.prototype.every.call(document.querySelectorAll('[data-sh-hours][data-sh-day="#' + CSS.escape(campo.id) + '"]'), function (h) {
        var teto = hours.ceiling(h);
        return !h._shSelect || h._shSelect.native.disabled || !!h.closest('[hidden]') || h._shSelect.options.some(function (o) { return o.value > hours.now() && !(teto && o.value >= teto); });
      });
    }
  };

  /* Mudou o dia ou a hora de começo: quem depende dela se ajusta. Uma escolha
     que deixou de ser possível é limpa, para não seguir junto no envio. */
  function onLinkedChange(event) {
    var id = event.target.id;
    if (!id || !event.target.matches || !event.target.matches('input[type="hidden"]')) return;
    var ligados = document.querySelectorAll('[data-sh-min="#' + CSS.escape(id) + '"], [data-sh-max="#' + CSS.escape(id) + '"], [data-sh-day="#' + CSS.escape(id) + '"]');
    for (var i = 0; i < ligados.length; i++) {
      var state = ligados[i]._shSelect;
      if (!state) continue;
      var serve = true;
      if (state.date) serve = date.allowed(state, state.native.value);
      else {
        hours.limit(state);
        serve = !state.options.some(function (o) { return o.selected && o.el.getAttribute('aria-disabled') === 'true'; });
      }
      if (state.native.value && !serve) { state.native.value = ''; select.paint(state); fireNative(state.native); }
    }
  }

  /* Data digitada: as barras entram sozinhas, e apagar continua funcionando. */
  function onDateTyped(event) {
    var campo = event.target;
    if (!campo.matches || !campo.matches('input[data-sh-format="data"]') || campo.selectionStart !== campo.value.length) return;
    if (event.inputType && event.inputType.indexOf('delete') === 0) return;
    var n = campo.value.replace(/\D/g, '').slice(0, 8);
    var certo = n.slice(0, 2) + (n.length >= 2 ? '/' : '') + n.slice(2, 4) + (n.length >= 4 ? '/' : '') + n.slice(4);
    if (campo.value !== certo) { writeValue(campo, certo); campo.dispatchEvent(new Event('input', { bubbles: true })); }
  }

  /* ======================================================================
     data-sh-form: o formulário que se confere
     ====================================================================== */

  /* Pattern que o navegador não entende é ignorado, como ele mesmo faz. */
  function casa(padrao, valor) {
    try { return new RegExp('^(?:' + padrao + ')$', 'u').test(valor); }
    catch (e) {
      try { return new RegExp('^(?:' + padrao + ')$').test(valor); } catch (e2) { return true; }
    }
  }
  function pecaDe(c) { var host = closest(c, select.HOST + ',' + date.HOST); return (host && host._shSelect) || null; }
  function limpo(texto) { return texto.trim().replace(/\s+/g, ' '); }
  function junta(nomes) { return nomes.length < 2 ? nomes.join('') : nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1]; }
  /* "19:30" vira "19h30", e "2027-01-12" vira "Terça, 12 de janeiro". O resto volta igual. */
  function lido(valor) {
    var h = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(valor);
    return h ? +h[1] + 'h' + (h[2] === '00' ? '' : h[2]) : date.text(valor) || valor;
  }

  var form = {
    HOST: 'form[data-sh-form]',

    /* Um item por nome: rádios e caixas de mesmo nome contam como um campo. */
    fields: function (f) {
      var porNome = {}, lista = [];
      Array.prototype.forEach.call(f.elements, function (c) {
        /* Só conta o que está escondido DENTRO do formulário: com ele inteiro escondido, na confirmação, os valores continuam lá. */
        var fora = c.closest('[hidden]');
        if (!c.name || c.disabled || c.type === 'submit' || c.type === 'button' || (fora && fora !== f && f.contains(fora))) return;
        if (!porNome[c.name]) { porNome[c.name] = { name: c.name, controls: [] }; lista.push(porNome[c.name]); }
        porNome[c.name].controls.push(c);
      });
      return lista;
    },

    values: function (f) {
      var v = {};
      form.fields(f).forEach(function (campo) {
        var c = campo.controls[0];
        if (c.type === 'radio') v[campo.name] = (campo.controls.find(function (x) { return x.checked; }) || {}).value || '';
        else if (c.type === 'checkbox') v[campo.name] = campo.controls.filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
        /* O arquivo recusado continua à vista na lista, mas não é valor. */
        else if (c.type === 'file') v[campo.name] = Array.prototype.filter.call(c.files, function (a) { return (c._shBad || []).indexOf(a) < 0; });
        else v[campo.name] = c.type === 'password' ? c.value : c.value.trim();
      });
      return v;
    },

    /* O mesmo, do jeito que a pessoa leu: o nome da opção, "Terça, 12 de janeiro", "19h30". */
    texts: function (f) {
      var v = form.values(f), t = {};
      form.fields(f).forEach(function (campo) {
        var c = campo.controls[0], state = pecaDe(c), valor = v[campo.name];
        if (c.type === 'password') return;
        if (state && state.date) t[campo.name] = date.text(valor);
        else if (state) {
          var escolhidos = state.multiple ? valor.split(',') : [valor];
          t[campo.name] = junta(state.options.filter(function (o) { return valor && escolhidos.indexOf(o.value) >= 0; }).map(function (o) { return limpo(o.el.textContent); }));
        }
        else if (c.type === 'radio' || c.type === 'checkbox') t[campo.name] = junta(campo.controls.filter(function (x) { return x.checked; }).map(function (x) { return x.labels && x.labels[0] ? limpo(x.labels[0].textContent) : x.value; }));
        else if (c.type === 'file') t[campo.name] = junta(valor.map(function (a) { return a.name; }));
        /* O que a pessoa digitou volta como ela digitou. */
        else t[campo.name] = valor;
      });
      return t;
    },

    box: function (campo) {
      var c = campo.controls[0], grupo = c.type === 'radio' || campo.controls.length > 1;
      var conjunto = closest(c, '.sh-fieldset'), campoDele = closest(c, '.sh-field');
      if (grupo && conjunto) return conjunto;
      if (campoDele) return campoDele;
      /* Caixa sozinha num grupo com outros campos: a frase fica junto dela, não no erro do vizinho. */
      if (conjunto && conjunto.querySelector('.sh-field, [name]:not([name="' + CSS.escape(campo.name) + '"])')) return closest(c, 'label') || c.parentElement;
      return conjunto || c.parentElement;
    },

    phrase: function (campo, attr, padrao) {
      var dono = campo.controls.concat(form.box(campo)).find(function (e) { return e.hasAttribute(attr); });
      return dono ? dono.getAttribute(attr) : padrao;
    },

    check: function (f, campo, v) {
      var c = campo.controls[0], valor = v[campo.name], caixa = form.box(campo);
      var vazio = c.type === 'checkbox' || c.type === 'file' ? !valor.length : !valor;
      var obrigatorio = campo.controls.some(function (x) { return x.required; }) || (c.type === 'checkbox' && caixa.hasAttribute('data-sh-one'));
      if (c.type === 'file' && c.getAttribute('aria-invalid') === 'true') return form.message(campo).textContent.trim() || 'Troque o arquivo.';
      if (vazio) {
        if (!obrigatorio) return '';
        var rotulo = caixa.querySelector('.sh-field__label, .sh-fieldset__legend');
        return form.phrase(campo, 'data-sh-error', (c.type === 'radio' || c.type === 'checkbox' ? 'Falta responder: ' : 'Falta preencher: ') + (rotulo ? rotulo.textContent.trim().replace(/\s+/g, ' ') : campo.name));
      }
      /* A página ficou aberta: o que valia quando foi escolhido pode ter passado. */
      var peca = pecaDe(c);
      if (peca && peca.date && !date.allowed(peca, valor)) return form.phrase(campo, 'data-sh-error-format', 'Esse dia já não vale. Escolha outro.');
      if (peca && peca.host.hasAttribute('data-sh-hours')) {
        hours.limit(peca);
        if (peca.options.some(function (o) { return o.value === valor && o.el.getAttribute('aria-disabled') === 'true'; })) return form.phrase(campo, 'data-sh-error-format', 'Esse horário já não vale. Escolha outro.');
      }
      var ruim = '';
      if (c.type === 'email' && !/^\S+@\S+\.\S+$/.test(valor)) ruim = 'Escreva o e-mail completo, como nome@exemplo.org.';
      else if (c.type === 'tel' && !/^\d{10,11}$/.test(valor.replace(/^\+55/, '').replace(/\D/g, ''))) ruim = 'Escreva o telefone com DDD, com 10 ou 11 números.';
      else if (c.getAttribute('data-sh-format') === 'data' && !api.date(valor)) ruim = 'Escreva a data com dia, mês e ano, como 05/03/1990.';
      else if (c.minLength > 0 && valor.length < c.minLength) ruim = 'Escreva pelo menos ' + c.minLength + ' letras.';
      else if (c.pattern && !casa(c.pattern, valor)) ruim = 'Confira este campo.';
      if (ruim) return form.phrase(campo, 'data-sh-error-format', ruim);
      var regra = f._shRules && f._shRules[campo.name];
      return (regra && regra(v)) || '';
    },

    /* A frase mora no .sh-field__error da peça. Se faltar, nasce ligada ao campo. */
    message: function (campo) {
      var caixa = form.box(campo), rotulo = caixa.localName === 'label', irmao = caixa.nextElementSibling;
      var p = rotulo ? (irmao && irmao.matches('.sh-field__error') ? irmao : null) :
        Array.prototype.find.call(caixa.querySelectorAll('.sh-field__error, .sh-fieldset__error'), function (e) { return !caixa.matches('.sh-fieldset') || !closest(e, '.sh-field'); });
      if (!p) {
        p = document.createElement('p'); p.className = 'sh-field__error'; p.setAttribute('aria-live', 'polite');
        if (rotulo) caixa.after(p); else caixa.appendChild(p);
      }
      ensureId(p, 'sh-erro');
      campo.controls.forEach(function (c) {
        var d = (c.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
        if (d.indexOf(p.id) < 0) c.setAttribute('aria-describedby', d.concat(p.id).join(' '));
      });
      return p;
    },

    show: function (campo, erro) {
      var caixa = form.box(campo);
      if (campo.controls[0].type !== 'file') {
        form.message(campo).textContent = erro;
        campo.controls.forEach(function (c) { if (erro) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid'); });
      } else if (erro) form.message(campo).textContent = erro;
      if (erro) caixa.setAttribute('data-state', 'error'); else caixa.removeAttribute('data-state');
    },

    summary: function (f, erros) {
      var r = f._shSummary;
      if (!erros.length) { if (r) r.hidden = true; return null; }
      if (!r || !f.contains(r)) {
        r = f._shSummary = document.createElement('div');
        r.className = 'sh-alert sh-alert--danger'; r.tabIndex = -1;
        r.innerHTML = '<i data-sh-icon="erro" class="sh-alert__icon"></i><div class="sh-alert__content"><p class="sh-alert__title"></p><ul class="sh-alert__text"></ul></div>';
        f.insertBefore(r, f.firstChild);
      }
      r.querySelector('.sh-alert__title').textContent = f.getAttribute('data-sh-summary');
      var ul = r.querySelector('ul');
      ul.textContent = '';
      erros.forEach(function (e) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = '#' + ensureId(e.campo.controls[0], 'sh-campo'); a.textContent = e.erro; li.appendChild(a); ul.appendChild(li);
      });
      r.hidden = false;
      return r;
    },

    errors: function (f) {
      var v = form.values(f);
      return form.fields(f).map(function (campo) { return { campo: campo, erro: form.check(f, campo, v) }; });
    },

    /* No capture, antes da página e do envio: errado, ninguém mais recebe. */
    onSubmit: function (event) {
      var f = event.target;
      if (!f.matches || !f.matches(form.HOST)) return;
      /* O botão com formnovalidate, como o Cancelar de uma janela, não confere. */
      if (event.submitter && event.submitter.formNoValidate) return;
      var todos;
      /* Se a regra da tela quebrar, o formulário para em vez de sair sem conferir. */
      try { todos = form.errors(f); } catch (falha) { event.preventDefault(); event.stopImmediatePropagation(); throw falha; }
      var erros = todos.filter(function (e) { return e.erro; });
      todos.forEach(function (e) { form.show(e.campo, e.erro); });
      /* Sem data-sh-summary o formulário é curto: em vez do resumo, o foco vai ao primeiro erro. */
      var resumo = f.hasAttribute('data-sh-summary') ? form.summary(f, erros) : null;
      if (!erros.length) return;
      event.preventDefault(); event.stopImmediatePropagation();
      emit(f, 'sh:form:invalid', { errors: erros.map(function (e) { return { name: e.campo.name, message: e.erro }; }) });
      if (!resumo) { focusField(erros[0].campo.controls[0]); return; }
      resumo.focus({ preventScroll: true });
      resumo.scrollIntoView({ block: 'center' });
    },

    /* Só tira: enquanto a pessoa digita, erro novo não aparece. */
    onChange: function (event) {
      var f = event.target.form;
      if (!f || !f.matches(form.HOST)) return;
      form.when(f);
      var r = f._shSummary, aberto = r && !r.hidden;
      var caixas = f.querySelectorAll('[data-state="error"]');
      if (!aberto && !caixas.length) return;
      var restam = [];
      form.errors(f).forEach(function (e) {
        if (form.box(e.campo).getAttribute('data-state') !== 'error') return;
        if (!e.erro) form.show(e.campo, '');
        else { restam.push(e); if (form.message(e.campo).textContent !== e.erro) form.show(e.campo, e.erro); }
      });
      if (aberto) form.summary(f, restam);
    },

    when: function (f) {
      var blocos = f.querySelectorAll('[data-sh-when]');
      for (var i = 0; i < blocos.length; i++) {
        var p = blocos[i].getAttribute('data-sh-when').split('='), aceita = (p[1] || '').split('|');
        var marcados = Array.prototype.filter.call(f.elements, function (c) {
          return c.name === p[0] && !c.disabled && ((c.type !== 'radio' && c.type !== 'checkbox') || c.checked) && !(c.closest('[hidden]') && !blocos[i].contains(c));
        }).reduce(function (lista, c) {
          var peca = pecaDe(c);
          return lista.concat(peca && peca.multiple ? c.value.split(',') : c.value);
        }, []);
        blocos[i].hidden = !marcados.some(function (v) { return aceita.indexOf(v) >= 0; });
        /* Escondido não segue no envio. O que a pessoa tinha escrito fica guardado. */
        Array.prototype.forEach.call(blocos[i].querySelectorAll('input, textarea, button'), function (c) {
          if (blocos[i].hidden && !c.disabled) { c.disabled = true; c.setAttribute('data-sh-off', ''); }
          else if (!blocos[i].hidden && c.hasAttribute('data-sh-off')) { c.disabled = false; c.removeAttribute('data-sh-off'); }
        });
      }
    },

    onReset: function (event) {
      var f = event.target;
      if (!f.matches || !f.matches(form.HOST)) return;
      setTimeout(function () {
        if (event.defaultPrevented) return;
        form.summary(f, []);
        form.fields(f).forEach(function (campo) { if (form.box(campo).getAttribute('data-state') === 'error') form.show(campo, ''); });
        form.when(f);
      });
    },

    build: function (f) { f.noValidate = true; form.when(f); }
  };

  /* O alvo pode ser o campo escondido, a moldura ou o grupo, que não recebem
     foco: leva ao controle que a pessoa usa. */
  function focusField(alvo) {
    var state = select.stateOf(alvo);
    var foco = state ? state.trigger : alvo.matches('input, textarea, select, button, a[href], [tabindex]') ? alvo :
      alvo.querySelector('.sh-select__trigger, input:not([type="hidden"]), textarea, button');
    if (!foco) return false;
    foco.focus();
    foco.scrollIntoView({ block: 'center' });
    return true;
  }

  function onSummaryLink(event) {
    var link = closest(event.target, '.sh-alert a[href^="#"]');
    var alvo = link && document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)));
    if (alvo && focusField(alvo)) event.preventDefault();
  }

  /* Fechou a janela, com ou sem envio: a próxima vez abre limpa. */
  function onDialogClose(event) {
    var f = event.target.querySelector && event.target.querySelector(form.HOST);
    if (f && f.getAttribute('method') === 'dialog') f.reset();
  }

  /* ======================================================================
     sh-quantity
     ====================================================================== */

  var quantity = {
    HOST: '[data-sh-quantity], .sh-quantity',

    field: function (host) { return host.querySelector('.sh-quantity__value'); },

    read: function (input) {
      var n = parseFloat(input.value);
      return isNaN(n) ? (parseFloat(input.min) || 0) : n;
    },

    sync: function (host) {
      var input = quantity.field(host);
      if (!input) return;
      var min = input.min === '' ? -Infinity : parseFloat(input.min);
      var max = input.max === '' ? Infinity : parseFloat(input.max);
      var value = quantity.read(input);

      var minus = host.querySelector('.sh-quantity__minus');
      var plus  = host.querySelector('.sh-quantity__plus');
      if (minus) minus.disabled = input.disabled || value <= min;
      if (plus)  plus.disabled  = input.disabled || value >= max;

      host.setAttribute('data-state',
        value > (isFinite(min) ? min : 0) ? 'active' : 'idle');

      var status = host.querySelector('.sh-quantity__status');
      if (status) {
        var name = input.getAttribute('aria-label') || 'Quantidade';
        status.textContent = name + ': ' + value;
      }
    },

    step: function (host, direction) {
      var input = quantity.field(host);
      if (!input || input.disabled) return;
      var step = parseFloat(input.step) || 1;
      var min = input.min === '' ? -Infinity : parseFloat(input.min);
      var max = input.max === '' ? Infinity : parseFloat(input.max);
      var previous = quantity.read(input);
      var value = Math.min(Math.max(previous + step * direction, min), max);
      if (value === previous) return;

      if (!emit(host, 'sh:quantity:change', { value: value, previous: previous })) return;

      writeValue(input, String(value));
      quantity.sync(host);
      fireNative(input);
    },

    onClick: function (event) {
      var button = closest(event.target, '.sh-quantity__minus, .sh-quantity__plus');
      if (!button) return;
      var host = closest(button, '.sh-quantity');
      if (!host) return;
      event.preventDefault();
      quantity.step(host, button.classList.contains('sh-quantity__plus') ? 1 : -1);
    },

    onInput: function (event) {
      var input = event.target;
      if (!input.classList || !input.classList.contains('sh-quantity__value')) return;
      var host = closest(input, '.sh-quantity');
      if (host) quantity.sync(host);
    },

    refresh: function (root) {
      var list = (root || document).querySelectorAll('.sh-quantity');
      for (var i = 0; i < list.length; i++) quantity.sync(list[i]);
    }
  };

  /* ======================================================================
     sh-file
     ====================================================================== */

  var file = {
    HOST: '.sh-file[data-sh-file]',

    build: function (host) {
      if (host.hasAttribute('data-sh-enhanced')) return;
      var input = host.querySelector('input[type="file"]');
      if (!input) return;
      var drop = host.querySelector('.sh-file__drop');
      if (!drop) return;                       /* sem área, fica o nativo */
      if (!host.querySelector('.sh-file__list')) {
        var list = document.createElement('ul');
        list.className = 'sh-file__list';
        host.appendChild(list);
      }
      host.setAttribute('data-sh-enhanced', '');
      /* Só reconstrói a lista se já houver arquivo escolhido. Uma lista que
         veio pronta do servidor (formulário reexibido depois de um erro de
         validação, rascunho recuperado) é conteúdo do autor e sobrevive à
         montagem — quem a reescreve é a escolha seguinte do usuário. */
      var input0 = host.querySelector('input[type="file"]');
      if (input0 && input0.files && input0.files.length) file.render(host);
    },

    bytes: function (n) {
      if (n < 1024) return n + ' B';
      if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' KB';
      return (n / (1024 * 1024)).toFixed(1).replace('.0', '').replace('.', ',') + ' MB';
    },

    /* "Escolha PDF ou imagem.", a partir do accept. Regra que não dá para dizer
       em uma palavra vira "Escolha outro arquivo.". */
    choose: function (input) {
      var names = [];
      var rules = input.accept.toLowerCase().split(',').map(function (r) { return r.trim(); }).filter(Boolean);
      for (var i = 0; i < rules.length; i++) {
        var name = { 'image/*': 'imagem', 'video/*': 'vídeo', 'audio/*': 'áudio', 'application/pdf': 'PDF' }[rules[i]] ||
          (rules[i].charAt(0) === '.' ? rules[i].slice(1).toUpperCase() : /^image\//.test(rules[i]) ? rules[i].slice(6).toUpperCase() : '');
        if (!name) return 'Escolha outro arquivo.';
        if (names.indexOf(name) < 0) names.push(name);
      }
      if (!names.length) return 'Escolha outro arquivo.';
      var last = names.pop();
      return 'Escolha ' + (names.length ? names.join(', ') + ' ou ' + last : last) + '.';
    },

    render: function (host) {
      var input = host.querySelector('input[type="file"]');
      var list = host.querySelector('.sh-file__list');
      if (!input || !list) return;
      var max = parseInt(host.getAttribute('data-sh-max-size'), 10);
      var rejected = [];
      var wrong = 0;

      /* Só as linhas criadas aqui são refeitas; as escritas no HTML ficam. */
      Array.prototype.forEach.call(list.querySelectorAll('.sh-file__item'), function (old) {
        if (old._shFile) old.remove();
      });
      for (var i = 0; i < input.files.length; i++) {
        var f = input.files[i];
        var tooBig = !isNaN(max) && f.size > max;
        /* A janela de escolha deixa trocar o filtro: o tipo é conferido aqui também. */
        var wrongType = !file.allowed(input, f);
        var bad = tooBig || wrongType;
        if (bad) rejected.push(f);
        if (wrongType) wrong++;

        var item = document.createElement('li');
        item.className = 'sh-file__item';
        item._shFile = true;
        if (bad) item.setAttribute('data-state', 'error');
        item.innerHTML =
          '<span class="sh-file__name"></span>' +
          '<span class="sh-file__size"></span>' +
          '<button type="button" class="sh-file__remove" data-sh-file-remove="' + i + '">' +
          svgIcon('', PATH_X) + '</button>' +
          (bad ? '<span class="sh-file__error"></span>' : '');
        item.querySelector('.sh-file__name').textContent = f.name;
        item.querySelector('.sh-file__size').textContent = file.bytes(f.size);
        item.querySelector('.sh-file__remove').setAttribute(
          'aria-label', 'Remover ' + f.name);
        if (bad) {
          item.querySelector('.sh-file__error').textContent = wrongType
            ? 'Este tipo não é aceito. Escolha outro arquivo.'
            : 'Passa de ' + file.bytes(max) + '. Escolha um menor.';
        }
        list.appendChild(item);
      }

      /* Quem envia pergunta aqui: com arquivo recusado, o formulário não sai. */
      input._shRejected = rejected.length;
      input._shBad = rejected;

      /* O erro do campo é do Lote 0: escrevemos nele, não criamos outro. Só é
         apagado o erro posto aqui; o que veio do servidor fica. */
      var field = closest(host, '.sh-field');
      if (field) {
        var slot = field.querySelector('.sh-field__error:not([data-sh-keep])');
        var refused = (host._shRefused || 0) + wrong;
        host._shRefused = 0;
        if (refused || rejected.length) {
          if (!host._shError) {
            host._shBefore = {
              text: slot ? slot.textContent : '',
              state: field.getAttribute('data-state'),
              invalid: input.getAttribute('aria-invalid')
            };
          }
          if (slot) {
            slot.textContent = refused
              ? host.getAttribute('data-sh-accept-error') || 'Este tipo de arquivo não é aceito. ' + file.choose(input)
              : rejected.length === 1
                ? 'O arquivo passa de ' + file.bytes(max) + '. Escolha um menor.'
                : rejected.length + ' arquivos passam de ' + file.bytes(max) + '. Remova ou troque cada um.';
          }
          field.setAttribute('data-state', 'error');
          input.setAttribute('aria-invalid', 'true');
          host._shError = true;
        } else if (host._shError) {
          /* Volta ao que estava antes, inclusive um erro vindo do servidor. */
          var before = host._shBefore;
          if (slot) slot.textContent = before.text;
          if (before.state === null) field.removeAttribute('data-state');
          else field.setAttribute('data-state', before.state);
          if (before.invalid === null) input.removeAttribute('aria-invalid');
          else input.setAttribute('aria-invalid', before.invalid);
          host._shError = false;
        }
      }

      emit(host, 'sh:file:change', { files: input.files, rejected: rejected });
    },

    remove: function (host, index) {
      var input = host.querySelector('input[type="file"]');
      if (!input || typeof DataTransfer === 'undefined') return;

      var dt = new DataTransfer();
      for (var i = 0; i < input.files.length; i++) {
        if (i !== index) dt.items.add(input.files[i]);
      }
      input.files = dt.files;
      file.render(host);
      var drop = host.querySelector('.sh-file__drop');
      if (drop) input.focus();
    },

    /* A janela de escolha filtra pelo accept; o arrastar precisa filtrar aqui. */
    allowed: function (input, f) {
      var rules = input.accept.toLowerCase().split(',')
        .map(function (r) { return r.trim(); }).filter(Boolean);
      var name = f.name.toLowerCase();
      /* Foto do iPhone chega sem tipo em alguns navegadores: vale a extensão. */
      var type = f.type.toLowerCase() || { heic: 'image/heic', heif: 'image/heif', avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', pdf: 'application/pdf' }[name.split('.').pop()] || '';
      return !rules.length || rules.some(function (rule) {
        if (rule.charAt(0) === '.') return name.slice(-rule.length) === rule;
        if (rule.slice(-2) === '/*') return type.indexOf(rule.slice(0, -1)) === 0;
        return type === rule;
      });
    },

    accept: function (host, files) {
      var input = host.querySelector('input[type="file"]');
      if (!input || typeof DataTransfer === 'undefined') return;
      var total = files.length;
      files = Array.prototype.filter.call(files, function (f) { return file.allowed(input, f); });
      host._shRefused = total - files.length;
      /* Só recusados: o que já estava escolhido fica. */
      if (!files.length) { file.render(host); return; }
      var dt = new DataTransfer();
      if (input.multiple) {
        for (var k = 0; k < input.files.length; k++) dt.items.add(input.files[k]);
      }
      for (var i = 0; i < files.length; i++) {
        dt.items.add(files[i]);
        if (!input.multiple) break;
      }
      input.files = dt.files;
      file.render(host);
    },

    onChange: function (event) {
      var input = event.target;
      if (input.type !== 'file') return;
      var host = closest(input, '.sh-file');
      if (host) file.render(host);
    },

    /* Arquivo grande demais ou do tipo errado segura o envio. A página não
       precisa repetir a conferência; o servidor, sim. */
    onSubmit: function (event) {
      var form = event.target;
      if (!form || !form.querySelectorAll || (event.submitter && event.submitter.formNoValidate)) return;
      var inputs = form.querySelectorAll('.sh-file[data-sh-file] input[type="file"]');
      for (var i = 0; i < inputs.length; i++) {
        if (!inputs[i]._shRejected || inputs[i].disabled) continue;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (emit(form, 'sh:file:blocked', { input: inputs[i] })) inputs[i].focus();
        return;
      }
    },

    /* O reset esvazia o campo depois do evento; a lista acompanha. */
    onReset: function (event) {
      var hosts = event.target.querySelectorAll ? event.target.querySelectorAll('.sh-file[data-sh-enhanced]') : [];
      setTimeout(function () { Array.prototype.forEach.call(hosts, function (host) { host._shRefused = 0; file.render(host); }); }, 0);
    },

    onClick: function (event) {
      var button = closest(event.target, '.sh-file__remove, [data-sh-file-remove]');
      if (!button) return;
      event.preventDefault();
      var host = closest(button, '.sh-file');
      if (!host) return;
      var item = closest(button, '.sh-file__item');
      if (item && item._shFile) {
        file.remove(host, parseInt(button.getAttribute('data-sh-file-remove'), 10));
      } else if (item) {
        /* Arquivo já salvo: não há File por trás, só a linha sai. */
        item.remove();
        var input = host.querySelector('input[type="file"]');
        if (input) input.focus();
        var max = parseInt(host.getAttribute('data-sh-max-size'), 10);
        var files = input ? input.files : [];
        emit(host, 'sh:file:change', {
          files: files,
          rejected: Array.prototype.filter.call(files, function (f) { return f.size > max; })
        });
      }
    },

    onDrag: function (event) {
      var host = closest(event.target, '.sh-file[data-sh-enhanced]');
      if (!host) return;
      var input = host.querySelector('input[type="file"]');
      if (input && input.disabled) {
        /* Sem isto o navegador abre o arquivo solto sobre a área desligada. */
        if (event.type !== 'dragleave') {
          event.preventDefault();
          if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
        }
        return;
      }

      if (event.type === 'dragover') {
        event.preventDefault();
        host.setAttribute('data-state', 'dragover');
      } else if (event.type === 'dragleave') {
        if (!host.contains(event.relatedTarget)) host.removeAttribute('data-state');
      } else if (event.type === 'drop') {
        event.preventDefault();
        host.removeAttribute('data-state');
        if (event.dataTransfer && event.dataTransfer.files.length) {
          file.accept(host, event.dataTransfer.files);
        }
      }
    }
  };

  /* ======================================================================
     sh-search
     ====================================================================== */

  var search = {
    onClick: function (event) {
      var button = closest(event.target, '[data-sh-search-clear], .sh-search__clear');
      if (!button) return;
      var host = closest(button, '.sh-search');
      if (!host) return;
      var input = host.querySelector('.sh-search__input');
      if (!input) return;
      event.preventDefault();
      if (input.disabled) return;
      if (!emit(host, 'sh:search:clear', { value: input.value })) return;
      writeValue(input, '');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    }
  };

  /* ----------------------------------------------------------------- init */

  function refresh(root) {
    var scope = root || document;
    var selects = scope.querySelectorAll(select.HOST + ',' + date.HOST);
    for (var i = 0; i < selects.length; i++) {
      if (selects[i]._shSelect) select.paint(selects[i]._shSelect);
      else select.build(selects[i]);
    }
    var files = scope.querySelectorAll(file.HOST);
    for (var f = 0; f < files.length; f++) file.build(files[f]);
    var forms = scope.querySelectorAll(form.HOST);
    for (var g = 0; g < forms.length; g++) form.build(forms[g]);
    quantity.refresh(scope);
  }

  document.addEventListener('click', select.onClick);
  document.addEventListener('click', date.onClick);
  document.addEventListener('click', onSummaryLink);
  document.addEventListener('change', onLinkedChange);
  document.addEventListener('input', onDateTyped);
  document.addEventListener('click', quantity.onClick);
  document.addEventListener('click', file.onClick);
  document.addEventListener('click', search.onClick);
  document.addEventListener('keydown', select.onKeydown);
  document.addEventListener('input', select.onInput);
  document.addEventListener('input', quantity.onInput);
  document.addEventListener('change', select.onNativeChange);
  document.addEventListener('change', file.onChange);
  /* Antes do file.onSubmit: o arquivo recusado entra no mesmo resumo. */
  document.addEventListener('submit', form.onSubmit, true);
  document.addEventListener('submit', file.onSubmit, true);
  document.addEventListener('input', form.onChange);
  document.addEventListener('change', form.onChange);
  document.addEventListener('sh:file:change', function (event) { form.onChange({ target: event.target.querySelector('input[type="file"]') || event.target }); });
  /* Primeiro as peças voltam ao começo; só então o formulário vê o que aparece. */
  document.addEventListener('reset', select.onReset);
  document.addEventListener('reset', file.onReset);
  document.addEventListener('reset', form.onReset);
  document.addEventListener('close', onDialogClose, true);
  document.addEventListener('pointerdown', select.onDocPointer, true);
  document.addEventListener('dragover', file.onDrag);
  document.addEventListener('dragleave', file.onDrag);
  document.addEventListener('drop', file.onDrag);
  window.addEventListener('resize', function () { if (openSelect) select.place(openSelect); });
  window.addEventListener('scroll', function () { if (openSelect) select.place(openSelect); }, true);

  /* Bloco inserido depois da carga é montado sozinho — a mesma promessa que
     a delegação dá aos componentes do Lote 0. */
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(function (records) {
      for (var r = 0; r < records.length; r++) {
        var added = records[r].addedNodes;
        for (var n = 0; n < added.length; n++) {
          if (added[n].nodeType !== 1) continue;
          var hosts = select.HOST + ',' + date.HOST + ',' + file.HOST + ',' + form.HOST + ',.sh-quantity';
          if (added[n].matches && added[n].matches(hosts)) refresh(added[n].parentNode);
          else if (added[n].querySelector && added[n].querySelector(hosts)) refresh(added[n]);
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { refresh(); });
  } else {
    refresh();
  }

  var api = window.ShalomDSForm = {
    version: VERSION,
    /* A regra devolve '' quando está certo, ou a frase do erro. */
    rule: function (f, name, regra) { (f._shRules = f._shRules || {})[name] = regra; },
    values: function (f) { return form.values(f); },
    /* Um <form>: tudo o que a pessoa respondeu, como ela leu. Um valor: "19:30" vira "19h30". */
    text: function (alvo) { return alvo && alvo.elements ? form.texts(alvo) : lido(String(alvo || '')); },
    refresh: refresh,
    date: function (texto) {
      var p = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(texto || '').trim());
      var iso = p ? p[3] + '-' + p[2] + '-' + p[1] : '';
      return deIso(iso) ? iso : '';
    },
    select: function (el) {
      var host = closest(el, '.sh-select') || el;
      var state = host && host._shSelect;
      if (!state) return null;
      return {
        open:  function () { select.open(state); },
        close: function () { select.close(state, false); },
        get value() { return state.native.value; },
        setValue: function (value) {
          state.native.value = value;
          select.paint(state);
          fireNative(state.native);
        }
      };
    }
  };

}(window, document));
