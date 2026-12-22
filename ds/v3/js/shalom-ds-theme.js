/* ==========================================================================
   Shalom DS — motor de tema
   Um evento escolhe poucas cores (a semente). Daqui sai o tema inteiro, claro
   e escuro, com o contraste já corrigido.

     ShalomTheme.build(semente)      → { claro, escuro, fundo, relatorio }
     ShalomTheme.css(slug, tema)     → o CSS pronto para copiar
     ShalomTheme.contrast(a, b)      → razão WCAG entre dois hexes

   Quem usa: scripts/gerar-tokens.mjs (temas com "$semente" em tokens.json) e
   a página Temas do Hub. É o mesmo código nos dois, então o que se vê no Hub
   é o que sai no arquivo.

   Semente. Só `acao` e `luz` são obrigatórias; o resto o motor deduz.
     acao       cor do botão principal e dos links
     luz        cor que acende os ícones e o botão de acento
     pagina     fundo da página            apoio      bloco quieto
     rebaixo    trilho, área rebaixada     frio       bloco principal
     quente     bloco de acolhida          destaque   bloco de destaque raro
     profundo   bloco noturno              noite      fundo no escuro
     acaoNoite  botão principal no escuro
     ajustes    { claro: {…}, escuro: {…} } valores finais que vencem o motor

   As contas são em OKLCH: mexer na claridade não muda o matiz.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------ cor */
  const grampo = (v, a, b) => Math.min(b, Math.max(a, v));
  const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const gama = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

  function rgb(hex) {
    let h = String(hex).trim().replace('#', '');
    if (h.length === 3) h = [...h].map((x) => x + x).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`cor inválida: ${hex}`);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  const paraHex = (v) => '#' + v.map((c) => Math.round(grampo(c, 0, 255)).toString(16).padStart(2, '0')).join('');

  function lch(hex) {
    const [r, g, b] = rgb(hex).map((c) => linear(c / 255));
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { L, C: Math.hypot(A, B), H: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  }
  function cruRgb(L, C, H) {
    const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  }
  /* Fora do que a tela mostra, tira croma até caber. O matiz não muda. */
  function cor(L, C, H) {
    L = grampo(L, 0, 1);
    let c = C;
    for (let i = 0; i < 40; i++) {
      const v = cruRgb(L, c, H);
      if (v.every((x) => x >= -0.0005 && x <= 1.0005)) break;
      c *= 0.93;
    }
    return paraHex(cruRgb(L, c, H).map((x) => 255 * gama(grampo(x, 0, 1))));
  }
  const luminancia = (hex) => { const [r, g, b] = rgb(hex).map((c) => linear(c / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  function contraste(a, b) { const x = luminancia(a), y = luminancia(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  const mistura = (a, b, q) => { const x = rgb(a), y = rgb(b); return paraHex(x.map((v, i) => v + (y[i] - v) * q)); };
  const clareia = (hex, d) => { const c = lch(hex); return cor(c.L + d, c.C, c.H); };
  const tripla = (hex) => rgb(hex).join(' ');
  const veu = (hex, q) => `rgb(${tripla(hex)} / ${q})`;

  /* Anda na claridade até passar do mínimo contra TODOS os fundos. */
  function ajusta(hex, fundos, minimo) {
    const c = lch(hex);
    const pior = (h) => Math.min(...fundos.map((f) => contraste(h, f)));
    if (pior(hex) >= minimo) return hex;
    const rumo = fundos.reduce((s, f) => s + luminancia(f), 0) / fundos.length > 0.18 ? -1 : 1;
    for (let i = 1; i <= 100; i++) {
      const h = cor(c.L + rumo * i * 0.01, c.C, c.H);
      if (pior(h) >= minimo) return h;
    }
    return rumo < 0 ? '#000000' : '#ffffff';
  }
  const tintaSobre = (fundo, escura, clara = '#ffffff') => (contraste(clara, fundo) >= 4.5 ? clara : contraste(escura, fundo) >= contraste(clara, fundo) ? escura : clara);

  /* --------------------------------------------------------------- motor */
  function build(s) {
    if (!s || !s.acao || !s.luz) throw new Error('A semente precisa de acao e luz.');
    const A = lch(s.acao), Z = lch(s.luz), cromaA = Math.min(A.C, 0.12);
    const meio = (() => { let d = Z.H - A.H; if (d > 180) d -= 360; if (d < -180) d += 360; return (Z.H - d * 0.2 + 360) % 360; })();

    /* claro ---------------------------------------------------------- */
    const p = s.pagina || '#ffffff';
    const c = {
      pagina: p, apoio: s.apoio || mistura(p, s.acao, 0.05), rebaixo: s.rebaixo || mistura(p, s.acao, 0.1),
      frio: s.frio || cor(0.962, Math.min(cromaA, 0.025), A.H), quente: s.quente || cor(0.968, Math.min(Z.C, 0.045), Z.H),
      destaque: s.destaque || cor(0.942, 0.036, meio), profundo: s.profundo || cor(0.27, Math.min(A.C, 0.085), A.H),
      alto: mistura(p, '#ffffff', 0.75),
    };
    c.marcado = mistura(p, s.acao, 0.15); c.sutil = mistura(c.pagina, c.frio, 0.6);
    const fundos = [c.pagina, c.apoio, c.rebaixo, c.frio, c.quente, c.destaque, c.alto, c.marcado];
    c.forte = ajusta(cor(0.24, Math.min(A.C, 0.06), A.H), fundos, 10);
    c.texto = ajusta(cor(0.36, Math.min(A.C, 0.035), A.H), fundos, 7);
    c.suave = ajusta(cor(0.5, Math.min(A.C, 0.03), A.H), fundos, 4.6);
    c.acao = s.acao; c.naAcao = tintaSobre(c.acao, c.forte);
    const passo = c.naAcao === '#ffffff' ? -0.055 : 0.05;
    c.link = ajusta(s.acao, fundos, 4.6); c.linkForte = clareia(c.link, -0.06);
    c.luz = s.luz; c.naLuz = tintaSobre(c.luz, cor(0.2, 0.04, A.H)); c.luzTexto = ajusta(s.luz, fundos, 4.6);
    c.limite = ajusta(cor(0.64, Math.min(A.C, 0.03), A.H), [c.pagina, c.apoio, c.alto, c.rebaixo], 3.1);
    c.sombra = cor(0.33, Math.min(A.C, 0.07), A.H);
    const claro = papeis({ ...c, tom: s.acao, acaoHover: clareia(c.acao, passo), acaoAtiva: clareia(c.acao, passo * 1.9),
      naSec: c.link, foco: ajusta(s.acao, fundos, 3.1), icone: ajusta(cor(0.32, Math.min(A.C, 0.08), A.H), fundos, 7),
      tons: [0.07, 0.13, 0.09, 0.14, 0.1, 0.16, 0.22, 0.08, 0.14], brilho: ['255 255 255', '0.5'], campo: c.alto, escolhida: c.alto,
      sombras: [0.06, 0.2], veu: c.sombra, forcaVeu: [0.7, 0.74, 0.81, 0.88] });

    /* escuro ---------------------------------------------------------- */
    const n = s.noite || cor(0.225, Math.min(A.C, 0.045), A.H), N = lch(n), croma = Math.max(N.C, 0.012);
    const sobe = (d, q = 1) => cor(N.L + d, Math.min(croma * q, 0.07), N.H);
    const e = {
      pagina: n, apoio: sobe(0.05, 1.05), rebaixo: sobe(0.1, 1.05), alto: sobe(0.095, 1.1), marcado: sobe(0.14, 1.3), escolhida: sobe(0.24, 1.2),
      sutil: sobe(0.028), campo: sobe(0.022), frio: sobe(0.085, 1.3), quente: cor(N.L + 0.1, 0.03, Z.H), destaque: cor(N.L + 0.1, 0.034, meio),
      profundo: s.profundo ? mistura(s.profundo, n, 0.2) : sobe(0.03, 1.4),
    };
    const fundosE = [e.pagina, e.apoio, e.rebaixo, e.alto, e.marcado, e.frio, e.quente, e.destaque, e.campo];
    const tomE = cor(0.9, Math.min(A.C, 0.045), s.acaoNoite ? lch(s.acaoNoite).H : A.H);
    e.forte = cor(0.975, 0.008, lch(tomE).H); e.texto = ajusta(cor(0.915, 0.018, lch(tomE).H), fundosE, 7); e.suave = ajusta(cor(0.775, 0.03, lch(tomE).H), fundosE, 4.6);
    e.acao = s.acaoNoite || ajusta(cor(0.81, Math.min(A.C, 0.095), A.H), fundosE, 4.6);
    e.naAcao = tintaSobre(e.acao, n, '#ffffff'); if (contraste(e.naAcao, e.acao) < 4.5) e.naAcao = '#000000';
    e.link = ajusta(s.acaoNoite || cor(0.83, Math.min(A.C, 0.085), A.H), fundosE, 4.6); e.linkForte = clareia(e.link, 0.05);
    e.luz = ajusta(Z.L < 0.72 ? cor(0.78, Z.C, Z.H) : s.luz, [n], 4.6); e.naLuz = tintaSobre(e.luz, n); e.luzTexto = ajusta(e.luz, fundosE, 4.6);
    e.limite = ajusta(cor(0.6, 0.035, N.H), [e.pagina, e.apoio, e.campo, e.rebaixo, e.alto], 3.1);
    const escuro = papeis({ ...e, tom: tomE, acaoHover: clareia(e.acao, 0.04), acaoAtiva: clareia(e.acao, 0.075),
      naSec: ajusta(clareia(tomE, 0.02), fundosE, 7), foco: e.acao, icone: cor(0.925, 0.03, lch(tomE).H),
      tons: [0.09, 0.16, 0.13, 0.13, 0.13, 0.2, 0.28, 0.1, 0.18], brilho: [tripla(e.acao), '0.1'],
      sombras: [0.3, 0.6], veu: mistura(n, '#000000', 0.65), forcaVeu: [0.74, 0.78, 0.84, 0.9] });

    /* dentro do bloco noturno e do inverso: igual nos dois esquemas -------- */
    const f = c.profundo, luzF = ajusta(clareia(s.luz, Math.max(0, 0.82 - Z.L)), [f, escuro['--sh-surface-inverse']], 4.6), tomF = cor(0.93, 0.025, lch(f).H);
    const tintaF = '#ffffff', suaveF = ajusta(cor(0.83, 0.035, lch(f).H), [f, escuro['--sh-surface-inverse'], escuro['--sh-tile-deep']].map((b) => mistura(b, tomF, 0.18)), 4.6);
    const fundo = {
      '--sh-tone-rgb': tripla(tomF), '--sh-surface-hover': veu(tomF, 0.1), '--sh-surface-active': veu(tomF, 0.18), '--sh-surface-tone': veu(tomF, 0.14),
      '--sh-text-strong': tintaF, '--sh-text-default': clareia(tomF, 0.01), '--sh-text-muted': suaveF, '--sh-text-link': luzF, '--sh-text-link-hover': clareia(luzF, 0.05), '--sh-text-link-visited': luzF,
      '--sh-text-brand': suaveF, '--sh-text-accent': luzF, '--sh-border-hair': veu(tomF, 0.16), '--sh-border-subtle': 'transparent', '--sh-border-default': 'transparent',
      '--sh-border-control': suaveF, '--sh-border-strong': suaveF, '--sh-border-indicator': suaveF, '--sh-border-brand': suaveF, '--sh-border-accent': luzF, '--sh-focus-color': luzF,
      '--sh-action-primary-bg': clareia(tomF, 0.03), '--sh-action-primary-bg-hover': tintaF, '--sh-action-primary-bg-active': tomF, '--sh-action-primary-fg': f, '--sh-action-primary-border': 'transparent',
      '--sh-action-secondary-bg': veu(tomF, 0.14), '--sh-action-secondary-bg-hover': veu(tomF, 0.22), '--sh-action-secondary-bg-active': veu(tomF, 0.3), '--sh-action-secondary-fg': tintaF, '--sh-action-secondary-border': 'transparent',
      '--sh-action-ghost-fg': tomF, '--sh-action-ghost-bg-hover': veu(tomF, 0.1), '--sh-action-ghost-bg-active': veu(tomF, 0.18), '--sh-icon-ink': tomF, '--sh-icon-light': luzF, '--sh-dove-ink': luzF,
    };

    for (const m of [claro, escuro]) Object.assign(m, { '--sh-text-inverse': fundo['--sh-text-default'], '--sh-tile-on-deep': fundo['--sh-text-default'], '--sh-tile-on-deep-muted': suaveF });

    const aj = s.ajustes || {};
    Object.assign(claro, aj.claro); Object.assign(escuro, aj.escuro); Object.assign(fundo, aj.fundo);
    return { claro, escuro, fundo, relatorio: relata(claro, escuro, fundo) };
  }

  function papeis(x) {
    const t = x.tons, sombra = tripla(x.veu);
    return {
      '--sh-tone-rgb': tripla(x.tom), '--sh-shadow-rgb': sombra, '--sh-shadow-float': `0 2px 6px rgb(${sombra} / ${x.sombras[0]}), 0 18px 44px -12px rgb(${sombra} / ${x.sombras[1]})`,
      '--sh-surface-page': x.pagina, '--sh-surface-default': x.apoio, '--sh-surface-sunken': x.rebaixo, '--sh-surface-raised': x.alto, '--sh-surface-subtle': x.sutil, '--sh-surface-field': x.campo, '--sh-surface-marked': x.escolhida,
      '--sh-surface-selected': x.marcado, '--sh-surface-hover': veu(x.tom, t[0]), '--sh-surface-active': veu(x.tom, t[1]), '--sh-surface-tone': veu(x.tom, t[2]), '--sh-surface-disabled': x.rebaixo, '--sh-surface-inverse': x.profundo,
      '--sh-surface-brand': x.acao, '--sh-surface-brand-subtle': x.marcado, '--sh-surface-accent': x.luz, '--sh-surface-accent-subtle': x.quente, '--sh-surface-accent-border': x.luzTexto,
      '--sh-surface-sheen': `linear-gradient(100deg, transparent 0%, ${veu(x.luz, 0.16)} 50%, transparent 100%)`,
      '--sh-surface-scrim': `rgb(${sombra} / ${x.forcaVeu[0]})`, '--sh-glass-veil': `rgb(${sombra} / ${x.forcaVeu[1]})`, '--sh-glass-veil-hover': `rgb(${sombra} / ${x.forcaVeu[2]})`, '--sh-glass-veil-active': `rgb(${sombra} / ${x.forcaVeu[3]})`, '--sh-glass-solid': `rgb(${sombra} / 1)`,
      '--sh-tile-cool': x.frio, '--sh-tile-warm': x.quente, '--sh-tile-quiet': x.apoio, '--sh-tile-blush': x.destaque, '--sh-tile-deep': x.profundo,
      '--sh-icon-ink': x.icone, '--sh-icon-light': x.luz, '--sh-glow-rgb': x.brilho[0], '--sh-glow-strength': x.brilho[1],
      '--sh-text-strong': x.forte, '--sh-text-default': x.texto, '--sh-text-muted': x.suave, '--sh-text-placeholder': x.suave, '--sh-text-disabled': x.suave, '--sh-text-link': x.link, '--sh-text-link-hover': x.linkForte, '--sh-text-link-visited': x.linkForte,
      '--sh-text-brand': x.link, '--sh-text-accent': x.luzTexto, '--sh-text-on-brand': x.naAcao, '--sh-text-on-brand-muted': x.naAcao, '--sh-text-on-brand-link': x.naAcao, '--sh-text-on-brand-link-hover': x.naAcao, '--sh-text-on-accent': x.naLuz,
      '--sh-border-hair': veu(x.tom, t[3]), '--sh-border-control': x.limite, '--sh-border-strong': x.suave, '--sh-border-indicator': x.suave, '--sh-border-brand': x.link, '--sh-border-accent': x.luzTexto, '--sh-border-on-brand-strong': x.naAcao, '--sh-border-inverse': x.suave, '--sh-border-disabled': x.rebaixo,
      '--sh-action-primary-bg': x.acao, '--sh-action-primary-bg-hover': x.acaoHover, '--sh-action-primary-bg-active': x.acaoAtiva, '--sh-action-primary-fg': x.naAcao,
      '--sh-action-secondary-bg': veu(x.tom, t[4]), '--sh-action-secondary-bg-hover': veu(x.tom, t[5]), '--sh-action-secondary-bg-active': veu(x.tom, t[6]), '--sh-action-secondary-fg': x.naSec,
      '--sh-action-ghost-fg': x.naSec, '--sh-action-ghost-bg-hover': veu(x.tom, t[7]), '--sh-action-ghost-bg-active': veu(x.tom, t[8]),
      '--sh-action-accent-bg': x.luz, '--sh-action-accent-bg-hover': clareia(x.luz, 0.03), '--sh-action-accent-bg-active': clareia(x.luz, 0.06), '--sh-action-accent-fg': x.naLuz,
      '--sh-action-disabled-bg': x.rebaixo, '--sh-action-disabled-fg': x.suave,
      '--sh-focus-halo': x.pagina, '--sh-focus-color': x.foco, '--sh-focus-on-brand': x.naAcao, '--sh-dove-ink': x.luzTexto, '--sh-dove-watermark': x.limite,
    };
  }

  /* ------------------------------------------------------------ relatório */
  /* Só pares que a pessoa vê. `minimo` 4,5 para texto, 3 para limite e foco. */
  const PARES = [
    ['Título na página', 'text-strong', 'surface-page', 4.5], ['Texto na página', 'text-default', 'surface-page', 4.5], ['Texto de apoio no bloco quieto', 'text-muted', 'surface-default', 4.5],
    ['Texto de apoio no bloco principal', 'text-muted', 'tile-cool', 4.5], ['Texto de apoio na acolhida', 'text-muted', 'tile-warm', 4.5], ['Texto de apoio no destaque', 'text-muted', 'tile-blush', 4.5], ['Texto de apoio no rebaixado', 'text-muted', 'surface-sunken', 4.5],
    ['Texto do botão principal', 'action-primary-fg', 'action-primary-bg', 4.5], ['Botão principal apertado', 'action-primary-fg', 'action-primary-bg-active', 4.5], ['Texto do botão de acento', 'action-accent-fg', 'action-accent-bg', 4.5],
    ['Link na página', 'text-link', 'surface-page', 4.5], ['Texto de acento', 'text-accent', 'surface-page', 4.5], ['Contorno do campo', 'border-control', 'surface-field', 3], ['Foco na página', 'focus-color', 'surface-page', 3],
  ];
  const hexOuNada = (v) => (/^#[0-9a-f]{3,6}$/i.test(v || '') ? v : null);
  function relata(claro, escuro, fundo) {
    const out = [];
    for (const [esquema, m] of [['claro', claro], ['escuro', escuro]]) {
      for (const [nome, a, b, minimo] of PARES) {
        const x = hexOuNada(m['--sh-' + a]), y = hexOuNada(m['--sh-' + b]);
        if (x && y) out.push({ esquema, nome, frente: x, atras: y, valor: contraste(x, y), minimo, ok: contraste(x, y) >= minimo });
      }
      const d = hexOuNada(m['--sh-tile-deep']);
      if (d) for (const [nome, k] of [['Texto no bloco noturno', '--sh-text-default'], ['Texto de apoio no bloco noturno', '--sh-text-muted']]) {
        const x = hexOuNada(fundo[k]); if (x) out.push({ esquema, nome, frente: x, atras: d, valor: contraste(x, d), minimo: 4.5, ok: contraste(x, d) >= 4.5 });
      }
    }
    return out;
  }

  /* ----------------------------------------------------------------- css */
  function css(slug, tema) {
    const lista = (o, r) => Object.entries(o).map(([k, v]) => `${r}${k}: ${v};`).join('\n');
    const t = `[data-sh-theme="${slug}"]`, sup = ['inverse', 'deep'];
    const dentro = (raiz) => sup.map((x) => x === 'deep' ? ':is([data-sh-surface="deep"], .sh-tile--deep)' : `[data-sh-surface="${x}"]`).flatMap((x) => [`${raiz} ${x}`, `${raiz}${x}`]).join(',\n  ');
    const auto = `:root[data-theme="auto"]`;
    // O esquema também vale num trecho: um bloco claro na página escura, um bloco escuro dentro do tema.
    const trecho = (qual) => `:where(${t}) [data-theme="${qual}"]:where(:not([data-sh-theme]))`;
    const fora = `${t}:where(:not([data-theme="light"]))`;
    return [`/* Tema ${slug} · gerado pelo Shalom DS 3. Para mudar, volte à página Temas. */`, '@layer sh.theme {', `  ${t}, ${trecho('light')} {`, lista(tema.claro, '    '), '  }',
      '  @media (prefers-color-scheme: dark) {', `    ${auto}${t}, ${auto} ${fora} {`, lista(tema.escuro, '      '), '    }', '  }',
      `  [data-theme="dark"]${t}, [data-theme="dark"] ${fora}, ${trecho('dark')} {`, lista(tema.escuro, '    '), '  }', `  ${dentro(t)} {`, lista(tema.fundo, '    '), '  }', '}', ''].join('\n');
  }

  global.ShalomTheme = { build, css, contrast: contraste, fit: ajusta, mix: mistura };
})(typeof globalThis !== 'undefined' ? globalThis : window);
