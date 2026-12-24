// Progresso: guardado na hora no aparelho e, com login, também na nuvem (nuvem.js).
const K = 'faisca.v1';
const vazio = () => ({ v: 1, nome: '', tsNome: 0, feitas: {}, dias: {}, rev: {}, explica: {}, noticias: {}, chave: '', tsChave: 0, passo: null, tsPasso: 0 });
let st = vazio();
try { const s = JSON.parse(localStorage.getItem(K)); if (s && s.v === 1) st = { ...vazio(), ...s }; } catch {}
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
export function trocar(novo) { st = { ...vazio(), ...novo }; gravar(); }

export const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function maisDias(n, base = new Date()) { const d = new Date(base); d.setHours(12); d.setDate(d.getDate() + n); return dia(d); }
export const feitas = () => Object.keys(st.feitas).length;
export const proxima = () => { let n = 1; while (st.feitas[n]) n++; return n; };

// Aprendizado espaçado: cada ideia volta em 1, 3, 7, 15 e 30 dias. Errou, recomeça do 1.
export const ESPERA = [1, 3, 7, 15, 30];
export const vencidas = () => Object.entries(st.rev).filter(([, r]) => r.n < ESPERA.length && r.em <= dia()).sort((a, b) => a[1].em < b[1].em ? -1 : 1).map(([c]) => c);
export function plantar(c) { if (!st.rev[c]) st.rev[c] = { n: 0, em: maisDias(1), v: 0, ts: Date.now() }; }
export function lembrou(c) { const r = st.rev[c]; if (!r) return plantar(c); const n = r.n + 1; st.rev[c] = { n, em: maisDias(ESPERA[n] || 0), v: (r.v || 0) + 1, ts: Date.now() }; }
export function esqueceu(c) { const r = st.rev[c]; st.rev[c] = { n: 0, em: maisDias(1), v: (r?.v || 0) + 1, ts: Date.now() }; }

// Junta o progresso de dois aparelhos sem perder nada.
export function juntar(a, b) {
  if (!b || b.v !== 1) return a;
  const o = { ...vazio(), ...b, ...a };
  o.feitas = { ...b.feitas };
  for (const k in a.feitas) { const x = a.feitas[k], y = o.feitas[k]; o.feitas[k] = y ? { em: x.em < y.em ? x.em : y.em, vezes: Math.max(x.vezes || 1, y.vezes || 1) } : x; }
  o.dias = { ...b.dias }; for (const k in a.dias) o.dias[k] = Math.max(a.dias[k], o.dias[k] || 0);
  for (const c of ['rev', 'explica', 'noticias']) { o[c] = { ...b[c] }; for (const k in a[c]) { const x = a[c][k], y = o[c][k]; o[c][k] = !y || (x.ts || 0) >= (y.ts || 0) ? x : y; } }
  for (const k of Object.keys(o.noticias).sort().slice(0, -14)) delete o.noticias[k];
  const recente = (campo, ts) => { const s = (b[ts] || 0) > (a[ts] || 0) ? b : a; o[campo] = s[campo]; o[ts] = s[ts]; };
  recente('nome', 'tsNome'); recente('passo', 'tsPasso'); recente('chave', 'tsChave');
  if (o.passo && o.feitas[o.passo.fase] && !o.passo.denovo) o.passo = null;
  return o;
}
