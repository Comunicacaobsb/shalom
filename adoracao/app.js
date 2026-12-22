/* Adoração perpétua · Capela Kyrios
   Mostra as horas da semana, vindas do banco sem login e sem nomes.
   Cada hora é um link que abre o WhatsApp com a mensagem pronta. */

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
  { ds: 1, nome: 'Segunda', em: 'na' },
  { ds: 2, nome: 'Terça', em: 'na' },
  { ds: 3, nome: 'Quarta', em: 'na' },
  { ds: 4, nome: 'Quinta', em: 'na' },
  { ds: 5, nome: 'Sexta', em: 'na' },
  { ds: 6, nome: 'Sábado', em: 'no' },
  { ds: 0, nome: 'Domingo', em: 'no' },
];
const ESPECIAL = { missa: 'Missa', recolhido: 'Santíssimo recolhido' };
const INTRO_TODOS = 'Escolha o dia e a hora. Se a hora já tem adorador, você pode somar: mais de uma pessoa na mesma hora é bom.';
const SETA = '<i data-sh-icon="seta" class="sh-btn__icon"></i>';

const $ = (s) => document.querySelector(s);
const faixa = (h) => `${h}h às ${h + 1}h`;
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const marcado = (nome) => $(`input[name="${nome}"]:checked`).value;
let introVagos = '';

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

/* ---------- desenho ---------- */
// Na visão dos vagos, cada hora é um botão; em "todos", uma linha com o estado escrito.
function hora(D, x, todos) {
  const texto = `<span class="sh-visually-hidden">${D.nome}, das </span>${faixa(x.hora)}`;
  const selo = (cor, nome) => `<div class="sh-list__meta"><span class="sh-badge sh-badge--${cor} sh-badge--sm">${nome}</span></div>`;
  if (x.tipo !== 'normal') return `<div class="sh-list__main"><span class="sh-list__title">${texto}</span></div>${selo('neutral', ESPECIAL[x.tipo])}`;
  const url = whatsappURL(`${D.em} ${D.nome.toLowerCase()}`, faixa(x.hora));
  const link = `href="${url}" target="_blank" rel="noopener"`;
  if (!todos) return `<a class="sh-btn sh-btn--secondary sh-btn--block" ${link}><span class="sh-btn__label">${texto}</span></a>`;
  return `<div class="sh-list__main"><a class="sh-list__title" ${link}>${texto}</a></div>${x.tem_adorador ? selo('neutral', 'Com adorador') : selo('warning', 'Vago')}`;
}
const listaHoras = (D, linhas, todos) => `<ul class="${todos ? 'sh-list' : 'horas'}" aria-label="${D.nome}">${linhas.map((x) => `<li${todos ? ' class="sh-list__row"' : ''}>${hora(D, x, todos)}</li>`).join('')}</ul>`;
const painelDia = (titulo, corpo) => `<section class="sh-panel"><div class="sh-panel__head">${titulo}</div><div class="sh-panel__body">${corpo}</div></section>`;

function desenhar(horas) {
  const semana = DIAS.map((D) => {
    const linhas = horas.filter((x) => x.dia_semana === D.ds);
    return { D, linhas, vagas: linhas.filter((x) => x.tipo === 'normal' && !x.tem_adorador), especiais: linhas.filter((x) => x.tipo !== 'normal') };
  });
  const total = semana.reduce((s, d) => s + d.vagas.length, 0);
  introVagos = total
    ? `Ainda faltam adoradores em ${plural(total, 'hora', 'horas')} da semana. Escolha a que você pode assumir.`
    : 'Todos os horários da semana têm adorador. Você pode somar a qualquer um.';

  $('#vagos').innerHTML = semana.map(({ D, vagas, especiais }) => `<li>${painelDia(
    `<h3 class="sh-panel__title">${D.nome}</h3>`,
    `${vagas.length ? listaHoras(D, vagas, false) : `<p class="sh-body">Todos os horários com adorador. Você pode somar a qualquer um.</p>
      <button type="button" class="sh-btn sh-btn--secondary" data-ver-dia="${D.ds}"><span class="sh-btn__label">Ver os horários de ${D.nome.toLowerCase()}</span>${SETA}</button>`}
      ${especiais.length ? `<ul class="sh-cluster">${especiais.map((x) => `<li class="sh-caption">${ESPECIAL[x.tipo]} às ${x.hora}h</li>`).join('')}</ul>` : ''}`
  )}</li>`).join('');

  $('#dias').innerHTML = semana.map(({ D, vagas }, i) => `<label class="sh-radio sh-radio--card"><input class="sh-radio__input" type="radio" name="dia" value="${D.ds}"${i ? '' : ' checked'}><span class="sh-radio__box"></span><span class="sh-radio__label">${D.nome}</span><span class="sh-radio__hint">${vagas.length ? plural(vagas.length, 'vago', 'vagos') : 'sem vaga'}</span></label>`).join('');

  $('#paineis').innerHTML = semana.map(({ D, linhas, vagas }) => `<div class="painel" data-dia="${D.ds}">${painelDia(
    `<h3 class="sh-panel__title" id="dia-${D.ds}" tabindex="-1">${D.nome}</h3>`,
    `<p class="sh-body">${vagas.length ? `${plural(vagas.length, 'horário vago', 'horários vagos')}. As horas com adorador também podem ser escolhidas.` : 'Todos os horários com adorador. Você pode somar a qualquer um.'}</p>
    ${listaHoras(D, linhas, true)}`
  )}</div>`).join('');

  aplicar();
}

// Os rádios guardam a escolha; aqui só se mostra o que eles dizem.
function aplicar() {
  const todos = marcado('modo') === 'todos';
  const dia = marcado('dia');
  $('#vagos').hidden = todos;
  $('#todos').hidden = !todos;
  $('#h-horarios').textContent = todos ? 'Todos os horários da semana' : 'Horários vagos desta semana';
  $('#intro').textContent = todos ? INTRO_TODOS : introVagos;
  document.querySelectorAll('.painel').forEach((p) => { p.hidden = p.dataset.dia !== dia; });
}

function estado(e) {
  $('#carregando').hidden = e !== 'carregando';
  $('#erro').hidden = e !== 'erro';
  $('#lista').hidden = e !== 'ok';
}

// ponytail: sem tempo-limite próprio; a falha aparece quando o navegador desiste da conexão.
async function carregar(focar) {
  estado('carregando');
  const { data, error } = await rpc('capela_adoracao_vagas');
  const ok = !error && data && data.horas;
  if (ok) {
    Object.assign(contato, Object.fromEntries(Object.entries(data.contatos || {}).filter(([, v]) => v)));
    ligarContatos();
    desenhar(data.horas);
  }
  estado(ok ? 'ok' : 'erro');
  if (focar) $(ok ? '#h-horarios' : '#tentar').focus();
}

/* ---------- ações ---------- */
$('#lista').addEventListener('change', aplicar);

// Dia sem vaga: "Ver os horários de quinta" leva direto àquele dia.
$('#vagos').addEventListener('click', (ev) => {
  const bt = ev.target.closest('[data-ver-dia]');
  if (!bt) return;
  const dia = bt.dataset.verDia;
  $('input[name="modo"][value="todos"]').checked = true;
  $(`input[name="dia"][value="${dia}"]`).checked = true;
  aplicar();
  const titulo = $(`#dia-${dia}`);
  titulo.focus({ preventScroll: true });
  titulo.scrollIntoView({ block: 'start' });
});

$('#tentar').addEventListener('click', () => carregar(true));
function ligarContatos() {
  $('#wa-geral').href = wa(contato.assumir, WHATSAPP_GERAL);
  $('#wa-ajuda').href = wa(contato.ajuda, WHATSAPP_AJUDA);
}
ligarContatos();

carregar(false);
