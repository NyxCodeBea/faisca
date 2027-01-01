import { AULAS, CONCEITOS, ULTIMA, DEPOIS, PARTES, ERROS, CASOS } from './conteudo.js';
import { E, salvar, dia, maisDias, feitas, proxima, vencidas, plantar, acertou, errou, friozinho, contar, aprendida, dificil, semana, semanaPassada, quadro, fotografar, sequencia, recorde, DIAS, naVida } from './estado.js';
import * as nuvem from './nuvem.js';
import * as ia from './ia.js';
import * as cofre from './cofre.js';
import { A, BICHO, faisca, pote, cena, certo, minis, flor } from './arte.js';
const VERSAO = '2.3.0';
// O app não funciona dentro de outro site (alguém poderia esconder botões por cima).
if (self !== top) { document.body.textContent = 'Abra o Faísca direto no endereço dele.'; throw new Error('dentro de outra página'); }
const $ = s => document.querySelector(s), app = $('#app'), folha = $('#folha');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rico = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const misturar = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const X = '<svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';

let aba = 'hoje', S = null, T = null, acoes = {}, acoesF = {};
// Títulos ficam sempre em uma linha: se não couber, desce para o próximo tamanho da escala (nunca um tamanho novo).
function caber(raiz) { for (const e of raiz.querySelectorAll('h1,h2')) { e.style.fontSize = ''; const f = parseFloat(getComputedStyle(e).fontSize); for (const t of ['--t2', '--t3', '--t4']) { if (e.scrollWidth <= e.clientWidth) break; if (parseFloat(getComputedStyle(document.documentElement).getPropertyValue(t)) < f) e.style.fontSize = `var(${t})`; } } }
// Muda na tela só o que mudou. Assim a rolagem, o teclado e o campo aberto ficam onde estavam.
function ajeitar(de, para) {
  if (de.nodeType === 3) { if (de.data !== para.data) de.data = para.data; return; }
  const campo = /^(TEXTAREA|INPUT)$/.test(de.tagName);
  for (const a of [...de.attributes]) if (!para.hasAttribute(a.name) && !(campo && a.name === 'style') && a.name !== 'open') de.removeAttribute(a.name);
  for (const a of para.attributes) if (de.getAttribute(a.name) !== a.value) de.setAttribute(a.name, a.value);
  if (campo) { const v = de.tagName === 'TEXTAREA' ? para.textContent : para.getAttribute('value') || ''; if (de.value !== v) de.value = v; return; }
  const A = [...de.childNodes], B = [...para.childNodes];
  B.forEach((n, k) => { const x = A[k]; if (!x) de.append(n); else if (x.nodeName !== n.nodeName) x.replaceWith(n); else ajeitar(x, n); });
  A.slice(B.length).forEach(n => n.remove());
}
function pintar(html, a = {}, novo = true) {
  acoes = a; const velha = !novo && app.querySelector(':scope > .tela');
  if (velha) { const m = document.createElement('template'); m.innerHTML = html; ajeitar(velha, m.content.firstElementChild); return caber(app); }
  app.innerHTML = html; caber(app);
  const h = app.querySelector('h1'); h?.setAttribute('tabindex', '-1'); h?.focus({ preventScroll: true });
}
const clicar = mapa => ev => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const [n, v] = b.dataset.a.split(':'); mapa()[n]?.(v, b); };
app.addEventListener('click', clicar(() => acoes));
folha.addEventListener('click', ev => ev.target === folha ? fechar() : clicar(() => acoesF)(ev));
function abrir(html, a = {}, rotulo = 'Fechar') { acoesF = { fechar, ...a }; folha.innerHTML = `<div class="fl" role="dialog" aria-modal="true">${html}<button class="btn claro" data-a="fechar">${rotulo}</button></div>`; app.inert = true; caber(folha); const h = folha.querySelector('h2'); h?.setAttribute('tabindex', '-1'); h?.focus(); }
function fechar() { folha.innerHTML = ''; app.inert = false; }
addEventListener('keydown', e => { if (e.key === 'Escape' && folha.innerHTML) fechar(); });

// Aplicativo não dá zoom. O CSS (touch-action) cuida do toque duplo e dos dois dedos; isto cobre o iPhone que ignora o CSS.
for (const g of ['gesturestart', 'gesturechange']) document.addEventListener(g, e => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
document.addEventListener('dblclick', e => e.preventDefault());

// ---------- menu ----------
const MENU = [['hoje', 'Hoje', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'], ['trilha', 'Trilha', '<path d="M6 20c14 0-2-9 6-9s0-7 8-7"/><circle cx="4" cy="20" r="1.500"/>'], ['noticia', 'Notícia', '<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M8 9h5M8 13h5"/>'], ['pote', 'Progresso', '<path d="M5 6h14v14H5zM5 10.500h14M9 3.500v4M15 3.500v4M9 15.200l2 2 4-4"/>']];
const nav = () => `<nav class="nav" aria-label="Menu">${MENU.map(([k, n, d]) => `<button data-a="ir:${k}" ${aba === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${n}</button>`).join('')}</nav>`;
const tela = (corpo, a = {}, novo) => pintar(`<div class="tela"><main class="rola">${corpo}</main>${nav()}</div>`, { ir, ...a }, novo);
const TELAS = { hoje, trilha, noticia, pote: potinho, ajustes };
function ir(k) { S = T = null; aba = k; TELAS[k](); }

// ---------- entrada ----------
// Sem entrar na conta, nada aparece: nem nome, nem progresso, nem notícias.
function entrada(msg = '') {
  S = T = null; aba = ''; erroNot = ''; fechar();
  pintar(`<div class="tela"><form class="rola" id="fl" style="justify-content:safe center">${faisca('min(200px,52vw)')}<h1 class="dest" style="text-align:center">Faísca</h1>
  <div class="card pilha"><label class="campo">E-mail<input id="mail" type="email" autocomplete="username" autocapitalize="off" required></label><label class="campo">Senha<input id="senha" type="password" autocomplete="current-password" required></label><p id="el" class="erro" role="alert">${esc(msg)}</p></div>
  <button class="btn">Entrar</button><button type="button" class="btn claro men" data-a="esqueci">Esqueci a senha</button></form></div>`, {
    esqueci: async (_, b) => { const m = $('#mail').value.trim(), l = $('#el'); if (!m) { l.textContent = 'Escreva o seu e-mail primeiro.'; return; } b.disabled = true; try { await nuvem.esqueci(m); l.textContent = 'Se esse e-mail tiver conta, vai chegar um link. A senha nova é criada no Traço e vale nos três apps.'; } catch { l.textContent = 'Sem internet agora. Tente de novo.'; } b.disabled = false; } }, false);
  $('#fl').onsubmit = async ev => {
    ev.preventDefault(); const b = $('#fl .btn'), l = $('#el'); b.disabled = true; b.textContent = 'Entrando...'; l.textContent = '';
    try { await nuvem.entrar($('#mail').value, $('#senha').value); abrirApp(); } catch (x) { if (l.isConnected) { l.textContent = x.message; b.disabled = false; b.textContent = 'Entrar'; } }
  };
}
function abrirApp() { if (!nuvem.conta()) return entrada(); E().nome ? ir('hoje') : comeco(); }

// ---------- começo ----------
function comeco() {
  pintar(`<div class="tela"><form class="rola" id="fn" style="justify-content:safe center">${faisca("min(220px,58vw)")}<h1 style="text-align:center">Oi! Eu sou a Faísca</h1><p class="bolha">Vou te contar o que é IA desde o comecinho, uma coisinha por dia.</p>
  <label class="campo">Como posso te chamar?<input id="nome" maxlength="24" autocomplete="given-name" required></label><button class="btn">Começar</button></form></div>`, {}, false);
  $('#fn').onsubmit = e => { e.preventDefault(); const n = $('#nome').value.trim(); if (!n) return; Object.assign(E(), { nome: n, tsNome: Date.now() }); salvar(); ir('hoje'); };
}

// ---------- hoje ----------
const existe = c => !!CONCEITOS[c];
const devidas = () => vencidas().filter(existe);
const temDesafio = () => !E().desafios[semana()] && Object.keys(E().rev).filter(existe).length >= 3;
// A cena acompanha a hora do aparelho. Tocar 5 vezes na data mostra manhã, tarde e noite, uma por vez, e depois volta para a hora certa.
const HORAS = ['manha', 'tarde', 'noite']; let teste = '', toques = [];
const hora = () => { const h = new Date().getHours(); return teste || (h >= 5 && h < 12 ? 'manha' : h >= 12 && h < 18 ? 'tarde' : 'noite'); };
const ceu = () => { const c = $('.cena'); if (c) c.className = 'cena ' + hora(); };
setInterval(ceu, 60000); document.addEventListener('visibilitychange', ceu);
const testar = () => { const t = Date.now(); toques = [...toques.filter(x => t - x < 3000), t]; if (toques.length >= 5) { toques = []; teste = HORAS[HORAS.indexOf(teste) + 1] || ''; ceu(); } };
const LETRAS = [...'STQQSSD'], plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const porExtenso = k => new Date(k + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
// A semana na tela Hoje: os dias feitos acendem. Tocar leva ao calendário inteiro.
function cartaoSemana() {
  const n = sequencia(), ini = new Date(semana() + 'T12:00'), h = dia();
  return `<button class="card semana" data-a="ir:pote" aria-label="${plural(n, 'dia seguido', 'dias seguidos')}. Ver o calendário"><span class="linha"><b>${n ? plural(n, 'dia seguido', 'dias seguidos') : 'Sua semana'}</b><span class="s">Ver calendário</span></span><span class="sete" aria-hidden="true">${LETRAS.map((l, i) => { const d = maisDias(i, ini), f = E().dias[d]; return `<span><small>${l}</small><i class="${f ? 'feito' : ''} ${d === h ? 'hj' : ''}">${f ? certo : +d.slice(8)}</i></span>`; }).join('')}</span></button>`;
}
const hojeBR = () => new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace('-feira', '');
function hoje(novo) {
  const n = proxima(), tem = n <= ULTIMA, v = devidas().length, fez = Object.values(E().feitas).some(f => f.em === dia()), meio = E().passo?.fase === n && tem;
  const ultimo = Object.keys(E().dias).sort().pop(), sumiu = ultimo && ultimo < maisDias(-2);
  // A única coisa que se abre a home para ver: o estudo do dia.
  const [rot, dest, nome, fala] = v ? ['Para lembrar hoje', `${v}<small> ${v === 1 ? 'perguntinha' : 'perguntinhas'}</small>`, '', `${sumiu ? 'Que bom ver você! Nada acumulou. ' : ''}Vamos ver se você lembra?`]
    : !tem ? ['Sua trilha', `${ULTIMA}<small> aulas feitas</small>`, '', 'Você acendeu todas as luzinhas que existem até agora! As próximas estão chegando.']
    : fez && !meio ? ['Estudo de hoje', 'Feito!', '', 'Por hoje já valeu! Descansa que a cabeça guarda melhor.']
    : ['Estudo de hoje', `Aula ${n}<small> de ${ULTIMA}</small>`, AULAS[n].nome, n === 1 ? 'Hoje nós vamos aprender uma coisinha só. Senta aqui comigo?' : ''];
  const aula = (cls, txt) => `<button class="btn ${cls}" data-a="jogar:${n}">${txt}</button>`;
  const ini = Math.max(1, Math.min(n, ULTIMA - 2));
  const cartao = k => `<button class="mini ${k === n ? 'ja' : ''}" data-a="espiar:${k}"><svg viewBox="0 0 90 62" aria-hidden="true">${minis[(k - 1) % 3]}</svg>${E().feitas[k] ? certo : ''}<span>${AULAS[k].curto}</span></button>`;
  tela(`<div class="dia"><button data-a="testar">${esc(E().nome)} · ${hojeBR()}</button><button class="x" data-a="ir:ajustes" aria-label="Ajustes"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M4 8h7M19 8h1M4 16h1M13 16h7"/><circle cx="15" cy="8" r="3"/><circle cx="9" cy="16" r="3"/></svg></button></div>
  <section class="folhas"><div class="frente">${cena(feitas(), hora())}<div class="info"><p class="rot">${rot}</p><h1 class="dest">${dest}</h1>${nome ? `<h2>${esc(nome)}</h2>` : ''}${fala ? `<p>${esc(fala)}</p>` : ''}${v ? '<button class="btn" data-a="revisar">Vamos lembrar</button>' : ''}${tem ? v ? aula('claro men', 'Ir para a aula') : fez && !meio ? aula('claro men', 'Quero mais uma') : aula('', meio ? 'Continuar' : 'Vamos brincar') : ''}${dificil() ? '<p class="s">Você foi muito bem nos últimos dias, então hoje está um tiquinho mais difícil.</p>' : ''}</div></div></section>
  ${cartaoSemana()}
  ${temDesafio() ? '<section class="card pilha" style="background:#FFE7A6"><h2>Desafio da semana</h2><p>Explicar um tema e resolver um caso novo, sem pista nenhuma.</p><button class="btn claro men" data-a="desafiar">Topo o desafio</button></section>' : ''}
  ${E().feitas[5] && dia() <= LEMBRAR_ATE ? `<section class="card lembra casa"><h2>As 4 perguntinhas</h2><ol>${QUATRO.map(([q, d]) => `<li>${q}<span class="s">${d}</span></li>`).join('')}</ol></section>` : ''}
  <p class="rot">Fases</p><div class="tres">${[ini, ini + 1, ini + 2].map(cartao).join('')}</div><p class="s" style="text-align:center">Sem pressa. Se pular um dia, eu espero você.</p>`, { jogar: k => iniciar(+k), revisar, desafiar, espiar, testar }, novo !== false);
}

// ---------- trilha ----------
// Onde está cada ideia. "Aprendida" só depois de explicar sozinha em 3 dias diferentes.
function estado(c) {
  const x = E().rev[c]; if (!x) return 'Ainda não vista';
  const t = aprendida(c) ? 'Aprendida' : x.nivel === 3 ? (x.dias.length ? `Expliquei sozinha em ${x.dias.length} de ${DIAS} dias` : 'Pronta para explicar sozinha') : x.nivel === 2 ? 'Completo com pista' : 'Reconheço';
  return t + (x.frio ? ' · deu friozinho' : '');
}
function trilha() {
  const n = proxima(), blocos = Object.keys(PARTES).map(Number), tem = n <= ULTIMA;
  const linha = k => { const a = AULAS[k], f = E().feitas[k], ja = k === n, q = a.conc.filter(aprendida).length; return `<button class="no ${f ? 'ok' : ja ? 'ja' : 'presa'}" data-a="espiar:${k}"><i>${k}</i><span><b>${a.nome}</b><span class="s">${f ? q === a.conc.length ? 'Aprendida' : a.conc.length === 1 ? E().rev[a.conc[0]]?.frio ? 'Deu friozinho' : estado(a.conc[0]).replace('Expliquei sozinha', 'Sozinha') : `${q} de ${a.conc.length} ideias aprendidas` : ja ? 'É esta aqui' : 'Ainda dormindo'}</span></span></button>`; };
  tela(`<section class="folhas"><div class="frente capa"><div><p class="rot">Você está na</p><h1 class="dest">${tem ? `Aula ${n}` : ULTIMA}<small> ${tem ? `de ${ULTIMA}` : 'aulas feitas'}</small></h1>${tem ? `<h2>${esc(AULAS[n].nome)}</h2>` : ''}</div>${faisca('88px', .4)}${tem ? bot('jogar:' + n, E().passo?.fase === n ? 'Continuar' : 'Vamos brincar', 'btn') : ''}</div></section><p class="s">Um passinho de cada vez. A próxima só abre quando você termina esta.</p>${blocos.map((b, i) => `<section class="card trilhafim"><h2>${PARTES[b]}</h2>${Object.keys(AULAS).map(Number).filter(k => k >= b && k < (blocos[i + 1] || 1e9)).map(linha).join('')}</section>`).join('')}
  <section class="card pilha"><h2>Lá na frente</h2>${DEPOIS.map(([m, t]) => `<p><b>${m}</b><br><span class="s">${t}</span></p>`).join('')}</section>`, { espiar, jogar: k => iniciar(+k) });
}
function espiar(k) {
  k = +k; const a = AULAS[k], f = E().feitas[k], ja = k === proxima();
  abrir(`<h2>${a.nome}</h2>${f ? a.conc.map(c => `<div class="card">${esc(CONCEITOS[c].ideia)}<br><span class="s">${estado(c)}</span></div>`).join('') : `<p>${ja ? 'Uns 5 minutinhos, sem pressa.' : `Ela acorda quando você terminar a fase ${k - 1}.`}</p>`}${f || ja ? `<button class="btn" data-a="vai">${f ? 'Brincar de novo' : 'Vamos brincar'}</button>` : ''}`, { vai: () => { fechar(); iniciar(k); } });
}

// ---------- potinho ----------
function cartaoQuadro() {
  const q = quadro(existe), a = semanaPassada(), t = Math.max(1, q.s + q.a + q.n);
  const linha = (k, nome, cor) => { const d = a ? q[k] - a[k] : 0; return `<div class="nivel"><b>${nome}</b><span>${q[k]}</span><div><i style="width:${Math.round(q[k] / t * 100)}%;background:${cor}"></i></div>${a ? `<small> ${d > 0 ? d + ' a mais que na semana passada' : d < 0 ? -d + ' a menos que na semana passada' : 'Igual à semana passada'}</small>` : ''}</div>`; };
  return `<section class="card pilha"><h2>Como você está</h2>${linha('s', 'Explico sozinha', '#8FCB86')}${linha('a', 'Explico com ajuda', '#FFCD5C')}${linha('n', 'Ainda não', '#F49A84')}${a ? '' : '<p class="s">Na semana que vem, eu mostro o que mudou.</p>'}</section>`;
}
// Calendário do mês. Só lê o que já está guardado: os dias feitos, as aulas de cada dia e as respostas.
let mes = '', escolhido = '';
function calendario() {
  const h = dia(); mes ||= h.slice(0, 7);
  const [a, m] = mes.split('-').map(Number), primeiro = (new Date(a, m - 1, 1).getDay() + 6) % 7, total = new Date(a, m, 0).getDate(), inicio = (Object.keys(E().dias).sort()[0] || h).slice(0, 7);
  const cel = [...Array(primeiro)].map(() => '<span></span>'); let feitos = 0;
  for (let n = 1; n <= total; n++) {
    const d = `${mes}-${String(n).padStart(2, '0')}`, f = E().dias[d]; if (f) feitos++;
    const c = `<i class="${f ? 'feito' : ''} ${d === h ? 'hj' : ''}">${n}</i>`;
    cel.push(f ? `<button data-a="verdia:${d}" aria-pressed="${escolhido === d}" aria-label="${porExtenso(d)}, feito">${c}</button>` : `<span aria-label="${porExtenso(d)}${d === h ? ', hoje' : ''}">${c}</span>`);
  }
  const aulas = Object.keys(E().feitas).filter(k => AULAS[k] && E().feitas[k].em === escolhido), q = E().ritmo[escolhido]?.q || 0;
  const nome = new Date(a, m - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }).replace(' de ', ' ');
  const seta = (dir, rot, pode, d) => `<button class="x" data-a="mes:${dir}" aria-label="${rot}" ${pode ? '' : 'disabled'}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
  return `<div class="mes">${seta(-1, 'Mês anterior', mes > inicio, 'M15 5l-7 7 7 7')}<h2>${nome[0].toUpperCase() + nome.slice(1)}</h2>${seta(1, 'Próximo mês', mes < h.slice(0, 7), 'M9 5l7 7-7 7')}</div>
  <div class="grade7 s" aria-hidden="true">${LETRAS.map(l => `<span>${l}</span>`).join('')}</div><div class="grade7 cal">${cel.join('')}</div>
  <p class="s" role="status">${escolhido.startsWith(mes) && E().dias[escolhido] ? `<b>${porExtenso(escolhido)}</b><br>${[...aulas.map(k => `Aula ${k}: ${AULAS[k].nome}`), q ? plural(q, 'pergunta respondida', 'perguntas respondidas') : ''].filter(Boolean).join('<br>') || 'Você estudou neste dia.'}` : `${plural(feitos, 'dia feito', 'dias feitos')} neste mês. ${feitos ? 'Toque em um dia aceso para ver o que você fez.' : ''}`}</p>`;
}
function cartaoTrilha() {
  const blocos = Object.keys(PARTES).map(Number), barra = (nome, f, t, cor) => `<div class="nivel"><b>${nome}</b><span>${f} de ${t}</span><div><i style="width:${Math.round(f / t * 100)}%;background:${cor}"></i></div></div>`, n = feitas();
  return `<section class="card pilha"><h2>Progresso na trilha</h2>${barra('Aulas feitas', n, ULTIMA, '#FFCD5C')}<p class="s">${Math.round(n / ULTIMA * 100)}% da trilha${n < ULTIMA ? `. ${plural(ULTIMA - n, 'aula falta', 'aulas faltam')}.` : ' completa!'}</p>${blocos.map((b, i) => { const ks = Object.keys(AULAS).map(Number).filter(k => k >= b && k < (blocos[i + 1] || 1e9)); return barra(PARTES[b], ks.filter(k => E().feitas[k]).length, ks.length, ['#8FCB86', '#FBB3C4', '#9CC7EE', '#F49A84'][i % 4]); }).join('')}</section>`;
}
function potinho(novo) {
  const n = feitas(), ids = Object.keys(E().rev).filter(existe), d = Object.keys(E().dias).length, ap = ids.filter(aprendida).length, pr = Object.entries(E().prompts).filter(([k]) => AULAS[k]), s = sequencia(), rec = recorde();
  tela(`<section class="folhas"><div class="frente info solta"><p class="rot">Seu progresso</p><h1 class="dest">${s}<small> ${s === 1 ? 'dia seguido' : 'dias seguidos'}</small></h1><p>${!d ? 'Termine uma aula ou uma revisão para acender o primeiro dia.' : !s ? 'Hoje é um bom dia para começar de novo.' : E().dias[dia()] ? 'O dia de hoje já está aceso!' : 'Falta acender o dia de hoje.'}</p>${d ? `<p class="s">Maior sequência: ${plural(rec, 'dia', 'dias')}. No total: ${plural(d, 'dia', 'dias')} de estudo.</p>` : ''}${calendario()}</div></section>
  ${cartaoTrilha()}
  ${ids.length ? cartaoQuadro() : ''}
  <section class="card pilha"><h2>Seu potinho</h2>${pote(n)}<p style="text-align:center">${n ? `${plural(n, 'luzinha acesa', 'luzinhas acesas')}` : 'Cada coisinha que você aprende vira uma luz aqui.'}</p></section>
  ${ids.length ? `<section class="card pilha"><h2>Suas ideias</h2><p class="s">${ap} de ${ids.length} aprendidas. Aprendida é quando você explica sozinha em ${DIAS} dias diferentes.</p>${ids.map(c => `<p>${esc(CONCEITOS[c].ideia)}<br><span class="s">${estado(c)}</span></p>`).join('')}</section>` : ''}
  ${pr.length ? `<section class="card pilha"><h2>Feitos por você</h2>${pr.map(([k, x]) => `<p class="resp"><b>${AULAS[k].nome}</b><br>${esc(x.txt)}</p>`).join('')}</section>` : ''}
  ${Object.keys(E().explica).length ? `<section class="card pilha"><h2>Do seu jeito</h2>${Object.entries(E().explica).filter(([k]) => AULAS[k]).map(([k, x]) => `<div class="pilha"><p class="resp"><b>${AULAS[k].nome}</b><br>${esc(x.txt)}</p>${bot('completar:' + k, 'Completar', 'btn claro men')}</div>`).join('')}</section>` : ''}
  <p class="s" style="text-align:center">As luzes nunca apagam, mesmo se você ficar uns dias sem vir.</p>`, { completar, verdia: k => { escolhido = escolhido === k ? '' : k; potinho(false); }, mes: x => { const [a, m] = mes.split('-').map(Number), q = new Date(a, m - 1 + +x, 1); mes = `${q.getFullYear()}-${String(q.getMonth() + 1).padStart(2, '0')}`; escolhido = ''; potinho(false); } }, novo !== false);
}
function completar(k) {
  if (!AULAS[k]) return;
  abrir(`<h2>${AULAS[k].nome}</h2><label class="campo">Com as suas palavras<textarea id="t2" rows="5">${esc(E().explica[k]?.txt)}</textarea></label><p id="e2" class="erro" role="alert"></p>${bot('grava', 'Salvar', 'btn')}`, { grava: () => {
    const x = $('#t2').value.trim(), g = grande(x); if (!x || g) { $('#e2').textContent = g || 'Escreva alguma coisa primeiro.'; return; }
    E().explica[k] = { txt: x, ts: Date.now() }; salvar(); fechar(); potinho();
  } }, 'Voltar');
  const t = $('#t2'); crescer(t); t.oninput = () => crescer(t);
}

// ---------- notícia ----------
let buscando = false, erroNot = '';
const dataBR = s => /^\d{4}-\d\d-\d\d$/.test(s) ? s.slice(8) + '/' + s.slice(5, 7) : '';
const link = (l, t) => /^https:\/\//.test(l) ? `<a class="link" href="${esc(l)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>` : '';
function noticia(novo) {
  const x = E().noticias[dia()], velhas = Object.keys(E().noticias).filter(k => k !== dia()).sort().reverse().slice(0, 7);
  // notícias guardadas por versões antigas também passam pela limpeza de palavras
  const corpo = y => { const x = Object.fromEntries(Object.entries(y).map(([k, v]) => [k, k === 'link' ? v : ia.limpar(v)])); return `<section class="folhas"><div class="frente"><div class="figura">${A.passaro}</div><div class="info"><p class="rot">Notícia do dia</p><h1 tabindex="-1">${esc(x.titulo)}</h1><p class="s">Fonte: ${esc(x.fonte)}, ${dataBR(x.data)}</p></div></div></section><section class="card"><h2>O que aconteceu</h2><p>${esc(x.aconteceu)}</p></section><section class="card"><h2>Como para uma criança</h2><p>${esc(x.crianca)}</p></section><section class="card"><h2>${x.ideia ? 'Uma ideia que você já viu' : 'O que isso tem com você'}</h2>${x.ideia ? `<p class="s">${esc(x.ideia)}</p>` : ''}<p>${esc(x.liga)}</p></section>${x.pergunta ? `<section class="card pilha"><h2>Agora é com você</h2><p>${esc(x.pergunta)}</p><details><summary>Já pensei, quero conferir</summary><p>${esc(x.resposta)}</p></details></section>` : ''}<p class="s" style="text-align:center">Resumo feito por IA a partir da manchete. Pode ter erro!</p>${link(x.link, `Ler a original em ${x.fonte} (${dataBR(x.data)})`)}`; };
  tela(`${x ? corpo(x) : `<h1>Notícia do dia</h1>${!ia.temChave() ? `${faisca('min(170px,44vw)')}<p class="bolha">Para eu ler as notícias e explicar para você, preciso da chave do Gemini.</p><button class="btn" data-a="ir:ajustes">Ver a minha chave</button>` : erroNot ? `${faisca('min(170px,44vw)')}<p class="bolha" role="alert">${esc(erroNot)}</p><button class="btn" data-a="denovo">Tentar de novo</button>` : `${faisca('min(190px,48vw)')}<p class="bolha" role="status">Estou lendo as notícias de hoje para você. Leva uns segundinhos.</p>`}`}
  ${velhas.length ? `<p class="rot">Dias anteriores</p><div class="pilha">${velhas.map(k => `<button class="op antiga" data-a="ver:${esc(k)}"><b>${esc(ia.limpar(E().noticias[k].titulo))}</b><span class="s">${dataBR(k)}</span></button>`).join('')}</div>` : ''}`,
  { denovo: () => { erroNot = ''; noticia(); }, ver: k => abrir(corpo(E().noticias[k])) }, novo !== false);
  if (!x && ia.temChave() && !erroNot) buscarNoticia();
}
// calada: prepara a notícia quando o app abre, sem mostrar erro. Assim ela já está pronta quando a dona toca em Notícia.
async function buscarNoticia(calada) {
  if (buscando || E().noticias[dia()]) return; buscando = true; const v = naVida();
  try {
    let j; try { const r = await fetch('noticias.json', { cache: 'no-cache' }); if (!r.ok) throw 0; j = await r.json(); } catch { throw new Error('Não achei as notícias agora. Veja a internet e tente de novo.'); }
    const lidas = new Set(Object.values(E().noticias).map(n => n.link)), itens = (j.itens || []).filter(i => !lidas.has(i.l)).slice(0, 14);
    if (!itens.length) throw new Error('Hoje não tem notícia nova. Amanhã eu olho de novo!');
    const sabe = Object.keys(E().rev).filter(c => CONCEITOS[c]).map(c => CONCEITOS[c].ideia);
    const x = await ia.explicarNoticia(itens, sabe), t = E().noticias; if (v !== naVida()) throw 0; t[dia()] = x;
    for (const k of Object.keys(t).sort().slice(0, -14)) delete t[k];
    salvar();
  } catch (e) { if (v === naVida() && (!calada || aba === 'noticia')) erroNot = e.message; }
  buscando = false; if (v !== naVida()) return aba === 'noticia' ? noticia(false) : undefined; if (aba === 'noticia' && !S && !folha.innerHTML) noticia(false);
}

// ---------- aula ----------
// Na fila: número = passo da aula | 'c1a' = ideia que volta | 'e:0' = ache o erro da IA | 'x:c1a' e 'y:0' = desafio da semana
const valido = (i, k) => typeof i === 'number' ? !!AULAS[k]?.passos[i] : i.startsWith('e:') ? !!ERROS[i.slice(2)] : existe(i);
const novaSessao = (fase, fila) => ({ m: 2, fase, fila, pos: 0, erros: {}, solo: {}, frios: {}, palpite: null, txt: '', certas: 0, feitasR: 0 });
function iniciar(k) {
  const p = E().passo;
  if (p && p.m === 2 && p.fase === k && p.pos < p.fila.length && p.fila.every(i => valido(i, k))) S = { ...novaSessao(k, p.fila), ...JSON.parse(JSON.stringify(p)) };
  else S = { ...novaSessao(k, [...devidas().filter(c => CONCEITOS[c].fase !== k).slice(0, 2), ...AULAS[k].passos.keys()]), denovo: !!E().feitas[k] };
  passo();
}
function revisar() {
  let f = devidas(); if (!f.length) return hoje();
  // de vez em quando, uma resposta de IA com um erro escondido
  const dias = Object.values(E().ritmo).filter(x => x.r).length, e = ERROS.map((x, i) => i).filter(i => E().rev[ERROS[i][0]]);
  if (dias % 3 === 1 && e.length) f = [...f.slice(0, 4), 'e:' + e[Math.floor(dias / 3) % e.length]];
  S = novaSessao(0, f); passo();
}
function desafiar() {
  const ids = Object.keys(E().rev).filter(c => existe(c) && CONCEITOS[c].tipo !== 'habilidade'), semanas = Object.keys(E().desafios).length, casos = CASOS.map((x, i) => i).filter(i => !CASOS[i][3] || E().feitas[CASOS[i][3]]);
  const c = ids.sort((a, b) => (E().rev[a].v - E().rev[b].v) || (a < b ? -1 : 1))[0]; if (!c) return;
  S = { ...novaSessao(0, ['x:' + c, 'y:' + casos[semanas % casos.length]]), desafio: semana() }; passo();
}
function guardar() { if (!S?.fase || !nuvem.conta()) return; const { m, fase, fila, pos, erros, solo, frios, palpite, txt, denovo, certas, feitasR } = S; E().passo = { m, fase, fila, pos, erros, solo, frios, palpite, txt, denovo, certas, feitasR }; E().tsPasso = Date.now(); salvar(); }
const PROPRIO = 'Deu um exemplo dela, de uma situação ou comparação';
// A pergunta de uma ideia que voltou, no nível em que ela está e sempre com outra pergunta ou outro caso.
function perguntaDe(c) {
  const x = CONCEITOS[c], r = E().rev[c] || { nivel: 1, v: 0 }, vez = l => l[r.v % l.length];
  let nivel = r.nivel; if (nivel === 1 && dificil()) nivel = 2;
  const base = { c, rev: true, nivel };
  if (nivel === 1) { const q = vez(x.p); return { ...base, t: 'escolha', ti: 'Você lembra?', perg: q[0], ops: q[1], sim: 'Lembrou!', pq: x.ideia }; }
  if (nivel === 2) {
    const q = vez(x.n2);
    if (Array.isArray(q)) return { ...base, t: 'lacuna', ti: 'Complete a frase', frase: q[0], resp: q[1], pq: x.ideia };
    if (q.ordem) return { ...base, t: 'ordem', ti: 'Ponha em ordem', fala: 'Toque nas etapas, na ordem certa.', itens: q.ordem, dep: q.dep };
    if (q.caso) return { ...base, t: 'caso', ti: 'Escolha e diga por quê', ...q };
    return { ...base, t: 'escreve', ti: 'Conserte com pista', perg: 'Complete este texto.', ini: q.fraco, pista: q.pista, criterios: q.pontos };
  }
  const q = vez(x.n3), perg = Array.isArray(q) ? q[0] : q, pontos = Array.isArray(q) ? q[1] : x.pontos;
  if (x.tipo === 'habilidade' && !x.texto) { const m = perg.match(/^Conserte: "(.+)"$/); return { ...base, t: 'escreve', ti: m ? 'Conserte sozinha' : 'Faça sozinha', perg: m ? 'Conserte este texto, sem pista.' : perg, ini: m ? m[1] : '', criterios: pontos }; }
  return { ...base, t: 'explica', ti: 'Explique sozinha', perg, pontos, proprio: x.tipo === 'conceito' && !Array.isArray(q), cuidado: x.cuidado, exemplo: x.ideia };
}
let p;
function passo() {
  if (S.pos >= S.fila.length) return terminar();
  const id = S.fila[S.pos];
  if (typeof id === 'number') {
    const a = AULAS[S.fase], o = a.passos[id], x = CONCEITOS[o.c];
    p = o.duro && dificil() ? { ...o, ...o.duro, exemplo: o.duro.exemplo } : o;
    if (p.t === 'explica') p = { ...p, fecha: !p.aux, sozinha: !p.aux && p.solo !== false, pontos: p.pontos || x.pontos, proprio: !p.pontos && !p.aux && x.tipo === 'conceito', cuidado: x.cuidado };
    if (p.t === 'escreve' && p.guarda) p = { ...p, sozinha: true };
  } else if (id.startsWith('e:')) { const [c, perg, frases, i, pq] = ERROS[id.slice(2)]; p = { t: 'erro', c, rev: true, desconfia: true, ti: 'Ache o erro da IA', perg, frases, i, pq }; }
  else if (id.startsWith('x:')) { const c = id.slice(2), x = CONCEITOS[c]; p = { t: 'explica', c, desafio: true, ti: 'Desafio: explique', perg: `Explique ${x.tema}, como para uma criança de 5 anos.`, pontos: x.pontos, proprio: x.tipo === 'conceito', cuidado: x.cuidado, exemplo: x.ideia }; }
  else if (id.startsWith('y:')) { const [perg, pontos, exemplo] = CASOS[id.slice(2)]; p = { t: 'explica', desafio: true, ti: 'Desafio: resolva', perg, pontos, exemplo }; }
  else p = perguntaDe(id);
  T = { ok: p.t === 'conta', fala: p.fala || '', certo: true };
  const mexer = l => { let o; do o = misturar(l.length); while (l.length > 2 && o.every((v, i) => v === i)); return o; };
  if (p.t === 'escolha' || p.t === 'palpite') { T.ordem = misturar(p.ops.length); T.fala = ''; }
  if (p.t === 'ordem') { T.ordem = mexer(p.itens); T.fez = []; }
  if (p.t === 'caso') { T.ordem = misturar(p.ops.length); T.ordem2 = misturar(p.porques.length); }
  if (p.t === 'toque') { T.sim = []; T.nao = []; }
  if (p.t === 'separar') T.i = 0;
  if (p.t === 'montar') T.sel = p.partes.map(() => -1);
  if (p.t === 'ia') T.txt = p.sug;
  if (p.t === 'lacuna' || p.t === 'explica') T.txt = '';
  if (p.t === 'escreve') T.txt = p.ini || '';
  if (p.t === 'oficina') { T.txt = (p.usa && S.txt) || p.ini || AULAS[S.fase]?.passos.find(x => x.guarda)?.exemplo || ''; T.notas = p.criterios.map(() => null); T.vezes = 0; }
  if (p.t === 'explica') { T.pontos = [...p.pontos, ...(p.proprio ? [PROPRIO] : [])]; T.fala = p.perg + (p.proprio ? ' Dê também um exemplo seu.' : ''); }
  if (p.t === 'escreve') { T.pontos = p.criterios; T.fala = p.perg; }
  T.ajuda = pedePrompt() && dia() <= LEMBRAR_ATE && !provaSozinha();
  desenhar(true);
}
// Anota o resultado uma vez só por passo, sempre na primeira tentativa.
function anotar(certo) {
  if (T.reg) return; T.reg = true; T.certo = certo;
  contar('q'); if (!certo) contar('e');
  if (p.rev) { contar('r'); S.feitasR++; if (certo) S.certas++; }
  if (p.desafio && certo) S.certas++;
  if (p.desconfia) { if (!certo && E().rev[p.c]) errou(p.c, E().rev[p.c].nivel); }
  else if (p.rev) certo ? acertou(p.c, T.ajuda ? Math.min(p.nivel, 2) : p.nivel) : errou(p.c, p.nivel);
  else if (p.desafio && p.c) certo ? acertou(p.c, 3) : errou(p.c, 3);
  else if (p.c) { if (p.sozinha && !T.ajuda) S.solo[p.c] = certo; else if (!certo) S.erros[p.c] = 1; }
  salvar();
}
const bolha = (w = 104) => `<div class="falas">${faisca(w, T.ok && T.certo ? 1 : .3)}<p class="bolha ${T.ok && T.certo ? 'boa' : ''}" role="status">${rico(T.fala)}</p></div>`;
const bot = (a, txt, cls, extra = '') => `<button class="${cls}" data-a="${a}" ${extra}>${txt}</button>`;
const quadros = () => (p.quadros || []).map(([n, x]) => `<div class="card"><p class="s">${n}</p><p>${esc(x)}</p></div>`).join('');
const opcoes = (acao, lista, ordem, sel, fim) => `<div class="ops">${ordem.map(i => bot(`${acao}:${i}`, esc(lista[i]), `op ${fim && i === 0 ? 'ok' : fim && i === sel ? 'nao' : !fim && i === sel ? 'esc' : ''}`, fim ? 'disabled' : '')).join('')}</div>`;
// O comentário vem sempre depois da explicação dela, e só com o que está no gabarito.
function comentario() {
  if (T.manual) return `<section class="card pilha"><b>${p.t === 'escreve' ? 'Confira o seu texto' : 'Confira a sua explicação'}</b><p class="s">${esc(T.aviso)} Marque só o que você disse mesmo.</p>${T.pontos.map((x, i) => bot('disse:' + i, esc(x === PROPRIO ? 'Dei um exemplo meu' : x), 'op', `aria-pressed="${T.disse.includes(i)}"`)).join('')}${bot('conferi', 'Conferi', 'btn men')}</section>`;
  if (!T.res) return '';
  const { certo, faltou, errado } = T.res, nome = x => esc(x === PROPRIO ? 'Um exemplo seu' : x), lista = l => `<ul class="lista">${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
  return `<section class="card pilha coment">${certo.length ? `<div><b class="bom">Está certo</b>${lista(certo.map(nome))}</div>` : ''}${faltou.length ? `<div><b>Faltou</b>${lista(faltou.map(nome))}</div>` : ''}${errado.length ? `<div><b class="erro">Está errado</b>${lista(errado.map(x => `"${esc(x.trecho)}"<br><span class="s">${esc(x.porque)}</span>`))}</div>` : ''}${p.exemplo ? `<div><b>Um jeito de ${p.t === 'escreve' ? 'escrever' : 'contar'}</b><p class="resp">${esc(p.exemplo)}</p></div>` : ''}</section>`;
}
// As 4 perguntinhas de um prompt bem feito. Até LEMBRAR_ATE ficam sempre à vista onde se escreve prompt e na tela Hoje; depois, atrás de um botão.
// Na revisão "sozinha", ver o lembrete vale como ajuda: a resposta conta, mas não como dia de explicar sozinha.
const LEMBRAR_ATE = '2027-01-31', QUATRO = [['O quê?', 'O que eu quero que a IA faça'], ['Para quem?', 'Quem vai ler ou usar'], ['Como?', 'O jeito e o tamanho'], ['Detalhe?', 'O que só eu sei e ajuda']];
const DE_PROMPT = ['c5a', 'c9a', 'c11a', 'c12a', 'c14a', 'c21a'];
const pedePrompt = () => p.t === 'escreve' ? DE_PROMPT.includes(p.c) : p.t === 'oficina' ? !p.agente : p.t === 'ia' && S.fase >= 5;
const provaSozinha = () => p.rev && p.nivel === 3;
const lembrete = () => !pedePrompt() ? '' : T.ajuda ? `<section class="card lembra" aria-label="As 4 perguntinhas"><h2>As 4 perguntinhas</h2><ol>${QUATRO.map(([q]) => `<li>${q}</li>`).join('')}</ol></section>` : T.reg ? '' : bot('lembrar', 'Ver as 4 perguntinhas', 'btn claro men');
const CAMPO = (rot, dica) => `<label class="campo">${rot}<textarea id="txt" rows="4" placeholder="${dica}" ${T.res || T.manual ? 'readonly' : ''}>${esc(T.txt)}</textarea></label>`;
const CORPO = {
  conta: () => `${p.arte === 'faisca' ? faisca('min(180px,46vw)', .6) : A[p.arte]}${p.txt.map(x => `<p class="bolha">${rico(x)}</p>`).join('')}${p.confere && S.palpite ? `<section class="card"><p class="s">Seu palpite foi</p><p>${esc(S.palpite.txt)}</p><p class="${S.palpite.ok ? 'bom' : ''}">${S.palpite.ok ? 'Acertou em cheio!' : `Agora você já sabe: ${esc(S.palpite.certa)}.`}</p></section>` : ''}`,
  palpite: () => `${faisca('min(130px,34vw)', .3)}<p class="bolha">${esc(p.perg)}</p>${opcoes('palpita', p.ops, T.ordem, T.sel, false)}<p class="s" style="text-align:center" role="status">${T.ok ? 'Guardei! Já já você descobre.' : 'É só um palpite. Errar aqui não tira ponto.'}</p>`,
  toque: () => quadros() + bolha() + (BICHO[p.itens[0][0]] ? `<div class="grade">${p.itens.map((x, i) => bot('toca:' + i, BICHO[x[0]], `bicho ${T.sim.includes(i) ? 'ok' : T.nao.includes(i) ? 'nao' : ''}`, `aria-label="${x[2]}"`)).join('')}</div>` : `<div class="nos">${p.itens.map((x, i) => bot('toca:' + i, esc(x[0]), `ficha ${T.sim.includes(i) ? 'ok' : T.nao.includes(i) ? 'nao' : ''}`)).join('')}</div>`),
  escolha: () => `${p.arte ? A[p.arte] : ''}${p.perg ? `<p class="bolha">${esc(p.perg)}</p>` : ''}${opcoes('marca', p.ops, T.ordem, T.sel, T.ok)}${T.fala ? bolha(84) : ''}`,
  caso: () => `<p class="bolha" style="text-align:left">${esc(p.caso)}</p>${opcoes('opta', p.ops, T.ordem, T.sel, T.ok || T.sel === 0)}${T.sel === 0 ? `<p class="rot">Por quê?</p>${opcoes('razao', p.porques, T.ordem2, T.sel2, T.ok)}` : ''}${T.fala ? bolha(84) : ''}`,
  lacuna: () => `${faisca('min(120px,32vw)', T.ok && T.certo ? 1 : .3)}<div class="card" style="font-size:var(--t2);text-align:center">${esc(p.frase).replace('___', T.ok ? `<b>${esc(p.resp[0])}</b>` : '_____')}</div>${T.ok ? '' : `<label class="campo">A palavra que falta<input id="lac" autocomplete="off" autocapitalize="off" value="${esc(T.txt)}"></label>${dificil() ? '' : `<p class="s">Pista: começa com "${esc(p.resp[0][0].toUpperCase())}".</p>`}${bot('preenche', 'Conferir', 'btn claro men')}`}${T.fala ? `<p class="bolha ${T.ok && T.certo ? 'boa' : ''}" role="status">${esc(T.fala)}</p>` : ''}`,
  separar: () => `${quadros()}${bolha()}${T.i < p.itens.length ? `<div class="card" style="text-align:center;font-size:var(--t2);padding:24px 16px">${esc(p.itens[T.i][0])}</div><div class="cestos">${p.cestos.map((c, i) => bot('cesto:' + i, c, 'btn claro')).join('')}</div><p class="s" style="text-align:center">${T.i + 1} de ${p.itens.length}</p>` : `<div class="cestos">${p.cestos.map((c, i) => `<section class="card pilha" style="align-content:start"><b>${c}</b>${p.itens.filter(x => x[1] === i).map(x => `<span class="s">${esc(x[0])}</span>`).join('')}</section>`).join('')}</div>`}`,
  palavra: () => `${bolha()}<div class="card" style="font-size:var(--t2);text-align:center">${esc(p.frase).replace('___', T.ok ? `<b>${esc(p.ops[T.sel][0])}</b>` : '_____')}</div><div class="ops">${p.ops.map((o, i) => `<button class="op pal" data-a="chuta:${i}" ${T.ok ? 'disabled' : ''}><i style="width:${T.ok ? o[1] : 0}%"></i><span>${o[0]}</span><span>${T.ok ? o[1] : ''}</span></button>`).join('')}</div>${T.ok ? '<p class="s" style="text-align:center">Notas de 0 a 100, de faz de conta.</p>' : ''}`,
  ordem: () => `${bolha()}<div class="card nos" style="min-height:80px;align-items:center">${T.fez.map(i => `<span class="ficha ok">${esc(p.itens[i])}</span>`).join('') || '<span class="s">Vai aparecendo aqui</span>'}</div><div class="nos">${T.ordem.filter(i => !T.fez.includes(i)).map(i => bot('poe:' + i, esc(p.itens[i]), 'ficha')).join('')}</div>`,
  montar: () => `${bolha(90)}<div class="card">${T.sel.every(i => i < 0) ? '<span class="s">Seu pedido aparece aqui</span>' : esc(p.partes.map((x, i) => T.sel[i] < 0 ? '' : x[1][T.sel[i]] + (i === 1 ? ',' : i === 2 ? '.' : '')).filter(Boolean).join(' '))}</div>${p.partes.map((x, i) => `<div class="pecinha"><b>${x[0]}</b><div class="nos" style="justify-content:flex-start">${x[1].map((o, j) => bot(`peca:${i}-${j}`, esc(o), 'ficha', `aria-pressed="${T.sel[i] === j}"`)).join('')}</div></div>`).join('')}`,
  erro: () => `<p class="bolha">Uma destas frases está errada. Qual é?</p><div class="card pilha"><p class="s">Perguntaram para a IA</p><p>${esc(p.perg)}</p></div><div class="ops">${p.frases.map((f, i) => bot('acha:' + i, esc(f), `op ${T.ok ? i === p.i ? 'ok' : i === T.sel ? 'nao' : '' : ''}`, T.ok ? 'disabled' : '')).join('')}</div>${T.fala ? bolha(84) : ''}`,
  ia: () => `${bolha(90)}${lembrete()}<label class="campo">Seu pedido<textarea id="txt" rows="4">${esc(T.txt)}</textarea></label>${bot('manda', T.indo ? 'Pensando...' : T.resp ? 'Mandar de novo' : 'Mandar', 'btn claro men', T.indo ? 'disabled' : '')}${T.resp ? `<section class="card" role="status"><p class="s">${T.pronta ? 'Resposta de exemplo (sem a chave do Gemini)' : 'O Gemini respondeu'}</p><p class="resp">${esc(T.resp)}</p></section>` : ''}${T.erro ? `<p class="erro" role="alert">${esc(T.erro)}</p>` : ''}`,
  explica: () => `${bolha(90)}${CAMPO('Com as suas palavras', 'Toque no microfone do teclado para falar')}${T.erro ? `<p class="erro" role="alert">${esc(T.erro)}</p>` : ''}${T.res || T.manual ? '' : bot('confere', T.indo ? 'Lendo...' : 'Pronto, contei!', 'btn claro men', T.indo ? 'disabled' : '')}${comentario()}`,
  escreve: () => `${bolha(90)}${p.pista && !(dificil() && !p.rev) ? `<p class="card s">Pista: ${esc(p.pista)}</p>` : ''}${lembrete()}${CAMPO('Seu texto', 'Escreva ou fale pelo microfone do teclado')}${T.erro ? `<p class="erro" role="alert">${esc(T.erro)}</p>` : ''}${T.res || T.manual ? '' : bot('confere', T.indo ? 'Lendo...' : 'Conferir', 'btn claro men', T.indo ? 'disabled' : '')}${comentario()}`,
  oficina: () => `${T.fala ? bolha(84) : `<p class="bolha">${esc(p.perg)}</p>`}${lembrete()}<label class="campo">${p.agente ? 'Seu agente' : 'Seu prompt'}<textarea id="txt" rows="4">${esc(T.txt)}</textarea></label>${bot('roda', T.indo ? 'Rodando...' : T.vezes ? 'Rodar de novo' : 'Rodar', 'btn claro men', T.indo ? 'disabled' : '')}${T.erro ? `<p class="erro" role="alert">${esc(T.erro)}</p>` : ''}${T.resp ? `<section class="card" role="status"><p class="s">${T.pronta ? 'Resultado de exemplo (sem a chave do Gemini)' : 'Resultado'}</p><p class="resp">${esc(T.resp)}</p></section><section class="card pilha"><b>Dê a sua nota</b>${p.criterios.map((c, i) => `<div class="nota"><span>${esc(c)}</span>${bot(`nota:${i}-1`, 'Sim', 'ficha', `aria-pressed="${T.notas[i] === 1}" aria-label="Sim: ${esc(c)}"`)}${bot(`nota:${i}-0`, 'Não', 'ficha', `aria-pressed="${T.notas[i] === 0}" aria-label="Não: ${esc(c)}"`)}</div>`).join('')}${T.notas.every(x => x !== null) ? `<p class="veredito" role="status">${esc(T.fala)}</p>` : ''}</section>` : ''}`,
};
// O campo cresce junto com o texto, para dar para ler tudo o que foi escrito.
function crescer(t) { if (t.visto === t.value && t.larg === t.clientWidth) return; t.visto = t.value; t.larg = t.clientWidth; const r = t.closest('.rola, .fl'), y = r?.scrollTop; t.style.height = 'auto'; t.style.height = t.scrollHeight + 6 + 'px'; if (r) r.scrollTop = y; }
// Não há limite de letras. Só um texto do tamanho de um livro é recusado, porque a nuvem não aceitaria; e aí o app avisa, sem cortar nada.
const LIVRO = 30000, grande = t => t.length > LIVRO ? 'Este texto está do tamanho de um livro! Divida em partes para eu conseguir guardar.' : '';
function desenhar(novo = false) {
  const pct = 4 + 92 * S.pos / Math.max(1, S.fila.length - 1), frio = T.ok && p.c && p.t !== 'conta' && T.reg;
  pintar(`<div class="tela"><main class="rola"><div class="barra"><button class="x" data-a="sair" aria-label="Sair da aula">${X}</button><div class="trilho" role="img" aria-label="Passo ${S.pos + 1} de ${S.fila.length}"><i style="width:${pct}%"></i><em style="left:${pct}%"><svg width="20" height="20" viewBox="-22 -22 44 44">${flor(0, 0, .95, '#FBB3C4').replaceAll('stroke-width="5"', 'stroke-width="0"')}</svg></em></div></div><h1 style="text-align:center">${p.ti}</h1>${CORPO[p.t]()}</main><div class="pe">${frio ? bot('frio', T.frio ? 'Friozinho anotado' : 'Deu friozinho', 'btn claro men frio', `aria-pressed="${!!T.frio}"`) : ''}${bot('segue', p.b || 'Continuar', 'btn', T.ok ? '' : 'disabled')}</div></div>`, ACOES, novo);
  const t = $('#txt'); if (t) { crescer(t); t.oninput = () => { T.txt = t.value; crescer(t); }; }
  const l = $('#lac'); if (l) { l.oninput = () => { T.txt = l.value; }; l.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ACOES.preenche(); } }; }
}
const mostrar = s => app.querySelector(s)?.scrollIntoView({ block: 'nearest' });
// Fecha o passo. Errou? A resposta certa aparece na hora, com o porquê em uma frase.
const fim = (certo, fala, s = '.falas') => { anotar(certo); T.ok = true; T.fala = fala; desenhar(); mostrar(s); };
const semFesta = s => (s || '').replace(/^[^.!?]+!\s*/, '');
const igual = (a, b) => { const l = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim().replace(/s$/, ''); return l(a) === l(b); };
function julgar(res) {
  T.res = res; T.indo = false; T.manual = false; const bom = !res.faltou.length && !res.errado.length, quer = p.t === 'escreve' ? 'escreveu' : 'contou';
  fim(bom, bom ? `Você ${quer} tudo o que não podia faltar!` : res.errado.length ? 'Tem uma parte para arrumar. Olhe aqui embaixo.' : res.certo.length ? 'Uma parte está certa, e faltou um pedaço. Olhe aqui embaixo.' : 'Ainda não chegou lá, e tudo bem. Olhe o que não podia faltar.', '.coment');
}
const ACOES = {
  sair: () => { guardar(); ir(aba === 'trilha' ? 'trilha' : 'hoje'); },
  segue: () => { if (T.frio) { if (E().rev[p.c]) friozinho(p.c); if (S.fase && !p.rev) S.frios[p.c] = 1; salvar(); } S.pos++; guardar(); passo(); },
  lembrar: () => { T.ajuda = true; desenhar(); mostrar('.lembra'); },
  frio: () => { T.frio = !T.frio; desenhar(); },
  palpita: i => { if (T.ok) return; T.sel = +i; T.ok = true; S.palpite = { txt: p.ops[i], ok: +i === 0, certa: p.ops[0] }; desenhar(); },
  toca: i => { i = +i; if (T.ok || T.sim.includes(i) || T.nao.includes(i)) return; if (p.itens[i][1]) { T.sim.push(i); const f = p.sim[T.sim.length - 1]; if (T.sim.length === p.itens.filter(x => x[1]).length) return fim(!T.nao.length, f); T.fala = f; } else { T.nao.push(i); T.fala = p.nao; } desenhar(); },
  marca: i => { if (T.ok) return; T.sel = +i; fim(T.sel === 0, T.sel === 0 ? p.sim : `A certa é "${p.ops[0]}". ${p.pq || semFesta(p.sim) || CONCEITOS[p.c]?.ideia || ''}`); },
  opta: i => { if (T.ok || T.sel === 0) return; T.sel = +i; if (T.sel) return fim(false, `A certa é "${p.ops[0]}". ${p.porques[0]}.`); desenhar(); mostrar('.ops:last-of-type'); },
  razao: i => { if (T.ok) return; T.sel2 = +i; fim(T.sel2 === 0, T.sel2 === 0 ? `Isso! ${p.pq || CONCEITOS[p.c].ideia}` : `A escolha está certa, mas o motivo é outro: ${p.porques[0]}.`); },
  preenche: () => { if (T.ok) return; if (!T.txt.trim()) { T.fala = 'Escreva uma palavra. Pode ser um palpite!'; return desenhar(); } const b = p.resp.some(x => igual(x, T.txt)); fim(b, b ? 'Isso mesmo!' : `Você escreveu "${T.txt.trim().slice(0, 40)}". A palavra é "${p.resp[0]}". ${p.pq}`, '.bolha'); },
  acha: i => { if (T.ok) return; T.sel = +i; fim(T.sel === p.i, `${T.sel === p.i ? 'Achou!' : 'Essa frase está certa. A errada é a outra, em amarelo.'} ${p.pq}`); },
  cesto: i => { const x = p.itens[T.i], bom = +i === x[1]; if (!bom) T.falhou = true; T.fala = (bom ? '' : `É "${p.cestos[x[1]]}". `) + x[2]; T.i++; if (T.i === p.itens.length) return fim(!T.falhou, T.fala); desenhar(); },
  chuta: i => { T.sel = +i; T.ok = true; T.fala = p.dep; desenhar(); mostrar('.falas'); },
  poe: i => { i = +i; if (T.ok) return; if (p.itens[i] !== p.itens[T.fez.length]) { T.fez = [...p.itens.keys()]; return fim(false, `A ordem certa é esta. ${semFesta(p.dep) || p.dep}`); } T.fez.push(T.fez.length); if (p.itens[i] !== p.itens[T.fez.length - 1]) return; if (T.fez.length === p.itens.length) return fim(true, p.dep); T.fala = 'Isso! E agora?'; desenhar(); },
  peca: v => { const [i, j] = v.split('-').map(Number); T.sel[i] = j; if (T.sel.every(x => x >= 0)) { T.ok = true; T.fala = 'Olha que pedido completo! Pode trocar as pecinhas se quiser.'; } desenhar(); },
  manda: async () => {
    const t = T, txt = t.txt.trim(); if (!txt || grande(txt)) { t.erro = grande(txt) || 'Escreva um pedido primeiro.'; return desenhar(); }
    t.erro = ''; $('#txt')?.blur();
    if (!ia.temChave()) { t.resp = p.pronta; t.pronta = true; t.ok = true; t.fala = p.dep; desenhar(); return mostrar('.resp'); }
    t.indo = true; desenhar();
    try { t.resp = await ia.conversar(txt); t.pronta = false; } catch (e) { t.erro = e.message; }
    if (T !== t) return; t.indo = false; t.ok = true; if (t.resp && !t.erro) t.fala = p.dep; desenhar(); mostrar('.resp');
  },
  confere: async () => {
    const t = T, txt = t.txt.trim(), igualIni = p.t === 'escreve' && p.ini && txt === p.ini.trim();
    t.erro = grande(txt) || (igualIni ? 'Mude o texto antes de conferir. O que está faltando nele?' : txt.length < 8 ? 'Conta um pouquinho mais. Pode ser do seu jeito!' : ''); if (t.erro) return desenhar();
    $('#txt')?.blur(); if (p.fecha) E().explica[S.fase] = { txt, ts: Date.now() }; if (p.guarda) S.txt = txt; guardar(); salvar();
    const sozinha = aviso => { t.indo = false; t.manual = true; t.disse = []; t.aviso = aviso; desenhar(); mostrar('.card'); };
    if (!ia.temChave()) return sozinha('Sem a chave do Gemini, quem confere é você.');
    t.indo = true; desenhar();
    try { const r = await ia.avaliar({ perg: t.fala, pontos: t.pontos, cuidado: p.cuidado, texto: txt, pedido: p.t === 'escreve' }); if (T === t) julgar(r); }
    catch (e) { if (T === t) sozinha(e.message + ' Desta vez, quem confere é você.'); }
  },
  disse: i => { i = +i; T.disse = T.disse.includes(i) ? T.disse.filter(x => x !== i) : [...T.disse, i]; desenhar(); },
  conferi: () => julgar({ certo: T.pontos.filter((_, i) => T.disse.includes(i)), faltou: T.pontos.filter((_, i) => !T.disse.includes(i)), errado: [] }),
  roda: async () => {
    const t = T, txt = t.txt.trim(); if (txt.length < 5 || grande(txt)) { t.erro = grande(txt) || 'Escreva um texto primeiro.'; return desenhar(); }
    t.erro = ''; $('#txt')?.blur();
    if (ia.temChave()) { t.indo = true; desenhar(); try { t.resp = await (p.agente ? ia.fingirAgente(txt) : ia.conversar(txt)); t.pronta = false; } catch (e) { t.erro = e.message; } if (T !== t) return; t.indo = false; }
    else { t.resp = p.pronta; t.pronta = true; }
    if (t.erro) { t.ok = true; return desenhar(); }
    t.vezes++; t.notas = p.criterios.map(() => null); t.ok = false; S.txt = txt; if (p.salva) E().prompts[S.fase] = { txt, ts: Date.now() }; guardar(); salvar();
    t.fala = 'Leia com calma e dê a sua nota.'; desenhar(); mostrar('.resp');
  },
  nota: v => {
    const [i, n] = v.split('-').map(Number); T.notas[i] = n;
    if (T.notas.every(x => x !== null)) { const bom = T.notas.every(x => x === 1); T.ok = bom || !p.duas || T.vezes > 1; T.certo = bom; T.fala = bom ? 'Passou em todos os critérios!' : T.ok ? 'Boa avaliação! Se quiser, mude uma coisa e rode de novo.' : 'Agora mude uma coisa só no texto e rode de novo.'; }
    desenhar(); mostrar('.veredito');
  },
};

// ---------- fim ----------
function terminar() {
  const k = S.fase, st = E(), s = S, primeira = k && !st.feitas[k];
  st.dias[dia()] = (st.dias[dia()] || 0) + 1;
  let recado = '';
  if (k) {
    const f = st.feitas[k]; st.feitas[k] = { em: f?.em || dia(), vezes: (f?.vezes || 0) + 1 }; st.passo = null; st.tsPasso = Date.now();
    for (const c of AULAS[k].conc) {
      plantar(c, s.erros[c] ? 1 : 2);
      if (s.solo[c] === true) acertou(c, 3); else if (s.solo[c] === false && st.rev[c].nivel === 3) errou(c, 3);
      if (s.frios[c]) friozinho(c);
    }
    const c = AULAS[k].conc.find(c => c in s.solo);
    recado = c && s.solo[c] ? aprendida(c) ? 'Você já explicou essa ideia sozinha em 3 dias. Ela está aprendida!' : `Você explicou sozinha! Dia ${st.rev[c].dias.length} de ${DIAS}. Em outro dia, ela volta com outra pergunta.` : 'Amanhã a ideia volta de outro jeito, com uma pista.';
  }
  if (s.desafio) st.desafios[s.desafio] = { certas: s.certas, ts: Date.now() };
  fotografar(existe); S = T = null; mes = escolhido = ''; salvar(); const n = proxima(), seg = sequencia();
  const cor = ['#FFCD5C', '#FBB3C4', '#8FCB86', '#9CC7EE', '#F49A84'], total = s.feitasR;
  pintar(`<div class="tela">${[...Array(20)].map((_, i) => `<i class="conf" style="left:${(i * 37) % 100}%;background:${cor[i % 5]};animation-delay:${(i % 8) * .14}s"></i>`).join('')}<main class="rola"><h1 style="text-align:center">${s.desafio ? 'Desafio feito!' : primeira ? 'Mais uma luzinha!' : k ? 'Muito bem!' : s.certas === total ? 'Que memória!' : 'Valeu o treino!'}</h1>${s.desafio ? `<p class="bolha">${s.certas === 2 ? 'Você resolveu os dois, sem pista!' : s.certas === 1 ? 'Um dos dois saiu completo. Semana que vem tem outro!' : 'Os dois eram difíceis mesmo. Semana que vem tem outro!'}</p>${cartaoQuadro()}` : pote(feitas())}
  ${k ? `<section class="card pilha"><h2>${primeira ? 'A ideia de hoje' : 'As ideias da aula'}</h2>${AULAS[k].conc.map(c => `<p>${esc(CONCEITOS[c].ideia)}</p>`).join('')}</section><p class="s" style="text-align:center">${recado}</p>` : s.desafio ? '' : `<p class="bolha">${s.certas === total ? 'Você lembrou de tudo!' : `Você lembrou de ${s.certas} de ${total}. O que escapou volta amanhã, com mais ajuda.`}</p>`}<p class="s" style="text-align:center">O dia de hoje está aceso! ${seg > 1 ? `São ${seg} dias seguidos.` : ''}</p></main>
  <div class="pe">${!k && !s.desafio && n <= ULTIMA ? bot('jogar:' + n, 'Ir para a aula', 'btn') : ''}${bot('ir:' + (k ? 'pote' : 'hoje'), k ? 'Ver meu progresso' : 'Voltar ao jardim', 'btn ' + (!k && !s.desafio && n <= ULTIMA ? 'claro' : ''))}</div></div>`, { ir, jogar: x => iniciar(+x) });
}

// ---------- chave do Gemini ----------
const SITE_CHAVE = 'https://aistudio.google.com/apikey';
const SENHA = '<label class="campo">Senha da conta<input id="senha2" type="password" autocomplete="current-password" required></label>';
const APAGAR = bot('semchave', 'Apagar a chave', 'btn claro men'), GUIA = bot('guia', 'Como crio a minha?', 'btn men');
const confirmaSenha = () => `<form id="fs" class="pilha">${SENHA}<p id="ek" class="erro" role="alert"></p><button class="btn men">Confirmar</button></form>`;
const colar = () => `<form id="fk" class="pilha"><label class="campo">Cole a chave aqui<input id="chave" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required></label>${cofre.temSegredo() ? '' : SENHA}<p id="ek" class="erro" role="alert"></p><button class="btn claro men">Salvar chave</button></form>`;
function cartaoChave() {
  const s = cofre.situacao(), resta = `Restam ${ia.restam()} de ${ia.LIMITE} conversas hoje.`;
  if (s === 'pronta') return `<p class="bom">Chave ligada à sua conta!</p><p class="s">${resta} Ela fica trancada com a sua senha e volta sozinha quando você entra, até em outro celular.</p>${APAGAR}`;
  if (s === 'solta') return `<p class="bom">A chave está funcionando.</p><p class="s">${resta} Falta um passo: confirme a senha para eu trancar a chave e ligar à sua conta. É só uma vez.</p>${confirmaSenha()}${APAGAR}`;
  if (s === 'trancada') return `<p class="s">A sua chave está guardada na conta. Confirme a senha para usar neste aparelho. Se você trocou a senha, use a nova.</p>${confirmaSenha()}${APAGAR}`;
  if (s === 'perdida') return `<p class="s">A sua senha mudou, e a chave guardada não abre com a nova. É uma proteção. Cole a chave outra vez ou crie outra, é grátis.</p>${GUIA}${colar()}`;
  return `<p class="s">É ela que me deixa conversar, corrigir e contar as notícias. É uma chave grátis do Google, só sua.</p>${GUIA}${colar()}`;
}
function guiaChave() {
  const passo = (n, t, x) => `<li><i>${n}</i><div><b>${t}</b><br><span class="s">${x}</span></div></li>`;
  abrir(`<h2>Criar a minha chave</h2><p>A chave é uma senha comprida que o Google dá de graça. Não precisa de cartão.</p><ol class="guia">
  ${passo(1, 'Abra o site do Google', 'Toque no botão amarelo aqui embaixo e entre com o seu Gmail.')}
  ${passo(2, 'Aceite os termos', 'Só aparece na primeira vez. O Google pode já deixar uma chave pronta para você.')}
  ${passo(3, 'Toque em Criar chave', 'O botão é Criar chave de API ou, em inglês, Create API key. Se pedir um nome, escreva Faísca.')}
  ${passo(4, 'Copie a chave', 'Toque no botão de copiar, para vir inteira.')}
  ${passo(5, 'Volte e cole aqui', 'Cole em "Cole a chave aqui" e toque em Salvar chave.')}</ol>
  <section class="card"><b>Cuide dela como uma senha</b><p class="s">Não mande para ninguém, nem por mensagem. Se o site oferecer plano pago, faturamento ou pedir cartão, não aceite. A parte grátis basta.</p></section>
  <a class="btn elo" href="${SITE_CHAVE}" target="_blank" rel="noopener noreferrer">Abrir o site do Google</a>`, {}, 'Já tenho a chave');
}

// ---------- ajustes ----------
function ajustes(novo) {
  const c = nuvem.conta(); if (!c) return entrada();
  pintar(`<div class="tela"><main class="rola"><div class="topo"><h1>Ajustes</h1><button class="x" data-a="volta" aria-label="Fechar ajustes">${X}</button></div>
  <section class="card pilha"><h2>Sua conta</h2><p style="overflow-wrap:anywhere">${esc(c.email)}</p><p class="s" id="sit" role="status">${esc(nuvem.situacao())}</p>${bot('sinc', 'Salvar agora', 'btn men')}${bot('sair', 'Sair da conta', 'btn claro men')}</section>
  <section class="card pilha"><h2>Chave do Gemini</h2>${cartaoChave()}</section>
  <section class="card"><form id="fn" class="pilha"><h2>Seu nome</h2><input id="n1" maxlength="24" value="${esc(E().nome)}" aria-label="Seu nome"><button class="btn claro men">Salvar nome</button><p id="en" class="bom" role="status"></p></form></section><p class="s" style="text-align:center">Faísca ${VERSAO}</p></main></div>`, {
    volta: abrirApp, sinc: () => { nuvem.sincronizar(); if ($('#sit')) $('#sit').textContent = nuvem.situacao(); },
    sair: () => abrir(`<h2>Sair da conta?</h2><p>Eu guardo tudo na sua conta e limpo este aparelho. Quando você entrar de novo, volta tudo.</p>${cofre.situacao() === 'solta' ? '<label class="campo">Confirme a senha para guardar a chave<input id="senha4" type="password" autocomplete="current-password"></label>' : ''}<p id="es" class="erro" role="alert"></p>${bot('sim', 'Sair da conta', 'btn')}`, { sim: async (_, b) => { b.disabled = true; b.textContent = 'Guardando tudo...'; $('#es').textContent = ''; try { if (cofre.situacao() === 'solta') { const s = $('#senha4')?.value; if (!s) throw new Error('Escreva a senha da conta. Sem ela, a chave antiga se perderia.'); await nuvem.confirmar(s); } await nuvem.sair(); entrada(); } catch (x) { if (b.isConnected) { $('#es').textContent = x.message; b.disabled = false; b.textContent = 'Sair da conta'; } } } }, 'Ficar'), guia: guiaChave,
    semchave: () => abrir(`<h2>Apagar a chave?</h2><p>Ela sai da sua conta e de todos os seus aparelhos. Para conversar com a IA de novo, você vai precisar colar uma chave.</p>${bot('sim', 'Apagar a chave', 'btn')}`, { sim: () => { ia.tirarChave(); fechar(); ajustes(); } }, 'Ficar com ela') }, novo !== false);
  const ligar = (id, f, el) => { const x = $(id); if (x) x.onsubmit = async ev => { ev.preventDefault(); const b = x.querySelector('button'), t = b.textContent; b.disabled = true; b.textContent = 'Um momento...'; if (el) $(el).textContent = ''; try { await f(); } catch (e) { if (el && $(el)) $(el).textContent = e.message; } if (b.isConnected) { b.disabled = false; b.textContent = t; } }; };
  ligar('#fk', async () => { const k = $('#chave').value; if (!cofre.temSegredo()) await nuvem.confirmar($('#senha2').value); if (!cofre.temSegredo()) throw new Error('Este aparelho não conseguiu trancar a chave. Feche o app, abra de novo e tente outra vez.'); await ia.salvarChave(k); erroNot = ''; ajustes(); }, '#ek');
  ligar('#fs', async () => { await nuvem.confirmar($('#senha2').value); erroNot = ''; if (cofre.situacao() === 'solta') throw new Error('Este aparelho não conseguiu trancar a chave. Ela continua funcionando. Feche o app, abra de novo e tente outra vez.'); ajustes(); }, '#ek');
  ligar('#fn', async () => { const n = $('#n1').value.trim(); if (n) { Object.assign(E(), { nome: n, tsNome: Date.now() }); salvar(); $('#en').textContent = 'Nome salvo!'; } });
}

// ---------- ligação geral ----------
let preparou = '';
function preparar() { if (preparou === dia() || !nuvem.conta() || !E().nome || !ia.temChave() || navigator.onLine === false) return; preparou = dia(); setTimeout(() => { if (nuvem.conta() && ia.temChave()) buscarNoticia(true); }, 1200); }
nuvem.aoSincronizar(novo => {
  if (!nuvem.conta()) { if (!$('#mail')) entrada(nuvem.situacao()); return; }
  preparar();
  const s = $('#sit'); if (s) s.textContent = nuvem.situacao();
  if (S || folha.innerHTML || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) return;
  if (novo && E().nome && app.querySelector('.nav')) aba === 'hoje' ? hoje(false) : aba === 'noticia' ? noticia(false) : TELAS[aba]?.();
  else if (novo && aba === 'ajustes') ajustes(false);
});
const vv = window.visualViewport;
if (vv) vv.addEventListener('resize', () => { const k = innerHeight - vv.height > 120; document.documentElement.style.setProperty('--alt', k ? vv.height + 'px' : '100dvh'); if (k) { scrollTo(0, 0); document.activeElement?.scrollIntoView?.({ block: 'center' }); } });
addEventListener('pagehide', guardar);
document.addEventListener('visibilitychange', () => { if (!document.hidden && !S && !folha.innerHTML && aba === 'hoje' && nuvem.conta() && E().nome && app.querySelector('.nav')) hoje(false); });
document.fonts?.ready.then(() => caber(app));
await cofre.carregar();
abrirApp();
if (nuvem.conta()) nuvem.sincronizar();
// saiu ou trocou de conta em outra aba: recarrega esta também
addEventListener('storage', ev => { if (ev.key === null || (ev.key === 'faisca.nuvem' && !ev.newValue) || ev.key === 'faisca.dono') location.reload(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
