// Textos que o Google e as prévias de link mostram (título, descrição, imagem) — lidos por tools/build-enderecos.mjs.
// Escreva aqui a descrição de cada parte publicada (uma frase ou duas, até ~160 letras, sem contar o final da história).
// O título da parte não fica aqui: vem da capa do livro (window.LIVRO e a tradução), para nunca divergir do que se lê.

export const SITE = 'https://geraldotfilho.github.io/classicos-vivos/';

/* Idiomas com endereço próprio (`parte-N.en.html`). O português fica nos endereços de sempre.
   Para dar endereço a outro idioma: uma entrada aqui, os textos dele abaixo e o código em IDIOMAS_COM_ENDERECO
   de assets/js/livro.js, assets/js/i18n-site.js e tools/sw.template.js. */
export const IDIOMAS = {
    pt: { lang: 'pt-BR', hreflang: 'pt', locale: 'pt_BR', marca: 'Clássicos Vivos', sumario: 'Capítulos', noscript: 'Para ler e ouvir o livro interativo, ligue o JavaScript do navegador.', estante: 'Ver todos os livros' },
    en: { lang: 'en-GB', hreflang: 'en', locale: 'en_GB', marca: 'Living Classics', sumario: 'Chapters', noscript: 'To read and listen to the interactive book, please turn on JavaScript in your browser.', estante: 'See all the books' }
};

const LIVROS_PT = 'Livros interativos e gratuitos que adaptam os grandes clássicos para crianças de 5 a 8 anos, com ilustrações em aquarela, narração e palavras para tocar e ouvir. Para ler no tablet, com um adulto.';
const LIVROS_EN = 'Free interactive books that retell the great classics for children aged 5 to 8, with watercolour illustrations, narration and words to tap and hear. To read on a tablet, together with an adult.';

/* Páginas do site fora dos livros. `titulo` tem de ser igual a tituloIndex/tituloSobre de assets/js/i18n-site.js. */
export const PAGINAS = {
    'index.html': {
        endereco: '',
        imagem: 'assets/icones/compartilhar.jpg',
        pt: { titulo: 'Clássicos Vivos: grandes clássicos para crianças', descricao: LIVROS_PT, alt: 'Dom Quixote e Sancho Pança diante de um moinho, em aquarela, com o nome Clássicos Vivos' },
        en: { titulo: 'Living Classics: great classics for children', descricao: LIVROS_EN, alt: 'Don Quixote and Sancho Panza in front of a windmill, in watercolour, with the name Clássicos Vivos' }
    },
    'sobre.html': {
        endereco: 'sobre.html',
        imagem: 'assets/icones/compartilhar.jpg',
        pt: { titulo: 'Sobre — Clássicos Vivos', descricao: 'Para pais, mães e educadores: como os livros interativos do Clássicos Vivos ajudam a criança a ler, como cada clássico é adaptado, o acervo e quem faz o projeto.', alt: 'Dom Quixote e Sancho Pança diante de um moinho, em aquarela, com o nome Clássicos Vivos' },
        en: { titulo: 'About — Living Classics', descricao: 'For parents and teachers: how these free interactive books help children learn to read, how each classic is adapted, the full collection and who makes the project.', alt: 'Don Quixote and Sancho Panza in front of a windmill, in watercolour, with the name Clássicos Vivos' }
    }
};

/* Descrição de cada parte publicada: '<livro>/parte-N' */
export const PARTES = {
    'dom-quixote/parte-1': {
        pt: 'Dom Quixote para crianças de 5 a 8 anos: a armadura do bisavô, o cavalo Rocinante, o amigo Sancho Pança e o duelo com os moinhos. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children aged 5 to 8: the old suit of armour, Rocinante the horse, loyal Sancho Panza and the duel with the windmills. A free, narrated interactive book.'
    },
    'dom-quixote/parte-2': {
        pt: 'Dom Quixote para crianças: o tombo nos moinhos, o jantar com os pastores, a batalha das ovelhas e o elmo que brilha na chuva. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: the tumble at the windmills, supper with the goatherds, the battle of the sheep and a helmet that shines in the rain. A free, narrated book.'
    },
    'dom-quixote/parte-3': {
        pt: 'Dom Quixote para crianças: a mala perdida na serra, as cambalhotas de saudade, a carta para Dulcineia e a princesa Micomicona. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: a lost suitcase in the mountains, somersaults, a letter for Dulcinea and Princess Micomicona. A free, narrated interactive book.'
    },
    'dom-quixote/parte-4': {
        pt: 'Dom Quixote para crianças: a bacia que vira elmo, a jaula encantada, o piquenique de Sancho, a cabra fujona e a volta para casa. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: the basin that becomes a helmet, the enchanted cage, Sancho’s picnic, a runaway goat and the way home. A free, narrated interactive book.'
    },
    'dom-quixote/parte-5': {
        pt: 'Dom Quixote para crianças: o livro que conta as aventuras dos dois amigos, o Cavaleiro dos Espelhos e o leão que bocejou. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: the book that tells the two friends’ adventures, the Knight of the Mirrors and the lion that yawned. A free, narrated interactive book.'
    },
    'dom-quixote/parte-6': {
        pt: 'Dom Quixote para crianças: o macaco que adivinha, o teatrinho de bonecos, o barco encantado e o voo no cavalo de madeira. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: a fortune-telling monkey, a puppet show, an enchanted boat and a flight on a wooden horse. A free, narrated interactive book.'
    },
    'dom-quixote/parte-7': {
        pt: 'Dom Quixote para crianças: Sancho Pança governa uma ilha sem mar, resolve casos de detetive e sente saudade do amigo. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: Sancho Panza governs an island with no sea, solves detective cases and misses his friend. A free, narrated interactive book.'
    },
    'dom-quixote/parte-8': {
        pt: 'Dom Quixote para crianças: a primeira vista do mar, a cabeça de bronze que fala e o duelo com o Cavaleiro da Branca Lua. Livro interativo, narrado e gratuito.',
        en: 'Don Quixote for children: the first sight of the sea, a talking bronze head and the duel with the Knight of the White Moon. A free, narrated interactive book.'
    },
    'robin-hood/parte-1': {
        pt: 'Robin Hood para crianças de 5 a 8 anos: o imposto injusto do Xerife, o duelo na ponte com João Pequeno e o resgate da farinha. Livro interativo, narrado e gratuito.',
        en: 'Robin Hood for children aged 5 to 8: the Sheriff of Nottingham’s unfair tax, Little John on the bridge and the rescue of the flour. A free, narrated interactive book.'
    },
    'robin-hood/parte-2': {
        pt: 'Robin Hood para crianças: o campeonato de arco e flecha, a Flecha de Ouro e o resgate de Clara Escarlate na torre. Livro interativo, narrado e gratuito.',
        en: 'Robin Hood for children: the archery contest, the Golden Arrow and the rescue of Clara Scarlet from the tower. A free, narrated interactive book.'
    },
    'robin-hood/parte-3': {
        pt: 'Robin Hood para crianças: Robin vestido de açougueiro, João Pequeno disfarçado nos jogos e o duelo de colher de pau na cozinha. Livro interativo, narrado e gratuito.',
        en: 'Robin Hood for children: Robin dressed as a butcher, Little John in disguise at the games and a wooden-spoon duel in the castle kitchen. A free, narrated book.'
    },
    'robin-hood/parte-4': {
        pt: 'Robin Hood para crianças, com canções: o cantor Cauã espalha a fama do Bando Verde, e ninguém consegue prender uma boa história. Livro interativo, narrado e gratuito.',
        en: 'Robin Hood for children, with songs: Cauã the singer spreads the story of the Green Band, and nobody can lock up a good song. A free, narrated interactive book.'
    },
    'robin-hood/parte-5': {
        pt: 'Robin Hood para crianças, com canções: Lady Mariana chama as aldeias, e o povo sobe a colina com lanternas até o palácio. Livro interativo, narrado e gratuito.',
        en: 'Robin Hood for children, with songs: Maid Marian rallies the villages, and the people climb the hill to the palace with lanterns. A free, narrated interactive book.'
    },
    'robin-hood/parte-6': {
        pt: 'Robin Hood para crianças: o visitante de capuz, as provas na mesa, leis mais justas e a grande festa do povo. Livro interativo, narrado e gratuito, com o hino final.',
        en: 'Robin Hood for children: the hooded guest, the evidence on the table, fairer laws and a great party for everyone. A free, narrated interactive book, with a final song.'
    },
    'viagem-ao-centro-da-terra/parte-1': {
        pt: 'Viagem ao Centro da Terra para crianças de 6 a 10 anos: um papel em código, a dúvida se o centro da Terra é quente ou frio, Mini Enciclopédia, três laboratórios de ciência e a descida no vulcão.',
        en: 'Journey to the Centre of the Earth for children aged 6 to 10: a note in code, a big question (is the middle of the Earth hot or cold?), a Mini Encyclopedia and the climb down into the volcano. Free to read online.'
    },
    'viagem-ao-centro-da-terra/parte-2': {
        pt: 'Viagem ao Centro da Terra para crianças de 6 a 10 anos: túneis que brilham, fósseis nas paredes, o riacho de Hans, a voz que viaja na pedra, Mini Enciclopédia e três laboratórios de ciência.',
        en: 'Journey to the Centre of the Earth for children aged 6 to 10: glittering tunnels, fossils in the walls, Hans’s Stream, the voice in the wall and a Mini Encyclopedia. Free to read online.'
    },
    'viagem-ao-centro-da-terra/parte-3': {
        pt: 'Viagem ao Centro da Terra para crianças de 6 a 10 anos: o mar subterrâneo, cogumelos gigantes, ictiossauro e plesiossauro, o gêiser, a bola de fogo, o vulcão Stromboli, o mistério da bússola e três laboratórios de ciência.',
        en: 'Journey to the Centre of the Earth for children aged 6 to 10: the underground sea, giant mushrooms, an ichthyosaur and a plesiosaur, the geyser, the ball of fire, Stromboli and the mystery of the compass. Free to read online.'
    },
    'viagem-ao-centro-da-terra/parte-4': {
        pt: 'Posfácio de Viagem ao Centro da Terra, para crianças de 6 a 10 anos: quem foi Júlio Verne, como eram o mundo e a ciência em 1864, Mary Anning, Santos-Dumont e as gravuras de 1867 ao lado das nossas.',
        en: 'Afterword to Journey to the Centre of the Earth, for children aged 6 to 10: who Jules Verne was, the world and science of 1864, Mary Anning, Santos-Dumont, and the 1867 engravings next to ours.'
    }
};
