#!/usr/bin/env node
/* ==========================================================================
   Shalom DS · ver a tela
   O conferidor lê o código. Este abre a página no Chrome e mede o que só
   aparece desenhado: sobra lateral, texto em cima da ilustração, desenho
   cortado, palavra partida, vão na grade, alvo de toque pequeno, ícone que não
   desenhou, erro de script. E salva as imagens para você olhar.

     node _shalom-ds/ver.mjs pagina.html                    arquivo do repositório
     node _shalom-ds/ver.mjs http://localhost:5173/rota     projeto no ar (React, Vite)
     node _shalom-ds/ver.mjs --larguras=390,1440 pagina.html
     node _shalom-ds/ver.mjs --saida=pasta pagina.html      onde ficam as imagens
     node _shalom-ds/ver.mjs --json pagina.html             para outra ferramenta ler

   Para usar a tela como a pessoa usaria, no celular, um passo por vez:
     node _shalom-ds/ver.mjs --passo="tocar Enviar" --passo="escrever Nome = Joana" \
                     --passo="tocar Enviar" pagina.html
   Passos: tocar <nome do botão ou #id>, tocar duas vezes <nome>, escrever
   <rótulo ou #id> = <texto>, arquivo <#id> = <caminho>, tecla <Escape, Enter,
   Tab>, rolar <fim ou topo>, esperar <ms>. Depois de cada um ele diz onde está
   o foco, a janela aberta, os erros e os avisos à vista, acusa o aviso que
   nasceu escondido, o foco que se perdeu e a lista que saiu do lugar, mede de
   novo e salva a imagem.

   Passa por 320, 390, 768, 1024 e 1440, no claro e no escuro, e abre cada
   janela (<dialog id>) em 390 e 1440. Sai com 1 se achar problema.
   Precisa de Node 22 ou mais novo e do Chrome (ou Edge) instalado. Não instala
   nada. Chrome fora do lugar comum: CHROME=/caminho node _shalom-ds/ver.mjs …
   ========================================================================== */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, extname, join, normalize, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const valor = (nome) => (args.find((a) => a.startsWith(`--${nome}=`)) || '').slice(nome.length + 3);
/* --passo "tocar Enviar", com espaço no lugar do igual, também vale. */
for (let i = 0; i < args.length - 1; i++) if (/^--(passo|larguras|saida)$/.test(args[i])) args.splice(i, 2, `${args[i]}=${args[i + 1]}`);
const paginas = args.filter((a) => !a.startsWith('--'));
const larguras = (valor('larguras') || '320,390,768,1024,1440').split(',').map(Number).filter(Boolean);
const emJson = args.includes('--json');
const semEscuro = args.includes('--sem-escuro');
const passos = args.filter((a) => a.startsWith('--passo=')).map((a) => a.slice(8).trim());

if (!paginas.length) { console.error('Diga o que ver: node _shalom-ds/ver.mjs <arquivo.html ou http://localhost:…>'); process.exit(2); }
if (typeof WebSocket === 'undefined') { console.error('Precisa de Node 22 ou mais novo. Enquanto isso, abra a página à mão em 320, 390, 768, 1024 e 1440, no claro e no escuro.'); process.exit(2); }

/* ------------------------------------------------------------- o navegador */
async function acharChrome() {
  const lugares = [process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].filter(Boolean);
  for (const l of lugares) if (existsSync(l)) return l;
  /* O navegador que o Playwright baixou, se houver. */
  for (const base of [process.env.PLAYWRIGHT_BROWSERS_PATH, join(homedir(), 'Library/Caches/ms-playwright'), join(homedir(), '.cache/ms-playwright')].filter(Boolean)) {
    const pastas = (await readdir(base).catch(() => [])).filter((p) => p.startsWith('chromium-')).sort().reverse();
    for (const p of pastas) for (const fim of ['chrome-linux/chrome', 'chrome-linux64/chrome',
      'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
      'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) if (existsSync(join(base, p, fim))) return join(base, p, fim);
  }
  return null;
}

/* ---------------------------------------------------- servidor de arquivos */
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const RAIZ = process.cwd();
/* /ds/v3/… mora em public/ na maioria dos projetos: procura lá e na raiz. Dentro
   do repositório do próprio sistema essa pasta não existe: serve os arquivos dele. */
const SISTEMA = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const doSistema = existsSync(join(SISTEMA, 'shalom-ds.css'));
/* Rodou de uma pasta acima do projeto: vale também a pasta "ds" mais perto da página. */
const casas = () => paginas.filter((p) => !/^https?:/.test(p)).flatMap((p) => {
  const achadas = [];
  for (let d = dirname(resolve(p)); !relative(RAIZ, d).startsWith('..') && d !== RAIZ; d = dirname(d)) if (existsSync(join(d, 'ds'))) achadas.push(d);
  return achadas;
});
const servidor = createServer(async (req, res) => {
  const caminho = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (caminho === `${sep}favicon.ico`) { res.writeHead(204).end(); return; }
  const daTrilha = doSistema && caminho.split(sep).join('/').match(/^\/ds\/v\d+\/(.+)$/);
  for (const [base, resto] of [[RAIZ, caminho], [join(RAIZ, 'public'), caminho], ...casas().map((c) => [c, caminho]), ...(daTrilha ? [[SISTEMA, daTrilha[1]]] : [])]) {
    let arquivo = join(base, resto);
    if (relative(base, arquivo).startsWith('..')) continue;
    const info = await stat(arquivo).catch(() => null);
    if (info?.isDirectory()) arquivo = join(arquivo, 'index.html');
    const corpo = await readFile(arquivo).catch(() => null);
    if (corpo) { res.writeHead(200, { 'content-type': TIPOS[extname(arquivo)] || 'application/octet-stream' }).end(corpo); return; }
  }
  res.writeHead(404).end();
});

/* ------------------------------------------- o que se mede dentro da página */
function medir(opcoes) {
  const achados = [];
  const raiz = opcoes.janela ? document.querySelector(opcoes.janela) : document.body;
  const nome = (el) => {
    const c = [...(el.classList || [])].filter((x) => x.startsWith('sh-'))[0];
    const t = (el.getAttribute?.('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `<${el.tagName.toLowerCase()}${c ? ` ${c}` : ''}>${t ? ` "${t}"` : ''}`;
  };
  const anota = (tipo, onde, faca) => achados.push({ tipo, onde, faca });
  const visivel = (el) => {
    if (!el.checkVisibility || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    if (el.closest('.sh-visually-hidden, .sh-skip-link, [inert]')) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.right > 0 && r.left < innerWidth;
  };
  const cruza = (a, b) => { const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return w > 0 && h > 0 ? { x: Math.max(a.left, b.left), y: Math.max(a.top, b.top), w, h } : null; };
  /* Dentro de trilho que rola de lado, sair da tela é o esperado. */
  const rolaDeLado = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if ((o === 'auto' || o === 'scroll') && p.scrollWidth > p.clientWidth + 1) return p; } return null; };

  /* 1. sobra lateral. No celular innerWidth cresce junto com o conteúdo que
     estoura; por isso a conta é contra a largura pedida. */
  const largura = opcoes.largura || innerWidth;
  if (opcoes.janela) {
    const rola = [raiz, ...raiz.querySelectorAll('[class*="__body"], [class*="__panel"]')].find((e) => e.scrollWidth > e.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(e).overflowX) && !e.matches('.sh-reel, .sh-rail, .sh-table-wrap'));
    if (rola) anota('Sobra lateral', `${rola.scrollWidth - rola.clientWidth}px em ${nome(rola)}`, 'A janela nunca rola de lado. Encurte o texto do botão ou deixe a peça quebrar de linha.');
  } else {
    const sobra = document.documentElement.scrollWidth - largura;
    if (sobra > 0) {
      const culpados = [...raiz.querySelectorAll('*')].filter((el) => el.getBoundingClientRect().right > largura + 0.5 && !rolaDeLado(el) && el.checkVisibility?.() && !el.closest('.sh-visually-hidden, .sh-skip-link, [inert]'));
      const ponta = culpados.filter((el) => !culpados.some((o) => o !== el && el.contains(o)))[0];
      anota('Sobra lateral', `${sobra}px${ponta ? `, por causa de ${nome(ponta)}` : ''}`, 'A página nunca rola de lado. Encurte o texto do botão ou deixe a peça quebrar de linha.');
    }
  }

  /* 2 e 3. cenas: texto por cima do desenho, desenho cortado no alto */
  const textos = [];
  const passeio = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  for (let n = passeio.nextNode(); n; n = passeio.nextNode()) if (n.data.trim() && visivel(n.parentElement)) textos.push(n);
  const caixas = (no) => { const r = document.createRange(); r.selectNodeContents(no); return [...r.getClientRects()].filter((x) => x.width > 1); };

  raiz.querySelectorAll('.sh-scene > img').forEach((img) => {
    if (!visivel(img) || !img.naturalWidth || img.closest('.sh-stories, .sh-stories__ring, .sh-fan, .sh-story')) return;
    const cena = img.parentElement, r = img.getBoundingClientRect(), estilo = getComputedStyle(img);
    const cobre = estilo.objectFit === 'cover';
    const escala = (cobre ? Math.max : Math.min)(r.width / img.naturalWidth, r.height / img.naturalHeight);
    const w = img.naturalWidth * escala, h = img.naturalHeight * escala;
    const [px, py] = estilo.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const x0 = (r.width - w) * px, y0 = (r.height - h) * py;
    const tela = document.createElement('canvas'); tela.width = Math.round(r.width); tela.height = Math.round(r.height);
    const c = tela.getContext('2d', { willReadFrequently: true });
    c.drawImage(img, x0, y0, w, h);
    const tinta = (x, y, lw, lh) => { try { const d = c.getImageData(Math.max(0, Math.round(x)), Math.max(0, Math.round(y)), Math.max(1, Math.round(lw)), Math.max(1, Math.round(lh))).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) n++; return n / (d.length / 4); } catch { return 0; } };
    const bloco = cena.closest('.sh-tile') || cena.parentElement;
    const quem = (img.getAttribute('src').match(/([^/]+?)(?:-noite)?\.webp/) || [])[1] || 'cena';
    const dono = nome(bloco.querySelector('.sh-tile__title, h1, h2, h3') || bloco);
    /* cortado no alto: há desenho na linha onde a imagem é interrompida */
    if (y0 < -2 && !/^evento/.test(quem) && tinta(0, 0, r.width, 2) > 0.004) anota('Desenho cortado', `cena ${quem}, no bloco de ${dono}`, 'Tire --sh-scene-fit e --sh-scene-focus: sem eles a cena entra inteira. Se faltar altura, aumente o bloco (sh-tile--large, --sh-bento-row).');
    if (Math.min(w, h) < 72) anota('Desenho pequeno demais', `cena ${quem}, ${Math.round(w)} por ${Math.round(h)}px, no bloco de ${dono}`, 'Encurte o texto do bloco, aumente o bloco ou troque a cena por um ícone.');
    /* Painel de vidro é feito para ficar sobre a imagem. */
    const noVidro = (e) => { for (let p = e; p && p !== bloco; p = p.parentElement) if ((getComputedStyle(p).backdropFilter || 'none') !== 'none' || p.matches('[class*="glass"], .sh-media__overlay')) return true; return false; };
    const porCima = [...textos.filter((t) => bloco.contains(t) && !noVidro(t.parentElement)).flatMap((t) => caixas(t).map((k) => [k, t.parentElement.closest('.sh-btn') || t.parentElement])),
      ...[...bloco.querySelectorAll('.sh-btn, .sh-progress, .sh-badge, input')].filter((e) => visivel(e) && !noVidro(e)).map((e) => [e.getBoundingClientRect(), e])];
    const ruim = porCima.find(([k]) => { const i = cruza(k, r); return i && tinta(i.x - r.left, i.y - r.top, i.w, i.h) * i.w * i.h > Math.max(12, 0.015 * k.width * k.height); });
    if (ruim) anota('Texto em cima do desenho', `${nome(ruim[1])} sobre a cena ${quem}`, 'Encurte o texto, use sh-scene--bottom (a cena ocupa só o que sobra) ou leve a peça para fora do bloco.');
  });

  /* 4. palavra partida: mais linhas do que palavras */
  textos.forEach((t) => {
    const s = t.data.trim();
    if (s.length < 4 || /[@/\\_]|\S{22,}/.test(s) || t.parentElement.closest('pre, code, svg')) return;
    const linhas = new Set(caixas(t).map((k) => Math.round(k.top))).size;
    if (linhas > s.split(/[\s-]+/).length) anota('Palavra partida', `"${s.slice(0, 40)}" em ${linhas} linhas`, 'Falta largura. Deixe o botão descer de linha, encurte o texto ou tire um item da linha.');
  });

  /* O número mudou e a frase não acompanhou. */
  textos.forEach((t) => {
    const s = t.data.replace(/\s+/g, ' ').trim();
    const m = s.match(/\b(?:faltam|restam|sobram|são|estão) 1(?![\d.,:h%/])/i) || s.match(/(?:^|[\s(])1 (?!m[êe]s\b|ônibus\b|lápis\b)[a-zà-ú]{3,}s\b/i);
    if (m && !t.parentElement.closest('pre, code')) anota('Frase que não concorda', `"${s.slice(0, 60)}"`, 'Com 1, tudo vai para o singular, o verbo também: "Falta 1 vaga", "Faltam 2 vagas".');
  });

  /* Texto espremido até sumir: existe, está visível, mas sem largura nenhuma. */
  const magro = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  for (let n = magro.nextNode(); n; n = magro.nextNode()) {
    const p = n.parentElement, s = n.data.trim();
    if (s.length < 4 || !p.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) || p.closest('.sh-visually-hidden, .sh-skip-link, [inert], svg, script, style, noscript, template')) continue;
    const r = p.getBoundingClientRect();
    if (r.width < 8 && r.height > 24) { anota('Texto sem largura', `"${s.slice(0, 40)}"`, 'O texto foi espremido até sumir. Deixe o botão descer de linha ou tire um item da linha.'); break; }
  }

  /* 5. vão na grade de blocos */
  raiz.querySelectorAll('.sh-bento').forEach((g) => {
    if (!visivel(g) || g.matches('.sh-bento--steps')) return;
    const e = getComputedStyle(g), cols = e.gridTemplateColumns.split(' ').map(parseFloat), rows = e.gridTemplateRows.split(' ').map(parseFloat);
    const vaoC = parseFloat(e.columnGap) || 0, vaoR = parseFloat(e.rowGap) || 0, o = g.getBoundingClientRect();
    const filhos = [...g.children].filter(visivel).map((f) => f.getBoundingClientRect());
    let vazias = 0, y = o.top + parseFloat(e.paddingTop);
    for (const h of rows) { let x = o.left + parseFloat(e.paddingLeft); for (const w of cols) { const cx = x + w / 2, cy = y + h / 2; if (h > 4 && !filhos.some((f) => cx > f.left && cx < f.right && cy > f.top && cy < f.bottom)) vazias++; x += w + vaoC; } y += h + vaoR; }
    if (vazias) anota('Vão na grade', `${vazias} de ${rows.length * cols.length} casas vazias (${cols.length} colunas), a partir de ${nome(g.querySelector('.sh-tile__title') || g)}`, `${opcoes.largura < 768 ? 'No celular são duas colunas: sh-tile--wide ocupa as duas e fecha a linha.' : 'Feche a linha: sh-tile--md-2 ou --md-4 no tablet, --lg-2, --lg-3 ou --lg-4 no computador.'} A grade tem 6 colunas no computador; --sh-bento-cols-lg muda. Receitas prontas em componentes/bento.md.`);
  });

  /* Dois blocos encostados com a mesma cor viram um só (R22). */
  raiz.querySelectorAll('.sh-bento').forEach((g) => {
    if (!visivel(g) || g.matches('.sh-bento--steps')) return;
    const cor = (b) => (b.className.match(/sh-tile--(cool|warm|blush|deep)\b/) || [])[1];
    const blocos = [...g.children].map((f) => (f.matches('.sh-tile') ? f : f.querySelector(':scope > .sh-tile'))).filter((b) => b && cor(b) && visivel(b)).map((b) => [b, b.getBoundingClientRect(), cor(b)]);
    for (const [i, [a, ra, ca]] of blocos.entries()) for (const [b, rb, cb] of blocos.slice(i + 1)) {
      if (ca !== cb) continue;
      const aoLado = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top), emCima = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const perto = aoLado > 8 ? Math.max(ra.left, rb.left) - Math.min(ra.right, rb.right) : emCima > 8 ? Math.max(ra.top, rb.top) - Math.min(ra.bottom, rb.bottom) : 99;
      if (perto < 32) anota('Blocos vizinhos da mesma cor', `${nome(a.querySelector('.sh-tile__title') || a)} e ${nome(b.querySelector('.sh-tile__title') || b)}, os dois sh-tile--${ca}`, 'Troque a cor de um deles: cool, warm, blush ou nenhuma.');
    }
  });

  /* Na mesma lista, o botão que cabe numa linha e desce na outra deixa a fila torta. */
  raiz.querySelectorAll('.sh-list').forEach((l) => {
    const linhas = [...l.children].filter((x) => x.matches('.sh-list__row') && visivel(x)).map((x) => [x, x.querySelector(':scope > .sh-list__main'), x.querySelector(':scope > .sh-list__actions')]).filter(([, m, a]) => m && a);
    const desceu = linhas.filter(([, m, a]) => a.getBoundingClientRect().top >= m.getBoundingClientRect().bottom - 1);
    if (desceu.length && desceu.length < linhas.length) anota('Linhas de altura diferente', `o botão desce em ${desceu.length} de ${linhas.length} linhas, como em ${nome(desceu[0][0])}`, 'Botão curto, do mesmo tamanho em todas as linhas, e uma informação só ao lado dele. Se faltar pouco, --sh-list-main-min: 7rem na sh-list.');
  });

  /* Seção colada na outra: o fim de uma parece o começo da seguinte. */
  const coladas = [...raiz.querySelectorAll('.sh-page__section')].filter((s) => {
    const p = s.previousElementSibling;
    if (!p || !visivel(s) || !visivel(p)) return false;
    const a = p.getBoundingClientRect(), b = s.getBoundingClientRect();
    return b.top >= a.bottom - 1 && b.top - a.bottom < 8;
  });
  if (coladas.length) anota('Seções coladas', `${coladas.length} sem respiro acima, a primeira é ${nome(coladas[0])}`, 'Ponha as seções direto no <main class="sh-page">, que dá o respiro.');

  /* Um aviso passageiro por vez: dois empilhados cobrem a tela do celular. */
  const passageiros = [...document.querySelectorAll('.sh-toast')].filter((t) => visivel(t) && t.dataset.state !== 'closing' && getComputedStyle(t.closest('.sh-toast-region') || t).position === 'fixed');
  if (passageiros.length > 1 && opcoes.largura < 600) anota('Avisos empilhados', `${passageiros.length} à vista`, 'Um por vez: feche o anterior antes de mostrar o novo.');

  /* 6. conteúdo cortado pelo bloco */
  raiz.querySelectorAll('.sh-tile').forEach((b) => {
    if (!visivel(b)) return;
    const r = b.getBoundingClientRect();
    const fora = [...b.children].find((f) => !f.matches('.sh-scene') && visivel(f) && getComputedStyle(f).position !== 'absolute' && (f.getBoundingClientRect().bottom > r.bottom + 1 || f.getBoundingClientRect().right > r.right + 1));
    if (fora) anota('Conteúdo cortado', `${nome(fora)} passa da borda do bloco`, 'Encurte o texto ou aumente o bloco.');
  });

  /* 7. alvo de toque, no celular. Mede a área que responde, não o desenho. */
  if (opcoes.toque) {
    const vistos = new Set();
    raiz.querySelectorAll('a[href], button, summary, input:not([type="hidden"]), [role="button"], [role="tab"], [role="switch"]').forEach((el) => {
      if (!visivel(el) || el.disabled || el.closest('p, .sh-prose, [aria-hidden="true"], [inert]') || rolaDeLado(el)) return;
      /* Link no meio de uma frase tem a altura da linha; é assim mesmo. */
      if (getComputedStyle(el).display === 'inline' && el.parentElement.textContent.trim().length > el.textContent.trim().length + 3) return;
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const meu = (x, y) => { if (y >= innerHeight - 1 && document.documentElement.scrollHeight > innerHeight) return true; /* página mais alta que a janela medida */ const a = document.elementFromPoint(x, y); return !!a && (el.contains(a) || a.closest('label')?.control === el || (a.closest('label') && a.closest('label').contains(el))); };
      if (cy < 0 || cy > innerHeight || !meu(cx, cy)) return;
      let alto = 1; for (const s of [-1, 1]) for (let d = 1; d <= 44 && meu(cx, cy + d * s); d++) alto++;
      let largo = 1; for (const s of [-1, 1]) for (let d = 1; d <= 44 && meu(cx + d * s, cy); d++) largo++;
      const chave = `${el.className}|${alto}`;
      /* Bolinha do carrossel: as setas fazem o mesmo. --sm é a densidade de computador. */
      if ((alto < 40 || largo < 32) && !el.closest('.sh-carousel__dots, .sh-quantity--sm') && !vistos.has(chave)) { vistos.add(chave); anota('Alvo de toque pequeno', `${nome(el)}, ${Math.min(largo, 44)} por ${Math.min(alto, 44)}px`, 'O dedo precisa de 44 por 44. Use a peça do sistema (sh-btn, sh-list__title, sh-definition), que já traz a área certa.'); }
    });
  }

  /* 7b. texto que sai pela borda sem a página rolar: a casca esconde a sobra. */
  if (!opcoes.janela && document.documentElement.scrollWidth <= largura) {
    const cortado = textos.find((n) => {
      const el = n.parentElement;
      if (el.closest('.sh-tooltip, .sh-stories, .sh-fan, svg, pre') || rolaDeLado(el) || el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX) || !caixas(n).some((c) => c.right > largura + 2 && c.left < largura)) return false;
      for (let q = el; q && q !== document.body; q = q.parentElement) { const e = getComputedStyle(q); const c = q.getBoundingClientRect(); if (e.textOverflow === 'ellipsis' || e.webkitLineClamp !== 'none' || c.width < 2 || c.height < 2 || e.clip !== 'auto' || e.clipPath !== 'none') return false; }
      return true;
    });
    if (cortado) anota('Texto cortado na borda', nome(cortado.parentElement), 'A frase não cabe nesta largura e some. Encurte, deixe quebrar de linha ou use a peça certa: para nome e situação, é a Lista.');
  }

  /* 7c. selo é uma palavra ou duas */
  const frase = [...raiz.querySelectorAll('.sh-badge')].find((b) => visivel(b) && b.textContent.trim().replace(/\s+/g, ' ').length > 32);
  if (frase) anota('Selo com frase', nome(frase), 'Selo diz uma situação em uma a três palavras, como "Livre". A frase vai na sh-list__sub da linha, e o selo ao lado.');

  /* 7d. o mesmo nome em cada linha: quem ouve a tela não sabe qual é qual */
  raiz.querySelectorAll('tbody, .sh-list').forEach((g) => {
    if (!visivel(g)) return;
    const nomes = new Map();
    g.querySelectorAll('button, a[href]').forEach((b) => { if (!visivel(b) || b.hasAttribute('aria-labelledby') || b.hasAttribute('aria-describedby')) return; const k = (b.getAttribute('aria-label') || b.textContent).trim().replace(/\s+/g, ' '); if (k) nomes.set(k, (nomes.get(k) || new Set()).add(b.getAttribute('href') || b)); });
    const igual = [...nomes].find(([, n]) => n.size > 2);
    if (igual) anota('Botões com o mesmo nome', `"${igual[0]}", ${igual[1].size} vezes em ${nome(g).split('"')[0].trim()}`, 'Dê a cada um um aria-label com o nome da linha: "Cancelar a reserva de Betânia, 9h".');
  });

  /* 7e. link do resumo de erros que não leva a campo nenhum */
  const solto = [...raiz.querySelectorAll('.sh-alert a[href^="#"]')].find((l) => {
    if (!visivel(l)) return false;
    const alvo = document.getElementById(decodeURIComponent(l.getAttribute('href').slice(1)));
    return !alvo || !(alvo.matches('input, textarea, button, a[href], summary, [tabindex]') || alvo.querySelector('input, textarea, button'));
  });
  if (solto) anota('Link que não leva ao campo', `${nome(solto)} aponta para ${solto.getAttribute('href')}`, 'Ponha esse id no campo. Em escolhas e caixas, no primeiro input do grupo.');

  /* 7f. caixa muito mais alta que o conteúdo, sem fundo que explique */
  const oca = [...raiz.querySelectorAll('.sh-page *, .sh-app-shell__main *, .sh-modal__body *, .sh-sheet__body *')].find((el) => {
    if (!el.children.length || el.children.length > 12 || !visivel(el) || el.closest('.sh-tile, .sh-hero, .sh-chapel, .sh-media, .sh-scene, .sh-carousel, .sh-calendar, .sh-empty, table, svg, dialog:not([open])')) return false;
    const e = getComputedStyle(el), pai = getComputedStyle(el.parentElement);
    if (e.display !== 'block' || e.backgroundColor !== 'rgba(0, 0, 0, 0)' || e.backgroundImage !== 'none' || e.position !== 'static' || pai.display.includes('grid') || (pai.display.includes('flex') && !pai.flexDirection.startsWith('column'))) return false;
    const dentro = [...el.children].filter(visivel); if (!dentro.length) return false;
    const fim = Math.max(...dentro.map((f) => f.getBoundingClientRect().bottom)), solto = [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    return !solto && el.getBoundingClientRect().bottom - parseFloat(e.paddingBottom) - fim > 56;
  });
  if (oca) anota('Vão dentro da caixa', nome(oca), 'A caixa é bem mais alta que o conteúdo. Alguma classe está fora do lugar dela: confira na ficha onde ela mora.');

  /* 7g. canto de botão numa caixa que cresceu: vira um oval */
  const oval = [...raiz.querySelectorAll('*')].find((el) => {
    if (!visivel(el) || el.closest('svg, code, .sh-btn, .sh-avatar, .sh-badge, .sh-chip') || el.matches('img, video, canvas, input, button.sh-tabs__tab')) return false;
    const e = getComputedStyle(el), r = el.getBoundingClientRect();
    const semCor = (c) => c === 'transparent' || /[,/] 0\)$/.test(c);
    if (semCor(e.backgroundColor) && e.backgroundImage === 'none' && (e.borderTopWidth === '0px' || semCor(e.borderTopColor))) return false;
    /* Quadrado pequeno é marca ou retrato, e círculo é de propósito. */
    return !/^(round|superellipse\(1\))$/.test(e.cornerTopLeftShape) && parseFloat(e.borderTopLeftRadius) > 200 && r.height > 60 && r.width > r.height + 8;
  });
  if (oval) anota('Caixa em forma de oval', nome(oval), 'O raio de botão (--sh-radius-control ou --sh-radius-pill) está numa caixa alta. Use --sh-radius-surface ou --sh-radius-media, com o --sh-corner-* do mesmo nome.');

  /* 8. ícone que não desenhou */
  const vazios = [...raiz.querySelectorAll('[data-sh-icon]')].filter((i) => visivel(i.parentElement) && !i.querySelector('svg') && i.tagName !== 'svg');
  /* 9. três opções em duas e uma */
  const orfa = [...raiz.querySelectorAll('.sh-segmented')].filter(visivel).find((g) => {
    const filas = {}; [...g.querySelectorAll('.sh-segmented__option')].filter(visivel).forEach((o) => { const y = Math.round(o.getBoundingClientRect().top); filas[y] = (filas[y] || 0) + 1; });
    const n = Object.values(filas); return n.length > 1 && n[n.length - 1] < n[0];
  });
  if (orfa) anota('Opção sozinha na linha', nome(orfa), 'Os nomes não cabem lado a lado. Encurte, ou troque o alternador pela Seleção.');

  /* 10. telefone que não liga */
  const TELEFONE = /\(\d{2}\)\s?9?\s?\d{4}[-\s]\d{4}/, anda = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  let fone = null;
  while (!fone && anda.nextNode()) {
    const p = anda.currentNode.parentElement;
    if (TELEFONE.test(anda.currentNode.data) && visivel(p) && !p.closest('a[href], label, script, pre, code, [class*="__hint"], [class*="__error"], .sh-alert, .sh-toast')) fone = p;
  }
  if (fone) anota('Telefone que não liga', nome(fone), 'Ponha num link: <a href="tel:+5561900000000">(61) 90000-0000</a>. Se a linha inteira já é um botão, o link vai nos detalhes.');
  if (vazios.length) anota('Ícone que não desenhou', [...new Set(vazios.map((i) => i.dataset.shIcon))].slice(0, 5).join(', '), 'Confira o nome em ICONES-E-CENAS.md e se shalom-ds-icons.js está na página.');
  return achados;
}

/* ---------------------------------------------------------- usar a tela
   Também roda dentro da página. */
function alvoDoPasso(quem, campo) {
  const limpo = (t) => (t || '').replace(/\s+/g, ' ').replace(/\s*\*$/, '').trim().toLowerCase();
  const visivel = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const raiz = [...document.querySelectorAll('dialog[open]')].at(-1) || document;
  let el = /^[#.[]/.test(quem) ? raiz.querySelector(quem) || document.querySelector(quem) : null;
  if (!el) {
    const lista = [...raiz.querySelectorAll(campo ? 'input:not([type="hidden"]), textarea' : 'button, a[href], summary, input:not([type="hidden"]), [role="tab"], [role="option"], [role="menuitem"], label')].filter(visivel);
    const nomes = (e) => [e.getAttribute('aria-label'), ...[...(e.labels || [])].map((l) => l.textContent), e.textContent, e.placeholder].map(limpo).filter(Boolean);
    el = lista.find((e) => nomes(e).includes(limpo(quem))) || lista.find((e) => nomes(e).some((n) => n.includes(limpo(quem))));
  }
  if (!el) {
    /* Está na tela, mas atrás da janela aberta: a pessoa também não alcança. */
    const atras = raiz !== document && [...document.querySelectorAll('button, a[href], input, label')].some((e) => visivel(e) && !raiz.contains(e) && [e.getAttribute('aria-label'), e.textContent].map(limpo).some((n) => n && n.includes(limpo(quem))));
    return { falta: true, atras: atras ? (raiz.querySelector('h1, h2, h3')?.textContent || raiz.id).trim() : '' };
  }
  /* Caixa e opção escondem o campo de verdade: quem recebe o toque é o rótulo. */
  const r0 = el.getBoundingClientRect(), toca = !campo && el.matches('input') && (r0.width < 8 || getComputedStyle(el).opacity === '0') && el.labels?.[0] ? el.labels[0] : el;
  toca.scrollIntoView({ block: 'center', behavior: 'instant' });
  const r = toca.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, em = document.elementFromPoint(x, y);
  const livre = !!em && (toca.contains(em) || em.contains(toca) || em.closest('label')?.control === el);
  if (campo) { el.focus(); el.select?.(); }
  /* Gesto que se repete numa lista: o que está sob o dedo não pode sair do lugar. */
  window.__desvios = [];
  if (!window.__olheiro && window.PerformanceObserver) { try { window.__olheiro = new PerformanceObserver((l) => l.getEntries().forEach((e) => (e.sources || []).forEach((s) => window.__desvios.push([s.previousRect, s.currentRect].map((q) => ({ x: q.x, y: q.y, w: q.width, h: q.height })))))); window.__olheiro.observe({ type: 'layout-shift' }); } catch { /* navegador sem essa medida */ } }
  window.__dedo = { x, y, naLista: !!toca.closest('.sh-list__row, .sh-list li, tbody tr') && !toca.closest('.sh-date'), ancora: !!toca.closest('a[href^="#"]'), resumo: !!document.querySelector('form[data-sh-form] > .sh-alert:not([hidden])') };
  return { x, y, coberto: livre ? '' : `${em ? em.tagName.toLowerCase() + (em.className && em.className.split ? '.' + em.className.split(' ')[0] : '') : 'nada'}`, desligado: el.matches(':disabled') };
}
/* O que apareceu agora e a pessoa não vê: fora da tela ou atrás de uma barra. */
const AVISOS = '.sh-alert, .sh-toast, .sh-field__error, .sh-fieldset__error, [role="alert"]';
function avisosNaTela(sel) {
  const lidos = [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && e.innerText.trim()).map((e) => {
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, em = document.elementFromPoint(x, y);
    return { texto: e.innerText.replace(/\s+/g, ' ').trim().slice(0, 80), inteiro: e.innerText.replace(/\s+/g, ' ').trim(), visto: !!em && (e.contains(em) || em.contains(e)), por: em && !e.contains(em) && !em.contains(e) ? `atrás de ${(em.closest('[class*="sh-"]') || em).className.split?.(' ')[0] || em.tagName.toLowerCase()}` : 'fora da parte da tela que a pessoa vê' };
  });
  /* O erro lá embaixo já está escrito, com link, no resumo que a pessoa vê. */
  lidos.forEach((a) => { if (!a.visto && lidos.some((b) => b !== a && b.visto && b.inteiro.includes(a.inteiro))) a.visto = true; });
  return lidos;
}
function fugiuDoDedo() {
  const d = window.__dedo;
  if (!d || !d.naLista || document.querySelector('dialog[open]')) return 0;
  /* O resumo de erros sumiu porque a pessoa acertou: é o combinado. */
  if (d.resumo && !document.querySelector('form[data-sh-form] > .sh-alert:not([hidden])')) return 0;
  const s = (window.__desvios || []).find(([a, b]) => d.x >= a.x && d.x <= a.x + a.w && d.y >= a.y && d.y <= a.y + a.h && Math.abs(b.y - a.y) > 8 && Math.abs(b.x - a.x) < 4);
  return s ? Math.round(s[1].y - s[0].y) : 0;
}
/* Os gestos que a tela oferece: é usando que o foco se perde e o aviso some. */
function gestosDaTela() {
  const vale = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('nav, .sh-app-shell__sidebar, .sh-segmented, .sh-tabs, .sh-stories, .sh-carousel, [data-docs-topbar], .docs-stage__bar') && !e.matches('[data-sh-theme-toggle], .sh-select__trigger, .sh-select__option, [class*="__close"], .sh-date__day, .sh-date__move, [aria-disabled="true"], :disabled');
  const raiz = [...document.querySelectorAll('dialog[open]')].at(-1) || document;
  const nome = (e) => (e.textContent.trim() || e.getAttribute('aria-label') || e.labels?.[0]?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const escolhas = document.querySelector('[hidden] input, [hidden] .sh-field, .sh-field[hidden]') ? [...raiz.querySelectorAll('input[type="radio"]')].map((r) => r.labels?.[0]).filter((l) => l && vale(l)).map((l) => (l.querySelector('[class*="__label"], [class*="__title"]') || l).textContent.trim().replace(/\s+/g, ' ').slice(0, 40)) : [];
  return [...new Set([...[...raiz.querySelectorAll('button, .sh-btn')].filter(vale).map(nome), ...escolhas].filter(Boolean))];
}
function comoFicou() {
  const curto = (t) => (t || '').replace(/\s+/g, ' ').trim().slice(0, 110);
  const visivel = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const textos = (sel) => [...new Set([...document.querySelectorAll(sel)].filter(visivel).map((e) => curto(e.innerText)).filter(Boolean))].slice(0, 5);
  const f = document.activeElement, j = [...document.querySelectorAll('dialog[open]')].at(-1);
  return {
    foco: !f || f === document.body ? 'em lugar nenhum' : `${f.tagName.toLowerCase()}${f.id ? '#' + f.id : ''} "${curto(f.getAttribute('aria-label') || f.labels?.[0]?.textContent || f.textContent)}"`,
    janela: j ? curto(j.querySelector('h1, h2, h3')?.textContent || j.id) : '',
    erros: textos('.sh-field__error, .sh-alert--danger, .sh-alert--error, [role="alert"]'),
    avisos: textos('.sh-toast, .sh-alert:not(.sh-alert--danger, .sh-alert--error)'),
    contagem: textos('[role="status"]:not(.sh-toast, .sh-alert, :has(.sh-alert)), [aria-live="polite"]:not(.sh-field__error, .sh-fieldset__error, .sh-toast-region, :has(.sh-alert))'),
  };
}

/* --------------------------------------------------------------- a conversa */
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = await acharChrome();
if (!chrome) { console.error('Não achei o Chrome. Diga onde ele está: CHROME=/caminho/do/chrome node _shalom-ds/ver.mjs …\nSem ele, abra a página à mão em 320, 390, 768, 1024 e 1440, no claro e no escuro.'); process.exit(2); }

const perfil = await mkdtemp(join(tmpdir(), 'shalom-ds-chrome-'));
const processo = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
let saiu = false; processo.on('exit', () => { saiu = true; });
async function fechar() {
  if (!saiu) { const fim = new Promise((r) => processo.once('exit', r)); processo.kill(); await Promise.race([fim, espera(3000)]); }
  servidor.close(); servidor.closeAllConnections?.();
  await rm(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}
process.on('SIGINT', async () => { await fechar(); process.exit(130); });

const relatorio = [];
try {
  let porta = '';
  for (let i = 0; i < 100 && !porta; i++) { porta = (await readFile(join(perfil, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')[0]; if (!porta) await espera(100); }
  if (!porta) throw new Error('O Chrome não abriu.');
  await new Promise((r) => servidor.listen(0, '127.0.0.1', r));

  const alvo = await (await fetch(`http://127.0.0.1:${porta}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(alvo.webSocketDebuggerUrl);
  await new Promise((r, x) => { ws.onopen = r; ws.onerror = () => x(new Error('Não consegui falar com o Chrome.')); });
  let id = 0; const fila = new Map(), ouvintes = new Set();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { const p = fila.get(d.id); fila.delete(d.id); d.error ? p.x(new Error(d.error.message)) : p.r(d.result); } else ouvintes.forEach((o) => o(d)); };
  const manda = (method, params = {}) => new Promise((r, x) => { fila.set(++id, { r, x }); ws.send(JSON.stringify({ id, method, params })); });
  const roda = async (codigo) => { const r = await manda('Runtime.evaluate', { expression: codigo, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const foto = async (arquivo) => writeFile(arquivo, Buffer.from((await manda('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
  await Promise.all(['Page', 'Runtime', 'Network', 'Log'].map((d) => manda(`${d}.enable`)));

  for (const pagina of paginas) {
    const noAr = /^https?:/.test(pagina);
    if (!noAr && !(await stat(pagina).catch(() => null))) throw new Error(`Não encontrei ${pagina}.`);
    if (!noAr && relative(RAIZ, resolve(pagina)).startsWith('..')) throw new Error(`Rode a partir da raiz do repositório de ${pagina}.`);
    const url = noAr ? pagina : `http://127.0.0.1:${servidor.address().port}/${relative(RAIZ, resolve(pagina)).split(sep).map(encodeURIComponent).join('/')}`;
    const apelido = (noAr ? new URL(pagina).pathname.replace(/^\/|\/$/g, '').replace(/\W+/g, '-') || 'inicio'
      : paginas.filter((p) => basename(p) === basename(pagina)).length > 1 ? relative(RAIZ, resolve(pagina)).replace(/\.\w+$/, '').replace(/\W+/g, '-') : basename(pagina, extname(pagina)));
    const pasta = resolve(valor('saida') || join(tmpdir(), 'shalom-ds-telas'));
    await mkdir(pasta, { recursive: true });
    const juntos = new Map(), fotos = [], notas = new Set();
    const guarda = (a, onde) => { const k = `${a.tipo}|${a.onde.replace(/\d+/g, '#')}`; if (!juntos.has(k)) juntos.set(k, { ...a, larguras: new Set() }); juntos.get(k).larguras.add(onde); };

    for (const escuro of semEscuro ? [false] : [false, true]) for (const largura of larguras) {
      const onde = `${largura}${escuro ? ' escuro' : ''}`, celular = largura < 600, altura = celular ? 844 : 900;
      const tela = (h) => manda('Emulation.setDeviceMetricsOverride', { width: largura, height: h, deviceScaleFactor: 1, mobile: celular });
      const erros = [];
      const ouve = (d) => {
        if (d.method === 'Runtime.exceptionThrown') erros.push(d.params.exceptionDetails.exception?.description?.split('\n')[0] || d.params.exceptionDetails.text);
        if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') erros.push(d.params.args.map((a) => a.value || a.description || '').join(' ').slice(0, 160));
        if (d.method === 'Network.responseReceived' && d.params.response.status >= 400) erros.push(`${d.params.response.status} em ${d.params.response.url.replace(/^https?:\/\/[^/]+/, '')}`);
      };
      ouvintes.add(ouve);
      await tela(altura);
      await manda('Emulation.setTouchEmulationEnabled', { enabled: celular });
      await manda('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      const carregou = new Promise((r) => { const o = (d) => { if (d.method === 'Page.loadEventFired') { ouvintes.delete(o); r(); } }; ouvintes.add(o); });
      const ida = await manda('Page.navigate', { url });
      if (ida.errorText) throw new Error(`${url} não abriu: ${ida.errorText}`);
      await Promise.race([carregou, espera(15000)]);
      await roda('document.fonts.ready.then(() => true)');
      if (escuro) await roda('document.documentElement.setAttribute("data-theme", "dark")');
      /* Imagem preguiçosa só carrega perto da tela; aqui precisa de todas. */
      await roda('Promise.all([...document.images].map((i) => { i.loading = "eager"; return i.complete ? 0 : Promise.race([i.decode().catch(() => 0), new Promise((r) => setTimeout(r, 2500))]); })).then(() => true)');
      await espera(noAr ? 700 : 250);
      /* Na casca do sistema a rolagem é interna: a tela cresce até caber tudo. */
      const cheia = await roda(`(() => { let h = document.documentElement.scrollHeight; document.querySelectorAll('.sh-app-shell, .sh-app-shell *').forEach((e) => { const o = getComputedStyle(e).overflowY; if ((o === 'auto' || o === 'scroll') && e.clientHeight > innerHeight * 0.5) h = Math.max(h, innerHeight + e.scrollHeight - e.clientHeight); }); return Math.min(12000, Math.ceil(h)); })()`);
      if (cheia > altura) { await tela(cheia); await espera(200); }
      (await roda(`(${medir})(${JSON.stringify({ toque: celular, largura })})`)).forEach((a) => guarda(a, onde));
      const arquivo = join(pasta, `${apelido}-${largura}${escuro ? '-escuro' : ''}.png`);
      await foto(arquivo); fotos.push(arquivo);
      if (cheia > altura) await tela(altura);

      /* Cada janela, aberta de verdade. */
      if (!escuro && (largura === 390 || largura === 1440)) {
        const janelas = await roda('[...document.querySelectorAll("dialog[id]")].filter((d) => !d.open).map((d) => d.id)');
        for (const j of janelas) {
          const seletor = `#${j.replace(/([^\w-])/g, '\\$1')}`;
          /* Sem o script de janelas, showModal faz o mesmo. A gaveta tem script
             próprio, que o botão do menu chama: é ele que traz o painel. */
          const abriu = await roda(`((s) => { const d = document.querySelector(s), b = d.matches('.sh-drawer') && document.querySelector('[data-sh-drawer-open="' + s + '"]'); if (b) b.click(); if (!d.open) window.ShalomSurface && !d.matches('.sh-drawer') ? window.ShalomSurface.open(s) : d.showModal(); if (d.matches('.sh-drawer')) d.dataset.state = 'open'; const corpo = d.querySelector('[class*="__body"]'); const vago = corpo && [...corpo.querySelectorAll('ul, ol, tbody, .sh-fieldset__body, dd')].some((e) => !e.children.length && !e.textContent.trim()); return !corpo || (!vago && (!!corpo.innerText.trim() || !!corpo.querySelector('input, img, svg, [data-sh-icon]'))); })(${JSON.stringify(seletor)})`); await espera(350);
          if (!abriu) notas.add(`A janela #${j} abre vazia: o script da página é que a preenche. Veja-a cheia com --passo="tocar <o botão que abre>".`);
          (await roda(`(${medir})(${JSON.stringify({ toque: celular, janela: seletor })})`)).forEach((a) => guarda({ ...a, onde: `na janela #${j}, ${a.onde}` }, onde));
          const f = join(pasta, `${apelido}-${largura}-janela-${j.replace(/\W+/g, '-')}.png`); await foto(f); fotos.push(f);
          await roda(`((s) => { const d = document.querySelector(s); if (d.matches('.sh-drawer') && window.ShalomDSNavigation) window.ShalomDSNavigation.closeDrawer(d); else if (window.ShalomSurface && !d.matches('.sh-drawer')) window.ShalomSurface.close(s); else d.close(); return true; })(${JSON.stringify(seletor)})`); await espera(600);
        }
      }
      ouvintes.delete(ouve);
      [...new Set(erros)].forEach((e) => guarda({ tipo: 'Erro na página', onde: e, faca: 'Corrija o script ou o endereço do arquivo.' }, onde));
    }
    const uso = [], gestos = new Set(await roda(`(${gestosDaTela})()`));
    if (passos.length) {
      const erros = [], ouve = (d) => { if (d.method === 'Runtime.exceptionThrown') erros.push(d.params.exceptionDetails.exception?.description?.split('\n')[0] || d.params.exceptionDetails.text); };
      ouvintes.add(ouve);
      await manda('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      const carregou = new Promise((r) => { const o = (d) => { if (d.method === 'Page.loadEventFired') { ouvintes.delete(o); r(); } }; ouvintes.add(o); });
      await manda('Page.navigate', { url }); await Promise.race([carregou, espera(15000)]); await espera(noAr ? 900 : 500);
      for (const [n, passo] of passos.entries()) {
        const [, verbo, resto] = passo.match(/^(\S+)\s*([\s\S]*)$/) || [];
        const [quem, oque] = resto.includes(' = ') ? [resto.slice(0, resto.indexOf(' = ')).trim(), resto.slice(resto.indexOf(' = ') + 3)] : [resto.trim(), ''];
        const antes = new Set((await roda(`(${avisosNaTela})(${JSON.stringify(AVISOS)})`)).map((a) => a.texto));
        const falhou = (faca) => { guarda({ tipo: 'Passo que não deu', onde: `${n + 1}. ${passo}`, faca }, '390'); uso.push({ passo, falhou: faca }); };
        if (verbo === 'esperar') await espera(Math.min(5000, Number(quem) || 500));
        else if (verbo === 'tecla') for (const type of ['keyDown', 'keyUp']) await manda('Input.dispatchKeyEvent', { type, key: quem, code: quem, windowsVirtualKeyCode: { Escape: 27, Enter: 13, Tab: 9, ArrowDown: 40, ArrowUp: 38, ArrowLeft: 37, ArrowRight: 39 }[quem] || 0, ...(quem === 'Enter' && type === 'keyDown' ? { text: '\r' } : {}) });
        else if (verbo === 'arquivo') {
          const { root } = await manda('DOM.getDocument'), { nodeId } = await manda('DOM.querySelector', { nodeId: root.nodeId, selector: quem }).catch(() => ({}));
          if (!nodeId || !existsSync(oque.trim())) { falhou('Escreva: arquivo #id-do-campo = caminho/do/arquivo.pdf'); break; }
          await manda('DOM.setFileInputFiles', { nodeId, files: [resolve(oque.trim())] });
        } else if (verbo === 'tocar' || verbo === 'escrever') {
          const vezes = verbo === 'tocar' && /^duas vezes /i.test(quem) ? 2 : 1, nome = vezes === 2 ? quem.slice(11) : quem;
          const a = await roda(`(${alvoDoPasso})(${JSON.stringify(nome)}, ${verbo === 'escrever'})`);
          if (a.falta && a.atras) { falhou(`"${nome}" está atrás da janela "${a.atras}". Feche antes, com --passo="tecla Escape" ou tocando no botão dela.`); break; }
          if (a.falta) { falhou(`Não achei "${nome}" à vista. Se está na tela, dê um nome a ele ou use o #id.`); break; }
          if (a.desligado) { falhou(`"${nome}" está desligado.`); break; }
          if (verbo === 'escrever') await manda('Input.insertText', { text: oque });
          else {
            if (a.coberto) { falhou(`O toque não chega: ${a.coberto} está por cima.`); break; }
            /* O segundo toque cai no mesmo ponto, seja qual for o botão que está ali agora. */
            for (let v = 0; v < vezes; v++) { if (v) await espera(120); for (const type of ['mousePressed', 'mouseReleased']) await manda('Input.dispatchMouseEvent', { type, x: a.x, y: a.y, button: 'left', clickCount: 1 }); }
          }
        } else if (verbo === 'rolar') await roda(`((onde) => { const j = [...document.querySelectorAll('dialog[open]')].at(-1), e = j ? j.querySelector('[class*="__body"]') || j : [...document.querySelectorAll('.sh-app-shell, .sh-app-shell *')].find((x) => /auto|scroll/.test(getComputedStyle(x).overflowY) && x.clientHeight > innerHeight * 0.5) || document.scrollingElement; e.scrollTop = /topo/i.test(onde) ? 0 : e.scrollHeight; return true; })(${JSON.stringify(quem)})`);
        else { falhou('Os passos são: tocar, escrever, arquivo, tecla, rolar, esperar.'); break; }
        await espera(450);
        if (verbo === 'tocar') {
          const fuga = await roda(`(${fugiuDoDedo})()`);
          if (fuga) guarda({ tipo: 'A lista saiu do lugar', onde: `depois do passo ${n + 1}, ${passo}: andou ${Math.abs(fuga)}px para ${fuga > 0 ? 'baixo' : 'cima'}`, faca: 'Num gesto que se repete, o toque seguinte cai em outra linha. Diga o que mudou na barra do pé (sh-form-actions__note), como em telas/escala.html, e mantenha a altura das linhas.' }, '390');
          if (!/^duas vezes /i.test(quem) && await roda('(!document.activeElement || document.activeElement === document.body) && !(window.__dedo || {}).ancora') && !(await roda('!!document.querySelector("dialog[open]")'))) guarda({ tipo: 'O foco se perdeu', onde: `depois do passo ${n + 1}, ${passo}`, faca: 'Quem usa teclado ou leitor de tela volta ao começo da página. Não apague nem desligue o botão que a pessoa tocou: mude o texto dele, use aria-disabled, ou leve o foco ao resultado (tabindex="-1").' }, '390');
        }
        const f = join(pasta, `${apelido}-passo-${n + 1}.png`); await foto(f); fotos.push(f);
        uso.push({ passo, ...(await roda(`(${comoFicou})()`)) });
        (await roda(`(${gestosDaTela})()`)).forEach((g) => gestos.add(g));
        const novos = (await roda(`(${avisosNaTela})(${JSON.stringify(AVISOS)})`)).filter((a) => ![...antes].some((x) => x.slice(0, 24) === a.texto.slice(0, 24)));
        if (novos.length && !novos.some((a) => a.visto)) guarda({ tipo: 'Aviso que a pessoa não vê', onde: `depois do passo ${n + 1}, "${novos[0].texto}", ${novos[0].por}`, faca: 'Ponha o aviso no topo e leve o foco ao título dele (tabindex="-1"). Assim a tela rola até lá.' }, '390');
        (await roda(`(${medir})(${JSON.stringify({ toque: false, largura: 390 })})`)).filter((a) => !juntos.has(`${a.tipo}|${a.onde.replace(/\d+/g, '#')}`)).forEach((a) => guarda({ ...a, onde: `depois do passo ${n + 1}, ${a.onde}` }, '390'));
      }
      ouvintes.delete(ouve);
      [...new Set(erros)].forEach((e) => guarda({ tipo: 'Erro na página', onde: `durante os passos: ${e}`, faca: 'Corrija o script.' }, '390'));
    }
    const tocados = passos.filter((x) => /^tocar /.test(x)).map((x) => x.slice(6).replace(/^duas vezes /i, '').trim().toLowerCase());
    const falta = [...gestos].filter((g) => !tocados.some((x) => g.toLowerCase().includes(x) || x.includes(g.toLowerCase())));
    relatorio.push({ pagina, falta, uso, notas: [...notas], achados: [...juntos.values()].map((a) => ({ ...a, larguras: [...a.larguras] })), fotos });
  }
  ws.close();
} catch (erro) {
  console.error(erro.message); await fechar(); process.exit(2);
}
await fechar();

const total = relatorio.reduce((n, r) => n + r.achados.length, 0);
if (emJson) console.log(JSON.stringify({ problemas: total, relatorio }, null, 2));
else {
  for (const { pagina, falta, uso, notas, achados, fotos } of relatorio) {
    console.log(`\n${pagina}`);
    uso.forEach((u, i) => console.log(`  Passo ${i + 1}, ${u.passo}\n${u.falhou ? `      não deu: ${u.falhou}` : [`foco: ${u.foco}`, u.janela && `janela aberta: ${u.janela}`, u.erros.length && `erro à vista: ${u.erros.join(' | ')}`, u.avisos.length && `aviso à vista: ${u.avisos.join(' | ')}`, u.contagem.length && `texto que se atualiza: ${u.contagem.join(' | ')}`].filter(Boolean).map((l) => `      ${l}`).join('\n')}`));
    for (const a of achados) console.log(`  ${a.tipo}: ${a.onde}\n      em ${a.larguras.join(', ')}\n      ${a.faca}`);
    notas.forEach((n) => console.log(`  Nota: ${n}`));
    if (!achados.length) console.log('  Nenhum problema medido.');
    if (falta.length) console.log(`  Nesta rodada ninguém tocou em: ${falta.slice(0, 10).map((f) => `"${f}"`).join(', ')}${falta.length > 10 ? ` e mais ${falta.length - 10}` : ''}.\n      Use cada um com --passo="tocar <nome>" antes de entregar: é no gesto que o foco se perde e o aviso some.`);
    console.log(`  Agora olhe as imagens, uma a uma:\n${fotos.map((f) => `    ${f}`).join('\n')}`);
  }
  console.log(`\n${total ? `${total} ${total === 1 ? 'problema' : 'problemas'}. Corrija e rode de novo.` : `Nada medido fora do lugar. Falta o seu olhar: a imagem conta o que a medida não vê.${relatorio.some((r) => r.falta.length) ? ' E falta usar os botões citados acima.' : ''}`}`);
}
process.exit(total ? 1 : 0);
