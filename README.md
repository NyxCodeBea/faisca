# Faísca

App pessoal para aprender IA do zero, uma coisinha por dia, com uma vaga-lume.

- `js/aulas.js`: aulas e `CONCEITOS` (o que volta na revisão). Para criar uma aula nova, acrescente em `AULAS`.
- `js/app.js`: telas. `js/arte.js`: desenhos. `js/estado.js`: progresso e aprendizado espaçado (1, 3, 7, 15 e 30 dias).
- `js/nuvem.js`: login e sincronização (Supabase, tabela `faisca_progress`, protegida por conta; mesmo login do Traço e do Passinho).
- Sem entrar na conta, o app mostra só a tela de entrada. Sair envia tudo para a nuvem e apaga do aparelho só o que começa com `faisca.`, menos a chave do Gemini, que fica guardada para a mesma conta. A proteção da página (CSP) fica em `index.html`: endereço novo precisa entrar lá.
- `js/ia.js`: Gemini. A chave fica só no aparelho, nunca neste repositório.
- `ferramentas/noticias.py` e `.github/workflows/noticias.yml`: todo dia juntam manchetes de IA em `noticias.json`. O app escolhe uma e explica no nível da aluna.
- `sw.js`: funcionamento sem internet. Só mexe em caches que começam com `faisca-`.

Ao publicar uma mudança, suba `VERSAO` em `js/app.js` e em `sw.js`.

Fonte: M PLUS Rounded 1c (SIL Open Font License).
