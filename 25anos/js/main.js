/* 25 Anos Shalom Brasília
   1. o ramo de ipê: a "assinatura" da página, desenhado em SVG com as cores do Shalom DS;
   2. o ano do jubileu: cada encontro é uma florada do ramo;
   3. a chegada: o ramo cresce e o vitral acende uma vez, quando aparecem. */

/* ---------- 1. O ramo de ipê ---------- */
/* Mesmo jeito das cenas do sistema: galho em tinta, flor chapada, uma só em laranja.
   Nada aqui informa sozinho: o que o ramo mostra está sempre escrito ao lado. */
var Ipe = (function () {
  // sorteio que dá sempre o mesmo resultado: o desenho não muda de uma visita para outra
  function acaso(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
  function f(n) { return n.toFixed(1); }

  // galho que afina: uma fita em volta da linha, grossa em e0 e fina em e1
  function galho(pontos, e0, e1) {
    var ida = [], volta = [], n = pontos.length - 1;
    pontos.forEach(function (p, i) {
      var a = pontos[Math.max(0, i - 1)], b = pontos[Math.min(n, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], c = Math.hypot(dx, dy) || 1;
      var meia = (e0 + (e1 - e0) * i / n) / 2 * (1 + Math.sin(i * 1.3 + e0) * 0.07);
      ida.push(f(p[0] - dy / c * meia) + ' ' + f(p[1] + dx / c * meia));
      volta.unshift(f(p[0] + dy / c * meia) + ' ' + f(p[1] - dx / c * meia));
    });
    return '<path class="ipe__galho" d="M' + ida.concat(volta).join('L') + 'Z"/>';
  }

  // linha curva de a até b, puxada para c
  function curva(a, c, b) {
    var p = [];
    for (var i = 0; i <= 10; i++) { var t = i / 10, q = 1 - t; p.push([q * q * a[0] + 2 * q * t * c[0] + t * t * b[0], q * q * a[1] + 2 * q * t * c[1] + t * t * b[1]]); }
    return p;
  }

  // cinco pétalas redondas e um miolo: [x, y, raio] de cada uma
  function petalas(x, y, r, s) {
    var giro = acaso(s) * 1.2, t = [[x, y, r * 0.5]];
    for (var k = 0; k < 5; k++) {
      var a = giro + k * Math.PI * 2 / 5;
      t.push([x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * (0.4 + acaso(s + k) * 0.1)]);
    }
    return t;
  }
  function flor(ps, classe) {
    return '<path class="' + (classe || 'ipe__flor') + '" d="' + ps.map(function (p) {
      return 'M' + f(p[0] - p[2]) + ' ' + f(p[1]) + 'a' + f(p[2]) + ' ' + f(p[2]) + ' 0 1 0 ' + f(p[2] * 2) + ' 0a' + f(p[2]) + ' ' + f(p[2]) + ' 0 1 0 ' + f(-p[2] * 2) + ' 0Z';
    }).join('') + '"/>';
  }
  // um traço curto de tinta na beira da pétala que está mais para o lado (vx, vy)
  function beira(ps, vx, vy) {
    var melhor = ps.slice().sort(function (a, b) { return (b[0] * vx + b[1] * vy) - (a[0] * vx + a[1] * vy); })[0];
    var a = Math.atan2(vy, vx), i = a - 0.95, e = a + 0.75, r = melhor[2] * 0.96;
    return '<path class="ipe__tinta" d="M' + f(melhor[0] + Math.cos(i) * r) + ' ' + f(melhor[1] + Math.sin(i) * r) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' +
      f(melhor[0] + Math.cos(e) * r) + ' ' + f(melhor[1] + Math.sin(e) * r) + '"/>';
  }

  // Um broto do galho em (x, y), virado para a direção dada em graus (-90 é para cima).
  // estado: 'florada' (copa aberta), 'abrindo' (uma flor e botões) ou 'botao' (tudo fechado).
  function broto(x, y, direcao, tam, s, estado, quente) {
    var g = (direcao + 90) * Math.PI / 180, cos = Math.cos(g), sen = Math.sin(g), lado = acaso(s + 0.5) > 0.5 ? 1 : -1;
    function P(lx, ly) { lx *= lado * tam; ly *= tam; return [x + lx * cos - ly * sen, y + lx * sen + ly * cos]; }
    function linha(a, c, b, e0, e1) { return galho(curva(P(a[0], a[1]), P(c[0], c[1]), P(b[0], b[1])), e0, e1); }
    function j(k) { return (acaso(s * 3 + k) - 0.5) * 7; }
    var pontas = [[-19 + j(1), -47 + j(2)], [6 + j(3), -58 + j(4)], [41 + j(5), -47 + j(6)]], t = '';
    var ramos = linha([0, 2], [-3, -16], [7, -31], 5, 3.4) + linha([1, -18], [-7, -32], pontas[0], 3, 1.7) + linha([7, -30], [9, -44], pontas[1], 3, 1.7) +
      linha([7, -31], [22, -42], pontas[2], 3, 1.7) + linha([23, -40], [27, -47], [25 + j(7), -59 + j(8)], 2.1, 1.5);

    if (estado === 'florada') {
      var copa = [[-27, -51, 14], [-11, -60, 16], [9, -67, 18], [29, -65, 17], [48, -54, 16], [18, -52, 14], [-2, -49, 11], [63, -47, 9], [-43, -45, 8], [35, -49, 11]].map(function (d, i) {
        var p = P(d[0] + j(i + 10), d[1] + j(i + 20) * 0.7); return petalas(p[0], p[1], d[2] * tam, s * 9 + i);
      });
      copa.forEach(function (ps) { t += flor(ps); });
      if (quente) { var q = P(17, -61); t += flor(petalas(q[0], q[1], 13.5 * tam, s + 4), 'ipe__flor ipe__flor--quente'); }
      t += ramos;
      var cima = P(0, -1), dir = P(1, -0.2); cima = [cima[0] - x, cima[1] - y]; dir = [dir[0] - x, dir[1] - y];
      t += beira(copa[2], cima[0] - dir[0] * 0.8, cima[1] - dir[1] * 0.8) + beira(copa[4], dir[0], dir[1]) + beira(copa[0], -dir[0] + cima[0] * 0.2, -dir[1] + cima[1] * 0.2);
      return t;
    }
    pontas.forEach(function (b, i) {
      var p = P(b[0], b[1]);
      if (estado === 'abrindo' && i === 1) { t += flor(petalas(p[0], p[1] - 6, 15 * tam, s)); return; }
      t += '<g transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + f((i - 1) * 24 * lado + direcao + 90) + ') scale(' + tam + ')"><path class="ipe__flor" d="M-6 2C-8-8-4-15 0-18 4-15 8-8 6 2Z"/><path class="ipe__tinta" d="M-6.5-2C-4 4 4 4 6.5-2"/></g>';
    });
    return ramos + t;
  }

  return {
    acaso: acaso, galho: galho, curva: curva, broto: broto,
    solta: function (x, y, r, s, classe) { return flor(petalas(x, y, r, s), classe); }
  };
})();

/* A coroa de espinhos do quadro floresce: dois ramos abraçam o Coração. */
(function () {
  var coroa = document.getElementById('coroa');
  if (!coroa) return;
  var t = '', flores = '', C = 300;
  [1, -1].forEach(function (lado) {
    var pts = [], N = 80;
    // os dois se cruzam embaixo e sobem até perto da cruz
    for (var i = 0; i <= N; i++) {
      var u = i / N, a = Math.PI / 2 - lado * (-0.24 + u * 2.9), r = 210 + Math.pow(Math.max(0, 1 - u * 6), 2) * 34 + Math.sin(u * 7 + lado) * 3 + u * 6;
      pts.push([C + Math.cos(a) * r, C + Math.sin(a) * r]);
    }
    t += Ipe.galho(pts.slice(0, 13), 2.4, 7.5) + Ipe.galho(pts.slice(12), 7.5, 2.2);
    (lado > 0 ? [[17, 0.68], [33, 0.92], [50, 0.8], [66, 0.74], [80, 0.62]] : [[14, 0.6], [28, 0.78], [44, 0.96], [61, 0.76], [80, 0.66]]).forEach(function (n, k) {
      var p = pts[n[0]], fora = Math.atan2(p[1] - C, p[0] - C) * 180 / Math.PI;
      flores += '<g class="ipe__abre" style="--i:' + (k * 1.6 + (lado > 0 ? 0 : 0.7)) + '">' + Ipe.broto(p[0], p[1], fora - lado * (n[0] === N ? 58 : 26), n[1], k * 7 + (lado > 0 ? 3 : 41), 'florada', lado > 0 && k === 2) + '</g>';
    });
    // raminhos sem flor, entre uma copa e outra
    [9, 25, 41, 57, 73].forEach(function (n, k) {
      var p = pts[n], g = Math.atan2(p[1] - C, p[0] - C) - lado * 0.8, c = 16 + Ipe.acaso(k + lado) * 10;
      t += Ipe.galho(Ipe.curva(p, [p[0] + Math.cos(g + 0.3) * c * 0.6, p[1] + Math.sin(g + 0.3) * c * 0.6], [p[0] + Math.cos(g) * c, p[1] + Math.sin(g) * c]), 2.8, 1.5);
    });
  });
  coroa.innerHTML = '<g class="ipe__cresce">' + t + '</g>' + flores;
})();

/* ---------- 2. O ano do jubileu ---------- */
(function () {
  // Eventos fixos no site (antes vinham de uma planilha publicada; desligada em 07/11/2026).
  // Para mudar a agenda, edite as linhas abaixo: Evento,Descricao,Dias,Mes,Tag,Link
  var EVENTOS_CSV = [
    'Evento,Descricao,Dias,Mes,Tag,Link',
    'Kyrios Festival,Celebração dos 25 anos,25,ABR,Evento principal,https://comshalom.org/kyriosfestival/',
    'Congresso Mariano,,25-26,MAI,,',
    "Acamp's 25 anos,,22-26,JUL,,",
    'Jornada Missionária,Samambaia,12-18,AGO,,',
    'Dia Mundial dos Pobres,,15-16,NOV,,',
    'Tríduo de Cristo Rei,Missa da Festa,18-20,NOV,,',
    'Concerto 25 anos,,12,DEZ,Encerramento,'
  ].join('\n');
  // A agenda traz dia e mês, sem o ano: todos os eventos são do ano do jubileu.
  var ANO = 2026;
  var MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  var NOMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

  var agenda = document.getElementById('agenda');
  var trilho = document.getElementById('eventos-trilho');
  var ramo = document.getElementById('eventos-ramo');
  var lista = document.getElementById('eventos-lista');
  var legenda = document.getElementById('eventos-legenda');
  var carregando = document.getElementById('eventos-carregando');
  var erro = document.getElementById('eventos-erro');

  // CSV do Google: campos com vírgula vêm entre aspas, aspas internas dobradas
  function lerCSV(texto) {
    var linhas = [], campo = '', linha = [], aspas = false;
    for (var i = 0; i < texto.length; i++) {
      var c = texto[i];
      if (aspas) {
        if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
        else if (c === '"') aspas = false;
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === ',') { linha.push(campo); campo = ''; }
      else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
      else if (c !== '\r') campo += c;
    }
    linha.push(campo); linhas.push(linha);
    var cab = linhas.shift().map(function (h) { return h.trim(); });
    return linhas.map(function (l) {
      var o = {};
      cab.forEach(function (h, j) { o[h] = (l[j] || '').trim(); });
      return o;
    }).filter(function (o) { return o.Evento; });
  }

  function mesDe(ev) { return MESES.indexOf(ev.Mes.toUpperCase()); }

  // último dia do evento ("22-26" termina no 26); sem data legível, conta como futuro
  function fim(ev) {
    var m = mesDe(ev), d = parseInt(ev.Dias.split('-').pop(), 10);
    return m < 0 || !d ? Infinity : new Date(ANO, m, d, 23, 59).getTime();
  }

  // "25" fica "25"; "25-26" fica "25 e 26"; "22-26" fica "22 a 26"
  function dias(texto) {
    var p = texto.split('-').map(Number);
    if (p.length !== 2 || !p[0] || !p[1]) return texto;
    return p[0] + (p[1] - p[0] === 1 ? ' e ' : ' a ') + p[1];
  }

  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto) n.textContent = texto;
    return n;
  }

  // o ramo inteiro, com uma florada (ou botões) por encontro; 160 de largura para cada um
  function desenha(estados) {
    var L = 160, total = L * estados.length, pts = [], t = '', flores = '';
    function y(x) { return 122 + Math.sin(x / 122 + 0.9) * 11 + Math.sin(x / 47) * 3; }
    for (var x = -48; x <= total - 84; x += 7) pts.push([x, y(x)]);
    t += Ipe.galho(pts, 12, 2.6);
    estados.forEach(function (e, i) {
      var nx = L * i + 36 + Ipe.acaso(i) * 12, tam = e.principal ? 1.22 : 0.98 + Ipe.acaso(i + 3) * 0.14;
      flores += '<g class="ipe__abre" style="--i:' + i + '">' +
        Ipe.broto(nx, y(nx), -78 + (Ipe.acaso(i + 8) - 0.5) * 22, tam, i * 5 + 2, e.passou ? 'florada' : e.proximo ? 'abrindo' : 'botao', e.principal) + '</g>';
      if (i === estados.length - 1) return;
      // entre um encontro e outro, um raminho que cai ou sobe
      // (só cai onde sobra espaço: a flor não pode encostar no nome do mês)
      var mx = nx + 82, v = i % 2 && y(mx) < 124 ? 1 : -1, ex = mx + 26, ey = y(mx) + v * 17;
      t += Ipe.galho(Ipe.curva([mx, y(mx)], [mx + 14, y(mx) + v * 3], [ex, ey]), 3.2, 1.6) + Ipe.galho(Ipe.curva([mx + 12, y(mx) + v * 5], [mx + 22, y(mx) + v * 3], [mx + 34, y(mx) + v * 5]), 2, 1.3);
      if (e.passou) flores += '<g class="ipe__abre" style="--i:' + (i + 0.5) + '">' + Ipe.solta(ex + 4, ey + v * 5, 9 + Ipe.acaso(i) * 4, i + 20) + '</g>';
    });
    ramo.setAttribute('viewBox', '0 0 ' + total + ' 150');
    ramo.innerHTML = '<g class="ipe__cresce">' + t + '</g>' + flores;
  }

  function mostrar(eventos) {
    var agora = Date.now(), proximo = null, passados = 0;
    var estados = eventos.map(function (ev) {
      var e = { passou: fim(ev) < agora, principal: /principal/i.test(ev.Tag) };
      if (e.passou) passados++;
      else if (!proximo) { proximo = ev; e.proximo = true; }
      return e;
    });

    eventos.forEach(function (ev, i) {
      var li = el('li', 'ano__encontro');
      if (estados[i].proximo) li.setAttribute('aria-current', 'step');

      var m = mesDe(ev), data = el('time', 'ano__data');
      if (m >= 0) data.setAttribute('datetime', ANO + '-' + ('0' + (m + 1)).slice(-2) + '-' + ('0' + parseInt(ev.Dias, 10)).slice(-2));
      data.append(el('span', 'ano__mes', m >= 0 ? NOMES[m] : ev.Mes), ' ', el('span', 'ano__dias', dias(ev.Dias)));

      var titulo = el('h3', 'ano__nome');
      if (/^https?:\/\//.test(ev.Link)) {
        var a = el('a', 'ano__link', ev.Evento + ' ');
        a.href = ev.Link; a.target = '_blank'; a.rel = 'noopener';
        var icone = el('i');
        icone.setAttribute('data-sh-icon', 'externo');
        icone.setAttribute('data-sh-icon-size', '18');
        a.append(icone, el('span', 'sh-visually-hidden', ' (abre em nova aba)'));
        titulo.append(a);
      } else titulo.textContent = ev.Evento;

      li.append(data, titulo);
      if (ev.Descricao) li.append(el('p', 'ano__nota', ev.Descricao));
      if (ev.Tag) li.append(el('p', 'ano__nota', ev.Tag));
      if (estados[i].proximo) li.append(el('span', 'sh-badge sh-badge--sm sh-badge--accent', 'Próximo'));
      if (estados[i].passou) li.append(el('span', 'sh-visually-hidden', 'Realizado'));
      lista.append(li);
    });

    desenha(estados);
    legenda.textContent = !passados ? 'Cada botão do ramo é um encontro que ainda vai abrir.'
      : passados === eventos.length ? 'Cada florada é um encontro que já aconteceu.'
      : 'Florada aberta já aconteceu. Botão fechado ainda vai abrir.';

    trilho.style.setProperty('--ano-encontros', eventos.length);
    carregando.hidden = true;
    trilho.hidden = false;
    agenda.removeAttribute('aria-busy');
    // no celular, o trilho já abre no próximo encontro
    var atual = lista.querySelector('[aria-current]');
    if (atual) trilho.scrollLeft = Math.max(0, atual.offsetLeft - atual.offsetWidth / 2);
  }

  function falhou() {
    carregando.hidden = true;
    legenda.hidden = true;
    erro.hidden = false;
    agenda.removeAttribute('aria-busy');
  }

  var eventos = lerCSV(EVENTOS_CSV);
  if (eventos.length) mostrar(eventos); else falhou();
})();

/* ---------- 3. As próximas turmas da Reciclagem (/js/reciclagens.js) ---------- */
(function () {
  var lista = document.getElementById('turmas');
  lista.innerHTML = (window.SHALOM_RECICLAGENS || []).map(function (t) {
    return '<li class="sh-list__row"><div class="sh-list__main"><span class="sh-list__title">' + t.ini.getDate() + ' a ' + t.fim.getDate() + ' de ' + t.mes + ' de ' + t.ano + '</span></div>' +
      '<div class="sh-list__meta"><span class="sh-badge sh-badge--sm sh-badge--' + t.selo[0] + '">' + t.selo[1] + '</span></div></li>';
  }).join('');
  lista.hidden = !lista.children.length;
})();

/* ---------- 4. A chegada, uma vez só ---------- */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var olho = new IntersectionObserver(function (vistos) {
    vistos.forEach(function (v) {
      if (!v.isIntersecting) return;
      olho.unobserve(v.target);
      v.target.setAttribute('data-chegada', 'abre');
    });
  }, { threshold: 0.35 });
  Array.prototype.forEach.call(document.querySelectorAll('[data-chegada]'), function (e) {
    e.setAttribute('data-chegada', 'espera');
    olho.observe(e);
  });
})();
