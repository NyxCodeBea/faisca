// Conta e sincronização (Supabase). A chave abaixo é PÚBLICA e pode ficar no código:
// quem protege os dados é a regra do banco, em que cada conta só lê e grava a própria linha.
import * as cofre from './cofre.js';
import { E, trocar, juntar, aoSalvar, dia, limpar, dono, donoMudou, virarDono, naVida } from './estado.js';
const URL_ = 'https://hxskchxnljvkictkpgih.supabase.co';
const PUB = 'sb_publishable_kW43IRyYvWK1XbEkf2377Q_8sEGq1aX';
const SK = 'faisca.nuvem', TAB = '/rest/v1/faisca_progress';
let sess = null, aviso = '', rodando = null, denovo = false, relogio = null, mudou = 0;
try { sess = JSON.parse(localStorage.getItem(SK)); } catch {}
// Quem já estava dentro antes da versão 1.1.0 ainda não tinha dono marcado: o número da conta vem no próprio acesso.
if (sess && !dono()) { try { virarDono(JSON.parse(atob(sess.a.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub || ''); } catch {} }
const ouvintes = [];
export const aoSincronizar = f => ouvintes.push(f);
const avisar = novo => ouvintes.forEach(f => f(novo));
const guardar = () => { if (donoMudou()) return; try { sess ? localStorage.setItem(SK, JSON.stringify(sess)) : localStorage.removeItem(SK); } catch {} };
export const conta = () => sess && { email: sess.email };

async function pedir(url, op = {}) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
  try { return await fetch(URL_ + url, { ...op, signal: op.keepalive ? undefined : c.signal, headers: { apikey: PUB, 'Content-Type': 'application/json', ...op.headers } }); }
  finally { clearTimeout(t); }
}
function abrirSessao(j) { sess = { a: j.access_token, r: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, email: j.user?.email || sess?.email || '', ult: sess?.ult || 0 }; guardar(); }
async function ficha() {
  if (Date.now() < sess.exp - 60000) return sess.a;
  const r = await pedir('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: sess.r }) });
  if (r.ok) { abrirSessao(await r.json()); return sess.a; }
  if (r.status === 400 || r.status === 401 || r.status === 403) {
    // outra aba pode ter renovado o acesso antes: usa o que ela guardou, em vez de desconectar
    try { const s = JSON.parse(localStorage.getItem(SK)); if (s && s.r !== sess.r && !donoMudou()) { sess = s; return ficha(); } } catch {}
    sess = null; guardar(); throw new Error('Entre de novo na sua conta.');
  }
  throw new Error('nuvem ' + r.status);
}
export async function entrar(email, senha) {
  let r; const v = naVida();
  try { r = await pedir('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: email.trim(), password: senha }) }); }
  catch { throw new Error('Sem internet agora. Tente de novo.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const m = String(j.msg || j.error_description || j.message || '').toLowerCase();
    throw new Error(m.includes('invalid login') ? 'E-mail ou senha errados. Confira e tente de novo.' : m.includes('not confirmed') ? 'Falta confirmar o e-mail na sua caixa de entrada.' : r.status === 429 ? 'Muitas tentativas. Espere alguns minutos.' : 'Não deu certo agora. Tente de novo.');
  }
  // Conta diferente da que usou este aparelho: apaga o que ficou, para uma pessoa nunca ver nem herdar nada da outra.
  if (v !== naVida()) throw new Error('Você saiu da conta.');
  const id = j.user?.id || '';
  if (!id) throw new Error('A nuvem respondeu errado. Tente de novo.');
  if (dono() && dono() !== id) { limpar(); mudou = 0; sess = null; await cofre.esvaziar(); }
  virarDono(id); abrirSessao(j); await sincronizar();
  if (!sess) return;
  try { await cofre.destrancar(senha, id); } catch {}
  if (mudou) await sincronizar(); // a chave criptografada sobe já
}
// Pede a senha de novo para abrir o cofre da chave neste aparelho.
export async function confirmar(senha) {
  if (!sess) throw new Error('Entre de novo na sua conta.');
  try { await entrar(sess.email, senha); } catch (e) { throw /^E-mail ou senha/.test(e.message) ? new Error('Senha errada. É a mesma que você usa para entrar no app.') : e; }
}
// Sair: primeiro garante que tudo subiu, depois apaga tudo deste aparelho. Ao entrar de novo, volta tudo, até a chave.
// Chave antiga, ainda sem criptografia, não subiu: a tela pede a senha antes, para ligar a chave à conta.
export async function sair() {
  clearTimeout(relogio); if (rodando) await rodando; await sincronizar(); clearTimeout(relogio);
  if (!sess) throw new Error('Entre de novo na sua conta.'); // acesso venceu: trava, mas não apaga nada
  if (aviso || mudou) throw new Error('Preciso de internet para guardar tudo antes de sair. Tente de novo daqui a pouco.');
  if (cofre.situacao() === 'solta') throw new Error('Confirme a senha para guardar a sua chave antes de sair.');
  const a = sess.a; sess = null; guardar(); limpar(); visto = ''; await cofre.esvaziar();
  pedir('/auth/v1/logout?scope=local', { method: 'POST', headers: { Authorization: 'Bearer ' + a } }).catch(() => {});
}
// A senha é a mesma do Traço, e é lá que a senha nova é criada.
export async function esqueci(email) { await pedir('/auth/v1/recover?redirect_to=' + encodeURIComponent('https://nyxcodebea.github.io/traco/'), { method: 'POST', body: JSON.stringify({ email: email.trim() }) }); }

// Pergunta à nuvem se o acesso ainda vale. Se foi cancelado, a renovação é recusada e o app trava, sem apagar nada.
async function conferir() {
  const a = await ficha(), r = await pedir('/auth/v1/user', { headers: { Authorization: 'Bearer ' + a } });
  if (r.status !== 401 && r.status !== 403) return a;
  sess.exp = 0; return ficha();
}
// Grava só se a nuvem ainda estiver como este aparelho viu por último: um aparelho nunca passa por cima do que outro salvou.
let visto = '';
async function enviar(a, keepalive) {
  const quando = new Date().toISOString(), op = { keepalive, body: JSON.stringify({ data: E(), updated_at: quando }) }, h = { Authorization: 'Bearer ' + a };
  const r = visto ? await pedir(`${TAB}?updated_at=eq.${encodeURIComponent(visto)}&select=updated_at`, { ...op, method: 'PATCH', headers: { ...h, Prefer: 'return=representation' } })
    : await pedir(TAB, { ...op, method: 'POST', headers: { ...h, Prefer: 'return=minimal' } });
  if (r.status === 409 || (r.ok && visto && !(await r.json()).length)) return false; // outro aparelho gravou antes
  if (!r.ok) throw new Error('envio ' + r.status);
  visto = quando; return true;
}
export function sincronizar() {
  if (!sess) return Promise.resolve();
  if (rodando) { denovo = true; return rodando; }
  rodando = (async () => {
    let novo = false;
    try {
      for (let vez = 1; ; vez++) {
        const a = await (vez === 1 ? conferir() : ficha());
        const r = await pedir(TAB + '?select=data,updated_at', { headers: { Authorization: 'Bearer ' + a } });
        if (!r.ok) throw new Error('busca ' + r.status);
        const linha = (await r.json())[0], la = linha?.data; visto = linha?.updated_at || '';
        if (la) { const antes = JSON.stringify(E()), junto = juntar(E(), la); if (JSON.stringify(junto) !== antes) { novo = true; trocar(junto); await cofre.carregar(); } }
        const v = mudou;
        if (!sess) break;
        if (await enviar(a)) { if (v === mudou) mudou = 0; sess.ult = Date.now(); guardar(); break; }
        if (vez === 4) throw new Error('nuvem ocupada');
      }
      aviso = '';
    } catch (e) { aviso = !sess ? e.message : navigator.onLine === false ? 'Sem internet. Está salvo no aparelho e vai para a nuvem depois.' : 'A nuvem não respondeu. Está salvo no aparelho; tento de novo sozinho.'; }
    rodando = null; avisar(novo);
    if (denovo) { denovo = false; agendar(500); }
  })();
  return rodando;
}
const agendar = ms => { clearTimeout(relogio); relogio = setTimeout(sincronizar, ms); };
aoSalvar(() => { mudou++; if (sess) agendar(2500); });
document.addEventListener('visibilitychange', () => {
  if (!sess) return;
  if (!document.hidden) return void sincronizar();
  if (mudou && Date.now() < sess.exp - 5000 && JSON.stringify(E()).length < 60000) { clearTimeout(relogio); const v = mudou; enviar(sess.a, true).then(foi => { if (foi && v === mudou) mudou = 0; }).catch(() => {}); }
});
addEventListener('online', () => sincronizar());
export function situacao() {
  if (!sess) return aviso || 'Salvo só neste aparelho.';
  if (rodando) return 'Sincronizando...';
  if (aviso) return aviso;
  if (!sess.ult) return 'Ainda não sincronizado.';
  const d = new Date(sess.ult);
  return `Salvo na nuvem ${dia(d) === dia() ? 'hoje' : 'em ' + d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.`;
}
