// Falas e rodadas do laboratório 2 (ficha: docs/cadernos/viagem-classico-parte-1.md §7). [quem, texto]: a narração lê daqui.
export const NOMES = { madeira: 'bola de madeira', metal: 'bola de metal', chaves: 'molho de chaves', livro: 'livrinho', almofada: 'almofada', nada: 'nada', pedra: 'pedra', regua: 'régua', pente: 'pente', colher: 'colher de pau' };

/* As duas pistas juntas é que resolvem: na segunda, o peso tira a de metal, e o movimento tira as chaves */
export const RODADAS = [
    { dentro: 'chaves', suspeitos: ['madeira', 'chaves'], primeiro: 'madeira' },
    { dentro: 'madeira', suspeitos: ['metal', 'chaves', 'madeira'] },
    { dentro: 'nada', suspeitos: ['almofada', 'nada'] }
];
/* Jogar de novo: outros segredos, com os pares que se confundem */
export const OUTRAS = [
    [{ dentro: 'madeira', suspeitos: ['madeira', 'metal'] }, { dentro: 'metal', suspeitos: ['madeira', 'metal', 'chaves'] }],
    [{ dentro: 'livro', suspeitos: ['chaves', 'livro', 'madeira'] }, { dentro: 'chaves', suspeitos: ['livro', 'chaves', 'metal'] }],
    [{ dentro: 'almofada', suspeitos: ['nada', 'almofada', 'livro'] }, { dentro: 'nada', suspeitos: ['almofada', 'nada', 'chaves'] }]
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

    enganos: {
        peso: ['axel', 'Olhe os pratos: uma desceu mais. Não pesam igual!'],
        anda: ['axel', 'Uma rola, e a outra escorrega. Não é a mesma coisa!'],
        som: ['axel', 'O barulho é diferente. Olhe os desenhos no papel!']
    },
    segura: ['tio', 'Ainda não! Balance mais uma vez e olhe as duas.'],
    acertos: {
        madeira: ['axel', 'Rola, é leve e faz toc. Era a bola de madeira!'],
        metal: ['axel', 'Pesada e faz TUM. Só podia ser a bola de metal!'],
        chaves: ['axel', 'Escorrega e faz tlim. Eram as chaves!'],
        livro: ['axel', 'Escorrega devagar e faz tof. Era o livrinho!'],
        almofada: ['axel', 'Quase muda e quase sem peso: almofada!'],
        nada: ['axel', 'Nada! Tem um nada aí dentro!']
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
