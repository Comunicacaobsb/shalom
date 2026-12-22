#!/usr/bin/env node
/* ==========================================================================
   Shalom DS · conferidor
   Aponta o que saiu das regras (REGRAS.md) em HTML, CSS, JS, JSX e TSX.

     node _shalom-ds/conferir.mjs pagina.html src/          arquivos e pastas
     node _shalom-ds/conferir.mjs --trecho pedaco.html      pedaço, sem <html>
     node _shalom-ds/conferir.mjs --json src/               para outra ferramenta ler
     node _shalom-ds/conferir.mjs --so-erros src/           esconde os avisos

   Sai com 1 se houver erro e com 0 se só houver aviso. Precisa de Node 18 ou
   mais novo e dos dois arquivos ao lado: conferir-nucleo.js e catalogo.json.
   Exceção consciente: comentário "ds-ok R05: motivo" na linha ou na de cima.
   ========================================================================== */
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import './conferir-nucleo.js';

const AQUI = dirname(fileURLToPath(import.meta.url));
const EXTENSOES = new Set(['.html', '.htm', '.css', '.jsx', '.tsx', '.js', '.mjs']);
/* Pasta gerada ou de terceiros não é página. "ds" é a cópia do próprio sistema. */
const PULA = new Set(['node_modules', 'dist', 'build', 'coverage', 'ds', 'ia', '_shalom-ds', 'artifacts']);

const args = process.argv.slice(2);
const opcao = (nome) => args.includes(`--${nome}`);
const alvos = args.filter((a) => !a.startsWith('--'));

/* Caminho relativo só quando encurta. */
function nomeCurto(arquivo) { const r = relative(process.cwd(), arquivo); return r.startsWith('..') ? arquivo : r; }

async function listar(caminho) {
  const info = await stat(caminho).catch(() => null);
  if (!info) { console.error(`Não encontrei ${caminho}.`); process.exit(2); }
  if (info.isFile()) return [caminho];
  const entradas = await readdir(caminho, { withFileTypes: true });
  const partes = await Promise.all(entradas.map((e) => {
    if (e.name.startsWith('.') || (e.isDirectory() && PULA.has(e.name))) return [];
    const inteiro = join(caminho, e.name);
    if (e.isDirectory()) return listar(inteiro);
    return EXTENSOES.has(extname(e.name)) ? [inteiro] : [];
  }));
  return partes.flat();
}

if (!alvos.length) {
  console.error('Diga o que conferir: node _shalom-ds/conferir.mjs <arquivo ou pasta>');
  process.exit(2);
}

const catalogo = JSON.parse(await readFile(join(AQUI, 'catalogo.json'), 'utf8'));
const { conferir, tipoDe } = globalThis.ShalomConferir;
const arquivos = (await Promise.all(alvos.map(listar))).flat().sort();
/* Nada para ler não é o mesmo que tudo certo. */
if (!arquivos.length) { console.error('Nenhum HTML, CSS, JS, JSX ou TSX nesse caminho. Nada foi conferido.'); process.exit(2); }
const relatorio = [];
for (const arquivo of arquivos) {
  const achados = conferir(await readFile(arquivo, 'utf8'), { tipo: tipoDe(arquivo), catalogo, trecho: opcao('trecho'), script: /\.m?js$/.test(arquivo) })
    .filter((a) => !opcao('so-erros') || a.nivel === 'erro');
  if (achados.length) relatorio.push({ arquivo: nomeCurto(arquivo), achados });
}

const conta = (nivel) => relatorio.reduce((n, r) => n + r.achados.filter((a) => a.nivel === nivel).length, 0);
const erros = conta('erro'), avisos = conta('aviso');

if (opcao('json')) console.log(JSON.stringify({ arquivos: arquivos.length, erros, avisos, relatorio }, null, 2));
else {
  for (const { arquivo, achados } of relatorio) {
    console.log(`\n${arquivo}`);
    for (const a of achados) console.log(`  ${String(a.linha).padStart(4)}  ${a.nivel === 'erro' ? 'ERRO ' : 'aviso'} ${a.regra}  ${a.achado}\n                   ${a.faca}`);
  }
  console.log(`\n${arquivos.length} ${arquivos.length === 1 ? 'arquivo' : 'arquivos'}: ${erros} ${erros === 1 ? 'erro' : 'erros'}, ${avisos} ${avisos === 1 ? 'aviso' : 'avisos'}.${erros ? ' Corrija os erros e rode de novo.' : ' Dentro das regras.'}`);
}
process.exit(erros ? 1 : 0);
