import { AULAS, CONCEITOS, ULTIMA, DEPOIS } from './aulas.js';
import { E, salvar, dia, feitas, proxima, vencidas, plantar, lembrou, esqueceu, naVida } from './estado.js';
import * as nuvem from './nuvem.js';
import * as ia from './ia.js';
import * as cofre from './cofre.js';
import { A, BICHO, faisca, pote, jardim, minis, flor } from './arte.js';
const VERSAO = '1.3.0';
// O app não funciona dentro de outro site (alguém poderia esconder botões por cima).
if (self !== top) { document.body.textContent = 'Abra o Faísca direto no endereço dele.'; throw new Error('dentro de outra página'); }
const $ = s => document.querySelector(s), app = $('#app'), folha = $('#folha');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rico = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const misturar = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const X = '<svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';

let aba = 'hoje', S = null, T = null, acoes = {}, acoesF = {};
// Títulos ficam sempre em uma linha: se não couber, a letra diminui.
function caber(raiz) { for (const e of raiz.querySelectorAll('h1,h2')) { e.style.fontSize = ''; let f = parseFloat(getComputedStyle(e).fontSize); while (e.scrollWidth > e.clientWidth && f > 13) e.style.fontSize = (f -= 1) + 'px'; } }
function pintar(html, a = {}, novo = true) {
  const y = app.querySelector('.rola')?.scrollTop || 0, foco = document.activeElement?.dataset?.a;
  acoes = a; app.innerHTML = html; caber(app);
  if (novo) { const h = app.querySelector('h1'); h?.setAttribute('tabindex', '-1'); h?.focus({ preventScroll: true }); }
  else { const r = app.querySelector('.rola'); if (r) r.scrollTop = y; if (foco) app.querySelector(`[data-a="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true }); }
}
const clicar = mapa => ev => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const [n, v] = b.dataset.a.split(':'); mapa()[n]?.(v, b); };
app.addEventListener('click', clicar(() => acoes));
folha.addEventListener('click', ev => ev.target === folha ? fechar() : clicar(() => acoesF)(ev));
function abrir(html, a = {}, rotulo = 'Fechar') { acoesF = { fechar, ...a }; folha.innerHTML = `<div class="fl" role="dialog" aria-modal="true">${html}<button class="btn claro" data-a="fechar">${rotulo}</button></div>`; app.inert = true; caber(folha); const h = folha.querySelector('h2'); h?.setAttribute('tabindex', '-1'); h?.focus(); }
function fechar() { folha.innerHTML = ''; app.inert = false; }
addEventListener('keydown', e => { if (e.key === 'Escape' && folha.innerHTML) fechar(); });

// ---------- menu ----------
const MENU = [['hoje', 'Hoje', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'], ['trilha', 'Trilha', '<path d="M6 20c14 0-2-9 6-9s0-7 8-7"/><circle cx="4" cy="20" r="1.500"/>'], ['noticia', 'Notícia', '<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M8 9h5M8 13h5"/>'], ['pote', 'Potinho', '<path d="M7 4h10v4H7zM6 8c-3 3-2 6-2 9 0 2 1 3 3 3h10c2 0 3-1 3-3 0-3 1-6-2-9"/>']];
const nav = () => `<nav class="nav" aria-label="Menu">${MENU.map(([k, n, d]) => `<button data-a="ir:${k}" ${aba === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${n}</button>`).join('')}</nav>`;
const tela = (corpo, a = {}, novo) => pintar(`<div class="tela"><main class="rola">${corpo}</main>${nav()}</div>`, { ir, ...a }, novo);
const TELAS = { hoje, trilha, noticia, pote: potinho, ajustes };
function ir(k) { S = T = null; aba = k; TELAS[k](); }

// ---------- entrada ----------
// Sem entrar na conta, nada aparece: nem nome, nem progresso, nem notícias.
function entrada(msg = '') {
  S = T = null; aba = ''; erroNot = ''; fechar();
  pintar(`<div class="tela"><form class="rola" id="fl" style="justify-content:safe center">${faisca('min(200px,52vw)')}<h1 style="text-align:center">Faísca</h1>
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
function hoje(novo) {
  const n = proxima(), tem = n <= ULTIMA, v = vencidas().length, fez = Object.values(E().feitas).some(f => f.em === dia()), meio = E().passo?.fase === n && tem;
  const fala = v ? `Antes, vamos ver se você lembra? São ${v === 1 ? 'uma perguntinha' : Math.min(v, 6) + ' perguntinhas'}.` : !tem ? 'Você acendeu todas as luzinhas que existem até agora! As próximas estão chegando.' : fez ? 'Por hoje já valeu! Descansa que a cabeça guarda melhor.' : n === 1 ? 'Hoje nós vamos aprender uma coisinha só. Senta aqui comigo?' : `Hoje tem: ${AULAS[n].nome}.`;
  const aula = (cls, txt) => `<button class="btn ${cls}" data-a="jogar:${n}">${txt}</button>`;
  const ini = Math.max(1, Math.min(n, ULTIMA - 2));
  const cartao = k => { const f = E().feitas[k], ja = k === n; return `<button class="mini ${ja ? 'ja' : ''}" data-a="espiar:${k}"><svg viewBox="0 0 90 62" aria-hidden="true">${minis[(k - 1) % 3]}</svg><span>${AULAS[k].curto}${f ? ' ✓' : ''}</span></button>`; };
  tela(`<div class="topo"><h1>Oi, ${esc(E().nome)}!</h1><button class="x" data-a="ir:ajustes" aria-label="Ajustes"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M4 8h7M19 8h1M4 16h1M13 16h7"/><circle cx="15" cy="8" r="3"/><circle cx="9" cy="16" r="3"/></svg></button></div>${jardim(feitas())}
  <section class="card pilha"><p style="font-size:18px">${esc(fala)}</p>${v ? '<button class="btn" data-a="revisar">Vamos lembrar</button>' : ''}${tem ? v ? aula('claro men', 'Ir para a aula') : fez && !meio ? aula('claro men', 'Quero mais uma') : aula('', meio ? 'Continuar' : 'Vamos brincar') : ''}</section>
  <p class="rot">Fases</p><div class="tres">${[ini, ini + 1, ini + 2].map(cartao).join('')}</div><p class="s" style="text-align:center;margin-top:6px">Sem pressa. Se pular um dia, eu espero você.</p>`, { jogar: k => iniciar(+k), revisar, espiar }, novo !== false);
}

// ---------- trilha ----------
function trilha() {
  const n = proxima();
  tela(`<h1>Sua trilha</h1><p class="s">Um passinho de cada vez. A próxima só abre quando você termina esta.</p><section class="card trilhafim">${Object.entries(AULAS).map(([k, a]) => { const f = E().feitas[k], ja = +k === n; return `<button class="no ${f ? 'ok' : ja ? 'ja' : 'presa'}" data-a="espiar:${k}"><i>${k}</i><span><b>${a.nome}</b><br><span class="s">${f ? 'Aprendida' : ja ? 'É esta aqui' : 'Ainda dormindo'}</span></span></button>`; }).join('')}</section>
  <section class="card pilha"><h2>Lá na frente</h2>${DEPOIS.map(([m, t]) => `<p><b>${m}</b><br><span class="s">${t}</span></p>`).join('')}</section>`, { espiar });
}
function espiar(k) {
  k = +k; const a = AULAS[k], f = E().feitas[k], ja = k === proxima();
  abrir(`<h2>${a.nome}</h2>${f ? a.conc.map(c => `<div class="card">${esc(CONCEITOS[c].ideia)}</div>`).join('') : `<p>${ja ? 'Uns 5 minutinhos, sem pressa.' : `Ela acorda quando você terminar a fase ${k - 1}.`}</p>`}${f || ja ? `<button class="btn" data-a="vai">${f ? 'Brincar de novo' : 'Vamos brincar'}</button>` : ''}`, { vai: () => { fechar(); iniciar(k); } });
}

// ---------- potinho ----------
const FORCA = n => n >= 5 ? 'Guardada de vez' : n >= 3 ? 'Bem firme' : n >= 1 ? 'Ficando firme' : 'Novinha';
function potinho() {
  const n = feitas(), ids = Object.keys(E().rev).filter(c => CONCEITOS[c]), d = Object.keys(E().dias).length;
  tela(`<h1>Seu potinho</h1><p class="bolha">${n ? `${n} ${n === 1 ? 'luzinha' : 'luzinhas'} em ${d} ${d === 1 ? 'dia' : 'dias'} de estudo!` : 'Cada coisinha que você aprende vira uma luz aqui.'}</p>${pote(n)}
  ${ids.length ? `<section class="card pilha"><h2>Você já sabe</h2>${ids.map(c => `<p>${esc(CONCEITOS[c].ideia)}<br><span class="s">${FORCA(E().rev[c].n)}</span></p>`).join('')}</section>` : ''}
  ${Object.keys(E().explica).length ? `<section class="card pilha"><h2>Do seu jeito</h2>${Object.entries(E().explica).filter(([k]) => AULAS[k]).map(([k, x]) => `<div class="pilha"><p class="resp"><b>${AULAS[k].nome}</b><br>${esc(x.txt)}</p>${bot('completar:' + k, 'Completar', 'btn claro men')}</div>`).join('')}</section>` : ''}
  <p class="s" style="text-align:center">As luzes nunca apagam, mesmo se você ficar uns dias sem vir.</p>`, { completar });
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
  const corpo = x => `<section class="card pilha" style="background:#FFE7A6">${A.passaro}<h2>${esc(x.titulo)}</h2></section><section class="card"><h2>O que aconteceu</h2><p>${esc(x.aconteceu)}</p></section><section class="card"><h2>Como para uma criança</h2><p>${esc(x.crianca)}</p></section><section class="card"><h2>O que isso tem com você</h2><p>${esc(x.liga)}</p></section><p class="s" style="text-align:center">Resumo feito por IA a partir da manchete. Pode ter erro!</p>${link(x.link, `Ler a original em ${x.fonte} (${dataBR(x.data)})`)}`;
  tela(`<h1>Notícia do dia</h1>${x ? corpo(x) : !ia.temChave() ? `${faisca('min(170px,44vw)')}<p class="bolha">Para eu ler as notícias e explicar para você, preciso da chave do Gemini.</p><button class="btn" data-a="ir:ajustes">Ver a minha chave</button>` : erroNot ? `${faisca('min(170px,44vw)')}<p class="bolha" role="alert">${esc(erroNot)}</p><button class="btn" data-a="denovo">Tentar de novo</button>` : `${faisca('min(190px,48vw)')}<p class="bolha" role="status">Estou lendo as notícias de hoje para você. Leva uns segundinhos.</p>`}
  ${velhas.length ? `<p class="rot">Dias anteriores</p><div class="pilha">${velhas.map(k => `<button class="op" style="text-align:left" data-a="ver:${esc(k)}">${esc(E().noticias[k].titulo)}<br><span class="s">${dataBR(k)}</span></button>`).join('')}</div>` : ''}`,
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
function iniciar(k) {
  const p = E().passo;
  if (p && p.fase === k && p.pos < p.fila.length && p.fila.every(i => typeof i === 'number' ? AULAS[k].passos[i] : CONCEITOS[i])) S = { ...p, erros: { ...p.erros } };
  else { const a = AULAS[k]; S = { fase: k, fila: [...vencidas().filter(c => CONCEITOS[c]?.fase !== k).slice(0, 2), ...a.passos.keys()], pos: 0, erros: {}, denovo: !!E().feitas[k] }; }
  passo();
}
function revisar() { const f = vencidas().filter(c => CONCEITOS[c]).slice(0, 6); if (f.length) { S = { fase: 0, fila: f, pos: 0, erros: {}, certas: 0 }; passo(); } }
function guardar() { if (!S?.fase || !nuvem.conta()) return; E().passo = { fase: S.fase, fila: S.fila, pos: S.pos, erros: S.erros, denovo: S.denovo }; E().tsPasso = Date.now(); salvar(); }
let p;
function passo() {
  if (S.pos >= S.fila.length) return terminar();
  const id = S.fila[S.pos];
  if (typeof id === 'string') { // pergunta que voltou: a cada vez, uma diferente
    const c = CONCEITOS[id], q = c.p[(E().rev[id]?.v || 0) % c.p.length];
    p = { t: 'escolha', c: id, rev: true, ti: 'Você lembra?', perg: q[0], ops: q[1], sim: 'Lembrou! Essa luzinha ficou mais forte.', nao: 'Quase! Olha com calma e tenta outra.' };
  } else p = AULAS[S.fase].passos[id];
  T = { ok: p.t === 'conta', fala: p.fala || p.perg || '', erros: 0 };
  if (p.ops && p.t === 'escolha') T.ordem = misturar(p.ops.length);
  if (p.t === 'ordem') { do T.ordem = misturar(p.itens.length); while (T.ordem.every((v, i) => v === i)); T.fez = []; }
  if (p.t === 'toque') { T.sim = []; T.nao = []; }
  if (p.t === 'separar') T.i = 0;
  if (p.t === 'montar') T.sel = p.partes.map(() => -1);
  if (p.t === 'ia') T.txt = p.sug;
  if (p.t === 'explica') T.txt = '';
  desenhar(true);
}
function errou() { T.erros++; if (!p.c) return; if (!S.erros[p.c]) { S.erros[p.c] = 1; if (p.rev) { esqueceu(p.c); salvar(); } else guardar(); } }
const bolha = (w = 104, cls = '') => `<div class="falas">${faisca(w, T.ok ? 1 : .3)}<p class="bolha ${cls || (T.ok ? 'boa' : '')}" role="status">${rico(T.fala)}</p></div>`;
const bot = (a, txt, cls, extra = '') => `<button class="${cls}" data-a="${a}" ${extra}>${txt}</button>`;
const CORPO = {
  conta: () => `${p.arte === 'faisca' ? faisca('min(180px,46vw)', .6) : A[p.arte]}${p.txt.map(x => `<p class="bolha">${rico(x)}</p>`).join('')}`,
  toque: () => bolha() + (BICHO[p.itens[0][0]] ? `<div class="grade">${p.itens.map((x, i) => bot('toca:' + i, BICHO[x[0]], `bicho ${T.sim.includes(i) ? 'ok' : T.nao.includes(i) ? 'nao' : ''}`, `aria-label="${x[2]}"`)).join('')}</div>` : `<div class="nos">${p.itens.map((x, i) => bot('toca:' + i, esc(x[0]), `ficha ${T.sim.includes(i) ? 'ok' : T.nao.includes(i) ? 'nao' : ''}`)).join('')}</div>`),
  escolha: () => `${p.arte ? A[p.arte] : ''}${p.rev || p.perg ? `<p class="bolha">${esc(p.perg)}</p>` : ''}<div class="ops">${T.ordem.map(i => bot('marca:' + i, esc(p.ops[i]), `op ${T.ok && i === 0 ? 'ok' : T.ruins?.includes(i) ? 'nao' : ''}`, T.ok ? 'disabled' : '')).join('')}</div>${T.fala && T.fala !== p.perg ? bolha(84) : ''}`,
  separar: () => `${bolha()}${T.i < p.itens.length ? `<div class="card" style="text-align:center;font-size:20px;padding:26px 16px">${esc(p.itens[T.i][0])}</div><div class="cestos">${p.cestos.map((c, i) => bot('cesto:' + i, c, 'btn claro')).join('')}</div><p class="s" style="text-align:center">${T.i + 1} de ${p.itens.length}</p>` : `<div class="cestos">${p.cestos.map((c, i) => `<section class="card pilha" style="align-content:start"><b>${c}</b>${p.itens.filter(x => x[1] === i).map(x => `<span class="s">${esc(x[0])}</span>`).join('')}</section>`).join('')}</div>`}`,
  palavra: () => `${bolha()}<div class="card" style="font-size:21px;text-align:center">${esc(p.frase).replace('___', T.ok ? `<b>${esc(p.ops[T.sel][0])}</b>` : '_____')}</div><div class="ops">${p.ops.map((o, i) => `<button class="op pal" data-a="chuta:${i}" ${T.ok ? 'disabled' : ''}><i style="width:${T.ok ? o[1] : 0}%"></i><span>${o[0]}</span><span>${T.ok ? o[1] : ''}</span></button>`).join('')}</div>${T.ok ? '<p class="s" style="text-align:center">Notas de 0 a 100, de faz de conta.</p>' : ''}`,
  ordem: () => `${bolha()}<div class="card nos" style="min-height:76px;align-items:center">${T.fez.map(i => `<span class="ficha ok">${esc(p.itens[i])}</span>`).join('') || '<span class="s">Vai aparecendo aqui</span>'}</div><div class="nos">${T.ordem.filter(i => !T.fez.includes(i)).map(i => bot('poe:' + i, esc(p.itens[i]), 'ficha')).join('')}</div>`,
  montar: () => `${bolha(90)}<div class="card" style="font-size:18px">${T.sel.every(i => i < 0) ? '<span class="s">Seu pedido aparece aqui</span>' : esc(p.partes.map((x, i) => T.sel[i] < 0 ? '' : x[1][T.sel[i]] + (i === 1 ? ',' : i === 2 ? '.' : '')).filter(Boolean).join(' '))}</div>${p.partes.map((x, i) => `<div class="pecinha"><b>${x[0]}</b><div class="nos" style="justify-content:flex-start">${x[1].map((o, j) => bot(`peca:${i}-${j}`, esc(o), 'ficha', `aria-pressed="${T.sel[i] === j}"`)).join('')}</div></div>`).join('')}`,
  ia: () => `${bolha(90)}<label class="campo">Seu pedido<textarea id="txt" rows="4">${esc(T.txt)}</textarea></label>${bot('manda', T.indo ? 'Pensando...' : T.resp ? 'Mandar de novo' : 'Mandar', 'btn claro men', T.indo ? 'disabled' : '')}${T.resp ? `<section class="card" role="status"><p class="s">${T.pronta ? 'Resposta de exemplo (sem a chave do Gemini)' : 'O Gemini respondeu'}</p><p class="resp">${esc(T.resp)}</p></section>` : ''}${T.erro ? `<p class="erro" role="alert">${esc(T.erro)}</p>` : ''}`,
  explica: () => `${T.nota ? '' : bolha(90)}<label class="campo">Com as suas palavras<textarea id="txt" rows="4" placeholder="Toque no microfone do teclado para falar">${esc(T.txt)}</textarea></label>${T.nota ? bolha(90) : ''}${T.guia ? `<section class="card"><p class="s">Um jeito de contar</p><p>${esc(p.guia)}</p></section>` : ''}${bot('le', T.indo ? 'Lendo...' : T.nota ? 'Contar de novo' : 'Pronto, contei!', 'btn claro men', T.indo ? 'disabled' : '')}`,
};
// O campo cresce junto com o texto, para dar para ler tudo o que foi escrito.
function crescer(t) { const r = t.closest('.rola, .fl'), y = r?.scrollTop; t.style.height = 'auto'; t.style.height = t.scrollHeight + 6 + 'px'; if (r) r.scrollTop = y; }
// Não há limite de letras. Só um texto do tamanho de um livro é recusado, porque a nuvem não aceitaria; e aí o app avisa, sem cortar nada.
const LIVRO = 30000, grande = t => t.length > LIVRO ? 'Este texto está do tamanho de um livro! Divida em partes para eu conseguir guardar.' : '';
function desenhar(novo) {
  const pct = 4 + 92 * S.pos / Math.max(1, S.fila.length - 1);
  pintar(`<div class="tela"><main class="rola"><div class="barra"><button class="x" data-a="sair" aria-label="Sair da aula">${X}</button><div class="trilho" role="img" aria-label="Passo ${S.pos + 1} de ${S.fila.length}"><i style="width:${pct}%"></i><em style="left:${pct}%"><svg width="20" height="20" viewBox="-22 -22 44 44">${flor(0, 0, .95, '#FBB3C4').replaceAll('stroke-width="5"', 'stroke-width="0"')}</svg></em></div></div><h1 style="text-align:center;font-size:clamp(21px,7vw,29px)">${p.ti}</h1>${CORPO[p.t]()}</main><div class="pe">${bot('segue', p.b || 'Continuar', 'btn', T.ok ? '' : 'disabled')}</div></div>`, ACOES, novo);
  const t = $('#txt'); if (t) { crescer(t); t.oninput = () => { T.txt = t.value; crescer(t); }; }
}
const certo = f => { T.ok = true; T.fala = f; desenhar(); const e = app.querySelector('.falas'); e?.scrollIntoView({ block: 'nearest' }); };
const ACOES = {
  sair: () => { guardar(); ir(aba === 'trilha' ? 'trilha' : 'hoje'); },
  segue: () => { S.pos++; guardar(); passo(); },
  toca: i => { i = +i; if (T.ok || T.sim.includes(i) || T.nao.includes(i)) return; if (p.itens[i][1]) { T.sim.push(i); const f = p.sim[T.sim.length - 1]; if (T.sim.length === p.itens.filter(x => x[1]).length) return certo(f); T.fala = f; } else { T.nao.push(i); T.fala = p.nao; } desenhar(); },
  marca: i => { i = +i; if (T.ok) return; if (i === 0) { if (p.rev && !S.erros[p.c]) { lembrou(p.c); S.certas = (S.certas || 0) + 1; salvar(); } return certo(p.sim); } (T.ruins ||= []).push(i); T.fala = p.nao; errou(); desenhar(); app.querySelector('.falas')?.scrollIntoView({ block: 'nearest' }); },
  cesto: i => { const x = p.itens[T.i], bom = +i === x[1]; T.fala = (bom ? '' : 'Olha só: ') + x[2]; T.i++; if (T.i === p.itens.length) return certo(T.fala); desenhar(); },
  chuta: i => { T.sel = +i; certo(p.dep); },
  poe: i => { i = +i; if (p.itens[i] !== p.itens[T.fez.length]) { T.fala = 'Ainda não é a vez desse. O que vem antes?'; return desenhar(); } T.fez.push(i); if (T.fez.length === p.itens.length) return certo(p.dep); T.fala = 'Isso! E agora?'; desenhar(); },
  peca: v => { const [i, j] = v.split('-').map(Number); T.sel[i] = j; if (T.sel.every(x => x >= 0)) { T.ok = true; T.fala = 'Olha que pedido completo! Pode trocar as pecinhas se quiser.'; } desenhar(); },
  manda: async () => {
    const t = T, txt = t.txt.trim(); if (!txt || grande(txt)) { t.erro = grande(txt) || 'Escreva um pedido primeiro.'; return desenhar(); }
    t.erro = ''; $('#txt')?.blur();
    if (!ia.temChave()) { t.resp = p.pronta; t.pronta = true; return certo(p.dep); }
    t.indo = true; desenhar();
    try { t.resp = await ia.conversar(txt); t.pronta = false; } catch (e) { t.erro = e.message; }
    if (T !== t) return; t.indo = false; t.ok = true; if (t.resp && !t.erro) t.fala = p.dep; desenhar(); app.querySelector('.resp')?.scrollIntoView({ block: 'nearest' });
  },
  le: async () => {
    const t = T, txt = t.txt.trim(); if (txt.length < 8 || grande(txt)) { t.fala = grande(txt) || 'Conta um pouquinho mais. Pode ser do seu jeito!'; t.nota = false; return desenhar(); }
    $('#txt')?.blur(); E().explica[S.fase] = { txt, ts: Date.now() }; salvar();
    if (!ia.temChave()) { t.guia = t.nota = true; return certo('Adorei! Agora compare com este jeito de contar. O principal está aí?'); }
    t.indo = true; desenhar();
    try { const r = await ia.corrigir(p.perg, p.guia, txt); t.fala = r.fala; t.guia = !r.ok; } catch (e) { t.fala = e.message + ' Enquanto isso, compare com este jeito.'; t.guia = true; }
    if (T !== t) return; t.indo = false; t.nota = t.ok = true; desenhar(); app.querySelector('.falas')?.scrollIntoView({ block: 'nearest' });
  },
};

// ---------- fim ----------
function terminar() {
  const k = S.fase, st = E(), certas = S.certas || 0, total = S.fila.length, primeira = k && !st.feitas[k];
  st.dias[dia()] = (st.dias[dia()] || 0) + 1;
  if (k) { const f = st.feitas[k]; st.feitas[k] = { em: f?.em || dia(), vezes: (f?.vezes || 0) + 1 }; AULAS[k].conc.forEach(plantar); st.passo = null; st.tsPasso = Date.now(); }
  S = T = null; salvar(); const n = proxima();
  const cor = ['#FFCD5C', '#FBB3C4', '#8FCB86', '#9CC7EE', '#F49A84'];
  pintar(`<div class="tela">${[...Array(20)].map((_, i) => `<i class="conf" style="left:${(i * 37) % 100}%;background:${cor[i % 5]};animation-delay:${(i % 8) * .14}s"></i>`).join('')}<main class="rola"><h1 style="text-align:center">${primeira ? 'Mais uma luzinha!' : k ? 'Muito bem!' : 'Que memória!'}</h1>${pote(feitas())}
  ${k ? `<section class="card pilha"><h2>Você aprendeu</h2>${AULAS[k].conc.map(c => `<p>${esc(CONCEITOS[c].ideia)}</p>`).join('')}</section><p class="s" style="text-align:center">Amanhã eu faço uma perguntinha para ver se ficou.</p>` : `<p class="bolha">${certas === total ? 'Você lembrou de tudo!' : `Você lembrou de ${certas} de ${total}. As outras voltam amanhã, e tudo bem.`}</p>`}</main>
  <div class="pe">${!k && n <= ULTIMA ? bot('jogar:' + n, 'Ir para a aula', 'btn') : ''}${bot('ir:' + (k ? 'pote' : 'hoje'), k ? 'Guardar no potinho' : 'Voltar ao jardim', 'btn ' + (!k && n <= ULTIMA ? 'claro' : ''))}</div></div>`, { ir, jogar: x => iniciar(+x) });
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
