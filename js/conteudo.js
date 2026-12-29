// Junta tudo o que se ensina: as 7 primeiras aulas (aulas.js), o método de cada ideia (ideias.js) e a segunda parte (aulas2.js).
import { AULAS as A1, CONCEITOS as C1 } from './aulas.js';
import { AULAS2, CONCEITOS2 } from './aulas2.js';
import { METODO, COMPLETA, ERROS, CASOS } from './ideias.js';
export { ERROS, CASOS };
export const CONCEITOS = {}, AULAS = {};
for (const c in C1) CONCEITOS[c] = { ...C1[c], ...METODO[c] };
Object.assign(CONCEITOS, CONCEITOS2);
for (const k in A1) {
  const x = COMPLETA[k], passos = A1[k].passos.map(p => p.t === 'explica' ? { ...p, exemplo: p.guia, ...x.fim } : p);
  passos.splice(x.apos + 1, 0, { t: 'conta', ti: 'Onde a comparação acaba', arte: 'lupa', txt: [x.limite], confere: true, b: 'Entendi' });
  AULAS[k] = { ...A1[k], passos: [{ t: 'palpite', ti: 'Dê o seu palpite', perg: x.palpite[0], ops: x.palpite[1] }, ...passos] };
}
Object.assign(AULAS, AULAS2);
export const ULTIMA = Object.keys(AULAS).length;
export const PARTES = { 1: 'Entender a IA', 8: 'Prompt bem feito', 15: 'Seu primeiro agente' };
export const DEPOIS = [['Depois do agente', 'Dar documentos para a IA consultar'], ['Mais adiante', 'Conferir, cuidar da segurança e do custo'], ['Junto com o Passinho', 'Automações com Python'], ['No fim', 'Um agente completo para um projeto seu']];
