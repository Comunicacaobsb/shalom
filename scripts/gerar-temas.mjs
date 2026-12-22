#!/usr/bin/env node
/* Gera temas/<nome>.css a partir de poucas cores (a "semente"), com o mesmo
   motor de temas do Shalom DS 3 (ds/v3/js/shalom-ds-theme.js), que corrige o
   contraste no claro e no escuro. Para mudar uma cor, mude a semente aqui e rode:
       node scripts/gerar-temas.mjs
   Não edite os arquivos de temas/ à mão. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const motor = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(RAIZ, 'ds/v3/js/shalom-ds-theme.js'), 'utf8'), motor);
const { build, css } = motor.ShalomTheme;

/* Texto neutro para as identidades cuja cor principal é clara demais para letra. */
const neutro = (tinta, suave) => ({
  '--sh-text-strong': tinta, '--sh-text-default': tinta, '--sh-text-muted': suave, '--sh-text-placeholder': suave,
  '--sh-text-link': tinta, '--sh-text-link-hover': tinta, '--sh-text-link-visited': tinta, '--sh-text-brand': tinta,
  '--sh-icon-ink': tinta, '--sh-border-brand': tinta, '--sh-focus-color': tinta,
  '--sh-action-secondary-fg': tinta, '--sh-action-ghost-fg': tinta,
});

const TEMAS = {
  /* Lanchonete SH82: amarelo sobre carvão, aprovado em outubro. */
  sh82: {
    acao: '#FDD720', luz: '#C79A00', pagina: '#FFFFFF', apoio: '#F6F3EA', rebaixo: '#EDE9DC',
    frio: '#F4F1EA', quente: '#FFE76B', profundo: '#1F1F1F', noite: '#1F1F1F', acaoNoite: '#FDD720',
    /* Fundo atrás das janelas em carvão: o escuro puxado do amarelo fica esverdeado. */
    ajustes: { claro: { ...neutro('#1F1F1F', '#55524A'), '--sh-surface-scrim': 'rgb(31 31 31 / 0.66)' }, escuro: { '--sh-surface-scrim': 'rgb(12 12 12 / 0.72)' } },
  },
  /* Livraria: azul da loja, aprovado em outubro. */
  livraria: {
    acao: '#01478D', luz: '#E0912F', pagina: '#FBFAF7', frio: '#E8EFF7', quente: '#FFF4E0',
    profundo: '#003A73', noite: '#0B1726',
  },
  /* Reciclagem 2026: o reboco e o ouro do cartaz. */
  reciclagem: {
    acao: '#5E4819', luz: '#D9BD7A', pagina: '#F0EDE8', apoio: '#FFFFFF', rebaixo: '#E6E1D8',
    frio: '#EBE7E0', quente: '#EFE3C4', profundo: '#3B2C0C', noite: '#17140F', acaoNoite: '#D9BD7A',
    ajustes: { claro: neutro('#2E2A22', '#625B4D') },
  },
};

fs.mkdirSync(path.join(RAIZ, 'temas'), { recursive: true });
let falhou = false;
for (const [nome, semente] of Object.entries(TEMAS)) {
  const tema = build(semente);
  const ruins = tema.relatorio.filter((r) => !r.ok);
  for (const r of ruins) console.log(`  ${nome}: ${r.nome} (${r.esquema}) ${r.valor.toFixed(1)}, pede ${r.minimo}`);
  if (ruins.length) falhou = true;
  fs.writeFileSync(path.join(RAIZ, 'temas', `${nome}.css`), css(nome, tema));
  console.log(`${nome}: ${tema.relatorio.length - ruins.length} de ${tema.relatorio.length} pares com leitura garantida`);
}
process.exit(falhou ? 1 : 0);
