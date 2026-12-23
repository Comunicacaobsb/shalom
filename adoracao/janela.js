/* A janela da semana · Capela Kyrios
   Um vitral só para a semana inteira: 7 dias por 16 horas, um vidro por hora.
   Com adorador, o vidro acende. Sem ninguém, fica apagado, com a hora escrita.

   As ondas e as nove cores são as do sh-vitral (ds/v3/js/shalom-ds-chapel.js), que
   mostra um dia. Aqui o desenho cobre a semana: candidato a entrar no Shalom DS.

     Janela.montar(el, { dias, horas, celula, agora, aoEscolher })
       dias      [{ ds, nome, curto }]          na ordem em que aparecem
       horas     [6, 7, … 21]
       celula    (ds, hora) => { luz, tipo, espera, fala }
                 luz 0 ninguém, 1 uma pessoa, 2 acesa; tipo 'normal', 'missa' ou 'recolhido';
                 espera: a hora ainda precisa de alguém, e aparece escrita no vidro
       agora     { ds, hora }                   marca o dia e a hora de agora
       aoEscolher(ds, hora)                     toque, Enter ou espaço num vidro
     Janela.trecho(dia, hora)                   um pedaço da janela, com o vidro escolhido marcado, para a folha

   No computador os dias são linhas. No celular a janela fica de pé: os dias são colunas. */
(() => {
  const K = 24; // altura de uma camada, em unidades do desenho
  const acaso = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // Divisa entre camadas: cada onda tem o seu passo. A primeira e a última são retas.
  const onda = (f, u, N) => (f <= 0 ? 0 : f >= N ? N * K : f * K + K * (0.27 * Math.sin(u * (0.7 + acaso(f) * 0.5) + f * 2.3) + 0.15 * Math.sin(u * 0.33 + f * 1.1)));
  // Corte inclinado entre duas colunas, igual dos dois lados.
  const corte = (f, c, C) => {
    if (c <= 0 || c >= C) return [c, c];
    const meio = c + (acaso(f * 5 + c * 11) - 0.5) * 0.26, i = (acaso(f * 17 + c * 29) - 0.5) * 0.3;
    return [meio + i, meio - i];
  };
  // Onde o azul vira fogo: muda de coluna para coluna, como no vitral de um dia.
  const horizonte = (u, C) => 0.58 + 0.11 * Math.cos((u / C) * Math.PI * 2.6) + 0.05 * Math.sin(u * 1.7);
  const cor = (f, u, N, C) => {
    if (acaso(f * 31 + Math.floor(u * 2) * 17) > 0.95) return 7;
    const t = (f + 0.5) / N - horizonte(u, C) + (acaso(f * 13 + Math.floor(u * 3) * 7) - 0.5) * 0.16;
    return t < -0.4 ? 1 : t < -0.25 ? 2 : t < -0.12 ? 3 : t < -0.03 ? 4 : t < 0.05 ? 5 : t < 0.15 ? 6 : t < 0.22 ? 7 : t < 0.31 ? 8 : 9;
  };

  // O vidro da coluna c, linha r. L = camadas por linha.
  function vidro(c, r, C, R, L) {
    const N = R * L, f0 = r * L, X = (u) => ((u - c) * 100).toFixed(1), Y = (y) => (y - f0 * K).toFixed(1);
    const linha = (f, a, b, volta) => { const p = []; for (let i = 0; i <= 5; i++) { const u = a + ((b - a) * (volta ? 5 - i : i)) / 5; p.push(`${X(u)} ${Y(onda(f, u, N))}`); } return p; };
    let s = '', n = 0;
    for (let f = f0; f < f0 + L; f++) {
      const cortes = [corte(f, c, C)];
      if (acaso(f * 3 + c * 19) > 0.5) { const m = c + 0.36 + acaso(f * 7 + c) * 0.28, i = (acaso(f + c * 23) - 0.5) * 0.34; cortes.push([m + i, m - i]); }
      cortes.push(corte(f, c + 1, C));
      for (let i = 0; i < cortes.length - 1; i++) {
        const [a1, a2] = cortes[i], [b1, b2] = cortes[i + 1];
        s += `<path style="--c:var(--sh-vitral-${cor(f, (a1 + b2) / 2, N, C)});--n:${n++}" d="M${[...linha(f, a1, b1), ...linha(f + 1, a2, b2, true)].join('L')}Z"/>`;
      }
    }
    // O chumbo grosso separa uma linha da outra. Passa da divisa para o vizinho não o cortar.
    const a = Math.max(0, c - 0.5), b = Math.min(C, c + 1.5);
    for (const f of [f0, f0 + L]) if (f > 0 && f < N) s += `<path class="janela__chumbo" d="M${linha(f, a, b).join('L')}"/>`;
    return `<svg class="janela__vidro" viewBox="0 0 100 ${L * K}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
  }

  const ICONE = { missa: 'eucaristia', recolhido: 'ocultar' };

  function desenha(el, o, dePe) {
    const { dias, horas, celula, agora } = o;
    const C = dePe ? dias.length : horas.length, R = dePe ? horas.length : dias.length, L = dePe ? 2 : 3;
    const noDia = (D) => agora && agora.ds === D.ds, naHora = (h) => agora && agora.hora === h;
    const nomeDia = (D) => `<span class="janela__nome" role="${dePe ? 'columnheader' : 'rowheader'}"${noDia(D) ? ' data-agora' : ''} aria-label="${D.nome}${noDia(D) ? ', hoje' : ''}">${dePe ? D.curto : D.nome}</span>`;
    const nomeHora = (h) => `<span class="janela__nome janela__nome--hora" role="${dePe ? 'rowheader' : 'columnheader'}"${naHora(h) ? ' data-agora' : ''}>${h}h</span>`;
    const celulaHTML = (D, h, c, r) => {
      const x = celula(D.ds, h);
      const dentro = x.tipo !== 'normal' ? `<i data-sh-icon="${ICONE[x.tipo]}" data-sh-icon-size="20"></i>` : x.espera ? `<b>${h}h</b>` : '';
      return `<div class="janela__casa" role="gridcell"><button type="button" class="janela__hora" tabindex="-1" data-ds="${D.ds}" data-hora="${h}" data-luz="${x.tipo === 'normal' ? x.luz : x.tipo}" style="--ordem:${c + r}" aria-label="${x.fala}">${vidro(c, r, C, R, L)}${dentro}</button></div>`;
    };
    const topo = dePe ? dias.map(nomeDia) : horas.map(nomeHora);
    const linhas = (dePe ? horas : dias).map((x, r) => `<div class="janela__linha" role="row">${dePe ? nomeHora(x) : nomeDia(x)}${(dePe ? dias : horas).map((y, c) => (dePe ? celulaHTML(y, x, c, r) : celulaHTML(x, y, c, r))).join('')}</div>`);
    el.dataset.forma = dePe ? 'de-pe' : 'deitada';
    el.style.setProperty('--colunas', C);
    el.innerHTML = `<div class="janela__linha janela__topo" role="row"><span role="columnheader" aria-label="${dePe ? 'Hora' : 'Dia'}"></span>${topo.join('')}</div>${linhas.join('')}`;
    const primeira = el.querySelector('.janela__hora[data-luz="0"]') || el.querySelector('.janela__hora');
    if (primeira) primeira.tabIndex = 0;
  }

  function montar(el, o) {
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dePe = () => el.clientWidth < 736;
    let forma = null;
    const refaz = () => {
      const foco = el.contains(document.activeElement) ? document.activeElement.dataset : null;
      desenha(el, el.janela, forma = dePe());
      if (foco && foco.ds) leva(el.querySelector(`[data-ds="${foco.ds}"][data-hora="${foco.hora}"]`));
    };
    const leva = (b) => { if (!b) return; el.querySelectorAll('.janela__hora[tabindex="0"]').forEach((x) => { x.tabIndex = -1; }); b.tabIndex = 0; b.focus(); };
    const nova = !el.janela;
    el.janela = o;
    refaz();
    if (!nova) return;

    new ResizeObserver(() => { if (el.clientWidth && dePe() !== forma) refaz(); }).observe(el);
    // Os vidros acendem uma vez, quando a janela aparece e já se sabe quem está em cada hora.
    if (!calmo) {
      el.dataset.apagada = '';
      new IntersectionObserver(([e], obs) => { if (e.isIntersecting) { obs.disconnect(); setTimeout(() => delete el.dataset.apagada, 200); } }, { threshold: 0.15 }).observe(el);
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('.janela__hora'); if (!b) return;
      leva(b); el.janela.aoEscolher(Number(b.dataset.ds), Number(b.dataset.hora));
    });
    // Uma parada só do Tab; dentro da janela, as setas andam de vidro em vidro.
    el.addEventListener('keydown', (e) => {
      const passo = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key], b = e.target.closest('.janela__hora');
      if (!b || (!passo && e.key !== 'Home' && e.key !== 'End')) return;
      e.preventDefault();
      const linhas = [...el.querySelectorAll('.janela__linha:not(.janela__topo)')].map((l) => [...l.querySelectorAll('.janela__hora')]);
      const r = linhas.findIndex((l) => l.includes(b)), c = linhas[r].indexOf(b);
      leva(passo ? linhas[r + passo[1]]?.[c + passo[0]] : linhas[r][e.key === 'Home' ? 0 : linhas[r].length - 1]);
    });
  }

  // Cinco horas por três dias em volta do escolhido, como na janela deitada. Só ele leva data-escolhido.
  function trecho(dia, hora) {
    const c0 = Math.max(0, Math.min(16 - 5, hora - 2)), r0 = Math.max(0, Math.min(7 - 3, dia - 1));
    // A borda do recorte é cheia de pontas: o desenho cresce um pouco para fora dela, menos onde a janela acaba reta.
    const lado = (ini, max) => (ini === 0 ? '0%' : ini === max ? '100%' : '50%');
    const casas = Array.from({ length: 15 }, (_, i) => {
      const c = c0 + (i % 5), r = r0 + Math.floor(i / 5);
      return `<span class="trecho__casa"${c === hora && r === dia ? ' data-escolhido' : ''}>${vidro(c, r, 16, 7, 3)}</span>`;
    }).join('');
    return `<div class="trecho__vidros" style="transform-origin:${lado(c0, 11)} ${lado(r0, 4)}">${casas}</div>`;
  }

  window.Janela = { montar, trecho };
})();
