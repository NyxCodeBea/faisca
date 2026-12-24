# Faísca

App pessoal para aprender IA do zero, uma coisinha por dia, com uma vaga-lume.

- `js/aulas.js`: aulas e `CONCEITOS` (o que volta na revisão). Para criar uma aula nova, acrescente em `AULAS`.
- `js/app.js`: telas. `js/arte.js`: desenhos. `js/estado.js`: progresso e aprendizado espaçado (1, 3, 7, 15 e 30 dias).
- `js/nuvem.js`: login e sincronização (Supabase, tabela `faisca_progress`, protegida por conta; mesmo login do Traço e do Passinho).
- Sem entrar na conta, o app mostra só a tela de entrada. Sair envia tudo para a nuvem e apaga do aparelho só o que começa com `faisca.`, e volta tudo no próximo login. A proteção da página (CSP) fica em `index.html`: endereço novo precisa entrar lá.
- `js/cofre.js`: chave do Gemini criptografada no aparelho (AES-GCM 256, segredo criado da senha com PBKDF2). Na nuvem só há o texto criptografado.
- `js/ia.js`: conversa com o Gemini. A chave nunca fica neste repositório.
- `ferramentas/noticias.py` e `.github/workflows/noticias.yml`: todo dia juntam manchetes de IA em `noticias.json`. O app escolhe uma e explica no nível da aluna.
- `sw.js`: funcionamento sem internet. Só mexe em caches que começam com `faisca-`.

Ao publicar uma mudança, suba `VERSAO` em `js/app.js` e em `sw.js`.

Fonte: M PLUS Rounded 1c (SIL Open Font License).
