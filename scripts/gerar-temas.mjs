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
  /* Lanchonete SH82: amarelo e carvão, aprovado em outubro. O amarelo cheio fica no botão e nas
     luminárias; os campos são claros, com o azul da xícara e o damasco da brasa como vizinhos. */
  sh82: {
    acao: '#FDD720', luz: '#F0A81C', pagina: '#FFFFFF', apoio: '#F7F5EF', rebaixo: '#EDE9DC',
    frio: '#E8F2FB', quente: '#FFF2B8', destaque: '#FDEADB', profundo: '#1F1F1F', noite: '#1F1F1F', acaoNoite: '#FDD720',
    ajustes: {
      claro: {
        ...neutro('#1F1F1F', '#55524A'),
        /* Véus em carvão: em amarelo, a linha da lista e o botão secundário sumiam no fundo branco. */
        '--sh-tone-rgb': '31 31 31', '--sh-border-hair': 'rgb(31 31 31 / 0.13)', '--sh-surface-tone': 'rgb(31 31 31 / 0.07)',
        '--sh-surface-hover': 'rgb(31 31 31 / 0.04)', '--sh-surface-active': 'rgb(31 31 31 / 0.09)',
        '--sh-action-secondary-bg': '#FFEFA3', '--sh-action-secondary-bg-hover': '#FFE77A', '--sh-action-secondary-bg-active': '#FDDD4D',
        '--sh-action-ghost-bg-hover': 'rgb(31 31 31 / 0.06)', '--sh-action-ghost-bg-active': 'rgb(31 31 31 / 0.12)',
        /* Fundo atrás das janelas em carvão: o escuro puxado do amarelo fica esverdeado. */
        '--sh-surface-scrim': 'rgb(31 31 31 / 0.66)',
      },
      /* No escuro os três campos saíam quase da mesma cor. */
      escuro: { '--sh-surface-scrim': 'rgb(12 12 12 / 0.72)', '--sh-tile-cool': '#283440', '--sh-tile-warm': '#45371B', '--sh-tile-blush': '#46312A' },
    },
  },
  /* Livraria: azul da loja, aprovado em outubro. */
  livraria: {
    acao: '#01478D', luz: '#F2B632', pagina: '#FBFAF7', apoio: '#F2F2EE', rebaixo: '#E6E8E8',
    frio: '#E3EEF9', quente: '#FFF1D2', destaque: '#FDE8D9', profundo: '#003A73', noite: '#0B1726',
    ajustes: { escuro: { '--sh-tile-warm': '#3A2F18', '--sh-tile-blush': '#40292A' } },
  },
  /* Reciclagem 2026: parede caiada, ouro do cartaz, o azul dos afrescos e o barro. O marrom fica só
     no botão principal e no rodapé. */
  reciclagem: {
    acao: '#5E4819', luz: '#D9BD7A', pagina: '#FFFFFF', apoio: '#F7F5F0', rebaixo: '#ECE8DF',
    frio: '#E8F0F5', quente: '#FBF1D3', destaque: '#F9EADF', profundo: '#352A14', noite: '#17140F', acaoNoite: '#D9BD7A',
    ajustes: {
      /* O ouro da letra é o mesmo da arte do título. */
      claro: { ...neutro('#2E2A22', '#625B4D'), '--sh-text-accent': '#7A5C26' },
      /* No escuro os três campos saíam quase da mesma cor. */
      escuro: { '--sh-tile-cool': '#26303A', '--sh-tile-warm': '#3A311D', '--sh-tile-blush': '#3D2C24' },
    },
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
