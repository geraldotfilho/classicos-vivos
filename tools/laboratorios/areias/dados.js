// As cinco areias e as falas. Os nomes dos potes vêm do capítulo 2 da Parte 1 (praia, duna, deserto, rio e vulcão).
// Ciência e fontes: docs/pesquisa/VIAGEM-AO-CENTRO-DA-TERRA.md §11. As cores são próximas de propósito:
// praia, duna e deserto quase se confundem no pote, e rio e vulcão também. Quem separa é a lupa e o ímã.
export const ORDEM = ['praia', 'duna', 'deserto', 'rio', 'vulcao'];
export const NOMES = { praia: 'PRAIA', duna: 'DUNA', deserto: 'DESERTO', rio: 'RIO', vulcao: 'VULCÃO' };

/* Cada areia tem uma assinatura que só a lupa mostra (parecer de geologia: caderno §7; fontes: pesquisa §11).
   n: grãos comuns; r: raio; redondo, fosco, vidro e ferrugem: de 0 a 1; ferro: fração que o ímã puxa; furado: fração com furos;
   extras: o que vem junto. peca: concha, espinho (de ouriço), foram (casquinha em caracol) ou mica. pote: cores vistas de longe */
export const AREIAS = {
    praia: {
        n: 30, r: [0.2, 0.35], redondo: 0.86, fosco: 0, vidro: 0.85, ferro: 0, cores: ['#e4d9bd', '#dccda8', '#ece3cb', '#d3c096'], pote: ['#d9c49a', '#cbb184', '#e6d8b6', '#bfa67c'],
        extras: [{ peca: 'concha', n: 6, r: [0.42, 0.42], cores: ['#f4e7dc', '#eec9b8', '#f1e2d3'] }, { peca: 'espinho', n: 2, r: [0.46, 0.5], cores: ['#8d7a9c', '#8fa08a'] }, { peca: 'foram', n: 1, r: [0.24, 0.24], cores: ['#fbf6ea'] }]
    },
    duna: { n: 80, r: [0.137, 0.153], redondo: 0.8, fosco: 0.4, vidro: 0.15, ferro: 0, cores: ['#d8c69c', '#d2be92', '#dccba4'], pote: ['#d8c398', '#ccb285', '#e2d2ab', '#c4aa7d'], extras: [] },
    deserto: { n: 32, r: [0.25, 0.33], redondo: 1, fosco: 1, vidro: 0, ferrugem: 0.67, ferro: 0, cores: ['#cfae80', '#d6b88c', '#c8a574'], pote: ['#d6bb8c', '#c9ab7a', '#e0caa0', '#bf9c6d'], extras: [] },
    rio: {
        n: 24, r: [0.15, 0.5], redondo: 0.06, fosco: 0.45, vidro: 0, ferro: 0, cores: ['#5d564d', '#6b6358', '#4d4841', '#7a7164'], pote: ['#6f675b', '#5d564d', '#7f7566', '#4d4841', '#8a7f6d'],
        extras: [{ n: 6, r: [0.17, 0.3], vidro: 0.8, fosco: 0, cores: ['#b9bdb6', '#c6c5b8'] }, { n: 4, r: [0.2, 0.34], fosco: 0.25, cores: ['#c98f7c', '#d3a08c'] }, { n: 2, r: [0.16, 0.16], ferro: true, fosco: 0, cores: ['#26262a'] }, { peca: 'mica', n: 6, r: [0.3, 0.4], cores: ['#d9d8d2', '#e2e0d6', '#d2d3d0', '#e2e0d6', '#a87f3a', '#d9d8d2'] }]
    },
    vulcao: {
        n: 40, r: [0.17, 0.36], redondo: 0, fosco: 0.05, vidro: 0, furado: 0.48, ferro: 0.475, cores: ['#2f2c2c', '#3a3635', '#454040', '#292728'], pote: ['#524c47', '#443f3c', '#5f5850', '#383433'],
        extras: [{ n: 4, r: [0.17, 0.25], vidro: 0.9, cores: ['#8a5a24', '#a06a2a'] }, { n: 2, r: [0.17, 0.2], vidro: 0.6, cores: ['#9fbf3c'] }]
    }
};

export const FALAS = {
    abertura: ['axel', 'Cada pote guarda uma viagem do meu tio. Toque num pote, que a gente vai junto!'],
    outroPote: ['axel', 'Mais um para a estante! Qual viagem agora?'],
    ultimoPote: ['axel', 'Só falta um pote!'],

    praia: {
        chegada: ['tio', 'Na praia, tudo rola. Faça a onda: arraste o dedo para lá e para cá!'],
        meio: ['tio', 'Isso! Um grão esfrega no outro.'],
        fim: ['tio', 'De tanto rolar, por muito, muito tempo, as pontas sumiram. Olhe como brilham!'],
        guardar: ['tio', 'Achei pedacinhos de concha! E este palitinho com risquinhos era espinho de ouriço.']
    },
    duna: {
        chegada: ['tio', 'Esta duna fica na beira da praia. Seja o vento: sopre a areia para o outro lado!'],
        meio: ['tio', 'Mais forte! Olhe quem consegue voar.'],
        fim: ['tio', 'O vento levou os miudinhos, aos pulinhos. Os grandões ficaram para trás.'],
        guardar: ['tio', 'Foi o vento que escolheu: todos miudinhos e quase iguais!']
    },
    deserto: {
        chegada: ['tio', 'No deserto, o vento sopra há milhares de anos. Faça os grãos baterem uns nos outros!'],
        meio: ['tio', 'Toc, toc, toc! Mais uns mil anos.'],
        fim: ['tio', 'Bateram tanto que viraram quase bolinhas.'],
        guardar: ['tio', 'Cada batida deixou uma marquinha, e o brilho sumiu. O vermelhinho é uma casquinha de ferrugem.']
    },
    rio: {
        chegada: ['tio', 'A montanha é aqui pertinho, e o rio traz pedra quebrada. Puxe a correnteza!'],
        meio: ['tio', 'Lá vem mais!'],
        fim: ['tio', 'Eles rolaram pouco: ainda têm pontas, e tem grão de todo tamanho.'],
        guardar: ['tio', 'Viu piscar? É mica, uma pedra fininha que nem papel!']
    },
    vulcao: {
        chegada: ['tio', 'Este vulcão fica na beira do mar. É só uma lembrança, pode tocar nele!'],
        meio: ['tio', 'A lava quente caiu na água fria e se partiu em cacos pretos.'],
        ima: ['tio', 'Agora passe o ímã por cima dos cacos.'],
        fim: ['tio', 'Pularam! Dentro deles tem magnetita, uma pedra que gruda no ímã.'],
        guardar: ['tio', 'E estes furinhos eram bolhas de gás. Que areia!']
    },

    espirro: ['tio', 'Ah... ah... ATCHIM!'],
    etiquetas: ['axel', 'Ih! As etiquetas voaram, e os potes saíram do lugar. Toque num pote e olhe os grãos com a lupa.'],
    etiquetaComo: ['axel', 'De onde é esta areia? Leve a etiqueta até o pote. A lanterna e o ímã ajudam!'],
    certo: {
        praia: ['axel', 'Praia! Grão que brilha, concha e até espinho de ouriço.'],
        duna: ['axel', 'Duna! Miudinhos e quase iguais: foi o vento que escolheu.'],
        deserto: ['axel', 'Deserto! Bolinhas sem brilho, com marquinhas de batida e ferrugem.'],
        rio: ['axel', 'Rio! Pedras de todo tipo e tamanho, e a mica piscando no meio.'],
        vulcao: ['axel', 'Vulcão! Cacos com furinhos, e um monte pula no ímã.']
    },
    pista: {
        praia: ['axel', 'Hum... Na praia tinha pedacinho de concha. Tem algum aqui?'],
        duna: ['axel', 'Hum... Na duna eram todos miudinhos e quase iguais. E aqui?'],
        deserto: ['axel', 'Hum... No deserto os grãos não tinham brilho nenhum. Passe a lanterna nestes!'],
        rio: ['axel', 'Hum... No rio tinha mica, que pisca na luz. Passe a lanterna aqui!'],
        vulcao: ['axel', 'Hum... No vulcão, os cacos tinham furinhos e pulavam no ímã. Passe o ímã aqui!']
    },

    grao: ['axel', 'Tudo no lugar! Agora, a areia que caiu do livro. Com qual pote ela se parece? Dê o seu palpite!'],
    comparar: ['axel', 'De um lado, a areia do livro. Do outro, a do pote. São iguais? Use a lanterna e o ímã!'],
    naoE: {
        praia: ['axel', 'Aqui os grãos são lisinhos, e tem concha. Os nossos são cacos pretos. Tente outro pote!'],
        duna: ['axel', 'Aqui é tudo clarinho e miudinho. Os nossos são cacos pretos. Tente outro pote!'],
        deserto: ['axel', 'Aqui são bolinhas. Os nossos têm pontas. Tente outro pote!'],
        rio: ['axel', 'São mesmo escuros! Mas aqui tem mica, e quase nada pula no ímã. Tente outro pote!']
    },
    achou: ['axel', 'Igualzinha à do vulcão: cacos, furinhos e ímã! Só a cor preta não bastava.'],
    volta: ['axel', 'Vamos contar para o meu tio!']
};
