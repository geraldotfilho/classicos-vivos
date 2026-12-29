/* =====================================================================
   Clássicos Vivos — Internacionalização e Interações do Portal (index e sobre)
   Sincronizado com o cv-idioma e cv-ultimo-livro dos livros interativos.
   Idiomas: Português (pt-BR), English (en), Français (fr), Español (es).
   ===================================================================== */
(function() {
    'use strict';

    const PREF_IDIOMA = 'cv-idioma';
    const PREF_ULTIMO_LIVRO = 'cv-ultimo-livro';
    const PT = 'pt-BR';

    const DICIONARIO = {
        'pt-BR': {
            lang: 'pt-BR',
            nome: 'Português',
            bandeira: 'br',
            lerNesteIdioma: 'Ler em português',
            nomeApp: 'Clássicos Vivos',
            tituloIndex: 'Clássicos Vivos: grandes clássicos para crianças',
            tituloSobre: 'Sobre — Clássicos Vivos',
            telaCheia: 'Tela cheia',
            paraAdultos: 'Para adultos',
            sobreTitulo: 'Sobre o projeto (para adultos)',
            sobreAria: 'Sobre o projeto, para adultos',
            domQuixote: 'Dom Quixote',
            shelfQuixote: 'Dom Quixote de La Mancha',
            parte: (n) => `Parte ${n}`,
            lerParte: (n) => `Ler Dom Quixote, parte ${n}`,
            emBreve: 'Em breve',
            shelfQuixote2: 'Dom Quixote, segundo volume',
            emProducaoAria: (n) => `Dom Quixote, parte ${n}: em produção`,
            emProducaoTitulo: 'Este livro ainda está sendo feito!',
            emProducaoTexto: 'Estamos escrevendo, desenhando e gravando esta parte da história. Ela vai ser liberada em breve!',
            emProducaoOk: 'Combinado!',
            rascunhosVazio: 'Nenhum livro em produção no momento.',
            situacaoRascunho: '📝 Rascunho',
            situacaoFila: '⏳ Na fila',
            abrirRascunho: 'Abrir',
            continuarLendo: 'Continuar lendo',
            continuarSubtitulo: (parte, pag, obra, posfacio) => `${obra || 'Dom Quixote'} · ${posfacio ? 'Posfácio' : `Parte ${parte}`} (Página ${pag})`,
            voltarBiblioteca: 'Voltar para a biblioteca',
            paraPais: 'Para pais, mães e educadores',
            sobreTituloPrincipal: 'Sobre o Clássicos Vivos',
            swNovaVersao: 'Nova versão disponível! ✨',
            swAtualizar: 'Atualizar',
            buscarVersao: 'Buscar a versão mais nova',
            procurandoVersao: 'Procurando a versão mais nova…',
            baixandoVersao: 'Baixando a versão nova… (pode levar um minutinho)',
            versaoEmDia: 'Você já tem a versão mais nova ✓',
            semInternetVersao: 'Sem internet agora: tente de novo mais tarde.',

            // Coleção / Boxset (index.html)
            colecaoCompletaBadge: 'Coleção Completa · 4 Partes',
            colecaoSegundoBadge: 'Coleção Completa · 4 Partes',
            colecaoSegundoVolume: 'Segundo Volume (1615)',
            boxsetAria2: 'Dom Quixote: Segundo Volume (1615). Coleção completa com as Partes 5 a 8. Toque para abrir.',
            shelfRobinHood: 'Robin Hood',
            shelfViagem: 'Viagem ao Centro da Terra',
            robinHood: 'Robin Hood',
            robinHoodSub: 'O Herói de Sherwood',
            rhBadgeDisponivel: 'Partes 1 a 6 · Disponíveis',
            rh1TituloCurto: 'O Segredo da Floresta de Xervedo',
            rh2TituloCurto: 'A Flecha de Ouro e o Resgate na Torre',
            rh3TituloCurto: 'O Açougueiro e a Cozinha do Castelo',
            rh4TituloCurto: 'A Canção de Cauã',
            rh5TituloCurto: 'A Força da Canção',
        rh6TituloCurto: 'O Hóspede Encapuzado e as Novas Leis',
            parte1Badge: 'Parte 1',
            parte2Badge: 'Parte 2',
            parte3Badge: 'Parte 3',
            parte4Badge: 'Parte 4',
            posfacioBadge: 'Posfácio',
            parte5Badge: 'Parte 5',
            parte6Badge: 'Parte 6',
            rhLerParte1: 'Ler Robin Hood, parte 1',
            rhLerParte2: 'Ler Robin Hood, parte 2',
            rhLerParte3: 'Ler Robin Hood, parte 3',
            rhLerParte4: 'Ler Robin Hood, parte 4',
            rhLerParte5: 'Ler Robin Hood, parte 5',
        rhLerParte6: 'Ler Robin Hood, parte 6',
            rhEmProducaoAria2: 'Robin Hood, parte 2: em produção',
            rhEmProducaoAria3: 'Robin Hood, parte 3: em produção',
            rhEmProducaoAria4: 'Robin Hood, parte 4: em produção',
            rhEmProducaoAria5: 'Robin Hood, parte 5: em produção',
            rhEmProducaoAria6: 'Robin Hood, parte 6: em produção',
            boxsetRobinAria: 'Coleção Robin Hood: Partes 1 a 6 disponíveis. Toque para abrir.',
            viagemCentroTerra: 'Viagem ao Centro da Terra',
            viagemCentroTerraSub: 'Júlio Verne',
            vgBadgeDisponivel: '3 Partes + Posfácio · 6 a 10 anos',
            vg1TituloCurto: 'O papel que caiu do livro',
            vg2TituloCurto: 'Por dentro da pedra',
            vg3TituloCurto: 'O que havia lá embaixo',
            vg4TituloCurto: 'Quem inventou a gente?',
            vgLerParte1: 'Ler Viagem ao Centro da Terra, parte 1',
            vgLerParte2: 'Ler Viagem ao Centro da Terra, parte 2',
            vgLerParte3: 'Ler Viagem ao Centro da Terra, parte 3',
            vgLerParte4: 'Ler o posfácio de Viagem ao Centro da Terra',
            vgEmProducaoAria3: 'Viagem ao Centro da Terra, parte 3: em breve',
            boxsetViagemAria: 'Coleção Viagem ao Centro da Terra (6 a 10 anos): coleção completa, com 3 partes e um posfácio. Toque para abrir.',
            compartilharViagemAria: 'Compartilhar Viagem ao Centro da Terra',
            proximaAdaptacao: 'Próxima adaptação',
            novaViagem: 'Uma Nova Viagem ao Centro da Terra',
            novaViagemSub: 'Rumo à Antártida',
            boxsetNovaViagemAria: 'Uma Nova Viagem ao Centro da Terra, rumo à Antártida: a próxima adaptação. Em breve.',
            proximaObraTitulo: 'Este livro vem aí!',
            proximaObraTexto: 'Ele vai ser a próxima aventura dos Clássicos Vivos. A história ainda vai ser escrita, desenhada e gravada.',
            colecaoPrimeiroVolume: 'Primeiro Volume (1605)',
            toqueParaAbrir: 'Toque para abrir a coleção',
            fecharColecao: 'Recolher',
            baixarVolume: 'Baixar',
            volumeBaixado: 'Offline',
            atualizarVolume: 'Atualizar',
            baixandoVolume: 'Baixando...',
            confirmarLimpeza: 'Deseja remover os arquivos locais desta parte do tablet para liberar espaço?',
            toastBaixado: (n) => n === 'posfacio' ? 'Posfácio pronto para leitura offline! ✨' : `Parte ${n} pronta para leitura offline! ✨`,
            toastLimpo: (n) => n === 'posfacio' ? 'Arquivos locais do posfácio removidos do tablet.' : `Arquivos locais da Parte ${n} removidos do tablet.`,
            limparVolumeAria: (n) => n === 'posfacio' ? 'Limpar arquivos locais do posfácio' : `Limpar arquivos locais da Parte ${n}`,
            baixarVolumeAria: (n) => n === 'posfacio' ? 'Baixar o posfácio para ler offline' : `Baixar Parte ${n} para ler offline`,
            atualizarVolumeAria: (n) => n === 'posfacio' ? 'Atualizar o posfácio para a nova edição' : `Atualizar Parte ${n} para a nova edição`,

            fecharColecaoAria: 'Fechar coleção e recolher livros',
            compartilhar: 'Compartilhar',
            compartilharQuixote1Aria: 'Compartilhar Dom Quixote (Vol. 1)',
            compartilharQuixote2Aria: 'Compartilhar Dom Quixote (Vol. 2)',
            compartilharRobinAria: 'Compartilhar Robin Hood',
            compartilharNomeQuixote1: 'Dom Quixote (Vol. 1)',
            compartilharNomeQuixote2: 'Dom Quixote (Vol. 2)',
            compartilharTitulo: (obra) => `${obra} — Clássicos Vivos`,
            compartilharTexto: (obra) => `Leia ${obra} no Clássicos Vivos!`,
            toastLinkCopiado: (obra) => `Link de ${obra} copiado! 🔗`,
            escolhaParte: 'Escolha uma das 4 partes para começar a ler:',
            boxsetAria: 'Coleção Dom Quixote: Primeiro Volume (1605) com 4 partes. Toque para abrir.',
            p1TituloCurto: 'O Cavaleiro da Super Imaginação',
            p2TituloCurto: 'Exércitos de Lã e o Elmo Encantado',
            p3TituloCurto: 'Serra Morena e a Princesa Micomicona',
            p4TituloCurto: 'O Elmo, a Bacia e a Jaula Encantada',
            p5TituloCurto: 'O Livro Famoso e o Cavaleiro dos Leões',
            p6TituloCurto: 'O Teatrinho, o Barco e o Cavalo Voador',
            p7TituloCurto: 'Sancho, Governador da Ilha',
            p8TituloCurto: 'O Cavaleiro da Branca Lua',
        },
        'en': {
            lang: 'en-GB',
            nome: 'English',
            bandeira: 'gb',
            lerNesteIdioma: 'Read in English',
            nomeApp: 'Living Classics',
            tituloIndex: 'Living Classics: great classics for children',
            tituloSobre: 'About — Living Classics',
            telaCheia: 'Full screen',
            paraAdultos: 'For grown-ups',
            sobreTitulo: 'About the project (for grown-ups)',
            sobreAria: 'About the project, for grown-ups',
            domQuixote: 'Don Quixote',
            shelfQuixote: 'Don Quixote of La Mancha',
            parte: (n) => `Part ${n}`,
            lerParte: (n) => `Read Don Quixote, part ${n}`,
            emBreve: 'Coming soon',
            shelfQuixote2: 'Don Quixote, second volume',
            emProducaoAria: (n) => `Don Quixote, part ${n}: being made`,
            emProducaoTitulo: 'This book is still being made!',
            emProducaoTexto: 'We are writing, drawing and recording this part of the story. It will be ready soon!',
            emProducaoOk: 'OK!',
            rascunhosVazio: 'No books in progress right now.',
            situacaoRascunho: '📝 Draft',
            situacaoFila: '⏳ Queued',
            abrirRascunho: 'Open',
            continuarLendo: 'Continue reading',
            continuarSubtitulo: (parte, pag, obra, posfacio) => `${obra || 'Don Quixote'} · ${posfacio ? 'Afterword' : `Part ${parte}`} (Page ${pag})`,
            voltarBiblioteca: 'Back to the library',
            paraPais: 'For parents and educators',
            sobreTituloPrincipal: 'About Living Classics',
            swNovaVersao: 'New version available! ✨',
            swAtualizar: 'Update',
            buscarVersao: 'Get the newest version',
            procurandoVersao: 'Looking for the newest version…',
            baixandoVersao: 'Downloading the new version… (this may take a minute)',
            versaoEmDia: 'You already have the newest version ✓',
            semInternetVersao: 'No internet right now: please try again later.',

            // Coleção / Boxset (index.html)
            colecaoCompletaBadge: 'Complete Collection · 4 Parts',
            colecaoSegundoBadge: 'Complete Collection · 4 Parts',
            colecaoSegundoVolume: 'Second Volume (1615)',
            boxsetAria2: 'Don Quixote: Second Volume (1615). Complete collection with Parts 5 to 8. Tap to open.',
            shelfRobinHood: 'Robin Hood',
            shelfViagem: 'Journey to the Center of the Earth',
            robinHood: 'Robin Hood',
            robinHoodSub: 'The Hero of Sherwood',
            rhBadgeDisponivel: 'Parts 1 to 6 · Available',
            rh1TituloCurto: 'The Secret of Sherwood Forest',
            rh2TituloCurto: 'The Golden Arrow and the Tower Rescue',
            rh3TituloCurto: 'The Butcher and the Castle Kitchen',
            rh4TituloCurto: 'Cauã\'s Song',
            rh5TituloCurto: 'The Power of the Song',
        rh6TituloCurto: 'The Hooded Guest and the New Laws',
            rhLerParte2: 'Read Robin Hood, part 2',
            rhLerParte3: 'Read Robin Hood, part 3',
            rhLerParte4: 'Read Robin Hood, part 4',
            rhLerParte5: 'Read Robin Hood, part 5',
        rhLerParte6: 'Read Robin Hood, part 6',
            parte1Badge: 'Part 1',
            parte2Badge: 'Part 2',
            parte3Badge: 'Part 3',
            parte4Badge: 'Part 4',
            posfacioBadge: 'Afterword',
            parte5Badge: 'Part 5',
            parte6Badge: 'Part 6',
            rhLerParte1: 'Read Robin Hood, part 1',
            rhEmProducaoAria2: 'Robin Hood, part 2: being made',
            rhEmProducaoAria3: 'Robin Hood, part 3: being made',
            rhEmProducaoAria4: 'Robin Hood, part 4: being made',
            rhEmProducaoAria5: 'Robin Hood, part 5: being made',
            rhEmProducaoAria6: 'Robin Hood, part 6: being made',
            boxsetRobinAria: 'Robin Hood Collection: Parts 1 to 6 available. Tap to open.',
            viagemCentroTerra: 'Journey to the Center of the Earth',
            viagemCentroTerraSub: 'Jules Verne',
            vgBadgeDisponivel: '3 Parts + Afterword · Ages 6–10',
            vg1TituloCurto: 'The Paper That Fell from the Book',
            vg2TituloCurto: 'Inside the Stone',
            vg3TituloCurto: 'What Lay Down Below',
            vg4TituloCurto: 'Who Made Us Up?',
            vgLerParte1: 'Read Journey to the Center of the Earth, part 1',
            vgLerParte2: 'Read Journey to the Center of the Earth, part 2',
            vgLerParte3: 'Read Journey to the Center of the Earth, part 3',
            vgLerParte4: 'Read the afterword to Journey to the Center of the Earth',
            vgEmProducaoAria3: 'Journey to the Center of the Earth, part 3: coming soon',
            boxsetViagemAria: 'Journey to the Center of the Earth Collection (ages 6 to 10): complete collection, with 3 parts and an afterword. Tap to open.',
            compartilharViagemAria: 'Share Journey to the Center of the Earth',
            proximaAdaptacao: 'Next adaptation',
            novaViagem: 'A New Journey to the Center of the Earth',
            novaViagemSub: 'Bound for Antarctica',
            boxsetNovaViagemAria: 'A New Journey to the Center of the Earth, bound for Antarctica: the next adaptation. Coming soon.',
            proximaObraTitulo: 'This book is on its way!',
            proximaObraTexto: 'It will be the next Living Classics adventure. The story still has to be written, drawn and recorded.',
            colecaoPrimeiroVolume: 'First Volume (1605)',
            toqueParaAbrir: 'Tap to open the collection',
            fecharColecao: 'Collapse',
            baixarVolume: 'Download',
            volumeBaixado: 'Offline',
            atualizarVolume: 'Update',
            baixandoVolume: 'Downloading...',
            confirmarLimpeza: 'Do you want to remove local files for this part to free up tablet storage?',
            toastBaixado: (n) => n === 'posfacio' ? 'Afterword ready for offline reading! ✨' : `Part ${n} ready for offline reading! ✨`,
            toastLimpo: (n) => n === 'posfacio' ? 'Local files for the afterword removed from tablet.' : `Local files for Part ${n} removed from tablet.`,
            limparVolumeAria: (n) => n === 'posfacio' ? 'Clear local files for the afterword' : `Clear local files for Part ${n}`,
            baixarVolumeAria: (n) => n === 'posfacio' ? 'Download the afterword for offline reading' : `Download Part ${n} for offline reading`,
            atualizarVolumeAria: (n) => n === 'posfacio' ? 'Update the afterword to new edition' : `Update Part ${n} to new edition`,

            fecharColecaoAria: 'Close collection and collapse books',
            compartilhar: 'Share',
            compartilharQuixote1Aria: 'Share Don Quixote (Vol. 1)',
            compartilharQuixote2Aria: 'Share Don Quixote (Vol. 2)',
            compartilharRobinAria: 'Share Robin Hood',
            compartilharNomeQuixote1: 'Don Quixote (Vol. 1)',
            compartilharNomeQuixote2: 'Don Quixote (Vol. 2)',
            compartilharTitulo: (obra) => `${obra} — Living Classics`,
            compartilharTexto: (obra) => `Read ${obra} on Living Classics!`,
            toastLinkCopiado: (obra) => `Link to ${obra} copied! 🔗`,
            escolhaParte: 'Choose one of the 4 parts to start reading:',
            boxsetAria: 'Don Quixote Collection: First Volume (1605) with 4 parts. Tap to open.',
            p1TituloCurto: 'The Knight of Super Imagination',
            p2TituloCurto: 'Woolly Armies & the Magic Helmet',
            p3TituloCurto: 'Sierra Morena & Princess Micomicona',
            p4TituloCurto: 'The Helmet, Basin & Enchanted Cage',
            p5TituloCurto: 'The Famous Book & the Knight of the Lions',
            p6TituloCurto: 'The Puppet Show, the Boat & the Flying Horse',
            p7TituloCurto: 'Sancho, Governor of the Island',
            p8TituloCurto: 'The Knight of the White Moon',
        },
        'fr': {
            lang: 'fr-FR',
            nome: 'Français',
            bandeira: 'fr',
            lerNesteIdioma: 'Lire en français',
            nomeApp: 'Classiques Vivants',
            tituloIndex: 'Classiques Vivants — Bibliothèque',
            tituloSobre: 'À propos — Classiques Vivants',
            telaCheia: 'Plein écran',
            paraAdultos: 'Pour les adultes',
            sobreTitulo: 'À propos du projet (pour adultes)',
            sobreAria: 'À propos du projet, pour adultes',
            domQuixote: 'Don Quichotte',
            shelfQuixote: 'Don Quichotte de la Manche',
            parte: (n) => `Partie ${n}`,
            lerParte: (n) => `Lire Don Quichotte, partie ${n}`,
            emBreve: 'Bientôt',
            shelfQuixote2: 'Don Quichotte, second volume',
            emProducaoAria: (n) => `Don Quichotte, partie ${n} : en préparation`,
            emProducaoTitulo: 'Ce livre est encore en préparation !',
            emProducaoTexto: 'Nous écrivons, dessinons et enregistrons cette partie de l\'histoire. Elle sera bientôt prête !',
            emProducaoOk: 'D\'accord !',
            rascunhosVazio: 'Aucun livre en préparation pour le moment.',
            situacaoRascunho: '📝 Brouillon',
            situacaoFila: '⏳ En attente',
            abrirRascunho: 'Ouvrir',
            continuarLendo: 'Continuer la lecture',
            continuarSubtitulo: (parte, pag, obra, posfacio) => `${obra || 'Don Quichotte'} · ${posfacio ? 'Postface' : `Partie ${parte}`} (Page ${pag})`,
            voltarBiblioteca: 'Retour à la bibliothèque',
            paraPais: 'Pour parents et éducateurs',
            sobreTituloPrincipal: 'À propos de Classiques Vivants',
            swNovaVersao: 'Nouvelle version disponible ! ✨',
            swAtualizar: 'Mettre à jour',
            buscarVersao: 'Chercher la version la plus récente',
            procurandoVersao: 'Recherche de la version la plus récente…',
            baixandoVersao: 'Téléchargement de la nouvelle version… (cela peut prendre une minute)',
            versaoEmDia: 'Vous avez déjà la version la plus récente ✓',
            semInternetVersao: 'Pas d’internet pour l’instant : réessayez plus tard.',

            // Coleção / Boxset (index.html)
            colecaoCompletaBadge: 'Collection Complète · 4 Parties',
            colecaoSegundoBadge: 'Collection Complète · 4 Parties',
            colecaoSegundoVolume: 'Second Volume (1615)',
            boxsetAria2: 'Don Quichotte : Second Volume (1615). Collection complète avec les parties 5 à 8. Touchez pour ouvrir.',
            shelfRobinHood: 'Robin des Bois',
            shelfViagem: 'Voyage au centre de la Terre',
            robinHood: 'Robin des Bois',
            robinHoodSub: 'Le Héros de Sherwood',
            rhBadgeDisponivel: 'Parties 1 à 6 · Disponibles',
            rh1TituloCurto: 'Le Secret de la Forêt de Sherwood',
            rh2TituloCurto: 'La Flèche d’Or et le Sauvetage dans la Tour',
            rh3TituloCurto: 'Le Boucher et la Cuisine du Château',
            rh4TituloCurto: 'La Chanson de Cauã',
            rh5TituloCurto: 'La Force de la Chanson',
        rh6TituloCurto: 'L’Hôte Encapuchonné et les Nouvelles Lois',
            rhLerParte2: 'Lire Robin des Bois, partie 2',
            rhLerParte3: 'Lire Robin des Bois, partie 3',
            rhLerParte4: 'Lire Robin des Bois, partie 4',
            rhLerParte5: 'Lire Robin des Bois, partie 5',
        rhLerParte6: 'Lire Robin des Bois, partie 6',
            parte1Badge: 'Partie 1',
            parte2Badge: 'Partie 2',
            parte3Badge: 'Partie 3',
            parte4Badge: 'Partie 4',
            posfacioBadge: 'Postface',
            parte5Badge: 'Partie 5',
            parte6Badge: 'Partie 6',
            rhLerParte1: 'Lire Robin des Bois, partie 1',
            rhEmProducaoAria2: 'Robin des Bois, partie 2 : en préparation',
            rhEmProducaoAria3: 'Robin des Bois, partie 3 : en préparation',
            rhEmProducaoAria4: 'Robin des Bois, partie 4 : en préparation',
            rhEmProducaoAria5: 'Robin des Bois, partie 5 : en préparation',
            rhEmProducaoAria6: 'Robin des Bois, partie 6 : en préparation',
            boxsetRobinAria: 'Collection Robin des Bois : Parties 1 à 6 disponibles. Touchez pour ouvrir.',
            viagemCentroTerra: 'Voyage au centre de la Terre',
            viagemCentroTerraSub: 'Jules Verne',
            vgBadgeDisponivel: '3 Parties + Postface · 6 à 10 ans',
            vg1TituloCurto: 'Le papier tombé du livre',
            vg2TituloCurto: 'À l’intérieur de la pierre',
            vg3TituloCurto: 'Ce qu’il y avait là-dessous',
            vg4TituloCurto: 'Qui nous a inventés ?',
            vgLerParte1: 'Lire Voyage au centre de la Terre, partie 1',
            vgLerParte2: 'Lire Voyage au centre de la Terre, partie 2',
            vgLerParte3: 'Lire Voyage au centre de la Terre, partie 3',
            vgLerParte4: 'Lire la postface de Voyage au centre de la Terre',
            vgEmProducaoAria3: 'Voyage au centre de la Terre, partie 3 : bientôt',
            boxsetViagemAria: 'Collection Voyage au centre de la Terre (6 à 10 ans) : collection complète, en 3 parties et une postface. Toucher pour ouvrir.',
            compartilharViagemAria: 'Partager Voyage au centre de la Terre',
            proximaAdaptacao: 'Prochaine adaptation',
            novaViagem: 'Un nouveau voyage au centre de la Terre',
            novaViagemSub: 'Cap sur l’Antarctique',
            boxsetNovaViagemAria: 'Un nouveau voyage au centre de la Terre, cap sur l’Antarctique : la prochaine adaptation. Bientôt.',
            proximaObraTitulo: 'Ce livre arrive !',
            proximaObraTexto: 'Ce sera la prochaine aventure des Classiques Vivants. L’histoire reste à écrire, à dessiner et à enregistrer.',
            colecaoPrimeiroVolume: 'Premier Volume (1605)',
            toqueParaAbrir: 'Toucher pour ouvrir la collection',
            fecharColecao: 'Replier',
            fecharColecaoAria: 'Replier la collection et ranger les livres',
            compartilhar: 'Partager',
            compartilharQuixote1Aria: 'Partager Don Quichotte (Vol. 1)',
            compartilharQuixote2Aria: 'Partager Don Quichotte (Vol. 2)',
            compartilharRobinAria: 'Partager Robin des Bois',
            compartilharNomeQuixote1: 'Don Quichotte (Vol. 1)',
            compartilharNomeQuixote2: 'Don Quichotte (Vol. 2)',
            compartilharTitulo: (obra) => `${obra} — Classiques Vivants`,
            compartilharTexto: (obra) => `Lisez ${obra} sur Classiques Vivants !`,
            toastLinkCopiado: (obra) => `Lien de ${obra} copié ! 🔗`,
            baixarVolume: 'Télécharger',
            volumeBaixado: 'Hors ligne',
            atualizarVolume: 'Mettre à jour',
            baixandoVolume: 'Téléchargement...',
            confirmarLimpeza: 'Voulez-vous supprimer les fichiers locaux de cette partie pour libérer de l\'espace ?',
            toastBaixado: (n) => n === 'posfacio' ? 'Postface prête pour la lecture hors ligne ! ✨' : `Partie ${n} prête pour la lecture hors ligne ! ✨`,
            toastLimpo: (n) => n === 'posfacio' ? 'Fichiers locaux de la postface supprimés de la tablette.' : `Fichiers locaux de la Partie ${n} supprimés de la tablette.`,
            limparVolumeAria: (n) => n === 'posfacio' ? 'Nettoyer les fichiers locaux de la postface' : `Nettoyer les fichiers locaux de la Partie ${n}`,
            baixarVolumeAria: (n) => n === 'posfacio' ? 'Télécharger la postface pour lecture hors ligne' : `Télécharger la Partie ${n} pour lecture hors ligne`,
            atualizarVolumeAria: (n) => n === 'posfacio' ? 'Mettre à jour la postface vers la nouvelle édition' : `Mettre à jour la Partie ${n} vers la nouvelle édition`,

            escolhaParte: 'Choisissez l\'une des 4 parties pour commencer la lecture :',
            boxsetAria: 'Collection Don Quichotte : Premier Volume (1605) en 4 parties. Toucher pour ouvrir.',
            p1TituloCurto: 'Le Chevalier à la Super Imagination',
            p2TituloCurto: 'Les Armées de Laine et le Casque',
            p3TituloCurto: 'Sierra Morena et la Princesse Micomicona',
            p4TituloCurto: 'Le Casque, le Plat à Barbe et la Cage',
            p5TituloCurto: 'Le Livre Célèbre et le Chevalier aux Lions',
            p6TituloCurto: 'Le Petit Théâtre, la Barque et le Cheval Volant',
            p7TituloCurto: 'Sancho, Gouverneur de l’Île',
            p8TituloCurto: 'Le Chevalier de la Blanche Lune',
        },
        'es': {
            lang: 'es-ES',
            nome: 'Español',
            bandeira: 'es',
            lerNesteIdioma: 'Leer en español',
            nomeApp: 'Clásicos Vivos',
            tituloIndex: 'Clásicos Vivos — Biblioteca',
            tituloSobre: 'Acerca de — Clásicos Vivos',
            telaCheia: 'Pantalla completa',
            paraAdultos: 'Para adultos',
            sobreTitulo: 'Sobre el proyecto (para adultos)',
            sobreAria: 'Sobre el proyecto, para adultos',
            domQuixote: 'Don Quijote',
            shelfQuixote: 'Don Quijote de la Mancha',
            parte: (n) => `Parte ${n}`,
            lerParte: (n) => `Leer Don Quijote, parte ${n}`,
            emBreve: 'Pronto',
            shelfQuixote2: 'Don Quijote, segundo volumen',
            emProducaoAria: (n) => `Don Quijote, parte ${n}: en preparación`,
            emProducaoTitulo: '¡Este libro todavía se está haciendo!',
            emProducaoTexto: 'Estamos escribiendo, dibujando y grabando esta parte de la historia. ¡Muy pronto estará lista!',
            emProducaoOk: '¡Vale!',
            rascunhosVazio: 'Ningún libro en preparación por ahora.',
            situacaoRascunho: '📝 Borrador',
            situacaoFila: '⏳ En cola',
            abrirRascunho: 'Abrir',
            continuarLendo: 'Continuar leyendo',
            continuarSubtitulo: (parte, pag, obra, posfacio) => `${obra || 'Don Quijote'} · ${posfacio ? 'Epílogo' : `Parte ${parte}`} (Pág. ${pag})`,
            voltarBiblioteca: 'Volver a la biblioteca',
            paraPais: 'Para madres, padres y educadores',
            sobreTituloPrincipal: 'Acerca de Clásicos Vivos',
            swNovaVersao: '¡Nueva versión disponible! ✨',
            swAtualizar: 'Actualizar',
            buscarVersao: 'Buscar la versión más nueva',
            procurandoVersao: 'Buscando la versión más nueva…',
            baixandoVersao: 'Descargando la versión nueva… (puede tardar un minuto)',
            versaoEmDia: 'Ya tienes la versión más nueva ✓',
            semInternetVersao: 'Sin internet ahora: inténtalo de nuevo más tarde.',

            // Coleção / Boxset (index.html)
            colecaoCompletaBadge: 'Colección Completa · 4 Partes',
            colecaoSegundoBadge: 'Colección Completa · 4 Partes',
            colecaoSegundoVolume: 'Segundo Volumen (1615)',
            boxsetAria2: 'Don Quijote: Segundo Volumen (1615). Colección completa con las partes 5 a 8. Toca para abrir.',
            shelfRobinHood: 'Robin Hood',
            shelfViagem: 'Viaje al centro de la Tierra',
            robinHood: 'Robin Hood',
            robinHoodSub: 'El Héroe de Sherwood',
            rhBadgeDisponivel: 'Partes 1 a 6 · Disponibles',
            rh1TituloCurto: 'El Secreto del Bosque de Sherwood',
            rh2TituloCurto: 'La Flecha de Oro y el Rescate en la Torre',
            rh3TituloCurto: 'El Carnicero y la Cocina del Castillo',
            rh4TituloCurto: 'La Canción de Cauã',
            rh5TituloCurto: 'La Fuerza de la Canción',
        rh6TituloCurto: 'El Huésped Encapuchado y las Nuevas Leyes',
            rhLerParte2: 'Leer Robin Hood, parte 2',
            rhLerParte3: 'Leer Robin Hood, parte 3',
            rhLerParte4: 'Leer Robin Hood, parte 4',
            rhLerParte5: 'Leer Robin Hood, parte 5',
        rhLerParte6: 'Leer Robin Hood, parte 6',
            parte1Badge: 'Parte 1',
            parte2Badge: 'Parte 2',
            parte3Badge: 'Parte 3',
            parte4Badge: 'Parte 4',
            posfacioBadge: 'Epílogo',
            parte5Badge: 'Parte 5',
            parte6Badge: 'Parte 6',
            rhLerParte1: 'Leer Robin Hood, parte 1',
            rhEmProducaoAria2: 'Robin Hood, parte 2: en preparación',
            rhEmProducaoAria3: 'Robin Hood, parte 3: en preparación',
            rhEmProducaoAria4: 'Robin Hood, parte 4: en preparación',
            rhEmProducaoAria5: 'Robin Hood, parte 5: en preparación',
            rhEmProducaoAria6: 'Robin Hood, parte 6: en preparación',
            boxsetRobinAria: 'Colección Robin Hood: Partes 1 a 6 disponibles. Toca para abrir.',
            viagemCentroTerra: 'Viaje al centro de la Tierra',
            viagemCentroTerraSub: 'Julio Verne',
            vgBadgeDisponivel: '3 Partes + Epílogo · 6 a 10 años',
            vg1TituloCurto: 'El papel que cayó del libro',
            vg2TituloCurto: 'Por dentro de la piedra',
            vg3TituloCurto: 'Lo que había allá abajo',
            vg4TituloCurto: '¿Quién nos inventó?',
            vgLerParte1: 'Leer Viaje al centro de la Tierra, parte 1',
            vgLerParte2: 'Leer Viaje al centro de la Tierra, parte 2',
            vgLerParte3: 'Leer Viaje al centro de la Tierra, parte 3',
            vgLerParte4: 'Leer el epílogo de Viaje al centro de la Tierra',
            vgEmProducaoAria3: 'Viaje al centro de la Tierra, parte 3: pronto',
            boxsetViagemAria: 'Colección Viaje al centro de la Tierra (6 a 10 años): colección completa, con 3 partes y un epílogo. Toca para abrir.',
            compartilharViagemAria: 'Compartir Viaje al centro de la Tierra',
            proximaAdaptacao: 'Próxima adaptación',
            novaViagem: 'Un nuevo viaje al centro de la Tierra',
            novaViagemSub: 'Rumbo a la Antártida',
            boxsetNovaViagemAria: 'Un nuevo viaje al centro de la Tierra, rumbo a la Antártida: la próxima adaptación. Pronto.',
            proximaObraTitulo: '¡Este libro está por llegar!',
            proximaObraTexto: 'Será la próxima aventura de los Clásicos Vivos. La historia todavía se va a escribir, dibujar y grabar.',
            colecaoPrimeiroVolume: 'Primer Volumen (1605)',
            toqueParaAbrir: 'Toca para abrir la colección',
            fecharColecao: 'Recoger',
            baixarVolume: 'Descargar',
            volumeBaixado: 'Offline',
            atualizarVolume: 'Actualizar',
            baixandoVolume: 'Descargando...',
            confirmarLimpeza: '¿Deseas eliminar los archivos locales de esta parte para liberar espacio en la tableta?',
            toastBaixado: (n) => n === 'posfacio' ? '¡Epílogo listo para lectura offline! ✨' : `¡Parte ${n} lista para lectura offline! ✨`,
            toastLimpo: (n) => n === 'posfacio' ? 'Archivos locales del epílogo eliminados de la tableta.' : `Archivos locales de la Parte ${n} eliminados de la tableta.`,
            limparVolumeAria: (n) => n === 'posfacio' ? 'Limpiar archivos locales del epílogo' : `Limpiar archivos locales de la Parte ${n}`,
            baixarVolumeAria: (n) => n === 'posfacio' ? 'Descargar el epílogo para leer offline' : `Descargar Parte ${n} para leer offline`,
            atualizarVolumeAria: (n) => n === 'posfacio' ? 'Actualizar el epílogo a la nueva edición' : `Actualizar Parte ${n} a la nueva edición`,

            fecharColecaoAria: 'Cerrar colección y recoger libros',
            compartilhar: 'Compartir',
            compartilharQuixote1Aria: 'Compartir Don Quijote (Vol. 1)',
            compartilharQuixote2Aria: 'Compartir Don Quijote (Vol. 2)',
            compartilharRobinAria: 'Compartir Robin Hood',
            compartilharNomeQuixote1: 'Don Quijote (Vol. 1)',
            compartilharNomeQuixote2: 'Don Quijote (Vol. 2)',
            compartilharTitulo: (obra) => `${obra} — Clásicos Vivos`,
            compartilharTexto: (obra) => `¡Lee ${obra} en Clásicos Vivos!`,
            toastLinkCopiado: (obra) => `¡Enlace de ${obra} copiado! 🔗`,
            escolhaParte: 'Elige una de las 4 partes para comenzar a leer:',
            boxsetAria: 'Colección Don Quijote: Primer Volumen (1605) con 4 partes. Toca para abrir.',
            p1TituloCurto: 'El Caballero de la Superimaginación',
            p2TituloCurto: 'Ejércitos de Lana y Yelmo Encantado',
            p3TituloCurto: 'Sierra Morena y la Princesa Micomicona',
            p4TituloCurto: 'El Yelmo, la Bacía y la Jaula',
            p5TituloCurto: 'El Libro Famoso y el Caballero de los Leones',
            p6TituloCurto: 'El Teatrillo, el Barco y el Caballo Volador',
            p7TituloCurto: 'Sancho, Gobernador de la Ínsula',
            p8TituloCurto: 'El Caballero de la Blanca Luna',
        }
    };

    function obterIdiomaAtual() {
        try {
            const p = new URLSearchParams(window.location.search).get('lang');
            if (p && DICIONARIO[p]) return p;
            const salvo = localStorage.getItem(PREF_IDIOMA);
            const doEndereco = (window.location.pathname.match(/\.([a-z]{2})\.html$/) || [])[1];
            if (doEndereco && DICIONARIO[doEndereco]) {
                // Quem chega pelo Google sem idioma escolhido fica neste; a escolha já guardada não muda
                if (!salvo) localStorage.setItem(PREF_IDIOMA, doEndereco);
                return doEndereco;
            }
            if (salvo && DICIONARIO[salvo]) return salvo;
        } catch (e) {}
        return PT;
    }

    let idiomaAtual = obterIdiomaAtual();

    /* Idiomas com endereço próprio (AGENTS.md §2.11): index.en.html, parte-1.en.html... Os outros usam o endereço
       em português, com o idioma guardado no aparelho. Mesma lista em livro.js, sw.template.js e enderecos-textos.mjs. */
    const IDIOMAS_COM_ENDERECO = ['en'];

    function enderecoNoIdioma(href, codigo = idiomaAtual) {
        const base = String(href).replace(/\.(?:en)\.html(?=$|[?#])/, '.html');
        return IDIOMAS_COM_ENDERECO.includes(codigo) ? base.replace(/\.html(?=$|[?#])/, `.${codigo}.html`) : base;
    }

    /* Links da estante e do sobre.html para as páginas do site no idioma atual (rascunhos só existem em português) */
    function traduzirLinks() {
        document.querySelectorAll('a[href]').forEach(a => {
            const href = a.getAttribute('href');
            if (!/^\.{1,2}\/(?:[a-z-]+\/parte-\d+|index|sobre)(?:\.en)?\.html(?:$|[?#])/.test(href)) return;
            if (a.closest('#lista-rascunhos, #seletor-idiomas')) return;
            a.setAttribute('href', enderecoNoIdioma(href));
        });
    }

    /* Ao trocar a bandeirinha, a barra de endereço acompanha (sem recarregar): recarregar ou copiar o link mantém o idioma */
    function sincronizarEndereco() {
        try {
            const url = new URL(window.location.href);
            const caminho = /\.html$/.test(url.pathname) ? url.pathname
                : (IDIOMAS_COM_ENDERECO.includes(idiomaAtual) && url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname);
            url.pathname = enderecoNoIdioma(caminho);
            url.searchParams.delete('lang');
            if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url.href);
        } catch (e) {}   // file:// não deixa trocar o endereço: tudo bem, o idioma fica guardado no aparelho
    }

    function salvarIdioma(cod) {
        if (!DICIONARIO[cod]) return;
        idiomaAtual = cod;
        try { localStorage.setItem(PREF_IDIOMA, cod); } catch (e) {}
        sincronizarEndereco();
        aplicarIdiomaNaPagina();
    }

    function montarSeletorBandeiras(container) {
        if (!container) return;
        const iconPath = container.dataset.iconPath || './assets/icones/';
        const codigos = Object.keys(DICIONARIO);
        container.innerHTML = `
            <div class="grupo-idiomas flex items-center gap-0.5 bg-white/90 rounded-2xl border-2 border-amber-300 p-0.5 shadow shrink-0" role="group">
                ${codigos.map(c => {
                    const def = DICIONARIO[c];
                    const ativo = c === idiomaAtual;
                    // Português e os idiomas com endereço próprio são links de verdade (o Google os segue); o toque troca sem recarregar
                    const pagina = document.body.dataset.pagina;
                    const comLink = (c === PT || IDIOMAS_COM_ENDERECO.includes(c)) && pagina;
                    const tag = comLink ? 'a' : 'button';
                    const extra = comLink ? `href="${enderecoNoIdioma(`./${pagina}.html`, c)}" hreflang="${c === PT ? 'pt' : c}" role="button"` : 'type="button"';
                    return `
                        <${tag} ${extra} class="btn-idioma ${ativo ? 'idioma-ativo' : ''}" data-idioma-btn="${c}" lang="${def.lang}" title="${def.lerNesteIdioma}" aria-label="${def.lerNesteIdioma}" aria-pressed="${ativo}">
                            <img src="${iconPath}bandeiras/${def.bandeira}.svg" alt="" draggable="false">
                        </${tag}>
                    `;
                }).join('')}
            </div>
        `;
        container.querySelectorAll('[data-idioma-btn]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey) return;   // abrir o endereço do idioma em outra aba
                e.preventDefault();
                salvarIdioma(btn.dataset.idiomaBtn);
            });
            if (btn.tagName === 'A') btn.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); btn.click(); } });
        });
    }

    function aplicarIdiomaNaPagina() {
        const d = DICIONARIO[idiomaAtual] || DICIONARIO[PT];
        document.documentElement.lang = d.lang;

        // Atualiza estado visual das bandeiras
        document.querySelectorAll('[data-idioma-btn]').forEach(btn => {
            const ativo = btn.dataset.idiomaBtn === idiomaAtual;
            btn.classList.toggle('idioma-ativo', ativo);
            btn.setAttribute('aria-pressed', String(ativo));
        });

        // Atualiza títulos de página
        if (document.body.dataset.pagina === 'index') {
            document.title = d.tituloIndex;
        } else if (document.body.dataset.pagina === 'sobre') {
            document.title = d.tituloSobre;
        }

        // Elementos com data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.dataset.i18n;
            if (typeof d[k] === 'string') el.textContent = d[k];
            else if (typeof d[k] === 'function') el.textContent = d[k]();
        });

        // Elementos com data-i18n-html
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const k = el.dataset.i18nHtml;
            if (d[k]) el.innerHTML = d[k];
        });

        // Elementos com data-i18n-title
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const k = el.dataset.i18nTitle;
            if (d[k]) el.title = d[k];
        });

        // Elementos com data-i18n-aria
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const k = el.dataset.i18nAria;
            if (d[k]) el.setAttribute('aria-label', d[k]);
        });

        // Atualizações específicas da biblioteca (index.html)
        if (document.body.dataset.pagina === 'index') {
            // Badges, links e títulos curtos das partes
            document.querySelectorAll('[data-i18n-aria-parte]').forEach(el => {
                if (d.emProducaoAria) el.setAttribute('aria-label', d.emProducaoAria(Number(el.dataset.i18nAriaParte)));
            });
            [1, 2, 3, 4, 5, 6, 7, 8].forEach(n => {
                const badge = document.getElementById(`badge-parte-${n}`);
                if (badge) badge.textContent = d.parte(n);
                const link = document.getElementById(`link-parte-${n}`);
                if (link) link.setAttribute('aria-label', d.lerParte(n));
                const tituloCurto = document.getElementById(`titulo-parte-${n}`);
                if (tituloCurto && d[`p${n}TituloCurto`]) tituloCurto.textContent = d[`p${n}TituloCurto`];
            });
            const shelfQ = document.getElementById('shelf-quixote');
            if (shelfQ) shelfQ.setAttribute('aria-label', d.shelfQuixote);
            const boxset = document.getElementById('boxset-quixote');
            if (boxset && d.boxsetAria) boxset.setAttribute('aria-label', d.boxsetAria);
            renderEstanteEmProducao(d);
            renderBannerContinuar(d);
        }

        // Atualizações específicas da página sobre (sobre.html)
        if (document.body.dataset.pagina === 'sobre') {
            renderRascunhos(d);
        }
        traduzirLinks();
        // A estante (botões de baixar) e o sobre.js (textos da página para adultos) refazem os seus textos
        window.dispatchEvent(new CustomEvent('cv-idioma-mudou', { detail: { idioma: idiomaAtual, d } }));
    }

    /* Obras em produção (assets/js/acervo.js): na estante, só capas-teaser com cadeado */
    function obrasEmProducao() {
        return Array.isArray(window.ACERVO_PRODUCAO) ? window.ACERVO_PRODUCAO : [];
    }

    function escapar(texto) {
        return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function renderEstanteEmProducao(d) {
        document.querySelectorAll('[data-estante-producao]').forEach(estante => {
            const obras = obrasEmProducao().filter(o => o.estante === estante.id);
            estante.classList.toggle('hidden', !obras.length);
            if (estante.id === 'shelf-quixote-2') estante.setAttribute('aria-label', d.shelfQuixote2);
            const fila = estante.querySelector('.fila-capas');
            if (!fila) return;
            fila.innerHTML = obras.map(o => `
                <button type="button" class="book-teaser w-24 sm:w-32 text-left" data-em-producao="${escapar(o.id)}" aria-label="${escapar(d.emProducaoAria(o.parte))}">
                    <span class="book-cover relative block aspect-[3/4] rounded-r-2xl rounded-l-md overflow-hidden border-4 border-amber-500/70 bg-gradient-to-b ${escapar(o.cor || 'from-amber-200 to-orange-300')}">
                        <span class="absolute inset-x-0 bottom-3 flex justify-center text-4xl opacity-60" aria-hidden="true">${escapar(o.emoji || '📖')}</span>
                        <span class="absolute top-2 right-2 bg-rose-500/80 text-white font-display font-bold text-sm px-2.5 py-0.5 rounded-full border-2 border-white shadow">${escapar(d.parte(o.parte))}</span>
                        <span class="absolute inset-0 bg-indigo-950/45"></span>
                        <span class="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-indigo-900 border-4 border-indigo-300 text-2xl flex items-center justify-center shadow" aria-hidden="true">🔒</span>
                    </span>
                </button>`).join('');
        });
    }

    /* Toque numa capa-teaser: aviso gentil de que o livro ainda está em produção
       (ou, na estante reservada, `data-proxima-obra`, de que ele ainda vai ser feito) */
    function avisarEmProducao(capa) {
        const d = DICIONARIO[idiomaAtual] || DICIONARIO[PT];
        let aviso = document.getElementById('aviso-em-producao');
        if (!aviso) {
            aviso = document.createElement('div');
            aviso.id = 'aviso-em-producao';
            aviso.className = 'fixed inset-0 z-50 bg-indigo-950/70 flex items-center justify-center p-4';
            aviso.setAttribute('role', 'dialog');
            aviso.setAttribute('aria-modal', 'true');
            aviso.setAttribute('aria-labelledby', 'aviso-em-producao-titulo');
            const fechar = () => {
                if (aviso.classList.contains('hidden')) return;
                aviso.classList.add('hidden');
                if (aviso._capa) aviso._capa.focus({ preventScroll: true });
            };
            aviso.addEventListener('click', (e) => {
                if (e.target === aviso || e.target.closest('[data-fechar-aviso]')) fechar();
            });
            document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
            document.body.appendChild(aviso);
        }
        aviso._capa = capa;
        const proxima = capa.hasAttribute('data-proxima-obra');
        aviso.innerHTML = `
            <div class="w-full max-w-sm bg-amber-50 border-4 border-amber-400 rounded-3xl p-6 text-center shadow-2xl">
                <p class="text-6xl" aria-hidden="true">🎨</p>
                <h2 id="aviso-em-producao-titulo" class="font-display font-bold text-2xl text-amber-950 mt-3">${escapar(proxima ? d.proximaObraTitulo : d.emProducaoTitulo)}</h2>
                <p class="font-semibold text-amber-900 mt-2">${escapar(proxima ? d.proximaObraTexto : d.emProducaoTexto)}</p>
                <button type="button" data-fechar-aviso class="btn-round mt-5 bg-amber-400 border-2 border-amber-600 text-amber-950 font-display font-bold text-lg px-6 py-2.5 rounded-2xl">${escapar(d.emProducaoOk)}</button>
            </div>`;
        aviso.classList.remove('hidden');
        const ok = aviso.querySelector('[data-fechar-aviso]');
        if (ok) ok.focus();
    }

    /* sobre.html: a chave "Mostrar os rascunhos" (lembrada no aparelho) e a lista das obras em produção */
    const PREF_RASCUNHOS = 'cv-rascunhos';
    function rascunhosVisiveis() {
        try { return localStorage.getItem(PREF_RASCUNHOS) === '1'; } catch (e) { return false; }
    }

    function renderRascunhos(d) {
        const chave = document.getElementById('chave-rascunhos');
        const lista = document.getElementById('lista-rascunhos');
        if (!chave || !lista) return;
        const visiveis = rascunhosVisiveis();
        chave.checked = visiveis;
        lista.classList.toggle('hidden', !visiveis);
        const obras = obrasEmProducao().map(o => ({ ...o, ...((o.traducoes || {})[idiomaAtual]) }));
        lista.innerHTML = obras.length ? obras.map(o => `
            <li class="bg-white border-2 border-amber-300 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2">
                <div class="min-w-0">
                    <p class="font-display font-bold text-amber-950">${escapar(o.titulo)}</p>
                    <p class="text-xs font-semibold text-slate-600">${escapar(o.obra)}${o.nota ? ` · ${escapar(o.nota)}` : ''}</p>
                </div>
                ${o.situacao === 'rascunho'
                    ? `<a href="${escapar(o.href)}" class="btn-round shrink-0 bg-rose-500 border-2 border-rose-700 text-white font-display font-bold text-sm px-4 py-2 rounded-2xl">${escapar(d.situacaoRascunho)} · ${escapar(d.abrirRascunho)}</a>`
                    : `<span class="shrink-0 bg-slate-100 border-2 border-slate-300 text-slate-600 font-display font-semibold text-sm px-3 py-1.5 rounded-2xl">${escapar(d.situacaoFila)}</span>`}
            </li>`).join('') : `<li class="text-sm font-semibold text-slate-600">${escapar(d.rascunhosVazio)}</li>`;
    }

    function ligarInteracoes() {
        document.addEventListener('click', (e) => {
            const capa = e.target.closest('[data-em-producao]');
            if (capa) avisarEmProducao(capa);
        });
        const chave = document.getElementById('chave-rascunhos');
        if (chave) chave.addEventListener('change', () => {
            try { localStorage.setItem(PREF_RASCUNHOS, chave.checked ? '1' : '0'); } catch (e) {}
            const lista = document.getElementById('lista-rascunhos');
            if (lista) lista.classList.toggle('hidden', !chave.checked);
        });
    }

    /* M-6: Oferecer "Continuar de onde parou" na biblioteca */
    function renderBannerContinuar(d) {
        const container = document.getElementById('container-continuar');
        if (!container) return;
        let salvo = null;
        try {
            const raw = localStorage.getItem(PREF_ULTIMO_LIVRO);
            if (raw) salvo = JSON.parse(raw);
        } catch (e) {}

        if (!salvo || !salvo.pagina || salvo.pagina <= 0 || !salvo.parte) {
            container.innerHTML = '';
            container.classList.add('hidden');
            return;
        }

        const url = enderecoNoIdioma(salvo.url
            ? `${salvo.url}?page=${salvo.pagina}`
            : `./dom-quixote/parte-${salvo.parte}.html?page=${salvo.pagina}`);
        const nomeObra = { 'Robin Hood': d.robinHood, 'Viagem ao Centro da Terra': d.viagemCentroTerra }[salvo.obra] || d.domQuixote;
        container.classList.remove('hidden');
        container.innerHTML = `
            <div class="w-full max-w-xl mx-auto bg-amber-400/95 border-3 border-amber-600 rounded-3xl p-3 sm:p-4 shadow-xl flex items-center justify-between gap-3 text-amber-950 backdrop-blur-sm animate-bounce-subtle">
                <div class="flex items-center gap-3">
                    <span class="text-3xl sm:text-4xl" aria-hidden="true">📖</span>
                    <div>
                        <p class="font-display font-bold text-base sm:text-lg text-amber-950 leading-tight">${d.continuarLendo}</p>
                        <p class="text-xs sm:text-sm font-semibold text-amber-900">${d.continuarSubtitulo(salvo.parte, salvo.pagina + 1, nomeObra, salvo.posfacio)}</p>
                    </div>
                </div>
                <a href="${url}" class="btn-round bg-rose-500 hover:bg-rose-600 text-white font-display font-bold text-sm sm:text-base px-4 py-2.5 rounded-2xl border-2 border-rose-700 flex items-center gap-2 shadow shrink-0">
                    <span>▶</span>
                    <span>${d.continuarLendo}</span>
                </a>
            </div>
        `;
    }

    /* M-9: Notificar sutilmente quando uma versão nova estiver disponível no cache do Service Worker */
    function monitorarServiceWorker(reg) {
        if (!reg) return;
        const d = DICIONARIO[idiomaAtual] || DICIONARIO[PT];

        function exibirAviso() {
            if (document.getElementById('sw-update-toast')) return;
            const toast = document.createElement('div');
            toast.id = 'sw-update-toast';
            toast.className = 'fixed bottom-4 right-4 z-50 bg-amber-950/95 text-amber-100 border-2 border-amber-400 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center gap-3 backdrop-blur-sm';
            toast.innerHTML = `
                <span class="font-display font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                    <span class="text-base">✨</span>
                    <span>${d.swNovaVersao}</span>
                </span>
                <button type="button" class="btn-round bg-amber-400 hover:bg-amber-300 text-amber-950 font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-xl border border-amber-600 flex items-center gap-1">
                    <i class="ph-bold ph-arrow-counter-clockwise"></i>
                    <span>${d.swAtualizar}</span>
                </button>
                <button type="button" class="text-amber-300 hover:text-white p-1 text-sm leading-none" aria-label="Fechar">✕</button>
            `;
            const btnAtualizar = toast.querySelector('button');
            btnAtualizar.addEventListener('click', () => {
                if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                window.location.reload();
            });
            const btnFechar = toast.querySelectorAll('button')[1];
            btnFechar.addEventListener('click', () => toast.remove());
            document.body.appendChild(toast);
        }

        // Atualiza automaticamente quando online: se o novo SW assumir o controle, recarrega a estante
        // (com trava de 10 s em sessionStorage para nunca entrar em loop).
        let recarregando = false;
        function aplicarNovaVersao() {
            if (recarregando) return;
            try {
                const ultimo = Number(sessionStorage.getItem('cv-sw-reload') || 0);
                if (Date.now() - ultimo < 10000) { exibirAviso(); return; }
                sessionStorage.setItem('cv-sw-reload', String(Date.now()));
            } catch {}
            recarregando = true;
            window.location.reload();
        }

        if (reg.waiting && navigator.serviceWorker.controller) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        }

        reg.addEventListener('updatefound', () => {
            const novo = reg.installing;
            if (!novo) return;
            novo.addEventListener('statechange', () => {
                if (novo.state === 'installed' && navigator.serviceWorker.controller) {
                    novo.postMessage({ type: 'SKIP_WAITING' });
                }
            });
        });

        // Procura versão nova ao abrir, ao voltar do segundo plano (a cada 30 s) e ao reconectar à internet
        let ultimaBusca = 0;
        function checarAtualizacao(forcar = false) {
            if (navigator.onLine === false) return;
            if (!forcar && Date.now() - ultimaBusca < 30 * 1000) return;
            ultimaBusca = Date.now();
            reg.update().catch(() => {});
        }
        checarAtualizacao(true);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') checarAtualizacao();
        });
        window.addEventListener('online', () => checarAtualizacao(true));

        const tinhaControle = !!navigator.serviceWorker.controller;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (tinhaControle) aplicarNovaVersao();
        });
    }

    // Objeto de tradução acessível para componentes
    window.CV_I18N = {
        getIdioma: () => idiomaAtual,
        getDicionario: () => DICIONARIO[idiomaAtual] || DICIONARIO[PT],
        t: (chave) => {
            const d = DICIONARIO[idiomaAtual] || DICIONARIO[PT];
            return d[chave];
        }
    };

    // Inicialização
    function iniciar() {
        const seletor = document.getElementById('seletor-idiomas');
        if (seletor) montarSeletorBandeiras(seletor);
        aplicarIdiomaNaPagina();
        ligarInteracoes();

        if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
                    .then(reg => monitorarServiceWorker(reg))
                    .catch(() => {});
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();
