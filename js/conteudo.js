// Junta tudo o que se ensina: as 7 primeiras aulas (aulas.js), o método de cada ideia (ideias.js) e a segunda parte (aulas2.js).
import { AULAS as A1, CONCEITOS as C1 } from './aulas.js';
import { AULAS2, CONCEITOS2 } from './aulas2.js';
import { AULAS3, CONCEITOS3 } from './aulas3.js';
import { METODO, COMPLETA, ERROS, CASOS } from './ideias.js';
export { ERROS, CASOS };
export const CONCEITOS = {}, AULAS = {};
for (const c in C1) CONCEITOS[c] = { ...C1[c], ...METODO[c] };
Object.assign(CONCEITOS, CONCEITOS2, CONCEITOS3);
for (const k in A1) {
  const x = COMPLETA[k], passos = A1[k].passos.map(p => p.t === 'explica' ? { ...p, exemplo: p.guia, ...x.fim } : p);
  passos.splice(x.apos + 1, 0, { t: 'conta', ti: 'Onde a comparação acaba', arte: 'lupa', txt: [x.limite], confere: true, b: 'Entendi' });
  AULAS[k] = { ...A1[k], passos: [{ t: 'palpite', ti: 'Dê o seu palpite', perg: x.palpite[0], ops: x.palpite[1] }, ...passos] };
}
Object.assign(AULAS, AULAS2, AULAS3);
export const ULTIMA = Object.keys(AULAS).length;
export const PARTES = { 1: 'Entender a IA', 8: 'Prompt bem feito', 15: 'Seu primeiro agente', 19: 'IA bem cuidada' };
export const DEPOIS = [['Junto com o Passinho', 'Automações com Python'], ['Mais adiante', 'Programar com a ajuda de um agente'], ['No fim', 'Um agente completo para um projeto seu']];
