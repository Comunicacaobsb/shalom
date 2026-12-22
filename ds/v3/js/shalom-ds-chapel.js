/* ==========================================================================
   Shalom DS — Lote K: o vitral da Capela Kyrios
   Ondas de vidro que vão do azul ao fogo. Desenho próprio, feito por conta,
   inspirado no vitral real. Cada hora é uma fatia, e as ondas continuam de
   uma hora para a outra.

     <script src="/ds/v3/js/shalom-ds-chapel.js" defer></script>

   CONTRATO
     <div class="sh-vitral" data-sh-vitral="6-22"
          data-sh-vitral-state="2,2,1,0,…" role="group" aria-label="…"></div>
       6-22        da primeira à última hora
       state       uma posição por hora: 0 ninguém, 1 falta uma, 2 completa
       data-sh-vitral-mine="21"   horas de quem está vendo (lista)
     <span data-sh-vitral-art="6-14"></span>    só o desenho, decorativo
     <svg data-sh-olive viewBox="0 0 240 300"></svg>   ramo de oliveira

   Evento: sh:vitral-select { hour, state } quando a pessoa escolhe uma hora.
   Programa: ShalomChapel.update(el) depois de mudar os atributos.
   Sem este arquivo a tela precisa de uma lista de horas em texto; ela é a
   versão completa, o vitral é o jeito bonito de ver a mesma lista.
   ========================================================================== */
(() => {
  const ALT = 260, FILAS = 12, acaso = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  // faixas que engrossam e afinam: cada onda tem o seu passo
  const onda = (f, u) => f <= 0 ? 0 : f >= FILAS ? ALT : (f / FILAS) * ALT + 6.5 * Math.sin(u * (.7 + acaso(f) * .5) + f * 2.3) + 4 * Math.sin(u * .33 + f * 1.1);
  // onde o azul vira fogo: baixo de madrugada, alto no nascer e no pôr do sol
  const horizonte = h => .6 + .13 * Math.cos((h - 1) / 24 * Math.PI * 4) + .06 * Math.sin(h * 1.7);
  const cor = (f, u, h) => {
    const s = acaso(f * 13 + Math.floor(u * 3) * 7), t = (f + .5) / FILAS - horizonte(h) + (s - .5) * .14;
    if (acaso(f * 31 + Math.floor(u * 2) * 17) > .94) return 'var(--sh-vitral-7)';
    return `var(--sh-vitral-${t < -.42 ? 1 : t < -.27 ? 2 : t < -.13 ? 3 : t < -.03 ? 4 : t < .05 ? 5 : t < .15 ? 6 : t < .22 ? 7 : t < .32 ? 8 : 9})`;
  };
  const linha = (f, a, b, volta) => { const p = []; for (let i = 0; i <= 8; i++) { const u = a + (b - a) * (volta ? 8 - i : i) / 8; p.push([u, onda(f, u)]); } return p; };
  // fatia de a até b (em horas); a divisa entre duas horas é um corte inclinado, igual dos dois lados
  function fatia(a, b, ini, fim) {
    const X = u => ((u - a) / (b - a) * 100).toFixed(1); let s = '';
    const divisa = (f, h) => { if (h <= ini || h >= fim) return [h, h]; const m = h + (acaso(f * 5 + h * 11) - .5) * .5, i = (acaso(f * 17 + h * 29) - .5) * .44; return [m + i, m - i]; };
    for (let f = 0; f < FILAS; f++) {
      const cortes = [divisa(f, a)];
      for (let h = a; h < b; h++) { if (acaso(f * 3 + h * 19) > .7) { const c = h + .5, i = acaso(f + h * 23) > .5 ? .1 : -.1; cortes.push([c + i, c - i]); } if (h + 1 < b) cortes.push(divisa(f, h + 1)); }
      cortes.push(divisa(f, b));
      for (let i = 0; i < cortes.length - 1; i++) {
        const [c1, c2] = cortes[i], [d1, d2] = cortes[i + 1], p = [...linha(f, c1, d1), ...linha(f + 1, c2, d2, true)];
        s += `<path style="--c:${cor(f, Math.max(c1, c2) + .02, (a + b) / 2)};--n:${FILAS - f}" d="M${p.map(([u, y]) => X(u) + ' ' + y.toFixed(1)).join('L')}Z"/>`;
      }
    }
    // o chumbo grosso passa um pouco da divisa, para a hora vizinha não o cortar
    const e = Math.max(ini, a - .5), d = Math.min(fim, b + .5);
    for (const f of [3, 6, 9]) s += `<path class="sh-vitral__lead" d="M${linha(f, e, d).map(([u]) => X(u) + ' ' + (f / FILAS * ALT + 13 * Math.sin(u * .55 + f * 1.4)).toFixed(1)).join('L')}"/>`;
    return `<svg class="sh-vitral__glass" viewBox="0 0 100 ${ALT}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
  }

  /* ramo de oliveira: está na madeira do presbitério e na túnica do ícone */
  function ramo(el) {
    let s = '<path d="M236 -4C196 70 150 120 96 160S20 236 6 300" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
    const p = t => { const q = 1 - t, B = (a, b, c, d) => q * q * q * a + 3 * q * q * t * b + 3 * q * t * t * c + t * t * t * d; return [B(236, 180, 60, 6), B(-4, 110, 170, 300)]; };
    for (let i = 1; i < 15; i++) for (const l of [1, -1]) { if (acaso(i * 7 + l) < .12) continue; const [x, y] = p(i / 15 + l * .012), g = 128 + l * (38 + acaso(i + l * 3) * 26), c = 34 + acaso(i * 3 + l) * 20, w = 5 + acaso(i * 5) * 2.4; s += `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(0)})" d="M0 0Q${c * .45} ${-w} ${c} 0Q${c * .45} ${w} 0 0Z" fill="currentColor" opacity="${(.62 + acaso(i * 9 + l) * .38).toFixed(2)}"/>`; }
    el.innerHTML = s;
  }


  const TEXTO = ['livre', 'falta 1', ''], FALA = ['livre, ninguém ainda', 'falta uma pessoa', 'completa'];
  const numeros = (t) => (t || '').split(',').filter((x) => x.trim() !== '').map(Number);
  const horas = (el) => (el.dataset.shVitral || '6-22').split('-').map(Number);

  function pinta(el) {
    const [a] = horas(el), estado = numeros(el.dataset.shVitralState), minhas = new Set(numeros(el.dataset.shVitralMine));
    el.querySelectorAll('.sh-vitral__hour').forEach((h, i) => {
      const n = estado[i] ?? 0, meu = minhas.has(a + i);
      h.dataset.shLight = n; h.setAttribute('aria-pressed', String(el.dataset.shVitralHour === String(a + i)));
      h.querySelector('small').textContent = meu ? 'você' : TEXTO[n];
      h.setAttribute('aria-label', `${a + i}h às ${a + i + 1}h, ${meu ? 'sua hora' : FALA[n]}`);
    });
  }
  function monta(el, c) {
    const [a, b] = horas(el), foco = el.contains(document.activeElement) ? document.activeElement.dataset.hour : null;
    padrao(el, '--sh-vitral-cols', c); padrao(el, '--sh-vitral-height', c >= b - a ? '14rem' : c >= 8 ? '9rem' : '6.5rem');
    el.innerHTML = Array.from({ length: b - a }, (_, i) => { const l = a + i - i % c; return `<button class="sh-vitral__hour" type="button" data-hour="${a + i}">${fatia(a + i, a + i + 1, l, l + c)}<b>${a + i}h</b><small></small></button>`; }).join('');
    pinta(el); if (foco) el.querySelector(`[data-hour="${foco}"]`)?.focus();
  }
  // o que quem usa definiu vence: o script só escreve no vazio (ou por cima do que ele mesmo escreveu)
  function padrao(el, nome, valor) {
    const meu = el.shMeu || (el.shMeu = {});
    if (meu[nome] !== undefined && el.style.getPropertyValue(nome) === meu[nome]) el.style.removeProperty(nome);
    if (getComputedStyle(el).getPropertyValue(nome).trim()) return;
    el.style.setProperty(nome, valor); meu[nome] = String(valor);
  }
  function liga(el) {
    if (el.shVitral) return; const [a, b] = horas(el), n = b - a;
    // nunca mais colunas que horas, nem botão abaixo de 44px: o que não cabe vai para outra linha
    const colunas = (w) => {
      const meu = el.shMeu?.['--sh-vitral-cols'], autor = getComputedStyle(el).getPropertyValue('--sh-vitral-cols').trim();
      if (autor && autor !== meu && +autor > 0) return +autor;
      const c = w > 780 ? (w / n >= 44 ? n : 12) : w > 480 ? 8 : 4;
      return Math.max(1, Math.min(c, n, w ? Math.floor(w / 44) : c));
    };
    el.shVitral = colunas(el.clientWidth); monta(el, el.shVitral);
    new ResizeObserver(([e]) => { const c = colunas(e.contentRect.width); if (e.contentRect.width && c !== el.shVitral) monta(el, el.shVitral = c); }).observe(el);
    // acende uma vez, quando aparece
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.shDim = '';
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => delete el.dataset.shDim, 260); } }, { threshold: 0.25 }).observe(el);
    }
    el.addEventListener('click', (e) => {
      const h = e.target.closest('.sh-vitral__hour'); if (!h) return;
      el.dataset.shVitralHour = h.dataset.hour; pinta(el);
      el.dispatchEvent(new CustomEvent('sh:vitral-select', { bubbles: true, detail: { hour: Number(h.dataset.hour), state: Number(h.dataset.shLight) } }));
    });
  }
  function refresh(r = document) {
    r.querySelectorAll('[data-sh-vitral]').forEach(liga);
    r.querySelectorAll('[data-sh-vitral-art]:empty').forEach((e) => { const [a, b] = e.dataset.shVitralArt.split('-').map(Number); e.innerHTML = fatia(a, b, a, b); });
    r.querySelectorAll('[data-sh-olive]:empty').forEach(ramo);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => refresh()); else refresh();
  window.ShalomChapel = { refresh, update: pinta, art: fatia };
})();
