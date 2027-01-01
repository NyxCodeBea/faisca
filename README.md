# Faísca

App pessoal para aprender IA do zero, uma coisinha por dia, com uma vaga-lume.

- `js/conteudo.js`: junta tudo o que se ensina. `js/aulas.js` (aulas 1 a 7), `js/aulas2.js` (8 a 18, prompt e agente), `js/aulas3.js` (19 a 26, dados, documentos, testes, segurança e custo) e `js/ideias.js` (o método de cada ideia: tipo de exercício, gabarito, níveis, palpites, erros para achar e casos do desafio).
- Regras do método em `js/estado.js`: 3 níveis, "aprendida" só depois de explicar sozinha em 3 dias diferentes, volta em 1, 3, 7, 16 e 35 dias, até 5 revisões por dia, friozinho primeiro.
- `js/app.js`: telas. `js/arte.js`: desenhos. `js/estado.js`: progresso e regras do método.
- `js/nuvem.js`: login e sincronização (Supabase, tabela `faisca_progress`, protegida por conta; mesmo login do Traço e do Passinho).
- Sem entrar na conta, o app mostra só a tela de entrada. Sair envia tudo para a nuvem e apaga do aparelho só o que começa com `faisca.`, e volta tudo no próximo login. A proteção da página (CSP) fica em `index.html`: endereço novo precisa entrar lá.
- `js/cofre.js`: chave do Gemini criptografada no aparelho (AES-GCM 256, segredo criado da senha com PBKDF2). Na nuvem só há o texto criptografado.
- `js/ia.js`: conversa com o Gemini. A chave nunca fica neste repositório.
- `ferramentas/noticias.py` e `.github/workflows/noticias.yml`: todo dia juntam manchetes de IA em `noticias.json`. O app escolhe uma e explica no nível da aluna.
- `sw.js`: funcionamento sem internet. Só mexe em caches que começam com `faisca-`.

Ao publicar uma mudança, suba `VERSAO` em `js/app.js` e em `sw.js`.

Fonte: M PLUS Rounded 1c (SIL Open Font License).
