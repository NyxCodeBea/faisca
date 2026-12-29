// O método, ideia por ideia. Para cada uma:
// tipo: conceito | processo | comparacao | habilidade (define o exercício)
// pontos: o gabarito, o que não pode faltar. É só com isto que a IA confere. cuidado: o engano mais comum.
// n2: completo com pista. [frase com ___, respostas aceitas] | { ordem } | { caso, ops, porques } | { fraco, pista, pontos }  (em ops e porques, o primeiro é o certo)
// n3: explico sozinha. pergunta | [pergunta, pontos do caso]. Cada volta usa outra.
export const METODO = {
  c1a: { tipo: 'conceito', tema: 'como a IA aprende', pontos: ['A IA aprende vendo muitos exemplos'], cuidado: 'achar que alguém escreve cada resposta ou que ela já nasce sabendo',
    n2: [['A IA aprende vendo muitos ___.', ['exemplos', 'exemplo']], ['Para ensinar o que é uma flor, eu mostro muitas ___ de flores.', ['fotos', 'imagens', 'figuras']]],
    n3: ['Como a IA aprende?', 'Seu vizinho acha que a IA já nasce sabendo tudo. O que você conta para ele?', 'Quero uma IA que reconheça pizzas. Como ela aprenderia?'] },
  c1b: { tipo: 'conceito', tema: 'por que os exemplos precisam ser variados', pontos: ['Exemplos variados ensinam melhor', 'Se for tudo igual, ela estranha o que é diferente'],
    n2: [['Se todos os exemplos são iguais, a IA estranha o que é ___.', ['diferente', 'novo']], ['Para ensinar bem, os exemplos precisam ser ___.', ['variados', 'diferentes', 'diversos']]],
    n3: ['Por que não adianta mostrar mil vezes a mesma foto?', 'Uma IA só viu cachorro grande. O que acontece quando ela vê um pequenininho, e por quê?', 'Você vai ensinar uma IA a reconhecer bolos. Que fotos você escolhe, e por quê?'] },
  c1c: { tipo: 'conceito', tema: 'o que é a IA', pontos: ['A IA é um programa de computador', 'Ela acha o que se repete nos exemplos'], cuidado: 'achar que é uma pessoa ou uma mágica',
    n2: [['A IA não é mágica nem pessoa. Ela é um ___ de computador.', ['programa', 'sistema', 'software']], ['A IA procura nos exemplos aquilo que se ___.', ['repete', 'repetem']]],
    n3: ['O que é a IA?', 'Uma criança pergunta se mora alguém dentro do celular. O que você responde?', 'O e-mail separa sozinho a propaganda chata. O que a IA dele fez para conseguir?'] },
  c2a: { tipo: 'conceito', tema: 'por que a IA erra com coisa rara', pontos: ['A IA erra mais com o que é diferente do que ela já viu'],
    n2: [['A IA tropeça quando vê algo ___ do que já conhecia.', ['diferente', 'novo']], ['O pinguim confundiu a IA porque ela só tinha visto aves que ___.', ['voam', 'voavam', 'voar']]],
    n3: ['Quando a IA tem mais chance de errar?', 'Uma IA treinada com frutas do mercado vê uma fruta rara da floresta. O que acontece, e por quê?', 'Por que a IA errou com o pinguim?'] },
  c2b: { tipo: 'conceito', tema: 'o que é alucinação', pontos: ['A IA pode inventar algo que não é verdade', 'Ela fala com certeza mesmo quando está errada'], cuidado: 'achar que ela mente de propósito ou que falar com certeza é prova',
    n2: [['Quando a IA inventa algo que não existe, isso se chama ___.', ['alucinação', 'alucinar', 'alucinacoes']], ['A IA pode estar errada e mesmo assim falar com muita ___.', ['certeza', 'confianca', 'seguranca']]],
    n3: ['O que é alucinação na IA?', 'Sua amiga recebeu da IA o nome de um livro que não existe. Explique para ela o que houve.', 'A IA respondeu toda confiante. Por que isso não basta para acreditar?'] },
  c2c: { tipo: 'habilidade', texto: true, tema: 'o que conferir', pontos: ['Coisa importante se confere em outro lugar confiável'],
    n2: [['Se a informação é importante, eu ___ em outro lugar.', ['confiro', 'conferir', 'verifico', 'checo', 'confirmo']], ['Dose de remédio eu confiro com o médico ou o ___.', ['farmacêutico', 'farmacia', 'farmaceutica']]],
    n3: ['Quando você confere o que a IA disse, e onde?', ['A IA disse que o prazo do imposto é sexta. O que você faz, e por quê?', ['Conferir o prazo em um lugar confiável, como o site oficial ou o contador']], ['A IA citou uma lei para você pôr em um contrato. O que você faz antes?', ['Conferir a lei em uma fonte oficial ou com um advogado antes de usar']]] },
  c3a: { tipo: 'processo', tema: 'como a IA escreve uma resposta', pontos: ['Ela escreve um pedacinho de cada vez', 'Ela escolhe o pedacinho que combina com o que veio antes'], cuidado: 'achar que ela copia uma resposta pronta',
    n2: [{ ordem: ['Lê o meu pedido', 'Vê quais pedacinhos combinam', 'Escolhe um', 'Repete até terminar'], dep: 'Pedacinho por pedacinho, sempre olhando o que veio antes.' }, ['A IA escreve adivinhando o ___ pedacinho.', ['próximo', 'seguinte']]],
    n3: ['Conte, sem olhar, as etapas de como a IA chega a uma resposta.', '"O gato bebeu o..." Conte o que a IA faz para terminar essa frase.', 'Por que dizemos que a IA adivinha, em vez de copiar?'] },
  c3b: { tipo: 'conceito', tema: 'o que é um token', pontos: ['Token é um pedacinho de texto'], cuidado: 'achar que é moeda ou senha, ou que é sempre uma palavra inteira',
    n2: [['A IA corta o texto em pedacinhos chamados ___.', ['tokens', 'token']], ['"Sor" e "vete" são dois tokens da mesma ___.', ['palavra']]],
    n3: ['O que é um token?', 'Alguém acha que token é uma moeda. Na IA, o que ele é?', 'Mostre como uma palavra comprida poderia virar tokens.'] },
  c3c: { tipo: 'conceito', tema: 'por que a resposta muda', pontos: ['Várias palavras podem combinar', 'A IA escolhe uma delas, e por isso a resposta pode mudar'],
    n2: [['A resposta muda porque várias palavras podem ___.', ['combinar', 'servir', 'encaixar']], ['Mesma pergunta, resposta diferente: isso é ___, não é defeito.', ['normal', 'comum', 'natural']]],
    n3: ['Por que a mesma pergunta pode ter respostas diferentes?', 'Sua amiga acha que a IA quebrou, porque a resposta mudou. O que você explica?', '"Meu sorvete preferido é de..." Por que a IA pode terminar de vários jeitos?'] },
  c4a: { tipo: 'conceito', tema: 'o que é um prompt', pontos: ['Prompt é o pedido que eu faço para a IA'], cuidado: 'confundir com a resposta da IA',
    n2: [['Prompt é o ___ que eu faço para a IA.', ['pedido', 'comando']], ['O pedido é meu. A ___ é da IA.', ['resposta']]],
    n3: ['O que é um prompt?', 'Seu pai ouviu a palavra prompt na TV. Como você explica para ele?', 'Qual é a diferença entre o prompt e a resposta?'] },
  c4b: { tipo: 'conceito', tema: 'por que pedido vago dá errado', pontos: ['Pedido vago traz resposta vaga', 'A IA precisa adivinhar o que eu não contei'],
    n2: [['Pedido vago, resposta ___.', ['vaga', 'vago', 'generica']], ['O que eu não conto, a IA tem que ___.', ['adivinhar', 'inventar', 'chutar']]],
    n3: ['Por que um pedido vago costuma dar errado?', '"Me fala de festa." Por que a resposta pode vir ruim?', 'Alguém pediu "faz um texto" e não gostou. O que aconteceu?'] },
  c4c: { tipo: 'processo', tema: 'como ajustar uma resposta', pontos: ['Ler a resposta', 'Dizer o que mudar'],
    n2: [{ ordem: ['Pedir', 'Ler a resposta', 'Dizer o que mudar', 'Usar'], dep: 'Pedir, ler, ajustar, usar.' }, ['Se não gostei, eu digo o que ___.', ['mudar', 'ajustar', 'trocar', 'melhorar']]],
    n3: ['A resposta não ficou boa. Conte o que você faz, passo a passo.', ['O texto veio comprido e com palavra difícil. O que você escreve para a IA?', ['Pedir que fique mais curto', 'Pedir palavras mais simples']], 'Por que dizer só "tá ruim" não ajuda a IA?'] },
  c5a: { tipo: 'habilidade', tema: 'o que um pedido bom precisa ter', pontos: ['Diz o que quer', 'Diz para quem é', 'Diz como quer, com jeito ou tamanho', 'Dá um detalhe que ajuda'],
    n2: [{ fraco: 'Escreva um convite para crianças.', pista: 'Faltam o como e um detalhe, como o dia da festa.', pontos: ['Diz para quem é', 'Diz como quer, com jeito ou tamanho', 'Dá um detalhe da festa'] }, { fraco: 'Faça uma lista curta de presentes.', pista: 'Para quem é? E que detalhe ajudaria, como o preço?', pontos: ['Diz que quer uma lista de presentes', 'Diz para quem é', 'Dá um detalhe, como preço ou gosto'] }],
    n3: ['Escreva um prompt para avisar os clientes de uma pizzaria sobre um sabor novo.', 'Escreva um prompt para pedir uma mensagem de aniversário para alguém da sua família.', 'Escreva um prompt para pedir ideias de almoço para esta semana.'] },
  c5b: { tipo: 'conceito', tema: 'por que mostrar um exemplo', pontos: ['O exemplo mostra o jeito que eu quero'],
    n2: [['Quando eu mostro um ___, a IA vê o jeito que eu quero.', ['exemplo', 'modelo']], ['Para ela escrever do meu jeito, eu mostro um texto ___.', ['meu', 'escrito por mim']]],
    n3: ['Por que mostrar um exemplo no pedido ajuda?', 'Você quer legendas com o seu jeito de escrever. O que você põe no pedido, e por quê?', 'Dizer "capricha" ou mostrar um exemplo: o que ajuda mais, e por quê?'] },
  c5c: { tipo: 'conceito', tema: 'como dizer o jeito da resposta', pontos: ['Eu posso dizer o tamanho, o tom ou o formato da resposta'],
    n2: [['"Em até 3 frases" diz o ___ da resposta.', ['tamanho', 'comprimento']], ['"Em uma lista" diz o ___ da resposta.', ['formato', 'jeito']]],
    n3: ['O que dá para combinar com a IA sobre o jeito da resposta?', 'Você quer algo curtinho e alegre. Como diz isso no pedido?', 'Por que "em até 3 frases" é melhor do que "curtinho"?'] },
  c6a: { tipo: 'conceito', tema: 'a mochila da conversa', pontos: ['A IA usa o que está na conversa', 'Cabe uma quantidade limitada, e conversa muito longa perde coisas'],
    n2: [['A mochila da conversa se chama janela de ___.', ['contexto']], ['Quando a conversa fica enorme, a mochila ___.', ['enche', 'encheu', 'lota', 'transborda']]],
    n3: ['O que é a mochila da conversa?', 'A conversa ficou enorme e a IA esqueceu o começo. Explique por quê.', 'O que a IA consegue ver quando responde para você?'] },
  c6b: { tipo: 'processo', tema: 'como mudar de conversa', pontos: ['Conversa nova começa quase vazia', 'Eu conto de novo o que é importante'],
    n2: [{ ordem: ['Pedir um resumo', 'Copiar o resumo', 'Abrir a conversa nova', 'Colar e continuar'], dep: 'Assim o assunto vai junto para a mochila nova.' }, ['Em uma conversa nova, eu ___ de novo o que é importante.', ['conto', 'explico', 'digo', 'falo', 'escrevo']]],
    n3: ['Conte, sem olhar, como você leva um assunto para uma conversa nova.', 'Você abriu uma conversa nova e disse "continua". Por que não deu certo?', 'O que você conta quando começa uma conversa nova, e por quê?'] },
  c6c: { tipo: 'comparacao', tema: 'o que não entra na conversa', pontos: ['Senha, documento e cartão não entram', 'Segredo de outra pessoa também não entra'],
    n2: [{ caso: 'Você quer ajuda para responder um cliente. A mensagem dele tem o CPF.', ops: ['Tirar o CPF antes de colar', 'Colar tudo como está'], porques: ['O CPF é segredo dele, e a ajuda não precisa disso', 'O texto fica mais curto', 'A IA não sabe ler números'] }, ['A ___ do banco nunca entra na conversa.', ['senha']]],
    n3: ['O que nunca entra na conversa com a IA, e por quê?', ['Um cliente mandou nome, telefone e reclamação. O que você tira antes de pedir ajuda, e por quê?', ['Tirar os dados que identificam o cliente, como nome e telefone', 'Porque são dados de outra pessoa']], ['Você quer ajuda para entender uma conta do cartão. O que pode e o que não pode ir?', ['O número do cartão e os documentos não podem ir', 'A dúvida ou os valores podem ir sem os dados pessoais']]] },
  c7a: { tipo: 'conceito', tema: 'quem decide', pontos: ['Quem decide sou eu', 'O que eu publico é minha responsabilidade, então eu leio antes'],
    n2: [['A IA ajuda, mas quem ___ sou eu.', ['decide', 'manda', 'escolhe']], ['Antes de publicar, eu ___ e ajusto.', ['leio', 'confiro', 'reviso']]],
    n3: ['Quem é responsável por um texto feito com a IA, e por quê?', 'Saiu um erro em um post feito com a IA. De quem é a responsabilidade?', 'A IA deu três ideias. O que você faz com elas?'] },
  c7b: { tipo: 'comparacao', tema: 'a diferença entre um prompt e um agente', pontos: ['O prompt é um pedido, e a IA só responde', 'O agente usa ferramentas para cumprir uma tarefa'], cuidado: 'achar que o agente é um robô de metal ou que nunca erra',
    n2: [{ caso: 'Você quer que a IA olhe a agenda e marque o dentista.', ops: ['Agente', 'Prompt só'], porques: ['Precisa usar uma ferramenta, que é a agenda', 'O pedido é curto', 'É assunto de saúde'] }, { caso: 'Você quer três ideias de nome para uma loja.', ops: ['Prompt só', 'Agente'], porques: ['Basta responder, sem usar ferramenta', 'Nome é coisa séria', 'Agente é mais caro'] }],
    n3: ['Qual é a diferença entre um prompt e um agente?', ['Caso: toda manhã, ler as mensagens e separar as urgentes. Prompt ou agente? Diga por quê.', ['Escolher agente', 'Porque precisa usar ferramentas ou fazer a tarefa sozinho, como ler as mensagens']], ['Caso: reescrever um bilhete com mais carinho. Prompt ou agente? Diga por quê.', ['Escolher prompt', 'Porque basta responder com um texto, sem usar ferramentas']]] },
};

// O que as 7 primeiras aulas ganham: o palpite no começo, onde a comparação acaba (depois do passo indicado) e o gabarito do fim.
export const COMPLETA = {
  1: { palpite: ['Como você acha que a IA aprende?', ['Vendo muitos exemplos', 'Alguém escreve cada resposta', 'Ela já nasce sabendo']], limite: 'Uma criança aprende gato com poucos exemplos, e ela brinca, sente e cheira. A IA precisa de **muitos** exemplos e não sente nada.', apos: 3, fim: { c: 'c1a' } },
  2: { palpite: ['Se a IA fala com muita certeza, ela está certa?', ['Nem sempre', 'Sempre', 'Só de dia']], limite: 'A amiga que inventa **sabe** que está inventando. A IA não sabe: ela só junta palavras que combinam.', apos: 7, fim: { c: 'c2b', pontos: ['A IA pode errar ou inventar, mesmo falando com certeza', 'Coisa importante se confere em outro lugar'] } },
  3: { palpite: ['Como a IA escreve uma frase?', ['Um pedacinho de cada vez', 'Copia uma frase pronta', 'Uma pessoa digita']], limite: 'Você termina a frase pensando no que ela **quer dizer**. A IA faz conta do que mais combina, sem viver nada daquilo.', apos: 3, fim: { c: 'c3a' } },
  4: { palpite: ['O que será um prompt?', ['O pedido que eu faço', 'A resposta da IA', 'Um tipo de robô']], limite: 'A moça da sorveteria vê a sua cara e **pergunta de volta**. A IA muitas vezes nem pergunta: já responde do jeito que entendeu.', apos: 4, fim: { c: 'c4a' } },
  5: { palpite: ['O que mais ajuda um pedido?', ['Dizer para quem é e como eu quero', 'Escrever tudo em maiúsculas', 'Pedir bem rápido']], limite: 'A vovó já conhece a família e o seu gosto. A IA **não conhece ninguém**: até o que parece óbvio você precisa contar.', apos: 1, fim: { c: 'c5a', solo: false, pontos: ['O que eu quero', 'Para quem é', 'Como eu quero', 'Os detalhes que ajudam'] } },
  6: { palpite: ['A IA lembra de tudo o que você já disse?', ['Não, só do que está com ela na conversa', 'Sim, para sempre', 'Só se você gritar']], limite: 'Da mochila você sabe o que caiu. A IA **não avisa** quando perdeu o começo: ela continua como se nada tivesse acontecido.', apos: 2, fim: { c: 'c6a' } },
  7: { palpite: ['O que um agente faz a mais que uma conversa?', ['Usa ferramentas para cumprir uma tarefa', 'Fala mais alto', 'Nunca erra']], limite: 'Chamamos o agente de ajudante, mas ajudante **percebe** quando algo está estranho. O agente só segue o que foi combinado.', apos: 7, fim: { c: 'c7a', pontos: ['A IA aprende com exemplos', 'A IA pode errar, então eu confiro o importante', 'Quem decide sou eu'] } },
};

// Treino de desconfiança: uma frase destas respostas de IA está errada. [ideia, pergunta, frases, qual está errada, por quê]
export const ERROS = [
  ['c1a', 'Como você aprende?', ['Eu aprendo vendo muitos exemplos.', 'Eu sou um programa de computador.', 'Eu sinto saudade dos textos que li.'], 2, 'A IA não sente nada. Ela só aprendeu a juntar palavras.'],
  ['c2b', 'Posso confiar em você?', ['Eu posso errar.', 'Quando eu falo com certeza, é sempre verdade.', 'Vale conferir o que é importante.'], 1, 'Falar com certeza não é prova. Ela pode inventar com muita confiança.'],
  ['c3b', 'O que é um token?', ['Token é um pedacinho de texto.', 'Uma palavra pode virar mais de um token.', 'Token é a senha que você usa para entrar.'], 2, 'Na IA, token é um pedacinho de texto, não uma senha.'],
  ['c6a', 'Você lembra de tudo?', ['Eu lembro de tudo, por maior que seja a conversa.', 'Eu uso o que está na nossa conversa.', 'Em uma conversa nova, conte de novo o que importa.'], 0, 'A mochila tem tamanho. Conversa muito longa perde o começo.'],
  ['c7b', 'O que é um agente?', ['Um agente pode usar ferramentas.', 'Um agente nunca erra.', 'Um agente precisa de ordens claras.'], 1, 'Agente também erra. Por isso ele precisa de regras e de alguém que confira.'],
  ['c4b', 'Como pedir melhor?', ['Conte para quem é o texto.', 'Diga o tamanho que você quer.', 'Não explique nada: eu leio a sua mente.'], 2, 'A IA não lê mente. O que você não conta, ela adivinha.'],
];

// Casos novos do desafio da semana. [caso, gabarito, um jeito de responder]
export const CASOS = [
  ['Uma padaria pediu para a IA: "faz um post". Veio um texto sem graça. O que aconteceu, e como você arruma?', ['O pedido estava vago', 'Dizer detalhes, como para quem é, o que divulgar ou o jeito do texto'], 'O pedido estava vago e a IA teve que adivinhar. Eu diria o que é a novidade, para quem é o post e o jeito do texto.'],
  ['A IA indicou uma pesquisa com nome e ano. Você vai colocar isso em uma apresentação. O que você faz antes?', ['Conferir se a pesquisa existe em outro lugar', 'Porque a IA pode inventar'], 'Eu procuro a pesquisa em um lugar confiável, porque a IA pode ter inventado o nome e o ano.'],
  ['Depois de uma conversa enorme, a IA esqueceu o nome da campanha. Por quê, e o que você faz?', ['A conversa ficou maior do que cabe', 'Contar de novo o que é importante ou levar um resumo para outra conversa'], 'A mochila encheu e o começo caiu. Eu conto o nome de novo ou começo outra conversa com um resumo.'],
  ['Uma loja quer responder clientes à noite, consultando o estoque. Isso é só um prompt ou é um agente? Por quê?', ['É um agente', 'Porque precisa usar uma ferramenta, como o estoque ou as mensagens'], 'É um agente, porque ele precisa olhar o estoque e responder às mensagens. Isso é usar ferramentas.'],
  ['Uma IA que só viu fotos de dia precisa reconhecer carros à noite. O que pode acontecer, e como melhorar?', ['Ela pode errar, porque é diferente do que ela viu', 'Mostrar também exemplos à noite'], 'Ela pode errar, porque nunca viu carro à noite. Eu mostraria muitos exemplos à noite também.'],
  ['Uma amiga quer colar o contrato de um cliente na IA para resumir. O que você aconselha?', ['Tirar os dados pessoais do cliente antes', 'Conferir o resumo, porque a IA pode errar'], 'Eu diria para tirar nome, CPF e endereço antes, e conferir o resumo com o contrato.'],
];
