/* ==========================================================================
   Shalom DS · conferidor, núcleo
   Lê HTML, CSS ou JSX/TSX e aponta o que saiu das regras. Sem dependência.
   O mesmo arquivo serve ao terminal (conferir.mjs) e à página Conferir.

     ShalomConferir.conferir(texto, { tipo, catalogo, trecho })
       tipo      'html' | 'css' | 'jsx'
       catalogo  o conteúdo de catalogo.json
       trecho    true quando é um pedaço, sem <html> (não cobra o esqueleto)
       script    true quando o texto é um arquivo .js (confere a marcação montada em string)
     devolve [{ regra, nivel: 'erro' | 'aviso', linha, achado, faca }]

   Erro reprova. Aviso pede um olhar: pode estar certo.
   Exceção consciente: comentário "ds-ok R05: motivo" na mesma linha ou na de cima.
   ========================================================================== */
(function (global) {
  'use strict';

  var VAZIAS = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
  var CORES = 'aliceblue|aqua|azure|beige|black|blue|brown|coral|crimson|cyan|fuchsia|gold|gray|green|grey|indigo|ivory|khaki|lavender|lime|magenta|maroon|navy|olive|orange|orchid|pink|plum|purple|red|salmon|sienna|silver|skyblue|tan|teal|tomato|turquoise|violet|white|yellow';
  var RE_COR = new RegExp('#[0-9a-f]{3,8}\\b|\\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\\(\\s*(?!from\\b|var\\()|(?:^|[\\s,(])(?:' + CORES + ')(?=$|[\\s,;)!])', 'i');
  var PROP_COR = /^(color|background|background-color|background-image|border(-\w+)*|outline(-color)?|fill|stroke|box-shadow|text-shadow|caret-color|accent-color|text-decoration(-color)?)$/;
  var RE_EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2705}\u{274C}\u{2728}\u{2B50}\u{FE0F}]/u;
  var OUTROS_ICONES = /(?:^|\s)(ph(?:-[a-z-]+)?|fa[srlbd]?|fa-[a-z-]+|bi|bi-[a-z-]+|material-icons(?:-\w+)?|material-symbols-\w+|lucide(?:-[a-z-]+)?|ti|ti-[a-z-]+|ri-[a-z-]+)(?=\s|$)/;
  var CLASSE_ESTADO = /(?:^|\s)(is-(?:active|open|selected|current|disabled|loading|error|checked)|active|selected|disabled)(?=\s|$)/;
  var ROTULO_VAGO = /^(ok|enviar|clique aqui|saiba mais|submit|aqui|ver mais|leia mais|continuar)$/i;

  function linhas(texto) {
    var ini = [0], i = -1;
    while ((i = texto.indexOf('\n', i + 1)) >= 0) ini.push(i + 1);
    return function (pos) { var a = 0, b = ini.length - 1; while (a < b) { var m = (a + b + 1) >> 1; if (ini[m] <= pos) a = m; else b = m - 1; } return a + 1; };
  }

  /* ---- HTML para árvore ------------------------------------------------- */
  function arvore(texto) {
    var raiz = { tag: '#raiz', attrs: {}, filhos: [], pos: 0 }, pilha = [raiz], soltas = [];
    var re = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/([a-z][\w-]*)\s*>|<([a-z][\w-]*)((?:\s+[^\s=>\/"']+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?|\s*\/(?!>))*)\s*(\/?)>/gi, m, ult = 0;
    function txt(ate) { if (ate > ult) { var t = texto.slice(ult, ate); if (t.trim()) pilha[pilha.length - 1].filhos.push({ texto: t, pos: ult }); } }
    while ((m = re.exec(texto))) {
      txt(m.index); ult = re.lastIndex;
      if (m[1]) {
        var f = m[1].toLowerCase(), k = pilha.length - 1;
        while (k > 0 && pilha[k].tag !== f) k--;
        if (!k) { soltas.push({ tag: f, pos: m.index, tipo: 'fecha sem abrir' }); continue; }
        for (var j = pilha.length - 1; j > k; j--) if (!/^(p|li|dt|dd|tr|td|th|option|thead|tbody)$/.test(pilha[j].tag)) soltas.push({ tag: pilha[j].tag, pos: pilha[j].pos, tipo: 'abre e não fecha' });
        else if (pilha[j].tag === 'p' || pilha[j].tag === 'li') soltas.push({ tag: pilha[j].tag, pos: pilha[j].pos, tipo: 'abre e não fecha' });
        pilha.length = k;
      } else if (m[2]) {
        var no = { tag: m[2].toLowerCase(), attrs: {}, filhos: [], pos: m.index, pai: pilha[pilha.length - 1] };
        (m[3] || '').replace(/([^\s=>\/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, function (_, n, a, b, c) { no.attrs[n.toLowerCase()] = a !== undefined ? a : b !== undefined ? b : c !== undefined ? c : ''; });
        no.pai.filhos.push(no);
        if (no.tag === 'script' || no.tag === 'style' || no.tag === 'textarea' || no.tag === 'title') {
          var fim = texto.toLowerCase().indexOf('</' + no.tag, ult); if (fim < 0) fim = texto.length;
          no.filhos.push({ texto: texto.slice(ult, fim), pos: ult, cru: true });
          re.lastIndex = ult = Math.min(texto.length, (texto.indexOf('>', fim) + 1) || texto.length);
        } else if (!VAZIAS.test(no.tag) && !m[4]) pilha.push(no);
      }
    }
    txt(texto.length);
    for (var p = pilha.length - 1; p > 0; p--) soltas.push({ tag: pilha[p].tag, pos: pilha[p].pos, tipo: 'abre e não fecha' });
    raiz.soltas = soltas;
    return raiz;
  }
  function anda(no, fn) { (no.filhos || []).forEach(function (f) { if (f.tag) { fn(f); anda(f, fn); } }); }
  function classes(no) { return (no.attrs['class'] || '').split(/\s+/).filter(Boolean); }
  function tem(no, c) { return classes(no).indexOf(c) >= 0; }
  function sobe(no, fn) { for (var x = no.pai; x && x.tag !== '#raiz'; x = x.pai) if (fn(x)) return x; return null; }
  function texto(no) { return (no.filhos || []).map(function (f) { return f.tag ? (f.tag === 'script' || f.tag === 'style' || f.tag === 'svg' ? '' : texto(f)) : f.cru ? '' : f.texto; }).join(''); }
  function acha(no, fn) { var r = null; anda(no, function (f) { if (!r && fn(f)) r = f; }); return r; }

  /* ---- Parte fora da peça ----------------------------------------------- */
  function acima(no, teste) { for (var p = no; p && p.tag !== '#raiz'; p = p.pai) if (teste(p)) return p; return null; }
  /* Classe sh-x__parte sem sh-x nem sh-x--… nela ou acima. O que está em <template> pode ir para qualquer lugar. */
  function partesSoltas(raiz) {
    var r = [];
    anda(raiz, function (no) {
      classes(no).forEach(function (c) {
        var m = /^(sh-[a-z0-9-]+?)__/.exec(c);
        if (m && !acima(no, function (x) { return x.tag === 'template' || classes(x).some(function (k) { return k === m[1] || k.indexOf(m[1] + '--') === 0; }); })) r.push({ classe: c, bloco: m[1], no: no });
      });
    });
    return r;
  }

  /* ---- Textos de dentro do JavaScript ----------------------------------- */
  /* Devolve os literais (texto e template) com a posição, e o código com o miolo deles apagado.
     Cada ${…} vira \u0001, um nome livre. */
  function literais(cod) {
    var achados = [], mascara = cod.split('');
    function apaga(a, b) { for (var k = a; k < b; k++) if (mascara[k] !== '\n') mascara[k] = ' '; }
    function codigo(i, ateChave) {
      var fundo = 0, antes = '';
      while (i < cod.length) {
        var c = cod[i], d = cod[i + 1];
        if (c === '/' && (d === '/' || d === '*')) { var f = cod.indexOf(d === '/' ? '\n' : '*/', i + 2); f = f < 0 ? cod.length : f + (d === '/' ? 0 : 2); apaga(i, f); i = f; continue; }
        if (c === '/' && (!antes || /[(,=:\[!&|?{};+\-*%<>~^]/.test(antes) || /\b(return|typeof|case)\s*$/.test(cod.slice(Math.max(0, i - 8), i)))) {
          var j = i + 1, classe = false;
          for (; j < cod.length && cod[j] !== '\n'; j++) { if (cod[j] === '\\') j++; else if (cod[j] === '[') classe = true; else if (cod[j] === ']') classe = false; else if (cod[j] === '/' && !classe) break; }
          apaga(i + 1, j); i = j + 1; antes = 'a'; continue;
        }
        if (c === '"' || c === "'" || c === '`') { i = literal(i, c); antes = 'a'; continue; }
        if (c === '{') fundo++;
        else if (c === '}') { if (ateChave && !fundo) return i; fundo--; }
        if (!/\s/.test(c)) antes = c;
        i++;
      }
      return i;
    }
    function literal(ini, q) {
      var t = '', i = ini + 1;
      while (i < cod.length && cod[i] !== q && !(q !== '`' && cod[i] === '\n')) {
        if (cod[i] === '\\') { t += cod[i] + (cod[i + 1] || ''); i += 2; continue; }
        if (q === '`' && cod[i] === '$' && cod[i + 1] === '{') { var f = codigo(i + 2, true); t += cod.slice(i, f + 1).replace(/[^\n]/g, '\u0001'); i = f + 1; continue; }
        t += cod[i++];
      }
      achados.push({ t: t, pos: ini + 1 });
      apaga(ini + 1, i);
      return i + 1;
    }
    codigo(0, false);
    return { lista: achados.sort(function (a, b) { return a.pos - b.pos; }), mascara: mascara.join('') };
  }

  /* ---- Conferência ------------------------------------------------------ */
  var DE_FORA_CLASSE = { button: 'btn', buttons: 'btn', navbar: 'header', topbar: 'header', sidebar: 'nav', dialog: 'modal', dropdown: 'menu', tag: 'chip', pill: 'chip', banner: 'alert', notice: 'alert', message: 'alert', snackbar: 'toast', title: 'heading', headline: 'heading', subtitle: 'body', lead: 'body-lg', text: 'body', paragraph: 'body', label: 'label', textbox: 'input', textfield: 'input', dropzone: 'uploader', upload: 'uploader', loader: 'spinner', kpi: 'stat', metric: 'stat', tabs: 'tabs', tab: 'tabs', toggle: 'switch', steps: 'stepper', wizard: 'stepper', hero: 'hero', link: 'link', blue: 'primary', main: 'primary', default: 'secondary', small: 'sm', large: 'lg', medium: 'md' };
  var DE_FORA_TOKEN = { color: '', colors: '', primary: 'action-primary', brand: 'action-primary', bg: 'surface', background: 'surface', foreground: 'text', fg: 'text', spacing: 'space', gap: 'space', rounded: 'radius', shadow: 'elevation', gray: 'neutral', grey: 'neutral', error: 'feedback-danger', danger: 'feedback-danger', success: 'feedback-success', warning: 'feedback-warning', info: 'feedback-info' };

  function conferir(fonte, op) {
    var cat = op.catalogo, tipo = op.tipo || 'html', achados = [], linha = linhas(fonte), linhasTxt = fonte.split('\n');
    var CLASSES = cat._classes || (cat._classes = new Set(cat.classes)), TOKENS = cat._tokens || (cat._tokens = new Set(cat.tokens.todos));
    var RAMPA = cat._rampa || (cat._rampa = new Set(cat.tokens.materiaPrima)), ICONES = cat._icones || (cat._icones = new Set(cat.icones.map(function (i) { return i.nome; })));
    var CENAS = cat._cenas || (cat._cenas = new Set(cat.cenas.map(function (c) { return c.nome; })));
    var proprios = new Set(); fonte.replace(/(--sh-[\w-]+)["']?\s*:/g, function (_, t) { proprios.add(t); });

    function anota(regra, nivel, pos, achado, faca) {
      var l = linha(pos), ok = new RegExp('ds-ok[^\\n]*\\b' + regra + '\\b');
      if (ok.test(linhasTxt[l - 1] || '') || ok.test(linhasTxt[l - 2] || '')) return;
      if (achados.some(function (a) { return a.regra === regra && a.linha === l && a.achado === achado; })) return;
      achados.push({ regra: regra, nivel: nivel, linha: l, achado: achado, faca: faca });
    }
    /* Traduz o vocabulário de outros sistemas antes de procurar o mais próximo. */
    function parecida(nome, lista) {
      var token = /^--/.test(nome), dic = token ? DE_FORA_TOKEN : DE_FORA_CLASSE, melhor = null, nota = 0;
      var partes = nome.replace(/^(--)?sh-/, '').split(/[-_]+/).filter(Boolean).map(function (p) { return Object.prototype.hasOwnProperty.call(dic, p) ? dic[p] : p; }).join('-').split('-').filter(Boolean);
      lista.forEach(function (c) {
        var q = c.replace(/^(--)?sh-/, '').split(/[-_]+/), n = 0;
        partes.forEach(function (p, i) { var k = q.indexOf(p); if (k >= 0) n += k === 0 && i === 0 ? 3 : 2; else if (p.length > 3 && q.some(function (x) { return x.length > 3 && x.slice(0, 4) === p.slice(0, 4); })) n += 1; });
        n -= Math.abs(q.length - partes.length) * 0.4; if (n > nota) { nota = n; melhor = c; }
      });
      return nota >= 1.5 ? melhor : null;
    }
    function conferirClasses(valor, pos) {
      valor.split(/\s+/).forEach(function (c) {
        if (/^sh-[a-z0-9]/.test(c) && !CLASSES.has(c) && !/[-_]$/.test(c)) { var s = parecida(c, cat.classes); anota('R01', 'erro', pos, 'A classe ' + c + ' não existe', s ? 'Você quis dizer ' + s + '?' : 'Procure a peça no catálogo.'); }
      });
      var fora = OUTROS_ICONES.exec(valor); if (fora) anota('R17', 'erro', pos, 'Ícone de outra biblioteca: ' + fora[1], 'Use data-sh-icon com um nome da lista.');
      var est = CLASSE_ESTADO.exec(valor); if (est && /(^|\s)sh-/.test(valor)) anota('R31', 'erro', pos, 'Estado por classe: ' + est[1], 'Use aria-current, aria-pressed, aria-expanded, disabled ou aria-invalid.');
    }

    /* Uma declaração de CSS, venha de folha, de <style> ou de style="" */
    function declaracao(prop, valor, pos, ctx) {
      prop = prop.trim().toLowerCase(); valor = valor.trim();
      if (!prop || !valor) return;
      var semUrl = valor.replace(/url\([^)]*\)/gi, ''), semVar = semUrl.replace(/var\(\s*--[\w-]+/g, 'var(');
      valor.replace(/var\(\s*(--sh-[\w-]+)/g, function (_, t) {
        if (/^--sh-(duration|ease)-/.test(t)) anota('R28', 'erro', pos, 'Tempo ou curva bruta: ' + t, 'Use o papel: --sh-motion-feedback, -state, -enter ou -exit, e --sh-motion-ease-*.');
        else if (RAMPA.has(t)) anota('R06', 'erro', pos, 'Rampa usada direto: ' + t, 'Troque pelo token do papel: --sh-text-*, --sh-surface-*, --sh-action-*, --sh-border-*.');
        else if (!TOKENS.has(t) && !proprios.has(t)) { var s = parecida(t, cat.tokens.papeis.concat(cat.tokens.todos.filter(function (x) { return !RAMPA.has(x); }))); anota('R07', 'erro', pos, 'O token ' + t + ' não existe', s ? 'Você quis dizer ' + s + '?' : 'Procure em TOKENS.md.'); }
      });
      if (PROP_COR.test(prop) || /^--/.test(prop)) { var cor = RE_COR.exec(semVar); if (cor && !(/^--/.test(prop) && !/#|\(/.test(cor[0]))) anota('R05', 'erro', pos, 'Cor escrita à mão em ' + prop + ': ' + cor[0].trim(), 'Use o token do papel.'); }
      if (/^border-(left|right|inline-start|inline-end)(-width)?$/.test(prop) && !/^(0|none|unset|initial)/.test(valor)) {
        var larg = parseFloat((/(\d*\.?\d+)px/.exec(valor) || [])[1]);
        anota('R09', larg > 1 || /thick|accent|brand|action|feedback/.test(valor) ? 'erro' : 'aviso', pos, 'Borda de um lado só: ' + prop, 'Destaque com campo de cor (sh-alert, sh-tile). Divisor de coluna de 1px pode ficar.');
      } else if (/^border(-width|-style)?$/.test(prop) && !/^(0|none|unset|initial|inherit)\b/.test(valor)) anota('R08', 'aviso', pos, 'Contorno em bloco: ' + prop + ': ' + valor.slice(0, 40), 'Separe pela cor do campo. Contorno só em campo de formulário.');
      if (prop === 'border-radius' || /^border-(start|end|top|bottom)-\w+-radius$/.test(prop)) {
        if (/var\(\s*--sh-radius-(xs|sm|md|lg|xl|2xl|3xl|full)\b/.test(valor)) anota('R11', 'erro', pos, 'Raio bruto: ' + valor, 'Use --sh-radius-control, field, surface, media, pill ou circle.');
        else if (!/var\(/.test(valor) && !/^(0|inherit|unset)\b/.test(valor)) anota('R11', 'erro', pos, 'Raio à mão: ' + valor, 'border-radius: var(--sh-radius-surface); corner-shape: var(--sh-corner-surface);');
        else if (/var\(\s*--sh-radius-/.test(valor) && ctx.bloco && !/corner-shape/.test(ctx.bloco)) anota('R11', 'erro', pos, 'Raio sem o seu canto', 'Acrescente corner-shape com o --sh-corner-* do mesmo nome.');
      }
      if (prop === 'box-shadow' && valor !== 'none' && !/^var\(\s*--sh-(shadow|focus)/.test(valor)) anota('R13', 'erro', pos, 'Sombra própria', 'Use --sh-shadow-float, só no que flutua.');
      if (prop === 'font-family' && !/^@font-face/.test(ctx && ctx.seletor || '') && !/^(var\(\s*--sh-font-|inherit)/.test(valor)) anota('R14', 'erro', pos, 'Fonte de fora: ' + valor.slice(0, 40), 'Tire a linha: Montserrat já é o padrão. Número e código usam --sh-font-mono.');
      if (/--sh-font-accent/.test(valor) && prop !== '--sh-font-accent') anota('R14', 'aviso', pos, 'Fraunces em uso', 'Só em oração, Palavra e citação. Prefira sh-quote.');
      if (prop === 'font-size' && /\d(px|pt)\b/.test(valor)) anota('R15', 'erro', pos, 'Tamanho de letra em px: ' + valor, 'Use sh-heading-*, sh-body-* ou --sh-font-size-*.');
      if (/^(margin|padding|gap|row-gap|column-gap|inset)(-\w+)*$/.test(prop) && /(^|[\s(-])([2-9]|\d{2,})(\.\d+)?px\b/.test(valor)) anota('R12', 'aviso', pos, 'Espaço fora da escala: ' + prop + ': ' + valor, 'Use --sh-space-1 a --sh-space-32.');
      if (/^(transition|animation)(-duration|-timing-function)?$/.test(prop) && /(^|[\s,])(\d*\.?\d+m?s|ease(-\w+)*|cubic-bezier\()/.test(valor.replace(/var\([^)]*\)/g, '')) && !/^(0|0?\.0*1|1)m?s$/.test(valor)) anota('R28', 'erro', pos, 'Tempo ou curva à mão: ' + valor.slice(0, 48), 'Use --sh-motion-feedback, -state, -enter ou -exit, com --sh-motion-ease-*.');
      if (/^(rotate|transform|scale)$/.test(prop) && /dove|logo/.test(ctx.seletor || '')) anota('R19', 'erro', pos, 'A pomba está sendo transformada', 'A pomba não gira, não espelha e não inclina.');
      if (/^outline(-style|-width)?$/.test(prop) && /^(0|none)\b/.test(valor) && !/box-shadow/.test(ctx.bloco || '')) anota('R33', 'erro', pos, 'Contorno de foco removido', 'Apague a linha: o sistema cuida do foco.');
      if (/!important/.test(valor) && !ctx.overrides) anota('R03', 'erro', pos, '!important fora de @layer sh.overrides', 'Use o ajuste --sh-* da peça.');
    }

    var ATRIBUTOS = cat._atributos || (cat._atributos = new Set(cat.atributos || []));
    function conferirAtributo(n, pos) {
      if (!ATRIBUTOS.size || ATRIBUTOS.has(n) || /-$/.test(n)) return;
      var perto = null, menor = 3;
      ATRIBUTOS.forEach(function (x) { var k = distancia(n, x); if (k < menor) { menor = k; perto = x; } });
      if (!perto) perto = (cat.atributos || []).filter(function (x) { return x.indexOf(n + '-') === 0 || n.indexOf(x + '-') === 0; })[0];
      anota('R01', 'erro', pos, 'O atributo ' + n + ' não existe', perto ? 'Você quis dizer ' + perto + '?' : 'Procure na ficha da peça. Atributo seu não usa o começo data-sh-.');
    }

    /* Marcação montada em string. O pedaço é parcial: não cobra esqueleto, partes nem etiqueta fechada. */
    function marcacaoEmScript(cod, base, raizDaPagina) {
      var lidos = literais(cod);
      var scriptFixaTempo = /setAttribute\(\s*["']data-sh-toast-duration|dataset\.shToastDuration/.test(cod);
      lidos.lista.forEach(function (l) {
        var t = l.t;
        if (!/<[a-z]/i.test(t) || !/sh-/.test(t)) return;
        var em = function (i) { return base + l.pos + i; };
        t.replace(/\bclass\s*=\s*\\?(["'])([^"'\\<>]*)/g, function (tudo, q, v, i) {
          var fim = i + tudo.length, nomes = v.split(/\s+/);
          if (fim >= t.length && !/\s$/.test(v)) nomes.pop(); /* a string acaba no meio do nome */
          conferirClasses(nomes.filter(function (c) { return c.indexOf('\u0001') < 0; }).join(' '), em(i));
        });
        t.replace(/data-sh-icon\s*=\s*\\?["']([^"'\\\u0001<>]+)\\?["']/g, function (_, n, i) { if (!ICONES.has(n)) anota('R17', 'erro', em(i), 'O ícone ' + n + ' não existe', 'Veja a lista em ICONES-E-CENAS.md.'); });
        t.replace(/<select\b[^>]*/g, function (tag, i) { if (!/sh-select__native/.test(tag)) anota('R25', 'erro', em(i), 'Seleção nativa', 'Use sh-select, sh-radio ou sh-segmented.'); });
        t.replace(/\bstyle\s*=\s*\\?"([^"\\]*)/g, function (_, v, i) {
          v.split(';').forEach(function (d) {
            var k = d.indexOf(':'), prop = d.slice(0, k).trim().toLowerCase();
            if (k < 0 || !(PROP_COR.test(prop) || /^--/.test(prop))) return;
            var cor = RE_COR.exec(d.slice(k + 1).replace(/url\([^)]*\)/gi, '').replace(/var\(\s*--[\w-]+/g, 'var('));
            if (cor && !(/^--/.test(prop) && !/#|\(/.test(cor[0]))) anota('R05', 'erro', em(i), 'Cor escrita à mão em ' + prop + ': ' + cor[0].trim(), 'Use o token do papel.');
          });
        });
        t.replace(/<[a-z][^<>]*/gi, function (tag, i) { tag.replace(/\s(data-sh-[a-z0-9-]+)(?=[\s=\/]|$)/g, function (_, n) { conferirAtributo(n, em(i)); }); });
        var acao = t.indexOf('sh-toast__action');
        /* String que monta o aviso inteiro precisa trazer o tempo nela. Se monta só o botão, vale o que o arquivo disser. */
        var inteiro = /\bsh-toast(?![\w-]|__)/.test(t), temTempo = /data-sh-toast-duration/.test(inteiro ? t : fonte) || scriptFixaTempo;
        if (acao >= 0 && !/sh-toast--(danger|loading)/.test(t) && (!temTempo || /data-sh-toast-duration\s*=\s*\\?["']?[1-9]/.test(t))) semDesfazer(em(acao));
        /* Aviso com role injetado numa área que já fala. */
        var papel = /\srole\s*=\s*\\?["'](alert|status)/.exec(t);
        if (papel && raizDaPagina) {
          var antes = lidos.mascara.slice(0, l.pos);
          var alvo = /([\w$]+)\.(?:innerHTML\s*\+?=|insertAdjacentHTML\s*\()[^;{}]*$/.exec(antes);
          if (!alvo) return;
          var v = alvo[1].replace(/\$/g, '\\$');
          var origem = new RegExp('(?:^|[^\\w$])' + v + '\\s*=\\s*document\\.(?:getElementById|querySelector)\\(\\s*["\']([^"\']+)["\']').exec(cod);
          if (!origem) return;
          var sel = origem[1], por = /^\[(data-[\w-]+)\]$/.exec(sel);
          var el = acha(raizDaPagina, function (x) { return por ? x.attrs[por[1]] !== undefined : x.attrs.id === sel.replace(/^#/, ''); });
          /* Antes ou depois do elemento, o pedaço cai fora dele: quem vale é o pai. */
          if (el && /(beforebegin|afterend)["']\s*,\s*["'`]$/.test(cod.slice(Math.max(0, l.pos - 60), l.pos))) el = el.pai;
          if (el && acima(el, falaSozinho)) aninhado(em(papel.index), papel[1]);
        }
      });
    }

    function css(texto, base) {
      var limpo = texto.replace(/\/\*[\s\S]*?\*\//g, function (c) { return c.replace(/[^\n]/g, ' '); });
      var pilha = [], ini = 0;
      for (var i = 0; i < limpo.length; i++) {
        var ch = limpo[i];
        if (ch === '{') {
          var cab = limpo.slice(ini, i), sel = cab.trim(), pos = base + ini + (cab.length - cab.replace(/^\s+/, '').length);
          var ctx = { seletor: sel, overrides: pilha.some(function (p) { return p.overrides; }) || /^@layer\s+sh\.overrides/.test(sel), estreita: pilha.some(function (p) { return p.estreita; }) || /^@(media|container)[^{]*(max-width|width\s*<|max-inline-size|inline-size\s*<)/.test(sel), ini: i + 1 };
          if (sel && sel[0] !== '@') {
            if (/\[data-(sh-)?theme/.test(sel)) anota('R10', 'erro', pos, 'Seletor que olha o tema: ' + sel.slice(0, 60), 'Use token de papel, que já muda com o tema.');
            var alvo = sel.replace(/:(not|has|where)\([^)]*\)/g, '').split(',').map(function (s) { return s.trim().split(/[\s>+~]+/).pop(); }).filter(function (s) { return /\.sh-/.test(s); })[0];
            if (alvo && !ctx.overrides) anota('R03', 'erro', pos, 'Estilo de peça reescrito: ' + alvo, 'Ajuste com --sh-* no elemento, ou leve a mudança ao sistema.');
            sel.replace(/\.(sh-[\w-]+)/g, function (_, c) { conferirClasses(c, pos); });
          }
          pilha.push(ctx); ini = i + 1;
        } else if (ch === ';' || ch === '}') {
          var ctx2 = pilha[pilha.length - 1], d = limpo.slice(ini, i), dois = d.indexOf(':');
          if (/^\s*@import/.test(d) && /fonts\.(googleapis|gstatic)|typekit|fonts\.bunny/.test(d)) anota('R14', 'erro', base + ini, 'Fonte carregada de fora', 'As letras já vêm no sistema.');
          if (ctx2 && dois > 0 && d.trim()[0] !== '@') {
            if (ctx2.bloco === undefined) { var fimB = limpo.indexOf('}', ctx2.ini); ctx2.bloco = limpo.slice(ctx2.ini, fimB < 0 ? limpo.length : fimB); }
            var p0 = base + ini + (d.length - d.replace(/^\s+/, '').length);
            declaracao(d.slice(0, dois), d.slice(dois + 1), p0, ctx2);
            if (ctx2.estreita && /^\s*display\s*:\s*none/.test(d)) anota('R30', 'aviso', p0, 'Algo some na tela pequena: ' + ctx2.seletor.slice(0, 50), 'Confira se a informação continua acessível de outra forma.');
          }
          ini = i + 1; if (ch === '}') pilha.pop();
        }
      }
    }

    function estiloInline(valor, pos) { valor.split(';').forEach(function (d) { var k = d.indexOf(':'); if (k > 0) declaracao(d.slice(0, k), d.slice(k + 1), pos, { bloco: valor }); }); }

    function semDesfazer(pos) { anota('R36', 'aviso', pos, 'Aviso passageiro com ação que some sozinho', 'Ponha data-sh-toast-duration="0" no sh-toast e deixe a mesma ação na tela.'); }
    function falaSozinho(x) { return /^(alert|status)$/.test(x.attrs.role || '') || !!x.attrs['aria-live'] && x.attrs['aria-live'] !== 'off'; }
    function aninhado(pos, papel) { anota('R31', 'aviso', pos, 'role="' + papel + '" dentro de outra área que já avisa', 'O leitor de tela fala duas vezes ou se perde. Deixe o role num lugar só.'); }

    function textoVisivel(t, pos) {
      if (RE_EMOJI.test(t)) anota('R17', 'erro', pos, 'Emoji no texto: ' + RE_EMOJI.exec(t)[0], 'Use um ícone da casa.');
      if (/\s—\s|\s–\s|\w—\w/.test(t)) anota('R16', 'aviso', pos, 'Travessão no texto', 'Troque por vírgula, dois-pontos ou ponto.');
    }

    if (tipo === 'css') { css(fonte, 0); return ordena(achados); }

    if (tipo === 'jsx') {
      var semCom = fonte.replace(/\/\*[\s\S]*?\*\/|(^|[^:"'`\\])\/\/[^\n]*/g, function (c) { return c.replace(/[^\n]/g, ' '); });
      semCom.replace(/className\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\})/g, function (tudo, a, b, c, pos) {
        if (a !== undefined || b !== undefined) conferirClasses(a !== undefined ? a : b, pos);
        else c.replace(/(["'`])((?:(?!\1)[^\\]|\\.)*)\1/g, function (_, q, v) { conferirClasses(v.replace(/[\w-]*\$\{[^}]*\}[\w-]*/g, ' '), pos); });
      });
      /* Num .js, o que está dentro de string é pedaço: quem olha é marcacaoEmScript. Aqui só a etiqueta escrita no código (JSX). */
      var mascara = op.script ? literais(fonte).mascara : null;
      function noCodigo(pos) { return !mascara || mascara[pos] === '<'; }
      semCom.replace(/<select\b/g, function (_, pos) { if (noCodigo(pos)) anota('R25', 'erro', pos, 'Seleção nativa', 'Use sh-select, sh-radio ou sh-segmented.'); });
      /* A etiqueta inteira, sem parar no "=>" de dentro das chaves. */
      semCom.replace(/<input\b/g, function (_, pos) {
        if (!noCodigo(pos)) return;
        for (var f = pos, nivel = 0; f < semCom.length; f++) { var ch = semCom[f]; if (ch === '{') nivel++; else if (ch === '}') nivel--; else if (ch === '>' && !nivel) break; }
        var tag = semCom.slice(pos, f);
        if (/type\s*=\s*\{?["']hidden["']/.test(tag) && /\bonChange\s*=/.test(tag)) anota('R25', 'erro', pos, 'onChange em campo escondido', 'O React não chama onChange em input hidden. Troque por onInput.');
      });
      semCom.replace(/<input\b[^>]*type=["'](date|time|month|datetime-local)["']/g, function (_, t, pos) { if (noCodigo(pos)) anota('R25', 'erro', pos, 'Data nativa', 'Dia é sh-date; hora é sh-select com data-sh-hours. Veja componentes/date.md.'); });
      semCom.replace(/data-sh-icon=["']([^"']+)["']/g, function (_, n, pos) { if (n.indexOf('${') < 0 && !ICONES.has(n)) anota('R17', 'erro', pos, 'O ícone ' + n + ' não existe', 'Veja ICONES-E-CENAS.md.'); });
      semCom.replace(/from\s+["'](@phosphor-icons\/[^"']+|lucide-react|react-icons[^"']*|@heroicons\/[^"']+|@fortawesome\/[^"']+|@mui\/[^"']+|bootstrap[^"']*|antd|@chakra-ui\/[^"']+)["']/g, function (_, n, pos) { anota(/icon|lucide|fortawesome/.test(n) ? 'R17' : 'R02', 'erro', pos, 'Biblioteca de fora: ' + n, 'Use as peças e os ícones do sistema.'); });
      semCom.replace(/<img\b(?:[^>"'{]|"[^"]*"|'[^']*'|\{[^}]*\})*>/g, function (t, pos) { if (noCodigo(pos) && !/\balt=/.test(t) && !/\{\.\.\./.test(t)) anota('R34', 'erro', pos, 'Imagem sem alt', 'alt="" se for decorativa.'); });
      semCom.replace(/<button\b(?:[^>"'{=]|=>|=|"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\})*>/g, function (t, pos) { if (noCodigo(pos) && !/\btype=/.test(t) && !/\{\.\.\./.test(t)) anota('R27', 'aviso', pos, 'Botão sem type', 'type="button", ou "submit" no formulário.'); });
      semCom.replace(/style=\{\{([^}]*)\}\}/g, function (_, corpo, pos) {
        corpo.replace(/["']?([\w-]+)["']?\s*:\s*(["'`])((?:(?!\2).)*)\2/g, function (__, p, q, v) { declaracao(p.replace(/[A-Z]/g, function (x) { return '-' + x.toLowerCase(); }), v, pos, { bloco: corpo.replace(/cornerShape/g, 'corner-shape') }); });
      });
      semCom.replace(/\s(data-sh-[a-z0-9-]+)(?=\s*=\s*["'{]|\s*\/?>)/g, function (_, n, pos) { conferirAtributo(n, pos); });
      if (op.script) marcacaoEmScript(fonte, 0, null);
      semCom.replace(/>([^<>{}]+)</g, function (_, t, pos) { if (/[a-zà-ú]{3}/i.test(t) && !/[;=()]/.test(t)) textoVisivel(t, pos + 1); });
      return ordena(achados);
    }

    /* HTML */
    fonte.replace(/\b(Faltam|Restam|Sobram) (?:["'`]\s*\+|\$\{)/g, function (_, verbo, pos) {
      if (new RegExp('\\b' + { Faltam: 'Falta', Restam: 'Resta', Sobram: 'Sobra' }[verbo] + '\\b').test(fonte)) return;
      anota('R16', 'aviso', pos, '"' + verbo + '" fixo antes de um número que muda', 'Com 1 fica errado. O verbo também concorda: "Falta 1 vaga", "Faltam 2 vagas".');
    });
    var raiz = arvore(fonte), pagina = !op.trecho && /<html[\s>]/i.test(fonte);
    raiz.soltas.forEach(function (s) { anota('R21', 'erro', s.pos, 'Marcação quebrada: <' + s.tag + '> ' + s.tipo, 'Feche a etiqueta no lugar certo.'); });
    var h1 = [], nivel = 0, primarios = new Map(), folhas = [], ids = {}, cenasVistas = {};
    var exige = cat._exige || (cat._exige = montaExige(cat));
    var scriptProprio = false, scripts = '', citados = new Set();
    anda(raiz, function (no) {
      if (no.tag === 'script') {
        var cru = (no.filhos[0] || {}).texto || '';
        if (no.attrs.src ? !/(^|\/)shalom-ds[\w-]*\.js([?#]|$)/.test(no.attrs.src) : cru.trim() && !/json|importmap/.test(no.attrs.type || '')) scriptProprio = true;
        if (!no.attrs.src) scripts += cru;
      }
      ['aria-describedby', 'aria-errormessage'].forEach(function (n) { (no.attrs[n] || '').split(/\s+/).forEach(function (id) { if (id) citados.add(id); }); });
    });
    /* Peça que o script preenche: só tem caixas vazias por dentro. */
    function esperaScript(no) {
      return scriptProprio && no.filhos.every(function (f) { return f.tag ? !f.filhos.some(function (g) { return g.tag || g.texto.trim(); }) : false; });
    }
    /* Sem <html> não dá para saber onde o pedaço vai entrar. */
    if (pagina) {
      var permitidas = cat._soltas || (cat._soltas = new Set(cat.partesSoltas || []));
      if (cat.partesSoltas) partesSoltas(raiz).forEach(function (s) { if (CLASSES.has(s.classe) && !permitidas.has(s.classe)) anota('R23', 'aviso', s.no.pos, s.classe + ' fora de ' + s.bloco, 'A parte só funciona dentro da peça. Ponha dentro de um elemento com ' + s.bloco + '.'); });
    }
    anda(raiz, function (no) {
      var a = no.attrs, cl = classes(no), dentroSvg = sobe(no, function (x) { return x.tag === 'svg'; });
      if (a['class']) conferirClasses(a['class'], no.pos);
      Object.keys(a).forEach(function (n) { if (n.indexOf('data-sh-') === 0) conferirAtributo(n, no.pos); });
      if (no.tag === 'script' && !a.src && no.filhos[0]) marcacaoEmScript(no.filhos[0].texto, no.filhos[0].pos, raiz);
      if (/^(alert|status)$/.test(a.role || '') && no.pai && acima(no.pai, falaSozinho)) aninhado(no.pos, a.role);
      /* Dentro da janela, o aviso some com ela; dentro do miolo, fica preso à rolagem. */
      if (tem(no, 'sh-toast-region') && acima(no, function (x) { return x.tag === 'main' || x.tag === 'dialog'; })) anota('R23', 'erro', no.pos, 'Região de aviso dentro de <main> ou de <dialog>', 'Ponha sh-toast-region direto no <body>, depois da casca.');
      if (tem(no, 'sh-list__row') && a['data-state'] === 'selected' && !acha(no, function (x) { return tem(x, 'sh-list__select') || (x.attrs['aria-current'] && x.attrs['aria-current'] !== 'false'); })) anota('R31', 'aviso', no.pos, 'Linha marcada só pela cor', 'Linha aberta: aria-current="true" no link ou no título, e a palavra na linha ("aberto"). Linha escolhida: sh-list__select.');
      if (tem(no, 'sh-toast__action')) {
        var aviso = acima(no, function (x) { return tem(x, 'sh-toast'); });
        var tempo = aviso && aviso.attrs['data-sh-toast-duration'];
        if (aviso && !tem(aviso, 'sh-toast--danger') && (tempo === undefined ? !tem(aviso, 'sh-toast--loading') : parseInt(tempo, 10) > 0)) semDesfazer(aviso.pos);
      }
      if ((no.tag === 'input' || no.tag === 'textarea') && +a.maxlength >= 100 && !/^(numeric|tel)$/.test(a.inputmode || '') && !/^(number|tel)$/.test(a.type || '')) {
        var campo = acima(no, function (x) { return tem(x, 'sh-field'); });
        if (campo && !acha(campo, function (x) { return tem(x, 'sh-field__counter'); })) anota('R26', 'aviso', no.pos, 'Limite de ' + a.maxlength + ' letras sem contador', 'Acrescente data-sh-counter no sh-field e um <p class="sh-field__counter" aria-hidden="true"> depois da dica.');
      }
      if ((no.tag === 'input' || no.tag === 'textarea') && +a.maxlength > 0 && +a.maxlength < 100) {
        var curto = acima(no, function (x) { return tem(x, 'sh-field'); });
        if (curto && acha(curto, function (x) { return tem(x, 'sh-field__counter'); })) anota('R26', 'aviso', no.pos, 'Contador num limite curto, de ' + a.maxlength + ' letras', 'Tire o contador. Ele entra a partir de 100 letras.');
      }
      if (tem(no, 'sh-app-shell__sidebar') && acha(no, function (x) { return tem(x, 'sh-nav__link') && x.tag === 'a'; }) && !acha(no, function (x) { return tem(x, 'sh-nav__link') && x.attrs['aria-current'] === 'page'; }) && !/aria-?current/i.test(scripts)) anota('R31', 'aviso', no.pos, 'Menu sem o lugar em que a pessoa está', 'Ponha aria-current="page" no item desta tela ou na seção a que ela pertence.');
      if (tem(no, 'sh-field__error') || tem(no, 'sh-fieldset__error')) {
        /* O script do sistema não liga o erro ao controle sozinho. O script da página pode ligar. */
        if (!a.id) anota('R26', 'erro', no.pos, 'Erro sem id', 'Dê um id ao erro e cite esse id no aria-describedby do controle.');
        if (!a['aria-live'] && a.role !== 'alert') anota('R26', 'aviso', no.pos, 'Erro sem aria-live', 'aria-live="polite" no erro: sem isso, quem usa leitor de tela não ouve a frase quando ela aparece.');
        if (a.id && !citados.has(a.id) && !(/aria-?(describedby|errormessage)/i.test(scripts) && scripts.indexOf(a.id) >= 0)) anota('R26', 'erro', no.pos, 'Erro solto: ' + a.id + ' não está ligado a nenhum controle', 'Cite o id no aria-describedby do controle (ou do fieldset).');
      }
      if (a.style) estiloInline(a.style, no.pos);
      if (a.id) { if (ids[a.id] && !dentroSvg) anota('R21', 'erro', no.pos, 'id repetido: ' + a.id, 'Cada id aparece uma vez na página.'); ids[a.id] = no; }
      if (no.tag === 'style') css((no.filhos[0] || {}).texto || '', (no.filhos[0] || {}).pos || 0);
      if (no.tag === 'link' && /stylesheet/.test(a.rel || '')) {
        folhas.push({ href: a.href || '', pos: no.pos });
        if (/fonts\.(googleapis|gstatic)|typekit|fonts\.bunny/.test(a.href || '')) anota('R14', 'erro', no.pos, 'Fonte carregada de fora', 'As letras já vêm no sistema.');
        if (/bootstrap|tailwind|bulma|materialize|font-awesome|phosphor/.test(a.href || '')) anota('R02', 'erro', no.pos, 'Biblioteca de fora: ' + a.href, 'Use as peças do sistema.');
      }
      if (no.tag === 'select' && !tem(no, 'sh-select__native')) anota('R25', 'erro', no.pos, 'Seleção nativa', 'Use sh-select, sh-radio ou sh-segmented.');
      if (no.tag === 'input') {
        var ti = (a.type || 'text').toLowerCase();
        if (/^(date|time|month|week|datetime-local)$/.test(ti)) anota('R25', 'erro', no.pos, 'Data nativa', 'Dia é sh-date; hora é sh-select com data-sh-hours. Veja componentes/date.md.');
        if (/^(text|email|tel|number|password|search|url)$/.test(ti) && !a['aria-label'] && !a['aria-labelledby']) {
          var rot = a.id && acha(raiz, function (x) { return x.tag === 'label' && x.attrs['for'] === a.id; }) || sobe(no, function (x) { return x.tag === 'label'; });
          if (!rot) anota('R26', 'erro', no.pos, 'Campo sem nome', 'Ligue um <label class="sh-field__label" for="…"> a ele.');
        }
      }
      /* A cena do sistema já sabe como entrar. O ajuste é só para imagem da página. */
      if (/--sh-scene-(fit|focus)\s*:/.test(a.style || '') && (no.tag === 'img' ? [no] : no.filhos).some(function (x) { return x.tag === 'img' && /assets\/cenas\//.test(x.attrs.src || ''); })) anota('R18', 'aviso', no.pos, 'Ajuste escrito numa cena do sistema', 'Tire --sh-scene-fit e --sh-scene-focus: a cena já traz o próprio ajuste, e o seu corta o desenho em outra largura.');
      if (pagina && tem(no, 'sh-tile') && !cl.some(function (c) { return /^sh-tile--(wide|large|full|hero|md-[2-6]|lg-[2-6])$/.test(c); }) && no.pai && tem(no.pai, 'sh-bento') && !tem(no.pai, 'sh-bento--steps')) {
        var frase = acha(no, function (x) { return tem(x, 'sh-tile__text'); }), nTexto = frase ? texto(frase).replace(/\s+/g, ' ').trim().length : 0;
        if (nTexto > 40) anota('R22', 'aviso', no.pos, 'Frase comprida em bloco de uma casa: ' + texto(frase).trim().slice(0, 40), 'Uma casa mostra ícone, nome e um dado. Com frase, use sh-tile--wide. Itens de mesmo peso, com frase cada um, são Cartão (sh-card) numa sh-grid.');
      }
      if (tem(no, 'sh-timeline__date') && (no.tag !== 'time' || !a.datetime)) anota('R23', 'aviso', no.pos, 'Data da linha do tempo sem <time datetime>', 'Use <time class="sh-timeline__date" datetime="2027-02-06">. Passo sem data é outra peça: <ol class="sh-bento sh-bento--steps">.');
      if (tem(no, 'sh-field__hint') && no.pai) {
        var irmaos = no.pai.filhos.filter(function (x) { return x.tag; }), eu = irmaos.indexOf(no);
        if (!irmaos.slice(0, eu).some(function (x) { return !tem(x, 'sh-field__label') && !tem(x, 'sh-field__error'); })) anota('R26', 'erro', no.pos, 'Dica antes do controle', 'A ordem é nome, controle, dica, erro.');
      }
      if (a['data-sh-icon'] !== undefined && !ICONES.has(a['data-sh-icon'])) { anota('R17', 'erro', no.pos, 'O ícone ' + a['data-sh-icon'] + ' não existe', 'Veja a lista em ICONES-E-CENAS.md.'); }
      if (no.tag === 'img') {
        if (a.alt === undefined) anota('R34', 'erro', no.pos, 'Imagem sem alt', 'alt="" se for decorativa.');
        var cena = /assets\/cenas\/([\w-]+?)(-noite)?\.webp/.exec(a.src || '');
        if (cena) {
          if (!CENAS.has(cena[1])) anota('R18', 'erro', no.pos, 'A cena ' + cena[1] + ' não existe', 'Veja a lista em ICONES-E-CENAS.md.');
          /* A cena certa explica o lugar; repetida na mesma página, vira enfeite. Stories e leque mostram de novo o que está nos blocos. */
          var lugar = !cena[2] && sobe(no, function (x) { return tem(x, 'sh-tile') || tem(x, 'sh-card') || tem(x, 'sh-empty') || tem(x, 'sh-auth'); });
          if (lugar && !sobe(no, function (x) { return tem(x, 'sh-tabs__panel') || x.tag === 'template'; })) {
            if (cenasVistas[cena[1]]) anota('R39', 'aviso', no.pos, 'A cena ' + cena[1] + ' aparece de novo nesta página', 'Cada situação tem a sua ilustração. Troque por uma cena que mostre o que acontece aqui, ou deixe o bloco sem cena.');
            cenasVistas[cena[1]] = 1;
          }
          if (!sobe(no, function (x) { return tem(x, 'sh-scene') || tem(x, 'sh-fan__scene') || tem(x, 'sh-empty__art') || tem(x, 'sh-empty__media'); })) anota('R18', 'aviso', no.pos, 'Cena fora de sh-scene', 'Ponha dentro de sh-scene, com dia e noite.');
        }
      }
      if (no.tag === 'form' && a.role !== 'search') {
        var obrigatorios = {}, confere = a['data-sh-form'] !== undefined;
        anda(no, function (x) { if (x.attrs.required !== undefined) obrigatorios[x.attrs.name || x.pos] = 1; });
        var n = Object.keys(obrigatorios).length;
        if (n && !confere) anota('R26', 'aviso', no.pos, 'Formulário sem data-sh-form', 'Ele confere, mostra o erro no lugar e leva o foco. Apague a conferência escrita à mão. Ficha: field.');
        if (n > 3 && confere && a['data-sh-summary'] === undefined) anota('R26', 'aviso', no.pos, 'Formulário longo sem resumo', 'Passou de três campos: data-sh-summary="A reserva ainda não foi feita".');
      }
      if (no.tag === 'button' || (no.tag === 'a' && cl.some(function (c) { return c === 'sh-btn'; }))) {
        if (no.tag === 'button' && !a.type) anota('R27', 'aviso', no.pos, 'Botão sem type', 'type="button", ou "submit" no formulário.');
        var nome = texto(no).trim();
        if (!nome && !a['aria-label'] && !a['aria-labelledby'] && !acha(no, function (x) { return x.attrs['data-sh-icon-label'] || (x.tag === 'img' && x.attrs.alt); })) anota('R27', 'erro', no.pos, 'Botão sem nome', 'Acrescente aria-label dizendo o que ele faz.');
        if (ROTULO_VAGO.test(nome)) anota('R16', 'aviso', no.pos, 'Rótulo vago: ' + nome, 'Verbo e objeto: "Confirmar presença".');
        if (/^nov[oa]s? [a-zà-ú]/i.test(nome)) anota('R16', 'aviso', no.pos, 'Botão sem verbo: ' + nome.slice(0, 40), 'Comece pelo que acontece: "Criar célula", "Inscrever pessoa".');
        /* Numa linha de lista, quem diz o quê é a linha, e o aria-label repete. Num <template>, o script escreve o aria-label. */
        if (/^cancelar$/i.test(nome) && !/^cancelar \S/i.test(a['aria-label'] || '') && !sobe(no, function (x) { return x.tag === 'template'; })) anota('R16', 'aviso', no.pos, 'Cancelar o quê?', 'Para fechar sem mudar nada, "Voltar". Para cancelar de verdade, diga o quê: "Cancelar a reserva". Numa linha de lista, use aria-label="Cancelar Ensaio do coral".');
        if (pagina && no.tag === 'a' && a.href === '#') anota('R27', 'aviso', no.pos, 'Botão sem destino: ' + nome.slice(0, 40), 'Ponha o endereço de verdade: página, https://wa.me/…, tel: ou mailto:. Se ainda não sabe, deixe assim e diga na entrega para onde ele vai.');
        if (tem(no, 'sh-btn') && nome.replace(/\s+/g, ' ').length > 14 && acima(no, function (x) { return tem(x, 'sh-header__actions'); })) anota('R30', 'aviso', no.pos, 'Botão comprido no cabeçalho: ' + nome.slice(0, 40), 'Até 14 letras, ou ele empurra o menu para fora da tela no celular.');
        if (pagina && no.tag === 'button' && a.type === 'submit') {
          var form = acima(no, function (x) { return x.tag === 'form'; });
          var campos = 0; if (form) anda(form, function (x) { if (tem(x, 'sh-field') || tem(x, 'sh-fieldset')) campos++; });
          if (campos > 1 && !acima(no, function (x) { return tem(x, 'sh-form-actions') || /^sh-(modal|sheet|drawer|auth)/.test(classes(x)[0] || '') || x.tag === 'dialog'; })) anota('R23', 'aviso', no.pos, 'Envio fora de sh-form-actions', 'O fim do formulário é <div class="sh-form-actions">, com o grupo de botões dentro.');
        }
        if (no.tag === 'a' && a.href === undefined && a['aria-disabled'] !== 'true') anota('R27', 'erro', no.pos, 'Link sem href', 'Se é ação, use <button type="button">.');
      } else if (tem(no, 'sh-btn') && !/^(a|button|input|summary|label)$/.test(no.tag)) anota('R27', 'erro', no.pos, 'Botão feito com <' + no.tag + '>', 'Use <button> ou <a href>.');
      if (a.onclick !== undefined && !/^(button|a|input)$/.test(no.tag)) anota('R27', 'erro', no.pos, 'Clique em <' + no.tag + '>', 'Use <button type="button">.');
      if (tem(no, 'sh-btn--primary') || tem(no, 'sh-btn--accent')) {
        var area = sobe(no, function (x) { return /^(form|dialog|section|article|header|footer|aside|nav|td|li)$/.test(x.tag) || tem(x, 'sh-tile') || tem(x, 'sh-panel') || tem(x, 'sh-card'); }) || raiz;
        var chave = tem(no, 'sh-btn--primary') ? 'p' : 'a', reg = primarios.get(area) || {}; reg[chave] = (reg[chave] || 0) + 1; primarios.set(area, reg);
        if (chave === 'p' && reg.p === 2) anota('R24', 'aviso', no.pos, 'Dois botões principais na mesma área', 'Deixe um; o outro vira secundário.');
      }
      if (/^h[1-6]$/.test(no.tag) && !sobe(no, function (x) { return x.tag === 'dialog' || x.attrs.hidden !== undefined; })) {
        var n = +no.tag[1]; if (n === 1) h1.push(no);
        if (pagina && nivel && n > nivel + 1) anota('R21', 'erro', no.pos, 'Título pula de h' + nivel + ' para h' + n, 'Desça um nível por vez.');
        nivel = n;
      }
      if (a.autoplay !== undefined || a['data-autoplay'] !== undefined) anota('R29', 'erro', no.pos, 'Reprodução automática', 'Só anda quando a pessoa pede.');
      if (a['data-theme'] === 'dark' && no.tag === 'html') anota('R10', 'aviso', no.pos, 'A página abre no escuro', 'Abra no claro; escuro é escolha da pessoa.');
      cl.forEach(function (c) {
        if (!esperaScript(no)) (exige[c] || []).forEach(function (grupo) {
          if (/^sh-(checkbox|radio|switch)$/.test(c) && /__label$/.test(grupo[0]) && acha(no, function (x) { return x.tag === 'input' && (x.attrs['aria-label'] || x.attrs['aria-labelledby']); })) return;
          if (!grupo.some(function (parte) { return tem(no, parte) || acha(no, function (x) { return tem(x, parte); }); })) anota('R23', 'aviso', no.pos, c + ' sem ' + grupo.join(' ou '), 'A ficha da peça marca essa parte como obrigatória.');
        });
      });
      no.filhos.forEach(function (f) { if (!f.tag && !f.cru && !/^(code|pre|script|style)$/.test(no.tag) && !sobe(no, function (x) { return /^(pre|code)$/.test(x.tag); })) textoVisivel(f.texto, f.pos + (f.texto.length - f.texto.replace(/^\s+/, '').length)); });
    });
    if (pagina) {
      /* Telefone e e-mail escritos: um toque liga ou escreve. Em campo, tabela e lista de pessoas o texto é dado. */
      anda(raiz, function (no) {
        if (/^(script|style|title|code|pre|time)$/.test(no.tag) || acima(no, function (x) { return /^(a|form|label|table|dialog|code|pre)$/.test(x.tag) || tem(x, 'sh-field') || tem(x, 'sh-auth__brand') || tem(x, 'sh-list') || tem(x, 'sh-copy'); })) return;
        no.filhos.forEach(function (f) {
          var m = !f.tag && !f.cru && /(?:\(?\d{2}\)?\s?)9?\d{4}-\d{4}\b|[\w.+-]+@[\w-]+\.[\w.]+/.exec(f.texto);
          if (m) anota('R27', 'aviso', f.pos + m.index, 'Contato sem link: ' + m[0], /@/.test(m[0]) ? '<a href="mailto:' + m[0] + '">.' : '<a href="tel:+55…"> ou <a href="https://wa.me/55…">.');
        });
      });
      var publico = acha(raiz, function (x) { return x.tag === 'main' && tem(x, 'sh-page--public'); }), topo = acha(raiz, function (x) { return tem(x, 'sh-page__head'); });
      if (publico && topo && !tem(topo, 'sh-page__head--public') && !acima(topo, function (x) { return tem(x, 'sh-app-shell'); })) anota('R23', 'aviso', topo.pos, 'Cabeçalho sem sh-page__head--public', 'Com o miolo sh-page--public, o cabeçalho leva sh-page__head--public e segue a mesma largura.');
      var html = acha(raiz, function (x) { return x.tag === 'html'; });
      if (!/^pt/i.test(html.attrs.lang || '')) anota('R21', 'erro', html.pos, 'Falta lang="pt-BR" no <html>', '<html lang="pt-BR">');
      if (!acha(raiz, function (x) { return x.tag === 'title'; })) anota('R21', 'erro', html.pos, 'Falta <title>', 'Diga o nome da página e do sistema.');
      if (!acha(raiz, function (x) { return x.tag === 'meta' && x.attrs.name === 'viewport'; })) anota('R21', 'erro', html.pos, 'Falta a etiqueta viewport', '<meta name="viewport" content="width=device-width, initial-scale=1">');
      // index.html de aplicativo (React e parecidos): o conteúdo nasce no componente, e é lá que se confere.
      var moldura = acha(raiz, function (x) { return x.tag === 'div' && x.attrs.id && !x.filhos.some(function (f) { return f.tag; }) && (/^(root|app)$/.test(x.attrs.id) || !!acha(raiz, function (y) { return y.tag === 'script' && y.attrs.type === 'module'; })); });
      if (!moldura && !acha(raiz, function (x) { return tem(x, 'sh-skip-link'); })) anota('R21', 'erro', html.pos, 'Falta o atalho para o conteúdo', '<a class="sh-skip-link" href="#conteudo">Ir para o conteúdo</a>');
      var mains = 0; anda(raiz, function (x) { if (x.tag === 'main') mains++; });
      if (!moldura && mains !== 1) anota('R21', 'erro', html.pos, mains ? 'Mais de um <main>' : 'Falta <main>', 'Um por página, com id="conteudo".');
      if (!moldura && h1.length !== 1) anota('R21', 'erro', h1[1] ? h1[1].pos : html.pos, h1.length ? 'Mais de um <h1>' : 'Falta <h1>', 'Um por página.');
      var iDs = folhas.findIndex(function (f) { return /shalom-ds\.css/.test(f.href); });
      if (iDs < 0) anota('R04', 'erro', html.pos, 'A página não carrega o sistema', '<link rel="stylesheet" href="/ds/v3/shalom-ds.css">');
      else if (iDs > 0) anota('R04', 'erro', folhas[iDs].pos, 'O sistema não é a primeira folha de estilo', 'Ponha shalom-ds.css antes das outras.');
      var carregados = []; anda(raiz, function (no) { if (no.tag === 'script' && no.attrs.src) carregados.push(no.attrs.src.replace(/[?#].*$/, '').split('/').pop()); });
      /* Só quando a página carrega os scripts um a um. Num pacote do projeto não dá para saber. */
      if (iDs >= 0 && carregados.some(function (s) { return /^shalom-ds/.test(s); })) anda(raiz, function (no) {
        Object.keys(no.attrs).forEach(function (a) { var de = (cat.comportamento || {})[a]; if (de && !de.some(function (s) { return carregados.indexOf(s) >= 0; })) anota('R04', 'erro', no.pos, a + ' não funciona sem o script dele', '<script src="/ds/v3/js/' + de[0] + '" defer></scr' + 'ipt>'); });
      });
      if (iDs >= 0 && /\/ds\/(v1|v2)\/|\/ds\/shalom-ds\.css/.test(folhas[iDs].href)) anota('R04', 'aviso', folhas[iDs].pos, 'Versão antiga do sistema', 'Página nova usa /ds/v3/.');
      var tema = html.attrs['data-sh-theme'];
      if (tema && cat.temas.every(function (t) { return t.slug !== tema; })) anota('R10', 'erro', html.pos, 'O tema ' + tema + ' não existe', 'Existem: ' + cat.temas.map(function (t) { return t.slug; }).join(', ') + '.');
    }
    return ordena(achados);
  }

  function distancia(a, b) {
    var l = [], i, j;
    for (j = 0; j <= b.length; j++) l[j] = j;
    for (i = 1; i <= a.length; i++) { var d = l[0]; l[0] = i; for (j = 1; j <= b.length; j++) { var t = l[j]; l[j] = Math.min(l[j] + 1, l[j - 1] + 1, d + (a[i - 1] === b[j - 1] ? 0 : 1)); d = t; } }
    return l[b.length];
  }

  function montaExige(cat) {
    var r = {}; cat.pecas.forEach(function (p) { (p.partes || []).forEach(function (x) { if (x.obrigatoria === 'sim' && x.classes && x.classes.length && x.classes.indexOf(x.de) < 0) (r[x.de] = r[x.de] || []).push(x.classes); }); }); return r;
  }
  function ordena(l) { return l.sort(function (a, b) { return (a.nivel === b.nivel ? 0 : a.nivel === 'erro' ? -1 : 1) || a.linha - b.linha; }); }
  function tipoDe(nome, textoFonte) { if (/\.(css|scss)$/i.test(nome || '')) return 'css'; if (/\.(jsx|tsx|js|ts|mjs)$/i.test(nome || '')) return 'jsx'; if (nome) return 'html'; if (/className\s*=|=>\s*[({]|^\s*import\s/m.test(textoFonte)) return 'jsx'; if (!/<[a-z!]/i.test(textoFonte) && /\{[^}]*:[^}]*\}/.test(textoFonte)) return 'css'; return 'html'; }

  global.ShalomConferir = { conferir: conferir, partesSoltas: partesSoltas, arvore: arvore, anda: anda, classes: classes, texto: texto, tipoDe: tipoDe };
}(typeof globalThis !== 'undefined' ? globalThis : window));
