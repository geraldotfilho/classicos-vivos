// Falas e rodadas do laboratório 2 (ficha: docs/cadernos/viagem-classico-parte-1.md §7). [quem, texto]: a narração lê daqui.
export const NOMES = { madeira: 'bola de madeira', metal: 'bola de metal', chaves: 'molho de chaves', livro: 'livrinho', almofada: 'almofada', nada: 'nada', pedra: 'pedra', regua: 'régua', pente: 'pente', colher: 'colher de pau' };

/* As duas pistas juntas é que resolvem: na segunda, o peso tira a de metal, e o movimento tira as chaves */
export const RODADAS = [
    { dentro: 'chaves', suspeitos: ['madeira', 'chaves'], primeiro: 'madeira' },
    { dentro: 'madeira', suspeitos: ['metal', 'chaves', 'madeira'] },
    { dentro: 'nada', suspeitos: ['almofada', 'nada'], separadas: true }
];
/* Depois da história, cada caixa é um degrau. Sobe o raciocínio, nunca a pressa: 1, comparar de memória, uma caixa de cada vez;
   2, duas coisas juntas; 3, as duas ideias ao mesmo tempo; 4, nem o número de coisas se sabe, e a balança empata de propósito.
   Uma variante de cada, por sorteio. separadas: gira uma de cada vez; cabem: quantas coisas a caixa aberta aceita */
export const DEGRAUS = [
    [
        { dentro: 'livro', suspeitos: ['chaves', 'livro', 'madeira', 'almofada'], separadas: true },
        { dentro: 'metal', suspeitos: ['madeira', 'livro', 'metal', 'chaves'], separadas: true },
        { dentro: 'almofada', suspeitos: ['nada', 'livro', 'chaves', 'almofada'], separadas: true }
    ],
    [
        { dentro: 'madeira+chaves', suspeitos: ['metal', 'chaves', 'madeira'], cabem: 2, fala: 'duasCoisas' },
        { dentro: 'madeira+livro', suspeitos: ['livro', 'chaves', 'madeira'], cabem: 2, fala: 'duasCoisas' },
        { dentro: 'metal+chaves', suspeitos: ['madeira', 'metal', 'chaves'], cabem: 2, fala: 'duasCoisas' }
    ],
    [
        { dentro: 'metal+chaves', suspeitos: ['madeira', 'metal', 'chaves', 'livro'], cabem: 2, separadas: true, fala: 'duasCoisas' },
        { dentro: 'chaves+livro', suspeitos: ['madeira', 'metal', 'chaves', 'livro'], cabem: 2, separadas: true, fala: 'duasCoisas' },
        { dentro: 'madeira+livro', suspeitos: ['madeira', 'metal', 'chaves', 'livro'], cabem: 2, separadas: true, fala: 'duasCoisas' }
    ],
    [
        { dentro: 'metal', suspeitos: ['madeira', 'metal', 'chaves', 'livro'], cabem: 2, separadas: true, fala: 'umaOuDuas' },
        { dentro: 'madeira+livro', suspeitos: ['madeira', 'metal', 'chaves', 'livro'], cabem: 2, separadas: true, fala: 'umaOuDuas' },
        { dentro: 'chaves+livro', suspeitos: ['madeira', 'metal', 'chaves', 'livro'], cabem: 2, separadas: true, fala: 'umaOuDuas' }
    ]
];
export const DE_GRAUBEN = { nao: ['pedra', 'almofada', 'chaves'], sim: ['regua', 'pente', 'colher'] };

export const FALAS = {
    abertura: ['axel', 'Encoste o ouvido aqui comigo. Ouviu? Nem eu.'],
    treino: ['tio', 'Antes da caixa de Grauben, vamos treinar com as minhas!'],
    balance: ['axel', 'Passe o dedo na caixa, para lá e para cá.'],
    rola: ['axel', 'A bola rola. Encostou, foi embora!'],
    tampa: ['axel', 'Tampei! E agora, cadê a bola? Balance de novo.'],
    aindaLa: ['axel', 'Continua aí dentro! Dá para saber sem ver.'],

    esconde: ['tio', 'Agora eu escondo uma coisa. Axel, não vale espiar!'],
    esconde2: ['tio', 'Esta engana! Não espie, Axel!'],
    esconde3: ['tio', 'A última. Esta é a mais difícil de todas!'],
    gemea: ['axel', 'Esta aberta é a caixa gêmea. Vou pôr a bola nela. Balance as duas!'],
    diferente: ['axel', 'Ih, a minha fez diferente! Então não é a bola. Ponha outra coisa.'],
    teste: ['axel', 'O que será? Ponha um suspeito na caixa aberta e balance.'],
    muda: ['axel', 'Não faz barulho nenhum. Será que quebrou?'],
    pratos: ['axel', 'Quando você solta, a caixa mais pesada desce. Olhe!'],
    puxe: ['axel', 'Acha que é isso? Então puxe o cordão!'],
    separa: ['axel', 'Soltei as duas! Agora, uma de cada vez. Comece pela fechada.'],
    compara: ['axel', 'Faça igual com a aberta. Depois, compare os papéis!'],

    duasCoisas: ['tio', 'Agora escondi duas coisas. Duas! Quero ver!'],
    umaOuDuas: ['tio', 'Será uma coisa? Serão duas? Não conto!'],
    ponhaDuas: ['axel', 'Na caixa aberta cabem duas coisas. Para tirar uma, toque nela.'],

    convite: ['axel', 'Quer segurar a caixa de verdade? Toque no botão que balança, ali em cima!'],
    incline: ['axel', 'Segure reto. Agora incline devagar: a caixa vai junto!'],
    qualCaixa: ['axel', 'Toque na caixa que você quer segurar. Depois, incline!'],
    semSensor: ['axel', 'Não deu. Use o dedo, que também funciona!'],

    enganos: {
        peso: ['axel', 'Olhe os pratos: uma desceu mais. Não pesam igual!'],
        anda: ['axel', 'Uma rola, e a outra escorrega. Não é a mesma coisa!'],
        som: ['axel', 'O barulho é diferente. Olhe os desenhos no papel!'],
        quantas: ['axel', 'Numa tem uma coisa só, e na outra tem duas. Conte os riscos no papel!']
    },
    segura: ['tio', 'Ainda não! Balance mais uma vez e olhe as duas.'],
    acertos: {
        madeira: ['axel', 'Rola, é leve e faz toc. Era a bola de madeira!'],
        metal: ['axel', 'Pesada e faz TUM. Só podia ser a bola de metal!'],
        chaves: ['axel', 'Escorrega e faz tlim. Eram as chaves!'],
        livro: ['axel', 'Escorrega devagar e faz tof. Era o livrinho!'],
        almofada: ['axel', 'Quase muda e quase sem peso: almofada!'],
        nada: ['axel', 'Nada! Tem um nada aí dentro!'],
        duas: ['axel', 'As duas coisas, sem espiar! Juntamos todas as pistas!']
    },
    comoSabia: ['tio', 'Como é que você sabia?!'],
    esqueci: ['tio', 'Escondi tão bem que esqueci de pôr!'],

    grauben: ['axel', 'Agora, a de fita verde. Esta a gente não abre. Só investiga.'],
    semAbrir: ['axel', 'Sem abrir! Grauben pediu.'],
    tique: ['axel', 'Tique-taque! É um relógio! Espere... Tio, chegue para lá. Empurre meu tio!'],
    bolso: ['tio', 'Ah! Era o do meu bolso.'],
    relogioNao: ['axel', 'Meu tio saiu, e o tique-taque saiu junto. Relógio não é!'],
    podeSer: ['axel', 'E estas coisas? Teste uma por uma na caixa gêmea.'],
    risca: { pedra: ['axel', 'Pesada demais! Pedra não é.'], almofada: ['axel', 'A almofada quase não anda. Também não é!'], chaves: ['axel', 'Tlim? A de Grauben não faz tlim. Chaves não são!'] },
    chegam: ['axel', 'Riscamos três! Agora, coisas leves e compridas.'],
    combina: ['axel', 'Anda só um pouquinho e já bate, igualzinho! Será que é?'],
    combinaOutra: ['axel', 'Esta também combina?! E agora? A caixa não diz qual é!'],
    palpite: ['axel', 'Escolha o seu palpite. Pode até ser uma coisa em que ninguém pensou!'],
    outraCoisa: ['axel', 'Outra coisa? Conte para quem está aí com você!'],
    anotado: ['axel', 'Anotei. Pode ser. Ainda não dá para saber.'],
    resumo: ['axel', 'É leve, é comprido e não é relógio. O resto é palpite!'],
    terra: ['tio', 'Conheço outra coisa que ninguém nunca abriu...'],
    barriga: ['axel', 'Quando meu tio olha assim para o chão, minha barriga dói.'],
    pressa: ['tio', 'Já sabe? Já sabe? Eu ainda não sei!'],

    voceEsconde: ['axel', 'Agora você esconde! Escolha uma coisa, sem ninguém ver.'],
    passeTablet: ['axel', 'Escondido! Passe para alguém adivinhar.']
};
