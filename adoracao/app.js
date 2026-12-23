/* Adoração perpétua · Capela Kyrios
   Mostra as horas da semana, vindas do banco sem login e sem nomes: na janela
   (janela.js), um vidro por hora, e em lista. A hora escolhida abre uma folha,
   e dela sai o WhatsApp com a mensagem pronta. */

// Os números vêm do banco: a Administração troca no Portal (Adoração, Contatos e meta).
// Este só vale quando o banco não responde. Com DDD, sem o 55.
const RESERVA = '61982497559';
const contato = { assumir: RESERVA, ajuda: RESERVA };
// Só dígitos: o número vem do banco e entra num href montado como texto.
const wa = (numero, msg) => `https://wa.me/55${String(numero).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;

// Mensagem pré-preenchida (use {dia} e {horario} como variáveis)
const WHATSAPP_MSG = 'Olá! Gostaria de me comprometer com a Adoração Perpétua no horário de {horario} {dia}. Como faço para me inscrever?';

// Mensagem do link geral, quando os horários não carregam
const WHATSAPP_GERAL = 'Olá! Gostaria de me comprometer com a Adoração Perpétua. Como faço para me inscrever?';

// Mensagem de quem tem dúvida e fala com o responsável
const WHATSAPP_AJUDA = 'Olá! Tenho uma dúvida sobre a Adoração Perpétua.';

// Segunda a domingo; ds é o dia_semana do banco (0 domingo a 6 sábado)
const DIAS = [
  { ds: 1, nome: 'Segunda', curto: 'Seg', em: 'na' },
  { ds: 2, nome: 'Terça', curto: 'Ter', em: 'na' },
  { ds: 3, nome: 'Quarta', curto: 'Qua', em: 'na' },
  { ds: 4, nome: 'Quinta', curto: 'Qui', em: 'na' },
  { ds: 5, nome: 'Sexta', curto: 'Sex', em: 'na' },
  { ds: 6, nome: 'Sábado', curto: 'Sáb', em: 'no' },
  { ds: 0, nome: 'Domingo', curto: 'Dom', em: 'no' },
];
const HORAS = Array.from({ length: 16 }, (_, i) => i + 6); // das 6h às 22h
const ESPECIAL = { missa: 'Missa', recolhido: 'Santíssimo recolhido' };
const SOMAR = 'Você pode somar: mais de uma pessoa na mesma hora é bom.';

const $ = (s) => document.querySelector(s);
const faixa = (h) => `${h}h às ${h + 1}h`;
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

function whatsappURL(dia, horario) {
  const msg = WHATSAPP_MSG
    .replace('{dia}', dia)
    .replace('{horario}', horario);
  return wa(contato.assumir, msg);
}

/* ---------- conexão: a mesma da Livraria, com o banco local só em localhost ---------- */
let sb = null;
function cliente() {
  if (sb) return sb;
  let cfg = window.SHALOM_SUPABASE || {};
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    try {
      const dev = JSON.parse(localStorage.getItem('sh82_supabase_dev'));
      if (dev && dev.url && dev.anonKey) cfg = dev;
    } catch (e) { /* sem armazenamento: segue com a configuração pública */ }
  }
  if (!cfg.url || !cfg.anonKey || !window.supabase || !window.supabase.createClient) return null;
  sb = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return sb;
}
function rpc(nome) {
  const c = cliente();
  if (!c) return Promise.resolve({ data: null, error: { message: 'SEM_CONEXAO' } });
  return c.rpc(nome).then((r) => r, (e) => ({ data: null, error: { message: String((e && e.message) || e) } }));
}

/* ---------- a semana ---------- */
let semana = {}; // "ds-hora" → { ds, hora, tipo, luz, espera }
const chave = (ds, h) => `${ds}-${h}`;

// O banco pode responder de dois jeitos, e a página se ajusta sozinha:
//   hoje  { tem_adorador }           o vidro está aceso ou apagado;
//   novo  { tem_adorador, pessoas }  pessoas é quantos estão nesta hora na semana mais vazia do mês:
//                                    0 apagado, 1 meia-luz, 2 ou mais aceso.
// tem_adorador é verdadeiro quando todas as semanas do mês têm alguém. Ele manda: sem ele a hora
// espera alguém e nunca acende por inteiro; com ele, nunca fica apagada.
let gradua = false;
const conta = (x) => Number.isInteger(x.pessoas);
function luz(x) {
  if (!conta(x)) return x.tem_adorador ? 2 : 0;
  return x.tem_adorador ? Math.max(1, Math.min(2, x.pessoas)) : Math.max(0, Math.min(1, x.pessoas));
}
function guardar(horas) {
  semana = {};
  gradua = horas.some(conta);
  horas.forEach((x) => {
    const ds = Number(x.dia_semana), hora = Number(x.hora), tipo = ESPECIAL[x.tipo] ? x.tipo : 'normal';
    semana[chave(ds, hora)] = { ds, hora, tipo, luz: tipo === 'normal' ? luz(x) : 0, espera: tipo === 'normal' && !x.tem_adorador };
  });
}
const livre = (x) => x && x.espera;
const presentes = (x) => (!gradua ? 'com adorador' : x.luz === 1 ? 'uma pessoa' : 'duas ou mais pessoas');
const situacao = (x) => (x.tipo !== 'normal' ? ESPECIAL[x.tipo] : x.espera ? 'espera alguém' : presentes(x));
const inicial = (t) => t[0].toUpperCase() + t.slice(1);

// O dia e a hora de Brasília, onde quer que a pessoa esteja.
function agora() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { ds: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), hora: Number(p.hour) };
}
function proximaLivre() {
  const a = agora();
  for (let i = 0; i <= 7; i++) {
    const ds = (a.ds + i) % 7;
    const h = HORAS.find((x) => (i || x > a.hora) && livre(semana[chave(ds, x)]));
    if (h !== undefined) return { ds, hora: h, quando: i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : DIAS.find((D) => D.ds === ds).nome };
  }
  return null;
}

/* ---------- desenho ---------- */
function janela(carregada) {
  Janela.montar($('#janela'), {
    dias: DIAS, horas: HORAS, agora: agora(), aoEscolher: abrirHora,
    celula: (ds, h) => {
      const x = semana[chave(ds, h)] || { tipo: 'normal', luz: 0 };
      return { tipo: x.tipo, luz: x.luz, espera: carregada && x.espera, fala: `${DIAS.find((D) => D.ds === ds).nome}, ${faixa(h)}, ${carregada ? situacao(x) : 'carregando'}` };
    },
  });
}

function desenhar() {
  const todas = Object.values(semana).filter((x) => x.tipo === 'normal');
  const vagas = todas.filter(livre).length;
  $('#intro').textContent = vagas
    ? `${plural(todas.length - vagas, 'vidro aceso', 'vidros acesos')} nesta semana. ${vagas === 1 ? '1 hora ainda espera' : `${vagas} horas ainda esperam`} alguém. Toque num vidro para escolher.`
    : `Todas as horas da semana têm adorador. ${SOMAR}`;
  janela(true);
  $('#legenda-meia').hidden = !gradua;
  $('#legenda-acesa').textContent = gradua ? 'Duas ou mais pessoas' : 'Com adorador';

  const p = proximaLivre();
  $('#proxima').hidden = !p;
  if (p) {
    $('#proxima-hora').textContent = `${p.quando}, ${faixa(p.hora)}`;
    $('#proxima-abrir').onclick = () => abrirHora(p.ds, p.hora);
  }

  $('#dias').innerHTML = DIAS.map((D) => {
    const linhas = HORAS.map((h) => semana[chave(D.ds, h)]).filter(Boolean);
    const n = linhas.filter(livre).length;
    return `<details class="sh-accordion__item"><summary class="sh-accordion__trigger"><span class="dia"><span>${D.nome}</span> <span class="esperam">${n ? plural(n, 'hora espera alguém', 'horas esperam alguém') : 'todas com adorador'}</span></span><i data-sh-icon="descer"></i></summary>
      <div class="sh-accordion__panel"><ul class="sh-list" aria-label="Horas de ${D.nome.toLowerCase()}">${linhas.map((x) => linhaHora(D, x)).join('')}</ul></div></details>`;
  }).join('');
  $('#lista').hidden = false;
}
function linhaHora(D, x) {
  const nome = `<span class="sh-visually-hidden">${D.nome}, das </span>${faixa(x.hora)}`;
  const meta = x.tipo !== 'normal' ? ESPECIAL[x.tipo] : x.espera ? '<span class="sh-badge sh-badge--warning sh-badge--sm">Espera alguém</span>' : inicial(presentes(x));
  return `<li class="sh-list__row"><div class="sh-list__main">${x.tipo === 'normal' ? `<button type="button" class="sh-list__title" data-ds="${x.ds}" data-hora="${x.hora}">${nome}</button>` : `<span class="sh-list__title">${nome}</span>`}</div>
    <div class="sh-list__meta">${meta}</div></li>`;
}
const linkHora = (D, h) => whatsappURL(`${D.em} ${D.nome.toLowerCase()}`, faixa(h));

/* A folha: um pedaço da janela com o vidro escolhido. Se ainda cabe luz, ela sobe para mostrar o que a hora vira com a pessoa. */
function abrirHora(ds, h) {
  const x = semana[chave(ds, h)]; if (!x) return;
  const D = DIAS.find((d) => d.ds === ds), normal = x.tipo === 'normal', depois = gradua ? Math.min(2, x.luz + 1) : 2;
  $('#hora-t').textContent = `${D.nome}, ${faixa(h)}`;
  $('#hora-quando').textContent = normal ? (x.espera ? 'Esta hora espera alguém' : gradua ? `${inicial(presentes(x))} nesta hora` : 'Esta hora tem adorador') : ESPECIAL[x.tipo];
  $('#hora-texto').textContent = !normal ? (x.tipo === 'missa' ? 'Nesta hora há Missa. Escolha outro vidro para a sua adoração.' : 'Nesta hora o Santíssimo fica recolhido. Escolha outro vidro para a sua adoração.')
    : x.espera ? 'Com você, este vidro acende.' : x.luz < depois ? 'Com você, este vidro acende por inteiro.' : SOMAR;
  $('#hora-aviso').hidden = $('#hora-assumir').hidden = !normal;
  $('#hora-assumir').href = linkHora(D, h);
  const v = $('#hora-vidro');
  v.hidden = !normal;
  v.innerHTML = Janela.trecho(DIAS.indexOf(D), h - 6);
  v.dataset.luz = x.luz;
  ShalomSurface.open('#hora');
  if (normal && x.luz < depois) setTimeout(() => { v.dataset.luz = depois; }, 450);
}

function estado(e) {
  $('#erro').hidden = e !== 'erro';
  $('#janela').hidden = $('.legenda').hidden = e === 'erro';
  $('#convites').hidden = e !== 'ok';
  $('#janela').setAttribute('aria-busy', String(e === 'carregando'));
  $('#intro').hidden = e === 'erro';
  if (e !== 'ok') $('#lista').hidden = true;
}

// ponytail: sem tempo-limite próprio; a falha aparece quando o navegador desiste da conexão.
async function carregar(focar) {
  $('#intro').textContent = 'Carregando os horários…';
  semana = {};
  estado('carregando'); janela(false);
  const { data, error } = await rpc('capela_adoracao_vagas');
  const ok = !error && data && data.horas;
  if (ok) {
    Object.assign(contato, Object.fromEntries(Object.entries(data.contatos || {}).filter(([, v]) => v)));
    ligarContatos();
    guardar(data.horas);
    desenhar();
  }
  estado(ok ? 'ok' : 'erro');
  if (focar) $(ok ? '#h-horarios' : '#tentar').focus();
}

/* ---------- ações ---------- */
$('#tentar').addEventListener('click', () => carregar(true));
$('#dias').addEventListener('click', (e) => {
  const b = e.target.closest('[data-hora]');
  if (b) abrirHora(Number(b.dataset.ds), Number(b.dataset.hora));
});
function ligarContatos() {
  $('#wa-geral').href = wa(contato.assumir, WHATSAPP_GERAL);
  $('#wa-ajuda').href = wa(contato.ajuda, WHATSAPP_AJUDA);
}
ligarContatos();

carregar(false);
