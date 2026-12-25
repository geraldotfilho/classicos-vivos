// As cinco areias e as falas. Os nomes dos potes vêm do capítulo 2 da Parte 1 (praia, duna, deserto, rio e vulcão).
// Ciência e fontes: docs/pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md §11. As cores são próximas de propósito:
// praia, duna e deserto quase se confundem no pote, e rio e vulcão também. Quem separa é a lupa e o ímã.
export const ORDEM = ['praia', 'duna', 'deserto', 'rio', 'vulcao'];
export const NOMES = { praia: 'PRAIA', duna: 'DUNA', deserto: 'DESERTO', rio: 'RIO', vulcao: 'VULCÃO' };

/* n: grãos na lupa; r: raio mínimo e máximo; redondo e fosco: de 0 a 1; ferro: fração que o ímã puxa */
export const AREIAS = {
    praia: { n: 30, r: [0.25, 0.33], redondo: 0.86, fosco: 0.0, ferro: 0, conchas: 6, cores: ['#d9c49a', '#cbb184', '#e6d8b6', '#bfa67c', '#d3b98c'] },
    duna: { n: 84, r: [0.145, 0.165], redondo: 0.72, fosco: 0.45, ferro: 0, cores: ['#d8c398', '#ccb285', '#e2d2ab', '#c4aa7d'] },
    deserto: { n: 32, r: [0.25, 0.33], redondo: 1, fosco: 1, ferro: 0, cores: ['#d2ab74', '#c99d66', '#dbb987', '#c08f5a'] },
    rio: { n: 38, r: [0.13, 0.5], redondo: 0.06, fosco: 0.3, ferro: 0.06, cores: ['#7d7263', '#696055', '#918069', '#564e46', '#a08e75', '#4b4540'] },
    vulcao: { n: 46, r: [0.17, 0.34], redondo: 0, fosco: 0.05, ferro: 0.42, furos: 1, cores: ['#4a4442', '#3b3635', '#555049', '#2f2b2b', '#474a44'] }
};

export const FALAS = {
    abertura: ['axel', 'Cada pote guarda uma viagem do meu tio. Toque num pote, que a gente vai junto!'],
    outroPote: ['axel', 'Mais um para a estante! Qual viagem agora?'],
    ultimoPote: ['axel', 'Só falta um pote!'],

    praia: {
        chegada: ['tio', 'Na praia, tudo rola. Faça a onda: arraste o dedo para lá e para cá!'],
        meio: ['tio', 'Isso! Um grão esfrega no outro.'],
        fim: ['tio', 'Viu? De tanto rolar, os grãos perderam as pontas e ficaram lisinhos.'],
        guardar: ['tio', 'E estes pedacinhos aqui já foram concha. Vão para o pote!']
    },
    duna: {
        chegada: ['tio', 'Agora você é o vento. Sopre a areia para o outro lado do morrinho!'],
        meio: ['tio', 'Mais forte! Olhe quem consegue voar.'],
        fim: ['tio', 'Só os miudinhos voaram. Os grandões são pesados demais e ficaram para trás.'],
        guardar: ['tio', 'Por isso a areia da duna é fininha, com os grãos quase do mesmo tamanho.']
    },
    deserto: {
        chegada: ['tio', 'No deserto, o vento sopra há milhares de anos. Faça os grãos baterem uns nos outros!'],
        meio: ['tio', 'Toc, toc, toc! Mais uns mil anos.'],
        fim: ['tio', 'Bateram tanto que viraram bolinhas.'],
        guardar: ['tio', 'E perderam o brilho. Ficaram foscos, como vidro riscado.']
    },
    rio: {
        chegada: ['tio', 'Este rio desce da montanha e traz pedra quebrada. Puxe a correnteza!'],
        meio: ['tio', 'Lá vem mais!'],
        fim: ['tio', 'Estes viajaram pouco e ainda têm pontas.'],
        guardar: ['tio', 'E tem grão de todo tamanho: grandão, médio e miudinho, tudo misturado.']
    },
    vulcao: {
        chegada: ['tio', 'Este vulcão fica na beira do mar. É só uma lembrança, pode tocar nele!'],
        meio: ['tio', 'A lava quente caiu na água fria e se partiu em cacos pretos.'],
        ima: ['tio', 'Agora passe o ímã por cima dos cacos.'],
        fim: ['tio', 'Pularam! É que muitos desses grãos têm ferro.'],
        guardar: ['tio', 'Preta, com furinhos, e amiga do ímã. Que areia!']
    },

    espirro: ['tio', 'Ah... ah... ATCHIM!'],
    etiquetas: ['axel', 'Ih! As etiquetas voaram, e os potes saíram do lugar. Toque num pote e olhe os grãos com a lupa.'],
    etiquetaComo: ['axel', 'De onde é esta areia? Leve a etiqueta até o pote. Se quiser, passe o ímã.'],
    certo: {
        praia: ['axel', 'Praia! Tem pedacinho de concha no meio.'],
        duna: ['axel', 'Duna! São todos miudinhos, porque foi o vento que trouxe.'],
        deserto: ['axel', 'Deserto! Bolinhas redondas e sem brilho.'],
        rio: ['axel', 'Rio! Cheio de pontas e de todo tamanho.'],
        vulcao: ['axel', 'Vulcão! Olhe quantos grãos o ímã puxa.']
    },
    pista: {
        praia: ['axel', 'Hum... Na praia tinha pedacinho de concha. Tem algum aqui?'],
        duna: ['axel', 'Hum... Na duna só tinha grão miudinho. E aqui?'],
        deserto: ['axel', 'Hum... No deserto os grãos eram bolinhas sem brilho. E estes?'],
        rio: ['axel', 'Hum... No rio tinha grão de todo tamanho e cheio de pontas. E aqui?'],
        vulcao: ['axel', 'Hum... No vulcão, um monte de grãos pulava no ímã. Passe o ímã aqui.']
    },

    grao: ['axel', 'Tudo no lugar! Agora, a areia que caiu do livro. Com qual pote ela se parece? Dê o seu palpite!'],
    comparar: ['axel', 'De um lado, a areia do livro. Do outro, a do pote. São iguais? O ímã ajuda.'],
    naoE: {
        praia: ['axel', 'Aqui os grãos são lisinhos, e tem concha. Os nossos são cacos pretos. Tente outro pote!'],
        duna: ['axel', 'Aqui é tudo clarinho e miudinho. Os nossos são cacos pretos. Tente outro pote!'],
        deserto: ['axel', 'Aqui são bolinhas. Os nossos têm pontas. Tente outro pote!'],
        rio: ['axel', 'São mesmo parecidos! Mas os do rio quase não ligam para o ímã, e os nossos pulam. Tente outro pote!']
    },
    achou: ['axel', 'Igualzinha à areia do vulcão! Os mesmos cacos pretos, e os dois lados pulam no ímã.'],
    volta: ['axel', 'Vamos contar para o meu tio!']
};
