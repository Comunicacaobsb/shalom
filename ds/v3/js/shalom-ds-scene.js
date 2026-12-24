/* ==========================================================================
   Shalom DS — Lote M: a cena viva
   A ilustração chega em peças, assenta e depois mexe de leve com o mouse.
   A imagem parada continua na página: é ela que fica se este arquivo não
   carregar, se o pacote faltar ou se a pessoa pediu menos movimento.

     <script src="/ds/v3/js/shalom-ds-scene.js" defer></script>

   CONTRATO
     <div class="sh-scene" data-sh-viva aria-hidden="true">
       <img class="sh-scene__day" src="…/cenas/celula.webp" alt="">
       <img class="sh-scene__night" src="…/cenas/celula-noite.webp" alt="">
     </div>
     As peças ficam ao lado da imagem: …/cenas/viva/celula.json e
     …/cenas/viva/celula-noite.json. Só entra data-sh-viva em cena que tem os
     arquivos. O encaixe segue o object-fit e o object-position da imagem.

   Entrada: uma vez, quando a cena aparece. Mouse: mexe e acende, e vale o
   bloco inteiro em que a cena está. Celular: a vida leve toca uma vez sozinha,
   e o toque repete. Cena dentro de link não ocupa o toque. Parada, a cena é
   sempre o desenho inteiro: as peças só aparecem enquanto algo se mexe. Programa: ShalomScene.play(el), ShalomScene.replay(el).
   ========================================================================== */
(function (window, document) {
  'use strict';
  var CENA = '[data-sh-viva]', PACIENCIA = 1500;
  var LINK = 'a, .sh-tile:has(> .sh-tile__link)', BLOCO = 'a, .sh-tile, .sh-card, .sh-empty';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)'), semMouse = matchMedia('(hover: none)');
  var pacotes = {};

  function parado() { return reduz.matches || !!(navigator.connection && navigator.connection.saveData); }
  function vars(el, mapa) { for (var k in mapa) if (k.slice(0, 2) === '--') el.style.setProperty(k, mapa[k]); }
  function tempo(el, nome) { var t = getComputedStyle(el).getPropertyValue(nome).trim(); return parseFloat(t) * (/ms$/.test(t) ? 1 : 1000) || 0; }
  function novo(classe) { var el = document.createElement('div'); el.className = classe; return el; }
  function imagem(cena) { return Array.prototype.find.call(cena.children, function (i) { return i.localName === 'img' && getComputedStyle(i).display !== 'none'; }); }
  function endereco(img) { return (img.getAttribute('src') || '').replace(/([^/]+)\.webp(\?.*)?$/, 'viva/$1.json$2'); }
  function buscar(url) {
    return pacotes[url] || (pacotes[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function () { delete pacotes[url]; return null; }));
  }

  /* ---------- montagem ---------- */
  function entrada(el, d) {
    if (!d.entra) return;
    el.setAttribute('data-sh-entra', d.entra);
    if (d.curva) el.setAttribute('data-sh-curva', d.curva);
    el.style.setProperty('--vez', d.vez || 0);
    if (d.ox !== undefined) vars(el, { '--ox': d.ox + '%', '--oy': d.oy + '%' });
    else if (d.vx !== undefined) vars(el, { '--ox': d.vx + '%', '--oy': d.vy + '%' });
  }
  function miolo(d) {
    var v = novo('sh-viva__move');
    if (d.vive) v.setAttribute('data-sh-vive', d.vive);
    if (d.vx !== undefined) vars(v, { '--vx': d.vx + '%', '--vy': d.vy + '%' });
    vars(v, d.estilo || {});
    return v;
  }
  function peca(d, espera) {
    var p = novo('sh-viva__piece'), v = miolo(d), dentro;
    vars(p, { '--x': d.x, '--y': d.y, '--pw': d.w, '--ph': d.h });
    vars(p, d.estilo || {});
    p.style.zIndex = d.z;
    entrada(p, d);
    if (d.tipo === 'img') {
      dentro = document.createElement('img');
      dentro.alt = '';
      dentro.decoding = 'sync'; // a troca entre desenho inteiro e peças acontece no mesmo quadro
      dentro.src = d.src;
      espera.push(dentro.decode ? dentro.decode().catch(function () {}) : null);
    } else if (d.tipo === 'svg') {
      dentro = new DOMParser().parseFromString(d.svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), 'image/svg+xml').documentElement;
    } else {
      p.classList.add('sh-viva__piece--light');
      if (d.mouse) p.classList.add('is-hover-only');
      dentro = novo('sh-viva__light' + (d.tipo === 'halo' ? ' sh-viva__light--halo' : ''));
      dentro.style.setProperty('--forca', d.forca);
      if (d.corte) dentro.style.clipPath = d.corte;
    }
    v.appendChild(dentro);
    p.appendChild(v);
    return p;
  }
  function montar(pacote, desenho) {
    var el = novo('sh-viva'), grupos = {}, espera = [], inteiro = document.createElement('img');
    el._w = pacote.w; el._h = pacote.h; el._vez = 0; el._rep = 0; el._abre = false;
    inteiro.className = 'sh-viva__rest'; inteiro.alt = ''; inteiro.decoding = 'sync'; inteiro.src = desenho;
    espera.push(inteiro.decode ? inteiro.decode().catch(function () {}) : null);
    el.appendChild(inteiro);
    function conta(d) {
      if (d.entra) el._vez = Math.max(el._vez, d.vez || 0);
      if (d.vive === 'balancar') el._rep = Math.max(el._rep, +(d.estilo || {})['--rep'] || 1);
      if (d.vive === 'abrir') el._abre = true;
    }
    pacote.camadas.forEach(function (d) {
      var g = d.grupo && pacote.grupos[d.grupo];
      if (g && !grupos[d.grupo]) {
        var caixa = novo('sh-viva__group');
        caixa.style.zIndex = g.z;
        vars(caixa, g.estilo || {});
        entrada(caixa, g);
        conta(g);
        caixa.appendChild(grupos[d.grupo] = miolo(g));
        el.appendChild(caixa);
      }
      conta(d);
      (g ? grupos[d.grupo] : el).appendChild(peca(d, espera));
    });
    return Promise.all(espera).then(function () { return el; });
  }

  /* O quadro cai exatamente sobre a imagem parada, com o mesmo encaixe. */
  function encaixar(viva) {
    var img = viva._img, w = img.offsetWidth, h = img.offsetHeight;
    if (!w || !h) return;
    var cs = getComputedStyle(img), ew = w / viva._w, eh = h / viva._h;
    var e = cs.objectFit === 'cover' ? Math.max(ew, eh) : Math.min(ew, eh), lw = viva._w * e, lh = viva._h * e;
    var pos = cs.objectPosition.split(' ');
    function onde(v, sobra) { return /%$/.test(v) ? sobra * parseFloat(v) / 100 : parseFloat(v) || 0; }
    viva.style.width = lw + 'px';
    viva.style.height = lh + 'px';
    viva.style.left = img.offsetLeft + onde(pos[0], w - lw) + 'px';
    viva.style.top = img.offsetTop + onde(pos[1] || '50%', h - lh) + 'px';
    if (parseFloat(cs.scale) > 1.05) { // cena ampliada de propósito num bloco pequeno
      viva.style.scale = cs.scale;
      viva.style.transformOrigin = (w / 2 - onde(pos[0], w - lw)) + 'px ' + (h / 2 - onde(pos[1] || '50%', h - lh)) + 'px';
    }
  }
  var medida = 'ResizeObserver' in window ? new ResizeObserver(function (l) { l.forEach(function (x) { if (x.target._viva) encaixar(x.target._viva); }); }) : null;

  /* ---------- entrada e vida leve ---------- */
  function assentar(viva) { clearTimeout(viva._t); clearTimeout(viva._volta); clearTimeout(viva._r); viva._ate = 0; viva.classList.remove('is-moving', 'is-open'); viva.removeAttribute('data-sh-chegada'); viva.classList.add('is-still'); }
  function sobre(viva) { var c = viva.parentNode; return !!(c && c._zona && c._zona.matches(':hover')); }
  function chegar(viva) {
    assentar(viva);
    if (parado()) return;
    viva.classList.remove('is-still');
    viva.setAttribute('data-sh-chegada', 'espera');
    void viva.offsetWidth;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (!viva.isConnected) return;
        viva.setAttribute('data-sh-chegada', 'abre');
        viva._t = setTimeout(function () {
          assentar(viva);
          if (semMouse.matches) tocar(viva); else if (sobre(viva)) mexer(viva); // o mouse já estava em cima
        }, viva._vez * tempo(viva, '--sh-motion-stagger') * 4 + tempo(viva, '--sh-motion-expressive') * 2 + 80);
      });
    });
  }
  // Volta ao desenho inteiro assim que nada mais se mexe.
  function repousar(viva) {
    clearTimeout(viva._r);
    var falta = Math.max((viva._ate || 0) - Date.now(), viva._abre ? tempo(viva, '--sh-motion-state') + 40 : 0);
    viva._r = setTimeout(function () {
      viva.classList.remove('is-moving');
      if (!(viva._abre && viva.classList.contains('is-open'))) viva.classList.add('is-still');
    }, falta);
  }
  function mexer(viva) {
    var agora = Date.now();
    if (parado() || viva.hasAttribute('data-sh-chegada')) return;
    if (viva._rep || viva._abre) viva.classList.remove('is-still');
    void viva.offsetWidth; // sem isto, a peça que abre pularia direto para aberta
    viva.classList.add('is-open');
    if (viva._rep && agora >= (viva._ate || 0)) { // só recomeça depois de assentar
      viva._ate = agora + tempo(viva, '--sh-motion-expressive') * 2 * viva._rep + 600;
      viva.classList.remove('is-moving');
      void viva.offsetWidth;
      viva.classList.add('is-moving');
    }
    repousar(viva);
  }
  function fechar(viva) { viva.classList.remove('is-open'); repousar(viva); }
  function tocar(viva) {
    mexer(viva);
    clearTimeout(viva._volta);
    viva._volta = setTimeout(function () { fechar(viva); }, 1800);
  }
  function daVez(cena) { var img = imagem(cena); return img && img._viva; }

  /* ---------- ciclo ---------- */
  // Com o aparelho sobrecarregado, o aviso de "apareceu na tela" pode se perder, e a cena
  // ficaria invisível. Até ela chegar, a posição é conferida de tempos em tempos.
  function vigiar(cena, viva) {
    setTimeout(function () {
      if (viva._ate !== undefined || !viva.isConnected) return;
      var r = cena.getBoundingClientRect(), a = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (r.height && a >= r.height * 0.3) { olho.unobserve(cena); chegar(viva); } else vigiar(cena, viva);
    }, PACIENCIA);
  }
  function largar(img) {
    if (medida) medida.unobserve(img);
    if (img._viva) img._viva.remove();
    img._viva = null; img._url = ''; img.removeAttribute('data-sh-parada');
  }
  function trazer(cena, comEntrada) {
    var img = imagem(cena), url = img && endereco(img);
    if (!img || parado() || img._url === url) return;
    largar(img);
    img._url = url;
    var vez = img._pedido = (img._pedido || 0) + 1; // resposta de um pedido antigo não vale mais
    if (comEntrada) img.setAttribute('data-sh-parada', 'espera');
    var limite = setTimeout(function () { if (img._pedido !== vez) return; comEntrada = false; img.removeAttribute('data-sh-parada'); }, PACIENCIA);
    buscar(url).then(function (p) { return p && montar(p, img.currentSrc || img.src); }).then(function (viva) {
      clearTimeout(limite);
      if (img._pedido !== vez || img._url !== url) return;
      if (!cena.isConnected) { img._url = ''; img.removeAttribute('data-sh-parada'); return; } // a cena saiu da página: se voltar, pede de novo
      if (!viva) { img.removeAttribute('data-sh-parada'); return; }
      viva.classList.add(img.classList.contains('sh-scene__night') ? 'sh-viva--night' : img.classList.contains('sh-scene__day') && cena.querySelector(':scope > .sh-scene__night') ? 'sh-viva--day' : 'sh-viva--only');
      viva._img = img; img._viva = viva;
      if (comEntrada) viva.setAttribute('data-sh-chegada', 'espera'); else viva.classList.add('is-still');
      cena.appendChild(viva);
      encaixar(viva);
      if (medida) medida.observe(img);
      img.setAttribute('data-sh-parada', 'trocada');
      if (comEntrada) { olho.unobserve(cena); olho.observe(cena); vigiar(cena, viva); }
    });
  }
  var perto = 'IntersectionObserver' in window ? new IntersectionObserver(function (l) {
    l.forEach(function (v) { if (v.isIntersecting) { perto.unobserve(v.target); trazer(v.target, true); } });
  }, { rootMargin: '240px' }) : null;
  var olho = perto && new IntersectionObserver(function (l) {
    l.forEach(function (v) {
      if (!v.isIntersecting) return;
      olho.unobserve(v.target);
      var viva = daVez(v.target);
      if (viva && viva.hasAttribute('data-sh-chegada')) chegar(viva);
    });
  }, { threshold: 0.3 });

  function ligar(cena) {
    if (cena._shViva || !perto) return;
    cena._shViva = true;
    var bloco = cena.closest(LINK), zona = cena._zona = cena.closest(BLOCO) || cena;
    zona.addEventListener('pointerenter', function (e) { var v = daVez(cena); if (v && e.pointerType === 'mouse') mexer(v); });
    zona.addEventListener('pointerleave', function (e) { var v = daVez(cena); if (v && e.pointerType === 'mouse') fechar(v); });
    if (!bloco) cena.addEventListener('pointerdown', function (e) { var v = daVez(cena); if (v && e.pointerType !== 'mouse') tocar(v); });
    if (!parado()) { var img = imagem(cena); if (img) img.setAttribute('data-sh-parada', 'espera'); }
    perto.observe(cena);
    // longe da tela, a imagem parada não precisa ficar escondida à espera
    setTimeout(function () { var i = imagem(cena); if (i && !i._url) i.removeAttribute('data-sh-parada'); }, PACIENCIA);
  }
  function refresh(raiz) {
    raiz = raiz || document;
    if (raiz.matches && raiz.matches(CENA)) ligar(raiz);
    Array.prototype.forEach.call(raiz.querySelectorAll(CENA), ligar);
  }
  function cadaUma(fn) { Array.prototype.forEach.call(document.querySelectorAll(CENA), fn); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { refresh(); }); else refresh();
  new MutationObserver(function (mudancas) {
    var tema = false;
    mudancas.forEach(function (m) {
      if (m.type === 'attributes') {
        if (m.target === document.documentElement) tema = true;
        else if (m.attributeName === 'data-sh-viva') refresh(m.target);
        else if (m.attributeName === 'src' && m.target._url) { // também com as peças ainda a caminho: senão chegariam as da cena de antes
          largar(m.target); trazer(m.target.parentNode, true); }
        return;
      }
      m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.namespaceURI === 'http://www.w3.org/1999/xhtml') refresh(n); });
    });
    if (tema) cadaUma(function (cena) { if (Array.prototype.some.call(cena.children, function (i) { return i._url; })) { trazer(cena, false); var v = daVez(cena); if (v) { assentar(v); encaixar(v); } } });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sh-viva', 'src', 'data-theme'] });
  // quem liga "menos movimento" com a página aberta vê a imagem parada na hora
  reduz.addEventListener('change', function () { cadaUma(function (cena) { if (reduz.matches) Array.prototype.forEach.call(cena.children, function (i) { if (i._url) largar(i); }); else trazer(cena, false); }); });

  window.ShalomScene = {
    refresh: refresh,
    play: function (cena) { var v = daVez(cena); if (v) tocar(v); },
    replay: function (cena) { var v = daVez(cena); if (v) chegar(v); }
  };
}(window, document));
