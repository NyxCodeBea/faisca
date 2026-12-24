// Cofre da chave do Gemini. A chave só é guardada, aqui ou na nuvem, criptografada (AES-GCM de 256 bits).
// O segredo que abre o cofre nasce da senha da conta (PBKDF2), nunca é enviado nem escrito em texto e a senha não é guardada:
// ele fica no aparelho como uma chave que o navegador usa, mas não deixa copiar.
import { E, salvar, naVida } from './estado.js';
const SOLTA = 'faisca.gemini', BD = 'faisca-cofre', VOLTAS = 600000;
let segredo = null, dono = '', clara = '', lida = null, naoAbre = '';
const ler = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const tirar = k => { try { localStorage.removeItem(k); } catch {} };
const txt = new TextEncoder();
const b64 = u => btoa(String.fromCharCode(...u)), deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

function banco(modo, f) {
  const limite = new Promise((_, erro) => setTimeout(() => erro(new Error('demorou')), 2500)); // o iPhone às vezes não responde: o app abre mesmo assim
  return Promise.race([limite, new Promise((ok, erro) => {
    const a = indexedDB.open(BD, 1);
    a.onupgradeneeded = () => a.result.createObjectStore('s'); a.onerror = () => erro(a.error); a.onblocked = () => erro(new Error('ocupado'));
    a.onsuccess = () => { const d = a.result, t = d.transaction('s', modo), r = f(t.objectStore('s')); t.oncomplete = () => { d.close(); ok(r.result); }; t.onabort = t.onerror = () => { d.close(); erro(t.error); }; };
  })]);
}
async function nascer(senha, uid) {
  const m = await crypto.subtle.importKey('raw', txt.encode(senha), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: txt.encode('faisca|gemini|' + uid), iterations: VOLTAS }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function fechar(texto, s, uid) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return 'v1.' + b64(iv) + '.' + b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: txt.encode(uid) }, s, txt.encode(texto))));
}
async function abrir(pacote, s, uid) {
  try { const [v, iv, c] = pacote.split('.'); if (v !== 'v1') return ''; return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(iv), additionalData: txt.encode(uid) }, s, deB64(c))); }
  catch { return ''; }
}
const por = pacote => { E().chave = pacote; E().tsChave = Date.now(); lida = pacote; naoAbre = ''; salvar(); };

// Lê o que está guardado. Roda ao abrir o app e sempre que chega algo novo da nuvem.
export async function carregar() {
  const v = naVida();
  if (!segredo) { try { const g = await banco('readonly', l => l.get('atual')); if (g && v === naVida() && !segredo) { segredo = g.segredo; dono = g.dono; naoAbre = g.naoAbre || ''; } } catch {} }
  const p = E().chave;
  if (p === lida) return;
  const c = p && segredo ? await abrir(p, segredo, dono) : '';
  if (v === naVida() && p === E().chave) { clara = c; lida = p; }
}
// Chamado no login, o único momento em que a senha existe no app.
export async function destrancar(senha, uid) {
  const v = naVida(), novo = await nascer(senha, uid), velho = dono === uid ? segredo : null, p = E().chave, solta = ler(SOLTA);
  let c = p ? await abrir(p, novo, uid) : '', refazer = false;
  if (!c && p && velho) { c = await abrir(p, velho, uid); refazer = !!c; } // a senha mudou: troca a fechadura
  if (!c && solta) { c = solta; refazer = true; } // chave das versões antigas, que ficava sem criptografia
  const pacote = refazer ? await fechar(c, novo, uid) : '';
  if (v !== naVida()) return; // saiu da conta no meio do caminho: não deixa nada para trás
  segredo = novo; dono = uid; clara = c; lida = p; naoAbre = p && !c ? p : '';
  if (refazer) por(pacote);
  if (c && ler('faisca.v1').includes(E().chave)) tirar(SOLTA); // só apaga a antiga depois de conferir que a criptografada foi gravada
  try { await banco('readwrite', l => l.put({ segredo: novo, dono: uid, naoAbre }, 'atual')); } catch {}
  if (v !== naVida()) await esvaziar();
}
export const chave = () => clara || ler(SOLTA);
export const temSegredo = () => !!segredo;
// vazia: não há chave | pronta | solta: falta criptografar | trancada: falta a senha | perdida: nem a senha de agora abre
export function situacao() {
  if (clara) return 'pronta';
  if (ler(SOLTA)) return 'solta';
  return !E().chave ? 'vazia' : naoAbre === E().chave ? 'perdida' : 'trancada';
}
export async function guardar(k) {
  if (!segredo) throw new Error('Confirme a senha da conta para guardar a chave.');
  const v = naVida(), p = await fechar(k, segredo, dono);
  if (v !== naVida()) throw new Error('Você saiu da conta.');
  clara = k; por(p); tirar(SOLTA);
}
export function apagarChave() { clara = ''; tirar(SOLTA); por(''); }
export async function esvaziar() { segredo = null; dono = ''; clara = ''; lida = null; naoAbre = ''; try { await banco('readwrite', l => l.clear()); } catch {} }
