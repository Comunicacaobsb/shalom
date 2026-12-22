/* ==========================================================================
   Shalom DS — Lotes I e J: luz, onda, troca, leque, janela, stories e tema

   Vanilla, sem dependência. Carregue com defer:
     <script src="/ds/v3/js/shalom-ds-icons.js"      defer></script>
     <script src="/ds/v3/js/shalom-ds-expressive.js" defer></script>

   PROGRESSIVO. Sem este arquivo não há luz nem onda, a palavra não troca, a
   primeira folha do leque fica aberta e o visor de stories não abre (por
   isso cada bolinha pode ser um <a href>, que segue para a página).

   CONTRATO — a API é o atributo no HTML
     data-sh-glow                 no .sh-bento (ou num .sh-tile): liga a luz
     data-sh-swap                 no .sh-swap: divide as duas palavras
     data-sh-fan                  no .sh-fan: abre uma folha e fecha as outras
     data-sh-morph="#id"          abre o dialog.sh-morph a partir do botão
     data-sh-morph-close          fecha a janela em volta
     data-sh-story="#id"          abre o dialog.sh-story a partir da bolinha
     data-sh-theme-toggle         alterna claro e escuro a partir do botão

   Eventos: sh:morph-open, sh:morph-close, sh:story-change { index, total },
   sh:theme { theme }.
   Programa: ShalomExpressive.refresh(raiz) depois de inserir HTML novo.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var token = function (n, el) { return getComputedStyle(el || document.documentElement).getPropertyValue(n).trim(); };
  var ms = function (n) { var v = token(n); return v.slice(-2) === 'ms' ? parseFloat(v) : parseFloat(v) * 1000; };
  var emit = function (el, nome, detail) { el.dispatchEvent(new CustomEvent(nome, { bubbles: true, detail: detail || {} })); };

  /* ----------------------------------------------------------------- luz */
  /* Atraso em tempo, não em quadros: igual em tela de 60 ou de 120 Hz. */
  function glow(area) {
    if (area.__shGlow) return; area.__shGlow = true;
    var tiles = area.classList.contains('sh-tile') ? [area] : all(':scope > .sh-tile', area);
    var lights = tiles.map(function (t) { var l = document.createElement('span'); l.className = 'sh-glow'; l.setAttribute('aria-hidden', 'true'); t.append(l); return l; });
    var delay = ms('--sh-glow-delay') || 260, to = null, at = null, frame = 0, last = 0, left = 0;
    function step(now) {
      var k = 1 - Math.exp(-Math.min(now - last, 50) / delay); last = now;
      at.x += (to.x - at.x) * k; at.y += (to.y - at.y) * k;
      var boxes = tiles.map(function (t) { return t.getBoundingClientRect(); });
      lights.forEach(function (l, i) { l.style.transform = 'translate(' + (at.x - boxes[i].left) + 'px,' + (at.y - boxes[i].top) + 'px)'; });
      frame = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.4 ? requestAnimationFrame(step) : 0;
    }
    area.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || calm.matches) return;
      to = { x: e.clientX, y: e.clientY }; at = at || { x: to.x, y: to.y }; area.setAttribute('data-sh-glow-on', '');
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    });
    area.addEventListener('pointerleave', function () { area.removeAttribute('data-sh-glow-on'); left = performance.now(); });
    /* Já tinha apagado: renasce onde o ponteiro entrou. */
    area.addEventListener('pointerenter', function () { if (performance.now() - left > 900) { cancelAnimationFrame(frame); frame = 0; at = null; } });
  }

  /* ---------------------------------------------------------------- onda */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.sh-btn');
    if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true' || calm.matches || getComputedStyle(b).position === 'static') return;
    var c = b.getBoundingClientRect(), o = document.createElement('span');
    o.className = 'sh-ripple'; o.setAttribute('aria-hidden', 'true');
    o.style.setProperty('--x', e.clientX - c.left + 'px'); o.style.setProperty('--y', e.clientY - c.top + 'px'); o.style.setProperty('--d', Math.max(c.width, c.height) * 2.2 + 'px');
    b.append(o); o.addEventListener('animationend', function () { o.remove(); }); setTimeout(function () { o.remove(); }, 1500);
  });

  /* --------------------------------------------------- palavra que troca */
  function swap(t) {
    if (t.__shSwap) return; t.__shSwap = true;
    all(':scope > span', t).forEach(function (s, n) {
      var word = s.textContent; s.textContent = ''; s.setAttribute('aria-hidden', 'true'); s.setAttribute('data-sh-ready', '');
      Array.from(word).forEach(function (ch, i) { var l = document.createElement('span'); l.className = 'sh-swap__l'; l.style.setProperty('--i', i); l.textContent = ch; s.append(l); });
      if (!n) { var h = document.createElement('span'); h.className = 'sh-visually-hidden'; h.textContent = word; t.before(h); }
    });
    var host = t.closest('.sh-tile, a, button') || t, side = function (v) { return function (e) { if (e.pointerType !== 'touch') t.setAttribute('data-sh-side', v); }; };
    host.addEventListener('pointerenter', side('b')); host.addEventListener('pointerleave', side('a'));
  }

  /* --------------------------------------------- janela que nasce do botão */
  function skin(d, color) { var s = document.createElement('span'); s.className = 'sh-morph__skin'; s.style.background = color; d.append(s); return s; }
  function fillOf(b) { var c = getComputedStyle(b).backgroundColor; return /^rgba\(.*, 0\)$/.test(c) || c === 'transparent' ? token('--sh-surface-raised', b) : c; }
  /* A janela inteira viaja até ficar sobre o botão, recortada do tamanho dele. */
  function over(b, j) {
    return { transform: 'translate(' + (b.left + b.width / 2 - j.left - j.width / 2) + 'px,' + (b.top + b.height / 2 - j.top - j.height / 2) + 'px)',
      clipPath: 'inset(' + Math.max((j.height - b.height) / 2, 0) + 'px ' + Math.max((j.width - b.width) / 2, 0) + 'px round ' + b.height / 2 + 'px)' };
  }
  var full = { transform: 'none', clipPath: 'inset(0px 0px round 28px)' };
  function openMorph(button, d) {
    if (!d || d.open) return;
    d.__shFrom = button; d.showModal();
    requestAnimationFrame(function () { d.setAttribute('data-sh-open', ''); });
    if (!calm.matches && button) {
      var T = ms('--sh-motion-overlay-enter'), s = skin(d, fillOf(button));
      d.animate([over(button.getBoundingClientRect(), d.getBoundingClientRect()), full], { duration: T, easing: 'cubic-bezier(.3,.8,.2,1)', fill: 'backwards' });
      s.animate([{ opacity: 1 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], { duration: T * 0.72, easing: 'ease-out', fill: 'forwards' }).finished.then(function () { s.remove(); }, function () {});
      all(':scope > .sh-morph__in > *', d).forEach(function (e, n) { e.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 190 + n * 45, easing: token('--sh-motion-ease-enter'), fill: 'backwards' }); });
      button.style.visibility = 'hidden';
    }
    emit(d, 'sh:morph-open');
  }
  function closeMorph(d) {
    if (!d || !d.open || d.__shClosing) return;
    var button = d.__shFrom; d.removeAttribute('data-sh-open');
    var end = function () { if (button) button.style.visibility = ''; d.close(); d.__shClosing = false; emit(d, 'sh:morph-close'); };
    if (calm.matches || !button || !button.isConnected) return end();
    d.__shClosing = true;
    var T = ms('--sh-motion-overlay-exit'), s = skin(d, fillOf(button));
    s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T * 0.8, easing: 'ease-out', fill: 'forwards' });
    var viagem = d.animate([full, over(button.getBoundingClientRect(), d.getBoundingClientRect())], { duration: T, easing: 'cubic-bezier(.5,.05,.2,1)', fill: 'forwards' });
    var fim = function () { s.remove(); end(); viagem.cancel(); };
    viagem.finished.then(fim, fim);
  }

  /* -------------------------------------------------------------- stories */
  function seenKey(d) { return 'sh-story:' + d.id; }
  function markSeen(item) {
    item.setAttribute('data-sh-seen', '');
    if (!item.querySelector('[data-sh-seen-label]')) { var s = document.createElement('span'); s.className = 'sh-visually-hidden'; s.setAttribute('data-sh-seen-label', ''); s.textContent = ', já visto'; item.append(s); }
  }
  function button(cls, label) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); return b; }
  function buildStory(d) {
    if (d.__shStory) return d.__shStory;
    var track = d.querySelector('.sh-story__track'), slides = all(':scope > .sh-story__slide', track), i = 0;
    var bars = document.createElement('div'); bars.className = 'sh-story__bars'; bars.setAttribute('aria-hidden', 'true');
    slides.forEach(function (s, n) { var b = document.createElement('span'); b.className = 'sh-story__bar'; bars.append(b); s.setAttribute('role', 'group'); s.setAttribute('aria-label', (n + 1) + ' de ' + slides.length); });
    var live = document.createElement('span'); live.className = 'sh-visually-hidden'; live.setAttribute('aria-live', 'polite');
    var prev = button('sh-story__go sh-story__go--prev', 'Voltar'), next = button('sh-story__go sh-story__go--next', 'Avançar');
    var close = button('sh-btn sh-btn--secondary sh-btn--icon sh-story__close', 'Fechar');
    close.innerHTML = '<svg class="sh-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="fill:none"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    d.append(bars, prev, next, close, live);
    function paint(n, say) {
      i = n; all('.sh-story__bar', bars).forEach(function (b, k) { b.toggleAttribute('data-sh-on', k <= n); });
      slides.forEach(function (s, k) { s.inert = k !== n; });
      prev.disabled = n === 0; next.setAttribute('aria-label', n === slides.length - 1 ? 'Terminar' : 'Avançar');
      /* Barras e fechar ficam sobre a cena: usam a superfície do quadro atual. */
      var tom = slides[n].getAttribute('data-sh-surface'); [bars, close].forEach(function (x) { if (tom) x.setAttribute('data-sh-surface', tom); else x.removeAttribute('data-sh-surface'); });
      if (say) { live.textContent = (n + 1) + ' de ' + slides.length; emit(d, 'sh:story-change', { index: n, total: slides.length }); }
    }
    function go(n) { if (n >= slides.length) return finish(); if (n < 0) return; track.scrollTo({ left: n * track.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' }); paint(n, true); }
    function finish() { d.close(); }
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(function () { var n = Math.round(track.scrollLeft / track.clientWidth); if (n !== i) paint(n, true); }, 90); });
    prev.addEventListener('click', function () { go(i - 1); }); next.addEventListener('click', function () { go(i + 1); }); close.addEventListener('click', finish);
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } });
    d.addEventListener('click', function (e) { if (e.target === d) finish(); });
    return (d.__shStory = { start: function () { track.scrollLeft = 0; paint(0, false); close.focus(); } });
  }
  function openStory(item) {
    var d = document.querySelector(item.getAttribute('data-sh-story')); if (!d || d.open) return;
    var story = buildStory(d); d.showModal(); story.start(); markSeen(item);
    try { localStorage.setItem(seenKey(d), '1'); } catch (e) { /* sem memória, a bolinha só volta acesa */ }
    if (calm.matches) return;
    var b = (item.querySelector('.sh-stories__ring') || item).getBoundingClientRect(), j = d.getBoundingClientRect();
    d.animate([{ clipPath: 'circle(' + b.width / 2 + 'px at ' + (b.left + b.width / 2 - j.left) + 'px ' + (b.top + b.height / 2 - j.top) + 'px)' }, { clipPath: 'circle(' + Math.hypot(j.width, j.height) + 'px at ' + (b.left + b.width / 2 - j.left) + 'px ' + (b.top + b.height / 2 - j.top) + 'px)' }],
      { duration: ms('--sh-motion-overlay-enter'), easing: token('--sh-motion-ease-move') });
  }

  /* ----------------------------------------------- claro e escuro, do botão */
  function setTheme(next, from) {
    var root = document.documentElement, apply = function () { root.setAttribute('data-theme', next); all('[data-sh-theme-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', String(next === 'dark')); }); emit(root, 'sh:theme', { theme: next }); };
    if (!from || !document.startViewTransition || calm.matches) return apply();
    var c = from.getBoundingClientRect(), x = c.left + c.width / 2, y = c.top + c.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.setAttribute('data-sh-dawn', '');
    var vt = document.startViewTransition(apply);
    vt.ready.then(function () { root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 900, easing: 'cubic-bezier(.45,.05,.25,1)', pseudoElement: '::view-transition-new(root)' }); }, function () {});
    vt.finished.then(function () { root.removeAttribute('data-sh-dawn'); }, function () { root.removeAttribute('data-sh-dawn'); });
  }

  /* ------------------------------------------------------------ delegação */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return; var el;
    if ((el = e.target.closest('[data-sh-morph]'))) { e.preventDefault(); openMorph(el, document.querySelector(el.getAttribute('data-sh-morph'))); }
    if ((el = e.target.closest('[data-sh-morph-close]'))) closeMorph(el.closest('dialog'));
    if (e.target.matches('dialog.sh-morph')) closeMorph(e.target);
    if ((el = e.target.closest('[data-sh-story]'))) { e.preventDefault(); openStory(el); }
    if ((el = e.target.closest('[data-sh-fan] > .sh-fan__leaf'))) all(':scope > .sh-fan__leaf', el.parentElement).forEach(function (x) { x.setAttribute('aria-expanded', String(x === el)); });
    if ((el = e.target.closest('[data-sh-theme-toggle]'))) setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', el);
  });
  document.addEventListener('cancel', function (e) { if (e.target.matches && e.target.matches('dialog.sh-morph')) { e.preventDefault(); closeMorph(e.target); } }, true);

  /* Trilho e stories: o navegador não rola até um bloco focado que já aparece
     em parte. Com o teclado, ele entra por inteiro. */
  document.addEventListener('focusin', function (e) {
    var t = e.target, l = t.parentElement && t.parentElement.closest('.sh-rail, .sh-stories');
    if (!l || !t.matches(':focus-visible')) return;
    var a = t.getBoundingClientRect(), r = l.getBoundingClientRect();
    /* 'start' é o ponto de encaixe: com 'nearest' o encaixe puxava de volta. */
    if (a.left < r.left + 4 || a.right > r.right - 4) t.scrollIntoView({ block: 'nearest', inline: 'start' });
  });

  function refresh(root) {
    all('[data-sh-glow]', root).forEach(glow); all('[data-sh-swap]', root).forEach(swap);
    all('[data-sh-story]', root).forEach(function (item) { var d = document.querySelector(item.getAttribute('data-sh-story')); try { if (d && d.id && localStorage.getItem(seenKey(d))) markSeen(item); } catch (e) { /* segue acesa */ } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { refresh(); }); else refresh();
  window.ShalomExpressive = { refresh: refresh, setTheme: setTheme, morph: { open: openMorph, close: closeMorph } };
}(window, document));
