// Progresso: guardado na hora no aparelho e, com login, também na nuvem (nuvem.js).
const K = 'faisca.v1';
const vazio = () => ({ v: 1, nome: '', tsNome: 0, feitas: {}, dias: {}, rev: {}, explica: {}, noticias: {}, ritmo: {}, desafios: {}, quadros: {}, prompts: {}, chave: '', tsChave: 0, passo: null, tsPasso: 0 });
let st = vazio();
export const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function maisDias(n, base = new Date()) { const d = new Date(base); d.setHours(12); d.setDate(d.getDate() + n); return dia(d); }
try { const s = JSON.parse(localStorage.getItem(K)); if (s && s.v === 1) st = atualizar({ ...vazio(), ...s }); } catch {}
const ouvintes = [];
export const aoSalvar = f => ouvintes.push(f);
export const E = () => st;
export let salvou = true;
// De quem é o progresso guardado neste aparelho. Uma aba velha, de outra conta, não consegue gravar por cima.
const DONO = 'faisca.dono', lerDono = () => { try { return localStorage.getItem(DONO) || ''; } catch { return ''; } };
let meu = lerDono(), vida = 0;
export const dono = () => meu;
export const donoMudou = () => lerDono() !== meu;
export const naVida = () => vida; // muda quando o aparelho é limpo: respostas atrasadas de antes são descartadas
// Só para chave antiga, das versões sem criptografia, quando outra conta entra em um aparelho travado: ela ainda não subiu,
// então não pode se perder. Fica separada pelo número da conta e, no próximo login dela, é criptografada (cofre.js).
const CHAVE = 'faisca.gemini', COFRE = 'faisca.guardada.';
export function virarDono(id) {
  meu = id;
  try {
    localStorage.setItem(DONO, id);
    const g = id && localStorage.getItem(COFRE + id);
    if (g) { if (!localStorage.getItem(CHAVE)) localStorage.setItem(CHAVE, g); localStorage.removeItem(COFRE + id); }
  } catch {}
}
function gravar() { if (donoMudou()) return void (salvou = false); try { localStorage.setItem(K, JSON.stringify(st)); salvou = true; } catch { salvou = false; } }
// Apaga o progresso do Faísca neste aparelho, e só dele: os outros apps ficam no mesmo endereço. 
export function limpar() {
  const id = meu; st = vazio(); vida++; meu = '';
  try {
    const g = localStorage.getItem(CHAVE); if (g && id) localStorage.setItem(COFRE + id, g);
    Object.keys(localStorage).filter(k => k.startsWith('faisca.') && !k.startsWith(COFRE)).forEach(k => localStorage.removeItem(k));
  } catch {}
}
export function salvar() { gravar(); ouvintes.forEach(f => f()); }
export function trocar(novo) { st = atualizar({ ...vazio(), ...novo }); gravar(); }

export const feitas = () => Object.keys(st.feitas).length;
export const proxima = () => { let n = 1; while (st.feitas[n]) n++; return n; };

// ---------- o método ----------
// Cada ideia tem um nível: 1 reconheço, 2 completo com pista, 3 explico sozinha.
// "Aprendida" = explicada sozinha em 3 dias diferentes (r.dias). Só depois disso ela passa a voltar em 1, 3, 7, 16 e 35 dias.
export const ESPERA = [1, 3, 7, 16, 35], DIAS = 3, MAXIMO = 5;
// Progresso das versões antigas: nada se perde, mas o que já foi visto entra na fila de revisão, no nível que os acertos mostram.
function atualizar(s) {
  for (const c in s.rev) { const r = s.rev[c]; if (!r.nivel) s.rev[c] = { nivel: r.n > 0 ? 2 : 1, dias: [], n: 0, em: r.em < dia() ? r.em : dia(), v: r.v || 0, frio: false, ts: r.ts || 1 }; }
  return s;
}
export const aprendida = c => (st.rev[c]?.dias.length || 0) >= DIAS;
const hojeR = () => st.ritmo[dia()] ||= { q: 0, e: 0, f: 0, r: 0 };
export const contar = (campo, n = 1) => { hojeR()[campo] += n; };
export const sobra = () => Math.max(0, MAXIMO - (st.ritmo[dia()]?.r || 0));
// O que volta hoje: primeiro o que deu friozinho, depois o que está esperando há mais tempo. No máximo 5 por dia: faltar uns dias não vira montanha.
export const vencidas = () => Object.entries(st.rev).filter(([, r]) => r.em <= dia()).sort(([, a], [, b]) => (b.frio ? 1 : 0) - (a.frio ? 1 : 0) || (a.em < b.em ? -1 : a.em > b.em ? 1 : 0)).slice(0, sobra()).map(([c]) => c);
const mudar = (c, m) => { st.rev[c] = { nivel: 1, dias: [], n: 0, v: 0, em: maisDias(1), frio: false, ...st.rev[c], ...m, ts: Date.now() }; };
export const plantar = (c, nivel) => { if (!st.rev[c]) mudar(c, { nivel }); };
export function acertou(c, nivel) {
  const r = st.rev[c] || { nivel, dias: [], n: 0, v: 0 }, h = dia();
  if (nivel < 3) return mudar(c, { nivel: Math.max(r.nivel, nivel + 1), em: maisDias(1), v: r.v + 1, frio: false });
  const antes = r.dias.length >= DIAS, novo = !r.dias.includes(h), dias = novo && !antes ? [...r.dias, h] : r.dias;
  if (antes && r.ult === h) return mudar(c, { v: r.v + 1, frio: false });
  const n = antes ? Math.min(r.n + 1, ESPERA.length - 1) : 0;
  mudar(c, { nivel: 3, dias, n, em: maisDias(ESPERA[n]), v: r.v + 1, frio: false, ult: h });
}
// Errou: volta amanhã, de outro jeito, um nível abaixo. Se já era aprendida, precisa de mais um dia explicando sozinha.
export function errou(c, nivel) { const r = st.rev[c] || { nivel, dias: [], v: 0 }; mudar(c, { nivel: Math.max(1, Math.min(r.nivel, nivel) - 1), dias: r.dias.slice(0, DIAS - 1), n: 0, em: maisDias(1), v: r.v + 1, frio: false }); }
export function friozinho(c) { mudar(c, { em: maisDias(1), frio: true }); contar('f'); }
// Fácil demais: nos últimos 3 dias de estudo não houve erro nem friozinho. Aí os passos ficam mais difíceis, sem pular nada.
export function dificil() { const d = Object.keys(st.ritmo).filter(k => k < dia() && st.ritmo[k].q >= 3).sort().slice(-3); return d.length === 3 && d.every(k => !st.ritmo[k].e && !st.ritmo[k].f); }

// ---------- dias feitos ----------
// Dias seguidos até hoje. Se hoje ainda não foi feito, a sequência de ontem continua valendo até o dia acabar.
export function sequencia() { let n = 0, i = st.dias[dia()] ? 0 : -1; while (st.dias[maisDias(i)]) { n++; i--; } return n; }
export function recorde() { let maior = 0, n = 0, antes = ''; for (const d of Object.keys(st.dias).filter(k => st.dias[k]).sort()) { n = antes && maisDias(1, new Date(antes + 'T12:00')) === d ? n + 1 : 1; maior = Math.max(maior, n); antes = d; } return maior; }

// ---------- a semana ----------
export const semana = (d = new Date()) => maisDias(-((d.getDay() + 6) % 7), d); // a segunda-feira
export const grupo = c => { const r = st.rev[c]; return r.nivel === 3 && r.dias.length ? 's' : r.nivel >= 2 ? 'a' : 'n'; };
export function quadro(existe) { const q = { s: 0, a: 0, n: 0 }; for (const c in st.rev) if (existe(c)) q[grupo(c)]++; return q; }
export function fotografar(existe) { st.quadros[semana()] = { ...quadro(existe), ts: Date.now() }; }
export const semanaPassada = () => { const k = Object.keys(st.quadros).filter(k => k < semana()).sort().pop(); return k ? st.quadros[k] : null; };

// Junta o progresso de dois aparelhos sem perder nada.
export function juntar(a, b) {
  if (!b || b.v !== 1) return a;
  const o = { ...vazio(), ...b, ...a };
  o.feitas = { ...b.feitas };
  for (const k in a.feitas) { const x = a.feitas[k], y = o.feitas[k]; o.feitas[k] = y ? { em: x.em < y.em ? x.em : y.em, vezes: Math.max(x.vezes || 1, y.vezes || 1) } : x; }
  o.dias = { ...b.dias }; for (const k in a.dias) o.dias[k] = Math.max(a.dias[k], o.dias[k] || 0);
  for (const c of ['rev', 'explica', 'noticias', 'desafios', 'quadros', 'prompts']) { o[c] = { ...b[c] }; for (const k in a[c]) { const x = a[c][k], y = o[c][k]; o[c][k] = !y || (c === 'rev' && !x.nivel !== !y.nivel ? x.nivel : (x.ts || 0) >= (y.ts || 0)) ? x : y; } }
  o.ritmo = { ...b.ritmo }; for (const k in a.ritmo) { const x = a.ritmo[k], y = o.ritmo[k] || {}; o.ritmo[k] = Object.fromEntries(['q', 'e', 'f', 'r'].map(c => [c, Math.max(x[c] || 0, y[c] || 0)])); }
  for (const k of Object.keys(o.ritmo).sort().slice(0, -60)) delete o.ritmo[k];
  for (const k of Object.keys(o.noticias).sort().slice(0, -14)) delete o.noticias[k];
  const recente = (campo, ts) => { const s = (b[ts] || 0) > (a[ts] || 0) ? b : a; o[campo] = s[campo]; o[ts] = s[ts]; };
  recente('nome', 'tsNome'); recente('passo', 'tsPasso'); recente('chave', 'tsChave');
  if (o.passo && o.feitas[o.passo.fase] && !o.passo.denovo) o.passo = null;
  return o;
}
