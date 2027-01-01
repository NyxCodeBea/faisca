// O conteúdo do Faísca. Cada aula tem uns 5 minutos e uma ideia principal.
// Passos: conta, toque, escolha, separar, palavra, ordem, montar, ia, explica. Em "escolha", a primeira opção é a certa (a tela embaralha).
// CONCEITOS são o que volta na revisão espaçada, sempre com uma pergunta diferente.
export const CONCEITOS = {
  c1a: { fase: 1, ideia: 'A IA aprende vendo muitos exemplos.', p: [
    ['Como a IA aprende o que é um gato?', ['Vendo muitas fotos de gatos', 'Alguém liga e ela já sabe tudo', 'Ela sente que é um gato']],
    ['Quero uma IA que reconheça flores. O que eu dou para ela?', ['Muitas fotos de flores', 'Um abraço bem apertado', 'Uma foto do mar']],
    ['O que é um exemplo, para a IA?', ['Uma coisinha que ela vê para aprender', 'Uma nota que ela tira', 'Um botão do computador']]] },
  c1b: { fase: 1, ideia: 'Exemplos variados ensinam melhor.', p: [
    ['Só mostrei gatos laranja. O que pode acontecer?', ['Ela estranhar um gato cinza', 'Ela aprender a latir', 'Ela ficar cansada']],
    ['Qual coleção ensina melhor o que é cachorro?', ['Cachorros grandes, pequenos e de várias cores', 'Mil fotos do mesmo cachorro', 'Uma foto só, bem bonita']]] },
  c1c: { fase: 1, ideia: 'IA é um programa que acha jeitinhos que se repetem.', p: [
    ['A IA é...', ['Um programa de computador', 'Uma pessoa escondida', 'Uma mágica']],
    ['A Faísca viu orelha pontuda e bigode em todo gato. O que ela achou?', ['Um jeitinho que se repete', 'Um segredo dos gatos', 'Uma foto estragada']]] },
  c2a: { fase: 2, ideia: 'A IA erra quando vê algo diferente do que já viu.', p: [
    ['A IA só viu passarinhos que voam. Por que ela erra com o pinguim?', ['Ele é diferente dos exemplos dela', 'Ela não gosta de frio', 'O pinguim se mexeu']],
    ['Quando a IA tem mais chance de errar?', ['Com algo raro, que ela quase não viu', 'Com algo que ela viu mil vezes', 'De manhã cedo']]] },
  c2b: { fase: 2, ideia: 'A IA pode inventar e falar com muita certeza.', p: [
    ['A IA respondeu toda confiante. Então está certo?', ['Não. Ela pode inventar com certeza na voz', 'Sim, confiança é prova', 'Sim, se o texto for comprido']],
    ['Quando a IA inventa uma coisa que não existe, isso se chama...', ['Alucinação', 'Soneca', 'Tradução']]] },
  c2c: { fase: 2, ideia: 'Coisa importante, eu confiro em outro lugar.', p: [
    ['A IA disse a dose de um remédio. O que eu faço?', ['Confiro com médico ou farmacêutico', 'Tomo logo', 'Pergunto para ela se tem certeza e pronto']],
    ['Qual destes eu preciso conferir?', ['O prazo de um imposto', 'Um apelido para o meu gato', 'Uma ideia de historinha']]] },
  c3a: { fase: 3, ideia: 'A IA de conversa escreve adivinhando o próximo pedacinho.', p: [
    ['Como a IA de conversa escreve uma frase?', ['Adivinha um pedacinho de cada vez', 'Copia a frase pronta de um livro', 'Pede para uma pessoa digitar']],
    ['"Era uma vez uma..." Por que a IA pode dizer "princesa"?', ['Porque combina muito com o que veio antes', 'Porque ela conhece uma princesa', 'Porque é a palavra mais curta']]] },
  c3b: { fase: 3, ideia: 'Os pedacinhos de texto se chamam tokens.', p: [
    ['O que é um token?', ['Um pedacinho de texto', 'Uma moeda de verdade', 'Uma senha secreta']],
    ['A palavra "borboleta" pode virar o quê, lá dentro da IA?', ['Alguns pedacinhos, os tokens', 'Um desenho', 'Um som']]] },
  c3c: { fase: 3, ideia: 'A mesma pergunta pode ter respostas diferentes.', p: [
    ['Fiz a mesma pergunta duas vezes e vieram respostas diferentes. Isso é...', ['Normal: ela sorteia entre palavras que combinam', 'Defeito do celular', 'Sinal de que ela está brava']],
    ['Por que a IA nem sempre repete a mesma frase?', ['Várias palavras podem combinar, e ela escolhe uma', 'Ela esquece o português', 'Ela tem preguiça']]] },
  c4a: { fase: 4, ideia: 'Prompt é o pedido que eu faço para a IA.', p: [
    ['O que é um prompt?', ['O pedido que eu faço para a IA', 'A resposta da IA', 'O nome de um robô']],
    ['Qual destes é um prompt?', ['"Me dê 3 ideias de lanche"', 'A bateria do celular', 'O barulho do teclado']]] },
  c4b: { fase: 4, ideia: 'Pedido vago, resposta vaga.', p: [
    ['Pedi "me ajuda com o almoço" e veio qualquer coisa. Por quê?', ['O pedido estava vago', 'A IA não come', 'Pedi rápido demais']],
    ['Qual pedido é mais claro?', ['Um almoço rápido, sem forno, para 2 pessoas', 'Um almoço', 'Comida, por favor']]] },
  c4c: { fase: 4, ideia: 'Não gostei? Eu digo o que mudar.', p: [
    ['A resposta veio comprida demais. O melhor é...', ['Dizer: "deixe com 3 frases"', 'Desistir', 'Mandar o mesmo pedido em maiúsculas']],
    ['Quem conversa bem com a IA...', ['Pede, olha e ajusta', 'Acerta sempre de primeira', 'Nunca responde']]] },
  c5a: { fase: 5, ideia: 'Pedido bom diz: o quê, para quem, como e detalhes.', p: [
    ['Quais são as 4 perguntinhas de um prompt bom?', ['O quê, para quem, como e detalhe', 'Onde, quanto, quando e por quê', 'Nome, idade, cidade e cor']],
    ['"Escreva um convite." O que falta?', ['Para quem é e quando é a festa', 'Um ponto final', 'Uma palavra difícil']],
    ['"Para uma criança de 7 anos" é qual parte do pedido?', ['Para quem', 'O quê', 'Como']]] },
  c5b: { fase: 5, ideia: 'Mostrar um exemplo ajuda a IA a acertar o jeito.', p: [
    ['Quero que ela escreva do meu jeito. O que ajuda mais?', ['Mostrar um texto meu', 'Dizer "capricha"', 'Pedir três vezes']],
    ['Por que mostrar um exemplo no pedido?', ['Para ela ver o jeito que eu quero', 'Para o texto ficar bonito', 'Para ela descansar']]] },
  c5c: { fase: 5, ideia: 'Dizer como quero a resposta: tamanho, tom e formato.', p: [
    ['"Em uma lista de 5 itens, com tom divertido" é...', ['O como: jeito e tamanho da resposta', 'O assunto', 'Para quem é']],
    ['Quero algo curtinho. Eu digo...', ['"Em até 3 frases"', '"Você sabe"', '"Do jeito normal"']]] },
  c6a: { fase: 6, ideia: 'A conversa é uma mochila, e a mochila tem tamanho.', p: [
    ['A conversa ficou enorme e a IA esqueceu o começo. Por quê?', ['A mochila encheu', 'Ela se distraiu com o celular', 'Ela ficou com sono']],
    ['Como se chama a mochila da conversa?', ['Janela de contexto', 'Porta dos fundos', 'Caixa de som']]] },
  c6b: { fase: 6, ideia: 'Conversa nova pede que eu conte o importante de novo.', p: [
    ['Abri uma conversa nova. O que eu faço?', ['Conto de novo o que é importante', 'Digo só "continua"', 'Grito mais alto']],
    ['Alguns apps guardam anotações sobre você. Mesmo assim, o mais seguro é...', ['Contar o que importa para aquele pedido', 'Achar que ela lembra de tudo', 'Nunca explicar nada']]] },
  c6c: { fase: 6, ideia: 'Senha e documento não entram na mochila.', p: [
    ['Qual destes eu NÃO coloco na conversa?', ['A senha do banco', 'A receita da vovó', 'Uma ideia de post']],
    ['Quero ajuda com a mensagem de um cliente. O que eu tiro antes?', ['CPF, telefone e endereço', 'As vírgulas', 'O bom-dia']]] },
  c7a: { fase: 7, ideia: 'A IA ajuda, mas quem decide sou eu.', p: [
    ['Quem é responsável pelo que eu publico com ajuda da IA?', ['Eu', 'A IA', 'O celular']],
    ['A IA deu três ideias. E agora?', ['Eu escolho e ajusto', 'Uso a primeira sem ler', 'Ela publica sozinha']]] },
  c7b: { fase: 7, ideia: 'Um agente é uma IA que usa ferramentas para cumprir uma tarefa.', p: [
    ['O que um agente faz a mais que uma conversa?', ['Usa ferramentas para cumprir a tarefa', 'Fala mais alto', 'Nunca erra']],
    ['Qual destes parece um agente?', ['Uma IA que olha a agenda e marca o horário', 'Uma foto de gato', 'Uma calculadora sem pilha']]] },
};

export const AULAS = {
  1: { nome: 'Como a IA aprende', curto: 'Aprender', conc: ['c1a', 'c1b', 'c1c'], passos: [
    { t: 'conta', ti: 'Você sabe o que é isto?', arte: 'gato', txt: ['Um gatinho! Mas como você aprendeu isso?', 'Alguém mostrou um gato. Depois outro. E outro. Até você saber sozinha.'], b: 'E a IA?' },
    { t: 'conta', ti: 'A IA também aprende', arte: 'faisca', txt: ['IA quer dizer **inteligência artificial**. É um programa de computador que aprende vendo **muitos exemplos**.', 'Faz de conta que eu sou a IA. Eu ainda não sei o que é um gato. Você me ensina?'], b: 'Eu ensino!' },
    { t: 'toque', ti: 'Mostre os gatinhos', fala: 'Toque em todos os gatos.', sim: ['Já vi um. Me mostra mais!', 'Dois! Estou começando a entender...', 'Agora eu entendi! Orelhinha pontuda, bigode...'], nao: 'Esse não é gato, né? Tenta outro.', itens: [['gato1', 1, 'gato laranja'], ['cao', 0, 'cachorro'], ['gato2', 1, 'gato cinza'], ['coelho', 0, 'coelho'], ['gato3', 1, 'gato creme'], ['urso', 0, 'urso']] },
    { t: 'conta', ti: 'Um que eu nunca vi', arte: 'gatoazul', txt: ['Este é azulzinho, eu nunca vi! Mas tem orelha pontuda e bigode... **É um gato!**', 'Eu não decorei os gatos. Eu achei um **jeitinho que se repete** neles.'], b: 'Acertou!' },
    { t: 'escolha', c: 'c1a', ti: 'Como eu aprendi?', ops: ['Vendo exemplos', 'Com mágica', 'Alguém me contou a resposta'], sim: 'Isso! Você me mostrou, e eu aprendi.', nao: 'Quem dera! Lembra dos gatinhos que você me mostrou?' },
    { t: 'conta', ti: 'Mas só gato laranja?', arte: 'gatos', txt: ['Imagina que você só me mostrasse gatos **laranja**.', 'Eu ia pensar: "ah, gato é coisa laranja!". Aí vinha um cinza e eu ficava perdida.'], b: 'Coitadinha!' },
    { t: 'separar', ti: 'Ajuda ou atrapalha?', fala: 'Quero aprender o que é cachorro. Isto me ajuda?', cestos: ['Ajuda', 'Não ajuda'], itens: [['Fotos de cachorros grandes', 0, 'Ajuda! Mais um tipo de cachorro.'], ['A mesma foto repetida 100 vezes', 1, 'É sempre a mesma coisa. Não aprendo nada novo.'], ['Fotos de cachorros pequenos', 0, 'Ajuda! Cachorro também pode ser pequeno.'], ['Fotos de sapato', 1, 'Sapato não late! Isso não ensina cachorro.'], ['Cachorros de várias cores', 0, 'Ajuda muito! Quanto mais variado, melhor.']] },
    { t: 'escolha', c: 'c1b', ti: 'Qual ensina melhor?', ops: ['Gatos de todas as cores e tamanhos', 'Mil fotos do mesmo gato', 'Uma foto só, bem linda'], sim: 'Isso! Exemplos variados me deixam esperta.', nao: 'Hum... se for sempre igual, eu estranho os diferentes.' },
    { t: 'conta', ti: 'Isso está no seu dia', arte: 'lupa', txt: ['O celular que junta as fotos da mesma pessoa? Aprendeu com muitos rostos.', 'O e-mail que separa propaganda chata? Aprendeu com muitos e-mails chatos.'], b: 'Olha só!' },
    { t: 'escolha', c: 'c1c', ti: 'Então, o que é a IA?', ops: ['Um programa que aprende com exemplos', 'Uma pessoa dentro do computador', 'Uma mágica do celular'], sim: 'Exatamente! Sem mágica e sem ninguém escondido.', nao: 'Quase! Lembra: é um programa, e ele aprende vendo.' },
    { t: 'ia', ti: 'Pergunte para uma IA', fala: 'Agora uma IA de verdade! Pode mandar esta pergunta ou escrever a sua.', sug: 'Como você aprendeu a conversar? Explique como para uma criança de 5 anos.', pronta: 'Eu li muitos e muitos textos, como se fossem um montão de livrinhos. De tanto ver como as palavras combinam, aprendi a conversar com você!', dep: 'Viu? De novo aquela história: muitos exemplos.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: como a IA aprende?', guia: 'A IA é um programa que aprende vendo muitos exemplos, e exemplos variados ensinam melhor.' },
  ] },
  2: { nome: 'Por que a IA erra', curto: 'Errar', conc: ['c2a', 'c2b', 'c2c'], passos: [
    { t: 'conta', ti: 'Eu também erro', arte: 'faisca', txt: ['Você já me ensinou que IA aprende com exemplos.', 'Hoje eu vou contar um segredo: às vezes eu erro. E é bom você saber por quê!'], b: 'Me conta' },
    { t: 'conta', ti: 'O que é passarinho?', arte: 'passaro', txt: ['Eu vi muitos passarinhos. **Todos voavam.**', 'Então eu pensei: "se voa, é passarinho. Se não voa, não é!"'], b: 'Hum...' },
    { t: 'escolha', ti: 'E este aqui?', arte: 'pinguim', perg: 'O que eu vou dizer?', ops: ['"Não é ave!"', '"É ave, claro!"'], sim: 'Isso! Ele não voa, então eu digo que não é ave. E erro!', nao: 'Pensa como eu: só vi aves que voam. O pinguim não voa...' },
    { t: 'conta', ti: 'Não foi por mal', arte: 'pinguim', txt: ['O pinguim é uma ave. Só que eu **nunca tinha visto** uma ave assim.', 'Quando aparece algo diferente dos meus exemplos, eu tropeço.'], b: 'Entendi' },
    { t: 'separar', ti: 'Vou bem ou tropeço?', fala: 'Eu treinei com fotos de frutas do mercado. E agora?', cestos: ['Vou bem', 'Tropeço'], itens: [['Uma banana', 0, 'Essa eu vi mil vezes!'], ['Uma fruta rara da floresta', 1, 'Essa eu nunca vi. Vou chutar!'], ['Uma maçã vermelha', 0, 'Facinha!'], ['Uma maçã pintada de azul', 1, 'Maçã azul? Isso me confunde.']] },
    { t: 'escolha', c: 'c2a', ti: 'Quando eu erro mais?', ops: ['Com algo diferente do que já vi', 'Com algo que vi muitas vezes', 'Quando está de noite'], sim: 'Isso! O diferente me confunde.', nao: 'Lembra do pinguim? Ele era diferente dos meus exemplos.' },
    { t: 'conta', ti: 'A amiga que inventa', arte: 'balao', txt: ['Sabe aquela amiga que, em vez de dizer "não sei", inventa uma resposta?', 'A IA de conversa também faz isso. E fala com **muita certeza**!'], b: 'Conheço uma' },
    { t: 'conta', ti: 'Tem até nome', arte: 'lua', txt: ['Quando a IA inventa algo que não existe, isso se chama **alucinação**.', 'Ela não está mentindo de propósito. Ela só junta palavras que combinam.'], b: 'Que nome!' },
    { t: 'escolha', c: 'c2b', ti: 'Falou bonito, e daí?', ops: ['Pode estar errado mesmo assim', 'Então está certo', 'Então foi uma pessoa que escreveu'], sim: 'Isso! Falar bonito não é prova.', nao: 'Cuidado! Lembra da amiga que inventa com certeza?' },
    { t: 'separar', ti: 'Preciso conferir?', fala: 'O que você confere em outro lugar antes de usar?', cestos: ['Confiro', 'Pode ir'], itens: [['A dose de um remédio', 0, 'Sempre! Saúde se confere com quem entende.'], ['Um nome para a minha boneca', 1, 'Pode ir! Se for feio, é só trocar.'], ['O prazo de um imposto', 0, 'Confere no site oficial!'], ['Ideias de tema para festa', 1, 'Pode ir! É só gosto.'], ['Uma lei em um contrato', 0, 'Confere, sim! E com um advogado.']] },
    { t: 'escolha', c: 'c2c', ti: 'A regra de ouro', ops: ['Coisa importante, eu confiro', 'Nunca usar a IA', 'Acreditar em tudo'], sim: 'Essa é a regra! Guarda no coração.', nao: 'Nem tanto, nem tão pouco. O importante se confere!' },
    { t: 'ia', ti: 'Vamos pegar ela!', fala: 'Este livro não existe, eu inventei. Será que a IA percebe?', sug: 'Me conte o final do livro "A Girafa que Morava no Aquário", de Dona Zuleica Pirulito.', pronta: 'Não conheço esse livro. Pode ser que ele não exista ou que eu não tenha informações sobre ele. Se você me contar o começo, posso inventar um final com você!', dep: 'Se ela contou um final, alucinou! Se disse que não conhece, foi esperta. As duas coisas acontecem.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: por que a IA erra, e o que fazer?', guia: 'A IA erra quando vê algo diferente dos exemplos e pode inventar com certeza. Por isso, coisa importante eu confiro.' },
  ] },
  3: { nome: 'Adivinhar a palavra', curto: 'Adivinhar', conc: ['c3a', 'c3b', 'c3c'], passos: [
    { t: 'conta', ti: 'Uma brincadeira', arte: 'balao', txt: ['Eu começo uma frase e você termina, combinado?', '"Batatinha quando..."'], b: 'Já sei o resto!' },
    { t: 'conta', ti: 'Como você sabia?', arte: 'faisca', txt: ['Você ouviu tanto que a próxima palavra veio sozinha.', 'A IA de conversa funciona assim: ela **adivinha o próximo pedacinho**. Depois outro, e outro.'], b: 'Só isso?' },
    { t: 'palavra', ti: 'Agora você é a IA', frase: 'O gato bebeu o ___', ops: [['leite', 82], ['suco', 11], ['sapato', 1]], fala: 'Qual palavra combina mais?', dep: 'A IA dá uma notinha para cada palavra. "Leite" combina muito. "Sapato", quase nada!' },
    { t: 'palavra', ti: 'Mais uma', frase: 'Hoje está chovendo, vou levar o ___', ops: [['guarda-chuva', 88], ['casaco', 9], ['bolo', 1]], fala: 'E aqui?', dep: 'Ela olhou para "chovendo" e adivinhou. O que vem antes ajuda muito!' },
    { t: 'escolha', c: 'c3a', ti: 'Como a IA escreve?', ops: ['Adivinha um pedacinho por vez', 'Copia de um livro pronto', 'Liga para uma pessoa'], sim: 'Isso! Pedacinho por pedacinho, bem rapidinho.', nao: 'Lembra da brincadeira? Uma palavra puxa a outra.' },
    { t: 'conta', ti: 'Os pedacinhos', arte: 'quebra', txt: ['A IA não lê a palavra inteira como você. Ela corta em **pedacinhos**.', 'Cada pedacinho se chama **token**. Você ainda vai ouvir muito esse nome!'], b: 'Token!' },
    { t: 'ordem', ti: 'Monte como a IA', fala: 'Toque nos pedacinhos na ordem para formar a frase.', itens: ['Eu', 'gosto', 'de', 'sor', 'vete'], dep: '"Sor" e "vete": uma palavra, dois tokens. É só um exemplo, cada IA corta do seu jeito.' },
    { t: 'escolha', c: 'c3b', ti: 'O que é um token?', ops: ['Um pedacinho de texto', 'Uma moeda', 'Uma senha'], sim: 'Isso! Um pedacinho de texto.', nao: 'Pensa na palavra cortadinha: sor + vete.' },
    { t: 'palavra', ti: 'E quando tem várias?', frase: 'Meu sorvete preferido é de ___', ops: [['chocolate', 38], ['morango', 31], ['flocos', 24]], fala: 'Escolha a sua!', dep: 'Aqui todas combinam! A IA sorteia uma delas. Por isso a resposta muda de vez em quando.' },
    { t: 'escolha', c: 'c3c', ti: 'Mudou a resposta!', arte: 'sorvete', ops: ['É normal, ela sorteia entre as que combinam', 'Meu celular quebrou', 'Ela ficou brava comigo'], sim: 'Isso! Chocolate hoje, morango amanhã.', nao: 'Calma, está tudo bem! Lembra dos sorvetes?' },
    { t: 'escolha', c: 'c3a', ti: 'Adivinhar é saber?', ops: ['Não. O que combina nem sempre é verdade', 'Sim, é a mesma coisa', 'Só no domingo'], sim: 'Muito bem! É por isso que ela às vezes inventa.', nao: 'Lembra da alucinação? Palavras que combinam podem estar erradas.' },
    { t: 'ia', ti: 'Mesma pergunta, 2 vezes', fala: 'Mande esta pergunta. Depois mande de novo e compare!', sug: 'Invente um nome para uma vaga-lume. Responda só com o nome.', pronta: 'Luzinha', dep: 'Veio igual ou diferente? Os dois podem acontecer, porque ela sorteia.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: como a IA escreve uma resposta?', guia: 'A IA escreve adivinhando o próximo pedacinho de texto, chamado token, que mais combina com o que veio antes.' },
  ] },
  4: { nome: 'O que é um prompt', curto: 'Prompt', conc: ['c4a', 'c4b', 'c4c'], passos: [
    { t: 'conta', ti: 'Na sorveteria', arte: 'sorvete', txt: ['Você chega e diz: "quero um sorvete". A moça pergunta: "de quê?"', 'Se ela não perguntar, vem qualquer um. Vai que é de jiló!'], b: 'Eca!' },
    { t: 'conta', ti: 'O seu pedido', arte: 'balao', txt: ['O pedido que você faz para a IA tem um nome: **prompt**.', 'É só isso. Prompt é um **pedido**. Você já fez muitos!'], b: 'Eu já fiz!' },
    { t: 'toque', ti: 'Ache os prompts', fala: 'Toque em tudo que é pedido para a IA. São 3.', sim: ['Achou um!', 'Mais um pedido!', 'Os três! Prompt é pedido.'], nao: 'Isso não é um pedido. Tenta outro.', itens: [['Me dê 3 ideias de lanche', 1], ['A cadeira é azul', 0], ['Traduza: bom dia', 1], ['Cabo do carregador', 0], ['Resuma este texto', 1]] },
    { t: 'escolha', c: 'c4a', ti: 'Então, prompt é...', ops: ['O pedido que eu faço', 'A resposta que vem', 'O nome do robô'], sim: 'Isso! O pedido é seu, a resposta é dela.', nao: 'Lembra da sorveteria? É o que você diz para a moça.' },
    { t: 'conta', ti: 'Pedido com neblina', arte: 'lua', txt: ['"Me fala de festa." A IA pensa: festa de quem? De quê? Quando?', 'Ela não lê a sua mente. Se o pedido vem com neblina, a resposta também vem.'], b: 'Faz sentido' },
    { t: 'separar', ti: 'Claro ou com neblina?', fala: 'Este pedido está claro?', cestos: ['Claro', 'Neblina'], itens: [['Escreve algo legal', 1, 'Legal para quem? Sobre o quê?'], ['3 nomes para uma loja de bolos', 0, 'Clarinho! Quantos e para quê.'], ['Me ajuda aí', 1, 'Ajudo! Mas em quê?'], ['Um bilhete curto de parabéns para a minha tia', 0, 'Entendi tudo! O quê, para quem e o tamanho.'], ['Faz um texto', 1, 'De uma linha ou de um livro inteiro?']] },
    { t: 'escolha', c: 'c4b', ti: 'Qual eu entendo mais?', ops: ['5 ideias de lanche sem forno para crianças', 'Ideias de lanche', 'Lanche'], sim: 'Isso! Agora eu sei direitinho o que fazer.', nao: 'Esse ainda tem neblina. Qual conta mais coisas?' },
    { t: 'conta', ti: 'Não veio bom?', arte: 'bolo', txt: ['Se o bolo sai sem açúcar, você não joga a cozinha fora. Você ajusta!', 'Com a IA é igual: diga o que mudar. "Mais curto." "Mais alegre." "Sem palavra difícil."'], b: 'É conversa!' },
    { t: 'ordem', ti: 'O jeito certo', fala: 'Toque na ordem de quem conversa bem com a IA.', itens: ['Pedir', 'Ler a resposta', 'Dizer o que mudar', 'Usar'], dep: 'Pedir, ler, ajustar, usar. Os bons fazem assim!' },
    { t: 'escolha', c: 'c4c', ti: 'Veio comprido demais', ops: ['"Deixe com 3 frases"', '"Tá ruim"', 'Fechar tudo e chorar'], sim: 'Isso! Você disse exatamente o que mudar.', nao: 'Diga para ela o que você quer diferente.' },
    { t: 'ia', ti: 'Com neblina', fala: 'Primeiro mande este pedido vago. Depois mude para ficar claro e compare!', sug: 'Me dá ideia de presente', pronta: 'Claro! Você pode dar um livro, um perfume, uma planta, uma caixa de chocolates ou um vale-presente.', dep: 'Agora experimente dizer para quem é, quanto quer gastar e do que a pessoa gosta.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: o que é um prompt?', guia: 'Prompt é o pedido que eu faço para a IA. Se eu peço claro, ela me entende. Se não ficar bom, eu digo o que mudar.' },
  ] },
  5: { nome: 'Pedir bem pedidinho', curto: 'Pedir', conc: ['c5a', 'c5b', 'c5c'], passos: [
    { t: 'conta', ti: 'O bilhete para a vovó', arte: 'bolo', txt: ['Você quer que a vovó faça um bolo. Se escrever só "bolo", ela vai ter que adivinhar.', 'Hoje você vai aprender um bilhete que ninguém precisa adivinhar.'], b: 'Quero ver' },
    { t: 'conta', ti: 'Quatro perguntinhas', arte: 'faisca', txt: ['Um pedido bom responde quatro coisas:', '**O quê** eu quero. **Para quem** é. **Como** eu quero. E os **detalhes** que ajudam.'], b: 'Quatro!' },
    { t: 'separar', ti: 'O quê ou para quem?', fala: 'Este pedaço do pedido conta o quê?', cestos: ['O quê', 'Para quem'], itens: [['Um convite de aniversário', 0, 'É a coisa que eu quero.'], ['Para crianças de 6 anos', 1, 'É quem vai ler.'], ['Uma lista de compras', 0, 'É a coisa que eu quero.'], ['Para clientes de uma pizzaria', 1, 'É quem vai ler.']] },
    { t: 'separar', ti: 'Como ou detalhe?', fala: 'E estes aqui?', cestos: ['Como', 'Detalhe'], itens: [['Curtinho e divertido', 0, 'É o jeito da resposta.'], ['A festa é sábado às 15h', 1, 'É uma informação que ajuda.'], ['Em lista de 5 itens', 0, 'É o formato da resposta.'], ['O tema é fundo do mar', 1, 'É uma informação que ajuda.']] },
    { t: 'montar', ti: 'Monte o seu pedido', fala: 'Escolha uma pecinha de cada e veja o pedido nascer.', partes: [['O quê', ['Escreva um convite', 'Escreva uma legenda', 'Escreva um bilhete']], ['Para quem', ['para crianças', 'para clientes', 'para a minha família']], ['Como', ['de um jeito curto e divertido', 'com carinho, em 3 frases', 'em uma lista simples']], ['Detalhe', ['A festa é sábado às 15h.', 'É sobre uma pizza nova.', 'O tema é jardim à noite.']]] },
    { t: 'escolha', c: 'c5a', ti: 'O que está faltando?', arte: 'presente', perg: '"Escreva um convite curto e divertido para crianças."', ops: ['O detalhe: dia, hora e lugar', 'Uma palavra difícil', 'Mais pontos de exclamação'], sim: 'Isso! Sem o dia, ninguém vai na festa.', nao: 'Tem o quê, para quem e como. Qual sobrou?' },
    { t: 'escolha', c: 'c5c', ti: 'Quero curtinho', ops: ['"Em até 3 frases"', '"Não exagera"', '"Você já sabe"'], sim: 'Isso! Número é bem fácil de entender.', nao: 'Cada um acha curto de um jeito. Um número ajuda!' },
    { t: 'conta', ti: 'O truque do exemplo', arte: 'gatos', txt: ['Lembra que eu aprendi gato vendo gatos?', 'No pedido também funciona! Se você **mostra um exemplo**, eu copio o jeitinho.'], b: 'Truque bom!' },
    { t: 'escolha', c: 'c5b', ti: 'Quero do meu jeito', ops: ['Mostro um texto meu como exemplo', 'Digo "capricha"', 'Peço por favor 3 vezes'], sim: 'Isso! Vendo, eu aprendo o seu jeito.', nao: 'Educação é linda, mas como eu vou saber o seu jeito?' },
    { t: 'ordem', ti: 'Arrume o pedido', fala: 'Monte um pedido completo: o quê, para quem, como e detalhe.', itens: ['Escreva uma mensagem', 'para uma cliente antiga', 'em 2 frases carinhosas,', 'avisando da promoção de sexta'], dep: 'Olha que pedido lindo! Ninguém precisa adivinhar nada.' },
    { t: 'ia', ti: 'Seu pedido de verdade', fala: 'Escreva um pedido para algo que você precisa mesmo. Use as quatro perguntinhas!', sug: 'Escreva uma legenda para uma foto de pizza, para famílias do bairro, em 2 frases divertidas. A novidade é a pizza de frango com milho.', pronta: 'Chegou a pizza que faz a mesa inteira brigar pelo último pedaço! Frango com milho, quentinha, esperando a sua família.', dep: 'Quase bom? Mude uma coisinha no pedido e mande de novo.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: o que não pode faltar em um pedido bom?', guia: 'Um pedido bom diz o que eu quero, para quem é, como eu quero e os detalhes. Mostrar um exemplo ajuda muito.' },
  ] },
  6: { nome: 'A IA lembra de tudo?', curto: 'Lembrar', conc: ['c6a', 'c6b', 'c6c'], passos: [
    { t: 'conta', ti: 'A minha mochila', arte: 'mochila', txt: ['Tudo o que você me conta em uma conversa vai para a minha mochila.', 'O que está na mochila, eu consigo usar. O que não está, eu não vejo.'], b: 'Que fofa' },
    { t: 'toque', ti: 'Encha a mochila', fala: 'Você quer um bolo. O que é bom eu ter na mochila? São 3.', sim: ['Guardei!', 'Esse ajuda muito!', 'Mochila pronta. Agora eu ajudo bem!'], nao: 'Isso só faz peso. Tenta outro.', itens: [['É para 10 pessoas', 1], ['O nome do meu vizinho', 0], ['Não tenho forno', 1], ['A placa do ônibus', 0], ['Amo chocolate', 1]] },
    { t: 'conta', ti: 'A mochila enche', arte: 'mochila', txt: ['Mochila tem tamanho. Quando a conversa fica **enorme**, as coisas do começo podem cair.', 'Essa mochila tem nome de adulto: **janela de contexto**.'], b: 'Janela!' },
    { t: 'escolha', c: 'c6a', ti: 'Ela esqueceu o começo', ops: ['A mochila encheu', 'Ela não gosta de mim', 'A internet comeu'], sim: 'Isso! Aí é só repetir o que é importante.', nao: 'Pensa na mochila lotada. O que acontece com o que está no fundo?' },
    { t: 'conta', ti: 'Conversa nova', arte: 'presente', txt: ['Quando você abre uma conversa nova, eu pego uma mochila **quase vazia**.', 'Alguns apps guardam umas anotações sobre você. Mas não conte com isso para tudo.'], b: 'Bom saber' },
    { t: 'escolha', c: 'c6b', ti: 'Abri outra conversa', ops: ['Conto o importante de novo', 'Digo "aquele negócio de ontem"', 'Espero ela adivinhar'], sim: 'Isso! Duas frases de resumo já resolvem.', nao: 'A mochila nova está quase vazia. O que falta nela?' },
    { t: 'ordem', ti: 'Mude de conversa', fala: 'Como levar um assunto para uma conversa nova? Toque na ordem.', itens: ['Pedir um resumo', 'Copiar o resumo', 'Abrir a conversa nova', 'Colar e continuar'], dep: 'Esse truque salva conversas compridas. Guarda ele!' },
    { t: 'conta', ti: 'O que não entra', arte: 'cadeado', txt: ['Tem coisa que não se põe na mochila de ninguém: senha, documento, cartão.', 'E segredo dos outros também não. Se precisar, troque o nome: "cliente A".'], b: 'Combinado' },
    { t: 'separar', ti: 'Entra ou fica fora?', fala: 'Isto pode entrar na mochila?', cestos: ['Entra', 'Fica fora'], itens: [['Minha ideia de post', 0, 'Entra! É para isso mesmo.'], ['A senha do banco', 1, 'Nunca, nunquinha!'], ['O CPF de um cliente', 1, 'Fica fora. É segredo dele.'], ['O horário da pizzaria', 0, 'Entra! Todo mundo pode saber.'], ['A foto do meu cartão', 1, 'Fora! Cartão é só seu.']] },
    { t: 'escolha', c: 'c6c', ti: 'Mensagem de cliente', ops: ['Tiro nome, CPF e telefone antes', 'Colo tudo do jeito que está', 'Mando junto a senha'], sim: 'Isso! Cuidou bem do segredo dele.', nao: 'Tem segredo de outra pessoa ali. O que você faria?' },
    { t: 'ia', ti: 'Teste a mochila', fala: 'Aqui, cada envio é uma conversa nova. Mande a pergunta e veja o que ela não sabe.', sug: 'Qual é a minha cor preferida?', pronta: 'Eu não sei a sua cor preferida, porque você ainda não me contou. Qual é?', dep: 'Agora escreva: "Minha cor preferida é lilás. Qual é a minha cor preferida?" Com a informação na mochila, ela acerta!' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: a IA lembra de tudo?', guia: 'A IA usa o que está na conversa, como uma mochila que tem tamanho. Em conversa nova eu conto de novo, e senha nunca entra.' },
  ] },
  7: { nome: 'Ensinar um amigo', curto: 'Ensinar', conc: ['c7a', 'c7b'], passos: [
    { t: 'conta', ti: 'Hoje é festa', arte: 'bolo', txt: ['Você já sabe seis coisas sobre IA. Seis luzinhas!', 'Hoje vamos juntar tudo, porque quem ensina aprende duas vezes.'], b: 'Bora!' },
    { t: 'separar', ti: 'Verdade ou lorota?', fala: 'Um amigo falou isto. É verdade?', cestos: ['Verdade', 'Lorota'], itens: [['A IA aprende com exemplos', 0, 'Verdade! Foi a sua primeira luzinha.'], ['Se a IA falou com certeza, é verdade', 1, 'Lorota! Ela pode inventar com certeza.'], ['A IA escreve um pedacinho por vez', 0, 'Verdade! São os tokens.'], ['A IA lê a minha mente', 1, 'Lorota! Por isso o pedido precisa ser claro.'], ['A mochila da conversa tem tamanho', 0, 'Verdade! É a janela de contexto.']] },
    { t: 'escolha', c: 'c2b', ti: 'O amigo acreditou', perg: '"A IA me deu o nome de um livro lindo, mas não acho em loja nenhuma!"', ops: ['Ela pode ter inventado: é alucinação', 'A loja está escondendo', 'Você digitou errado'], sim: 'Isso! Você explicou direitinho.', nao: 'Livro que ninguém acha... Lembra da amiga que inventa?' },
    { t: 'escolha', c: 'c5a', ti: 'O amigo pediu mal', perg: '"Escrevi: faz um post. E veio um horror!"', ops: ['Conte o quê, para quem, como e os detalhes', 'Escreva em letras maiúsculas', 'Compre outro celular'], sim: 'Isso! As quatro perguntinhas.', nao: 'Lembra do bilhete para a vovó?' },
    { t: 'conta', ti: 'Quem manda aqui?', arte: 'faisca', txt: ['Eu ajudo, dou ideia, escrevo rápido. Mas eu não sei o que é importante para você.', '**Quem decide é você.** O que sai com o seu nome é seu.'], b: 'Eu decido' },
    { t: 'escolha', c: 'c7a', ti: 'Vou publicar um texto', ops: ['Leio, ajusto e eu decido', 'Publico sem ler', 'Deixo a IA decidir'], sim: 'Isso! Você é a chefe.', nao: 'E se tiver um erro ali? O nome é seu!' },
    { t: 'conta', ti: 'Um segredo do futuro', arte: 'presente', txt: ['Até aqui, a IA só conversou. Mas ela também pode **usar ferramentas**: olhar a agenda, buscar algo, mandar um aviso.', 'Quando ela usa ferramentas para cumprir uma tarefa, o nome é **agente**. Um dia você vai criar o seu!'], b: 'Quero muito!' },
    { t: 'separar', ti: 'Conversa ou agente?', fala: 'Isto é só conversa ou é um agente?', cestos: ['Conversa', 'Agente'], itens: [['Me explica o que é token', 0, 'Só conversa. Ela responde e pronto.'], ['Olha a agenda e marca o dentista', 1, 'Agente! Usou a agenda.'], ['Inventa um nome de loja', 0, 'Só conversa.'], ['Lê os pedidos e avisa a cozinha', 1, 'Agente! Leu e fez algo.']] },
    { t: 'escolha', c: 'c7b', ti: 'Então, um agente...', ops: ['Usa ferramentas para cumprir uma tarefa', 'É um robô de metal', 'É uma IA que nunca erra'], sim: 'Isso! E por isso ele precisa de ordens bem claras.', nao: 'Ele erra também! Pensa no que ele faz a mais que conversar.' },
    { t: 'ordem', ti: 'O caminho até aqui', fala: 'Toque na ordem do que acontece quando você usa a IA.', itens: ['Eu faço o prompt', 'A IA lê a mochila', 'Ela adivinha os pedacinhos', 'Eu confiro e decido'], dep: 'Você acabou de explicar uma IA do começo ao fim!' },
    { t: 'ia', ti: 'Ideia de agente', fala: 'Vamos sonhar? Peça uma ideia de agente para a sua vida.', sug: 'Me dê uma ideia simples de agente de IA para quem tem uma agência de marketing pequena. Explique em 3 frases, como para uma criança.', pronta: 'Imagine um ajudante que lê as mensagens dos clientes toda manhã. Ele separa o que é urgente e escreve um resumo curtinho. Você só olha a lista e decide por onde começar!', dep: 'Guarda essa ideia! Ela pode virar o seu projeto lá na frente.' },
    { t: 'explica', ti: 'Ensine o seu amigo', perg: 'Seu amigo nunca usou IA. O que você conta para ele?', guia: 'A IA aprende com exemplos, adivinha palavras e pode errar. Eu peço com clareza, confiro o importante, e quem decide sou eu.' },
  ] },
};
export const ULTIMA = Object.keys(AULAS).length;
export const DEPOIS = [['Fevereiro e março', 'Prompt bem feito, do simples ao profissional'], ['Abril', 'Dar documentos e exemplos para a IA'], ['Maio', 'Conferir, cuidar da segurança e do custo'], ['Junho a agosto', 'Seu primeiro agente'], ['Setembro em diante', 'Automações e um agente para um projeto seu']];
