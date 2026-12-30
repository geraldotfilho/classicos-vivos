/* =========================================================================
   Clássicos Vivos — motor dos livros interativos (sem build, sem CDN).

   Cada livro (ex.: dom-quixote/parte-1.html) só declara o conteúdo em
   `window.LIVRO` e carrega este arquivo. O motor monta a moldura, o livro
   aberto (ilustração | texto), as lentes, os cartões, as camadas, a leitura
   guiada, o cartão de alfabetização e a virada de página.
   Formato da configuração: ver AGENTS.md §2.5.
   ========================================================================= */

/* =====================================================================
   ESTADO GLOBAL
   ===================================================================== */
const LIVRO = window.LIVRO;
const totalPages = LIVRO.paginas.length;
let currentPage = 0;
let soundEnabled = true;
let isReadingPage = false;

// Lente por página (false = Realidade, true = Imaginação) e progresso das interações.
// `cena.lenteInicial: 'imag'` abre a página já na Imaginação (só em página sem atividade, cuja lente não tranca;
// pedido do autor, Issue #62: a cabeça encantada da Parte 8 aparece primeiro como Dom Quixote a vê)
const lenteInicialImag = (p) => !!(p.cena && p.cena.lenteInicial === 'imag' && p.cena.imag && !p.cena.cartoes);
const lensImaginationState = LIVRO.paginas.map(lenteInicialImag);
const pageState = LIVRO.paginas.map(() => ({ usados: new Set(), ultimo: null }));

const IMG_BASE = LIVRO.imagens || './imagens/';

/* Caminho de imagem: nomes simples são relativos à pasta de imagens da parte */
function img(path) {
    if (!path) return '';
    return /^(\.|\/|https?:)/.test(path) ? path : IMG_BASE + path;
}

function cenaDe(i) {
    return LIVRO.paginas[i].cena || {};
}

/* Cartões da página; uma tradução pode trocar as palavras de um cartão do tipo 'ordem' (a assinatura
   tem outra quantidade de palavras em cada idioma) ou 'pedido' (as pegadinhas mudam com o idioma) */
/* Campos de texto de um cartão: cada idioma traz os seus. Os demais (ação da cena, figura...) são do
   original e valem em todos os idiomas, mesmo quando a tradução não os repete (2026-12-22: a tradução
   inglesa trazia `itens` sem `acao`, e as animações dos cartões não disparavam em inglês). */
const CAMPOS_DE_TEXTO_DO_CARTAO = new Set(['palavra', 'dica', 'frase', 'opcoes', 'pista', 'fala', 'dicas', 'silabas', 'falta', 'posicao', 'pegadinha', 'rima', 'inicio', 'distratoras', 'dicaOrdem', 'rotulo']);

function cartoesDe(i) {
    const c = cenaDe(i).cartoes || null;
    const p = c && traducaoDaPagina(i);
    if (!(p && p.cartoes)) return c;
    const juntos = { ...c, ...p.cartoes };
    if (Array.isArray(p.cartoes.itens) && Array.isArray(c.itens)) {
        juntos.itens = p.cartoes.itens.map(item => {
            const original = c.itens.find(o => o && item && o.id === item.id);
            if (!original) return item;
            const herdado = {};
            for (const [k, v] of Object.entries(original)) if (!CAMPOS_DE_TEXTO_DO_CARTAO.has(k) && !(k in item)) herdado[k] = v;
            return { ...herdado, ...item };
        });
    }
    return juntos;
}

function escapeHtml(text) {
    return String(text ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* =====================================================================
   IDIOMAS: o português é o original (window.LIVRO); as traduções ficam em
   <livro>/traducoes/parte-N.<idioma>.js (window.TRADUCOES, ver AGENTS.md §2.8).
   Cada idioma pode ter a sua narração gravada (vozes.js, `idioma`); sem ela, lê a voz do aparelho.
   ===================================================================== */
const PT = 'pt-BR';
const PREF_IDIOMA = 'cv-idioma';
const PREF_MAIUSCULAS = 'cv-maiusculas';

/* Rascunho (`rascunho: true` no LIVRO): livro em produção, aberto só pela lista de rascunhos de sobre.html.
   Mostra o selo "Rascunho", lê só com a voz do aparelho em português (a narração gravada e as traduções
   da parte publicada seriam de outro texto; `?narracao=1` libera a gravação para a escuta da fase 6) e
   guarda o progresso à parte, sem mexer no "Continuar lendo" da estante. */
const RASCUNHO = !!LIVRO.rascunho;
const NARRACAO_NO_RASCUNHO = RASCUNHO && (!!LIVRO.narracaoNoRascunho || new URLSearchParams(window.location.search).get('narracao') === '1');

function chaveProgressoLivro() {
    const id = LIVRO.id || `${LIVRO.obra || 'livro'}-parte-${LIVRO.parte || 1}`;
    return 'cv-progresso-' + id.toLowerCase().replace(/[^a-z0-9]+/g, '-') + (RASCUNHO ? '-rascunho' : '');
}
const ICONES = LIVRO.icones || '../assets/icones/';

const IDIOMAS = {
    'pt-BR': {
        nome: 'Português', bandeira: 'br', lang: 'pt-BR', voz: 'pt-BR', vozesBoas: /luciana|francisca|thalita|felipe|antonio|daniel/,
        ui: {
            lerNesteIdioma: 'Ler em português',
            rascunho: '📝 Rascunho', biblioteca: 'Voltar à biblioteca', bibliotecaTitulo: 'Voltar à Biblioteca Clássicos Vivos',
            parte: (n, total) => `Parte ${n} de ${total}`, posfacio: 'Posfácio',
            ouvirPagina: 'Ouvir Página', pararVoz: 'Parar Voz', ouvirTitulo: 'Ouvir a página inteira', ouvirParagrafo: 'Ouvir este parágrafo', pausarParagrafo: 'Pausar a leitura',
            ouvirDoTitulo: 'Ouvir a página desde o título', retomarLeitura: 'Continuar a leitura de onde parou',
            maiusculas: 'Mostrar o texto todo em LETRAS MAIÚSCULAS', minusculas: 'Mostrar o texto com letras normais',
            vozTitulo: 'Escolher a voz e a velocidade da leitura', vozAria: 'Escolher a voz',
            sfxTitulo: 'Ativar/Desativar Efeitos Sonoros', sfxAria: 'Efeitos sonoros',
            telaCheiaTitulo: 'Modo Tela Cheia para Tablet', telaCheiaAria: 'Tela cheia',
            anterior: 'Anterior', proxima: 'Próxima',
            pagina: (n, total) => `Página ${n} de ${total}`, secaoPagina: (n) => `Página ${n}`, irParaPagina: (n) => `Ir para página ${n}`,
            abrirLivro: 'Abrir o Livro!', lerDeNovo: 'Ler de Novo', bibliotecaBotao: 'Biblioteca', continuarHistoria: 'Continuar a história', fim: '🎉 Fim!',
            comecarDoInicio: 'Começar do início', continuarPagina: (n) => `Continuar da Página ${n}`,
            reiniciarPagina: 'Recomeçar', reiniciarPaginaTitulo: 'Recomeçar as brincadeiras desta página',
            livroAtualizado: 'Livro atualizado! ✨', atualizarBtn: 'Atualizar',
            etiqueta: '✨ Toque nas PALAVRAS MAIÚSCULAS para ouvir!', etiquetaMaiusculas: '✨ Toque nas PALAVRAS AMARELAS para ouvir!',
            etiquetaEnciclopedia: '🔬 Toque nas PALAVRAS DESTACADAS para abrir a enciclopédia!',
            etiquetaEnciclopediaMaiusculas: '🔬 Toque nas PALAVRAS AMARELAS para abrir a enciclopédia!',
            encSelo: '🔬 Mini Enciclopédia', encOuvir: 'Ouvir explicação', encParar: 'Parar leitura',
            lenteImag: 'Usar Lente da Imaginação!', lenteReal: 'Voltar para a Lente da Realidade',
            lenteCurtaReal: 'Realidade', lenteCurtaImag: 'Imaginação',
            barrasAuto: 'Esconder os botões (voltam com um toque nos cantinhos)', barrasFixas: 'Deixar os botões sempre à vista',
            mostrarTopo: 'Mostrar os botões de cima', mostrarBase: 'Mostrar os botões de baixo',
            ilustracaoACaminho: 'Ilustração a caminho', faixaVazia: 'Toque nas palavras na ordem certa',
            continuarLendo: 'Continuar lendo', ouvirPalavra: 'Ouvir a palavra de novo', silabas: 'Sílabas',
            vozDaLeitura: '🗣️ Voz da leitura', fechar: 'Fechar',
            narracaoGravada: '🎙️ Narração gravada', vozesDoAparelho: '📱 Vozes deste aparelho', velocidade: '⏱️ Velocidade',
            normal: '🐇 Normal', devagar: '🐢 Devagar',
            semVoz: 'Nenhuma voz em português foi encontrada neste aparelho. Peça a um adulto para instalar a voz <strong>Português (Brasil)</strong> nas configurações de "Texto para fala" do tablet.',
            gravadaEmBreve: '',
            semTraducao: '🌍 Esta parte ainda não foi traduzida. Por enquanto, ela fica em português.',
            recomendada: '⭐ recomendada', offline: 'funciona offline', online: 'precisa de internet', gravada: 'gravada', maisNatural: 'mais natural',
            previa: '(prévia: só algumas páginas)', emProducao: '(em produção para esta parte)',
            amostraDe: (nome) => `Ouvir amostra de ${nome}`, amostra: 'Olá! Eu vou ler esta história com você.',
            atividadeRotulo: 'Atividade', ouvirInstrucao: 'Ouvir instrução da atividade', atividadeOpcional: 'Atividade opcional',
            lenteTrancada: '🔒 Termine a atividade para abrir a Imaginação!', pedidoRotulo: 'Pedido:', letraRotulo: (l) => `Letra ${l}`, letraSeparar: (l) => `Letra ${l}: a palavra termina aqui?`,
            ouvindoHistoria: '🎧 Ouvindo a história…', verCena: (p) => `Toque para ver a cena: ${p}`,
            // Modo Desafio (segunda camada, docs/DESAFIOS.md)
            nivelLigar: 'Ligar o modo Desafio (para quem já lê sozinho)', nivelDesligar: 'Desligar o modo Desafio',
            desafioLigado: '🧩 Modo Desafio ligado! Procure o quadro roxo no fim do texto.',
            desafiosPreparando: '🧩 Os desafios desta parte ainda estão sendo preparados.',
            desafiosSoPortugues: '🧩 Os desafios ainda estão só em português.',
            desafioRotulo: 'Desafio', abrirDesafio: 'Abrir o desafio', jogarDeNovo: 'Jogar de novo', seloGanho: 'Selo ganho!',
            cadernoDesafio: 'Caderno de desafios', fecharCaderno: 'Fechar o caderno', ouvirPergunta: 'Ouvir a pergunta',
            etapaDe: (n, total) => `Etapa ${n} de ${total}`, conferir: 'Conferir', proximaEtapa: 'Próxima etapa', ganharSelo: 'Ganhar o selo',
            tenteDeNovo: 'Quase! Tente de novo.', acertou: 'Isso mesmo!', dicaRotulo: 'Dica', voceSabia: 'Você sabia?',
            desafioVencido: 'Desafio vencido!', voltarAoLivro: 'Voltar ao livro',
            selosDaParte: (n, total) => `${n} de ${total} selos desta parte`,
            errosAchados: (n, total) => `Erros achados: ${n} de ${total}`, progressoItens: (n, total) => `${n} de ${total}`,
            mensagemSecreta: 'Mensagem secreta', chaveCodigo: 'Chave do código', devolver: 'Toque para devolver', vagaVazia: 'Vaga vazia'
        }
    },
    en: {
        nome: 'English', bandeira: 'gb', lang: 'en-GB', voz: 'en-GB', vozesBoas: /libby|sonia|ryan|maisie|serena|daniel|kate|arthur/,
        ui: {
            lerNesteIdioma: 'Read in English',
            rascunho: '📝 Draft', biblioteca: 'Back to the library', bibliotecaTitulo: 'Back to the Clássicos Vivos Library',
            parte: (n, total) => `Part ${n} of ${total}`, posfacio: 'Afterword',
            ouvirPagina: 'Listen', pararVoz: 'Stop', ouvirTitulo: 'Listen to the whole page', ouvirParagrafo: 'Listen to this paragraph', pausarParagrafo: 'Pause reading',
            ouvirDoTitulo: 'Listen to the page from the title', retomarLeitura: 'Resume reading where it stopped',
            maiusculas: 'Show all the text in CAPITAL LETTERS', minusculas: 'Show the text in normal letters',
            vozTitulo: 'Choose the reading voice and speed', vozAria: 'Choose the voice',
            sfxTitulo: 'Sound effects on/off', sfxAria: 'Sound effects',
            telaCheiaTitulo: 'Full screen for tablets', telaCheiaAria: 'Full screen',
            anterior: 'Back', proxima: 'Next',
            pagina: (n, total) => `Page ${n} of ${total}`, secaoPagina: (n) => `Page ${n}`, irParaPagina: (n) => `Go to page ${n}`,
            abrirLivro: 'Open the Book!', lerDeNovo: 'Read Again', bibliotecaBotao: 'Library', continuarHistoria: 'Continue the story', fim: '🎉 The End!',
            comecarDoInicio: 'Start from the beginning', continuarPagina: (n) => `Continue from Page ${n}`,
            reiniciarPagina: 'Restart', reiniciarPaginaTitulo: 'Reset activities on this page',
            livroAtualizado: 'Book updated! ✨', atualizarBtn: 'Update',
            etiqueta: '✨ Tap the CAPITAL WORDS to hear them!', etiquetaMaiusculas: '✨ Tap the YELLOW WORDS to hear them!',
            etiquetaEnciclopedia: '🔬 Tap the HIGHLIGHTED WORDS to open the encyclopedia!',
            etiquetaEnciclopediaMaiusculas: '🔬 Tap the YELLOW WORDS to open the encyclopedia!',
            encSelo: '🔬 Mini Encyclopedia', encOuvir: 'Listen', encParar: 'Stop',
            lenteImag: 'Use the Imagination Lens!', lenteReal: 'Back to the Reality Lens',
            lenteCurtaReal: 'Reality', lenteCurtaImag: 'Imagination',
            barrasAuto: 'Hide the buttons (tap a corner to bring them back)', barrasFixas: 'Keep the buttons always visible',
            mostrarTopo: 'Show the top buttons', mostrarBase: 'Show the bottom buttons',
            ilustracaoACaminho: 'Picture on its way', faixaVazia: 'Tap the words in the right order',
            continuarLendo: 'Keep reading', ouvirPalavra: 'Hear the word again', silabas: 'Syllables',
            vozDaLeitura: '🗣️ Reading voice', fechar: 'Close',
            narracaoGravada: '🎙️ Recorded narration', vozesDoAparelho: '📱 Voices on this device', velocidade: '⏱️ Speed',
            normal: '🐇 Normal', devagar: '🐢 Slow',
            semVoz: 'No English voice was found on this device. Ask a grown-up to install an <strong>English</strong> voice in the tablet\'s "Text-to-speech" settings.',
            gravadaEmBreve: '🎙️ A recorded narration in English is coming soon. For now, the device\'s voice reads the story.',
            semTraducao: '🌍 This part has not been translated into English yet. For now, it stays in Portuguese.',
            recomendada: '⭐ recommended', offline: 'works offline', online: 'needs internet', gravada: 'recorded', maisNatural: 'most natural',
            previa: '(preview: only some pages)', emProducao: '(in production for this part)',
            amostraDe: (nome) => `Hear a sample of ${nome}`, amostra: 'Hello! I am going to read this story with you.',
            atividadeRotulo: 'Activity', ouvirInstrucao: 'Listen to activity instructions', atividadeOpcional: 'Optional activity',
            lenteTrancada: '🔒 Finish the activity to open the Imagination!', pedidoRotulo: 'Wants:', letraRotulo: (l) => `Letter ${l}`, letraSeparar: (l) => `Letter ${l}: does the word end here?`,
            ouvindoHistoria: '🎧 Listening to the story…', verCena: (p) => `Tap to see it happen: ${p}`,
            nivelLigar: 'Turn on Challenge mode (for children who already read on their own)', nivelDesligar: 'Turn off Challenge mode',
            desafioLigado: '🧩 Challenge mode is on! Look for the purple box at the end of the text.',
            desafiosPreparando: '🧩 The challenges for this part are still being prepared.',
            desafiosSoPortugues: '🧩 For now, the challenges are only in Portuguese.',
            desafioRotulo: 'Challenge', abrirDesafio: 'Open the challenge', jogarDeNovo: 'Play again', seloGanho: 'Badge earned!',
            cadernoDesafio: 'Challenge notebook', fecharCaderno: 'Close the notebook', ouvirPergunta: 'Listen to the question',
            etapaDe: (n, total) => `Step ${n} of ${total}`, conferir: 'Check', proximaEtapa: 'Next step', ganharSelo: 'Get the badge',
            tenteDeNovo: 'Almost! Try again.', acertou: 'That’s right!', dicaRotulo: 'Hint', voceSabia: 'Did you know?',
            desafioVencido: 'Challenge complete!', voltarAoLivro: 'Back to the book',
            selosDaParte: (n, total) => `${n} of ${total} badges in this part`,
            errosAchados: (n, total) => `Mistakes found: ${n} of ${total}`, progressoItens: (n, total) => `${n} of ${total}`,
            mensagemSecreta: 'Secret message', chaveCodigo: 'Code key', devolver: 'Tap to give it back', vagaVazia: 'Empty space'
        }
    },
    fr: {
        nome: 'Français', bandeira: 'fr', lang: 'fr-FR', voz: 'fr-FR', vozesBoas: /denise|henri|eloise|vivienne|remy|thomas|amelie|audrey/,
        ui: {
            lerNesteIdioma: 'Lire en français',
            rascunho: '📝 Brouillon', biblioteca: 'Retour à la bibliothèque', bibliotecaTitulo: 'Retour à la bibliothèque Clássicos Vivos',
            parte: (n, total) => `Partie ${n} sur ${total}`, posfacio: 'Postface',
            ouvirPagina: 'Écouter', pararVoz: 'Arrêter', ouvirTitulo: 'Écouter toute la page', ouvirParagrafo: 'Écouter ce paragraphe', pausarParagrafo: 'Mettre la lecture en pause',
            ouvirDoTitulo: 'Écouter la page depuis le titre', retomarLeitura: 'Reprendre la lecture là où elle s’est arrêtée',
            maiusculas: 'Afficher tout le texte en LETTRES MAJUSCULES', minusculas: 'Afficher le texte en lettres normales',
            vozTitulo: 'Choisir la voix et la vitesse de lecture', vozAria: 'Choisir la voix',
            sfxTitulo: 'Activer/désactiver les effets sonores', sfxAria: 'Effets sonores',
            telaCheiaTitulo: 'Plein écran pour tablette', telaCheiaAria: 'Plein écran',
            anterior: 'Précédente', proxima: 'Suivante',
            pagina: (n, total) => `Page ${n} sur ${total}`, secaoPagina: (n) => `Page ${n}`, irParaPagina: (n) => `Aller à la page ${n}`,
            abrirLivro: 'Ouvrir le livre !', lerDeNovo: 'Relire', bibliotecaBotao: 'Bibliothèque', continuarHistoria: 'Continuer l’histoire', fim: '🎉 Fin !',
            comecarDoInicio: 'Recommencer depuis le début', continuarPagina: (n) => `Continuer à la page ${n}`,
            reiniciarPagina: 'Recommencer', reiniciarPaginaTitulo: 'Réinitialiser les activités de cette page',
            livroAtualizado: 'Livre mis à jour ! ✨', atualizarBtn: 'Mettre à jour',
            etiqueta: '✨ Touche les MOTS EN MAJUSCULES pour les écouter !', etiquetaMaiusculas: '✨ Touche les MOTS JAUNES pour les écouter !',
            etiquetaEnciclopedia: '🔬 Touche les MOTS EN COULEUR pour ouvrir l’encyclopédie !',
            etiquetaEnciclopediaMaiusculas: '🔬 Touche les MOTS JAUNES pour ouvrir l’encyclopédie !',
            encSelo: '🔬 Mini Encyclopédie', encOuvir: 'Écouter', encParar: 'Arrêter',
            lenteImag: 'Utiliser la Lentille de l’Imagination !', lenteReal: 'Revenir à la Lentille de la Réalité',
            lenteCurtaReal: 'Réalité', lenteCurtaImag: 'Imagination',
            barrasAuto: 'Cacher les boutons (touchez un coin pour les revoir)', barrasFixas: 'Garder les boutons toujours visibles',
            mostrarTopo: 'Afficher les boutons du haut', mostrarBase: 'Afficher les boutons du bas',
            ilustracaoACaminho: 'Illustration en route', faixaVazia: 'Touche les mots dans le bon ordre',
            continuarLendo: 'Continuer la lecture', ouvirPalavra: 'Réécouter le mot', silabas: 'Syllabes',
            vozDaLeitura: '🗣️ Voix de lecture', fechar: 'Fermer',
            narracaoGravada: '🎙️ Narration enregistrée', vozesDoAparelho: '📱 Voix de cet appareil', velocidade: '⏱️ Vitesse',
            normal: '🐇 Normale', devagar: '🐢 Lente',
            semVoz: 'Aucune voix française n’a été trouvée sur cet appareil. Demande à un adulte d’installer une voix <strong>Français</strong> dans les réglages « Synthèse vocale » de la tablette.',
            gravadaEmBreve: '🎙️ Une narration enregistrée en français arrive bientôt. Pour l’instant, c’est la voix de l’appareil qui lit l’histoire.',
            semTraducao: '🌍 Cette partie n’est pas encore traduite en français. Pour l’instant, elle reste en portugais.',
            recomendada: '⭐ recommandée', offline: 'fonctionne hors ligne', online: 'besoin d’internet', gravada: 'enregistrée', maisNatural: 'plus naturelle',
            previa: '(aperçu : quelques pages)', emProducao: '(en préparation pour cette partie)',
            amostraDe: (nome) => `Écouter un extrait de ${nome}`, amostra: 'Bonjour ! Je vais lire cette histoire avec toi.',
            atividadeRotulo: 'Activité', ouvirInstrucao: "Écouter l'instruction de l'activité", atividadeOpcional: 'Activité facultative',
            lenteTrancada: '🔒 Termine l’activité pour ouvrir l’Imagination !', pedidoRotulo: 'Demande :', letraRotulo: (l) => `Lettre ${l}`, letraSeparar: (l) => `Lettre ${l} : le mot finit ici ?`,
            ouvindoHistoria: '🎧 On écoute l’histoire…', verCena: (p) => `Touche pour voir la scène : ${p}`,
            nivelLigar: 'Activer le mode Défi (pour ceux qui lisent déjà seuls)', nivelDesligar: 'Désactiver le mode Défi',
            desafioLigado: '🧩 Mode Défi activé ! Cherche le cadre violet à la fin du texte.',
            desafiosPreparando: '🧩 Les défis de cette partie sont encore en préparation.',
            desafiosSoPortugues: '🧩 Pour l’instant, les défis sont seulement en portugais.',
            desafioRotulo: 'Défi', abrirDesafio: 'Ouvrir le défi', jogarDeNovo: 'Rejouer', seloGanho: 'Badge gagné !',
            cadernoDesafio: 'Cahier de défis', fecharCaderno: 'Fermer le cahier', ouvirPergunta: 'Écouter la question',
            etapaDe: (n, total) => `Étape ${n} sur ${total}`, conferir: 'Vérifier', proximaEtapa: 'Étape suivante', ganharSelo: 'Gagner le badge',
            tenteDeNovo: 'Presque ! Essaie encore.', acertou: 'C’est ça !', dicaRotulo: 'Indice', voceSabia: 'Le savais-tu ?',
            desafioVencido: 'Défi réussi !', voltarAoLivro: 'Retour au livre',
            selosDaParte: (n, total) => `${n} badges sur ${total} dans cette partie`,
            errosAchados: (n, total) => `Erreurs trouvées : ${n} sur ${total}`, progressoItens: (n, total) => `${n} sur ${total}`,
            mensagemSecreta: 'Message secret', chaveCodigo: 'Clé du code', devolver: 'Touche pour la rendre', vagaVazia: 'Case vide'
        }
    },
    es: {
        nome: 'Español', bandeira: 'es', lang: 'es-ES', voz: 'es-ES', vozesBoas: /elvira|alvaro|ximena|monica|jorge|lucia|pablo|helena/,
        ui: {
            lerNesteIdioma: 'Leer en español',
            rascunho: '📝 Borrador', biblioteca: 'Volver a la biblioteca', bibliotecaTitulo: 'Volver a la Biblioteca Clássicos Vivos',
            parte: (n, total) => `Parte ${n} de ${total}`, posfacio: 'Epílogo',
            ouvirPagina: 'Escuchar', pararVoz: 'Parar', ouvirTitulo: 'Escuchar toda la página', ouvirParagrafo: 'Escuchar este párrafo', pausarParagrafo: 'Pausar la lectura',
            ouvirDoTitulo: 'Escuchar la página desde el título', retomarLeitura: 'Seguir leyendo desde donde se detuvo',
            maiusculas: 'Mostrar todo el texto en LETRAS MAYÚSCULAS', minusculas: 'Mostrar el texto con letras normales',
            vozTitulo: 'Elegir la voz y la velocidad de lectura', vozAria: 'Elegir la voz',
            sfxTitulo: 'Activar/desactivar los efectos de sonido', sfxAria: 'Efectos de sonido',
            telaCheiaTitulo: 'Pantalla completa para tableta', telaCheiaAria: 'Pantalla completa',
            anterior: 'Anterior', proxima: 'Siguiente',
            pagina: (n, total) => `Página ${n} de ${total}`, secaoPagina: (n) => `Página ${n}`, irParaPagina: (n) => `Ir a la página ${n}`,
            abrirLivro: '¡Abrir el libro!', lerDeNovo: 'Leer otra vez', bibliotecaBotao: 'Biblioteca', continuarHistoria: 'Seguir la historia', fim: '🎉 ¡Fin!',
            comecarDoInicio: 'Empezar desde el inicio', continuarPagina: (n) => `Continuar desde la página ${n}`,
            reiniciarPagina: 'Reiniciar', reiniciarPaginaTitulo: 'Reiniciar las actividades de esta página',
            livroAtualizado: '¡Libro actualizado! ✨', atualizarBtn: 'Actualizar',
            etiqueta: '✨ ¡Toca las PALABRAS EN MAYÚSCULAS para oírlas!', etiquetaMaiusculas: '✨ ¡Toca las PALABRAS AMARILLAS para oírlas!',
            etiquetaEnciclopedia: '🔬 ¡Toca las PALABRAS DESTACADAS para abrir la enciclopedia!',
            etiquetaEnciclopediaMaiusculas: '🔬 ¡Toca las PALABRAS AMARILLAS para abrir la enciclopedia!',
            encSelo: '🔬 Mini Enciclopedia', encOuvir: 'Escuchar', encParar: 'Detener',
            lenteImag: '¡Usar la Lente de la Imaginación!', lenteReal: 'Volver a la Lente de la Realidad',
            lenteCurtaReal: 'Realidad', lenteCurtaImag: 'Imaginación',
            barrasAuto: 'Ocultar los botones (toca una esquina para volver a verlos)', barrasFixas: 'Dejar los botones siempre a la vista',
            mostrarTopo: 'Mostrar los botones de arriba', mostrarBase: 'Mostrar los botones de abajo',
            ilustracaoACaminho: 'Ilustración en camino', faixaVazia: 'Toca las palabras en el orden correcto',
            continuarLendo: 'Seguir leyendo', ouvirPalavra: 'Oír la palabra otra vez', silabas: 'Sílabas',
            vozDaLeitura: '🗣️ Voz de lectura', fechar: 'Cerrar',
            narracaoGravada: '🎙️ Narración grabada', vozesDoAparelho: '📱 Voces de este aparato', velocidade: '⏱️ Velocidad',
            normal: '🐇 Normal', devagar: '🐢 Despacio',
            semVoz: 'No se encontró ninguna voz en español en este aparato. Pide a un adulto que instale una voz <strong>Español</strong> en los ajustes de «Texto a voz» de la tableta.',
            gravadaEmBreve: '🎙️ Pronto habrá una narración grabada en español. Por ahora, la voz del aparato lee la historia.',
            semTraducao: '🌍 Esta parte todavía no está traducida al español. Por ahora, se queda en portugués.',
            recomendada: '⭐ recomendada', offline: 'funciona sin internet', online: 'necesita internet', gravada: 'grabada', maisNatural: 'más natural',
            previa: '(avance: solo algunas páginas)', emProducao: '(en producción para esta parte)',
            amostraDe: (nome) => `Oír una muestra de ${nome}`, amostra: '¡Hola! Voy a leer esta historia contigo.',
            atividadeRotulo: 'Actividad', ouvirInstrucao: 'Escuchar la instrucción de la actividad', atividadeOpcional: 'Actividad opcional',
            lenteTrancada: '🔒 ¡Termina la actividad para abrir la Imaginación!', pedidoRotulo: 'Pide:', letraRotulo: (l) => `Letra ${l}`, letraSeparar: (l) => `Letra ${l}: ¿la palabra termina aquí?`,
            ouvindoHistoria: '🎧 Escuchando la historia…', verCena: (p) => `Toca para ver la escena: ${p}`,
            nivelLigar: 'Activar el modo Desafío (para quien ya lee solo)', nivelDesligar: 'Desactivar el modo Desafío',
            desafioLigado: '🧩 ¡Modo Desafío activado! Busca el recuadro morado al final del texto.',
            desafiosPreparando: '🧩 Los desafíos de esta parte todavía se están preparando.',
            desafiosSoPortugues: '🧩 Por ahora, los desafíos están solo en portugués.',
            desafioRotulo: 'Desafío', abrirDesafio: 'Abrir el desafío', jogarDeNovo: 'Jugar otra vez', seloGanho: '¡Sello ganado!',
            cadernoDesafio: 'Cuaderno de desafíos', fecharCaderno: 'Cerrar el cuaderno', ouvirPergunta: 'Escuchar la pregunta',
            etapaDe: (n, total) => `Paso ${n} de ${total}`, conferir: 'Comprobar', proximaEtapa: 'Siguiente paso', ganharSelo: 'Ganar el sello',
            tenteDeNovo: '¡Casi! Inténtalo otra vez.', acertou: '¡Eso es!', dicaRotulo: 'Pista', voceSabia: '¿Sabías que...?',
            desafioVencido: '¡Desafío superado!', voltarAoLivro: 'Volver al libro',
            selosDaParte: (n, total) => `${n} de ${total} sellos de esta parte`,
            errosAchados: (n, total) => `Errores encontrados: ${n} de ${total}`, progressoItens: (n, total) => `${n} de ${total}`,
            mensagemSecreta: 'Mensaje secreto', chaveCodigo: 'Clave del código', devolver: 'Toca para devolverla', vagaVazia: 'Hueco vacío'
        }
    }
};

let idioma = PT;

/* Endereços por idioma (AGENTS.md §2.11): parte-N.en.html é uma cópia gerada desta página para o Google e para
   links compartilhados. O motor é o mesmo; o idioma vem do endereço. Mesma lista em i18n-site.js, sw.template.js e
   tools/enderecos-textos.mjs. Os outros idiomas usam o endereço em português, com o idioma guardado no aparelho. */
const IDIOMAS_COM_ENDERECO = ['en'];
const IDIOMA_DO_ENDERECO = (window.location.pathname.match(/\.([a-z]{2})\.html$/) || [])[1] || '';

function enderecoNoIdioma(href, codigo = idioma) {
    const base = String(href).replace(/\.(?:en)\.html(?=$|[?#])/, '.html');
    return IDIOMAS_COM_ENDERECO.includes(codigo) && !RASCUNHO ? base.replace(/\.html(?=$|[?#])/, `.${codigo}.html`) : base;
}

/* Ao trocar a bandeirinha, a barra de endereço acompanha (sem recarregar): recarregar ou copiar o link mantém o idioma */
function sincronizarEndereco() {
    try {
        const url = new URL(window.location.href);
        url.pathname = enderecoNoIdioma(url.pathname);
        url.searchParams.delete('lang');
        if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url.href);
    } catch (e) {}   // file:// não deixa trocar o endereço: tudo bem, o idioma fica guardado no aparelho
}

/* Título da aba, na mesma fórmula do <title> gerado por tools/build-enderecos.mjs */
function tituloDaAba() {
    return `${obraNoIdioma()}, ${paginaNoIdioma(0).titulo} — ${idioma === 'en' ? 'Living Classics' : 'Clássicos Vivos'}`;
}
let textoMaiusculo = lerPreferencia(PREF_MAIUSCULAS) === '1';

/* Texto da interface no idioma atual (chave de IDIOMAS[...].ui; funções recebem os argumentos) */
function ui(chave, ...args) {
    const v = IDIOMAS[idioma].ui[chave] ?? IDIOMAS[PT].ui[chave];
    return typeof v === 'function' ? v(...args) : v;
}

function traducao() {
    return idioma === PT ? null : ((window.TRADUCOES || {})[idioma] || null);
}

function traducaoDaPagina(i) {
    const tr = traducao();
    return tr && tr.paginas ? tr.paginas[i] || null : null;
}

/* Textos soltos (legendas, cartões, falas): dicionário português → idioma; sem tradução, fica o original */
function t(texto) {
    const tr = traducao();
    return (tr && tr.textos && typeof texto === 'string' && tr.textos[texto]) || texto;
}

function obraNoIdioma() {
    return (traducao() || {}).obra || LIVRO.obra;
}

/* Página no idioma atual: capítulo, título e texto traduzidos; a cena é a mesma */
function paginaNoIdioma(i) {
    const pagina = LIVRO.paginas[i];
    const p = traducaoDaPagina(i);
    if (!p) return pagina;
    return { ...pagina, capitulo: p.capitulo || pagina.capitulo, titulo: p.titulo || pagina.titulo, texto: p.texto || pagina.texto, etiqueta: p.etiqueta || pagina.etiqueta };
}

/* Carrega <livro>/traducoes/parte-N.<idioma>.js (uma tag <script>: funciona até em file://) */
const traducoesCarregando = {};
function carregarTraducao(codigo) {
    return Promise.all([carregarTextos(codigo), carregarEnciclopedia(codigo)]);
}

function carregarTextos(codigo) {
    if (codigo === PT || (window.TRADUCOES || {})[codigo]) return Promise.resolve();
    if (RASCUNHO) return Promise.reject(new Error('rascunho: só em português'));
    if (!traducoesCarregando[codigo]) {
        traducoesCarregando[codigo] = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `${LIVRO.traducoes || './traducoes/'}parte-${LIVRO.parte}.${codigo}.js`;
            script.onload = () => ((window.TRADUCOES || {})[codigo] ? resolve() : reject(new Error('tradução vazia')));
            script.onerror = () => { script.remove(); reject(new Error('sem tradução')); };
            document.head.appendChild(script);
        }).catch((e) => { delete traducoesCarregando[codigo]; throw e; });
    }
    return traducoesCarregando[codigo];
}

/* A Mini Enciclopédia no idioma, se existir: <livro>/traducoes/enciclopedia.<idioma>.js. É um extra da tradução:
   se faltar, o livro abre do mesmo jeito, e os verbetes ficam em português. */
const enciclopediasCarregando = {};
function carregarEnciclopedia(codigo) {
    if (codigo === PT || !temEnciclopedia() || (window.ENCICLOPEDIA_TRADUCOES || {})[codigo]) return Promise.resolve();
    if (!enciclopediasCarregando[codigo]) {
        enciclopediasCarregando[codigo] = new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = `${LIVRO.traducoes || './traducoes/'}enciclopedia.${codigo}.js`;
            script.onload = resolve;
            script.onerror = () => { script.remove(); delete enciclopediasCarregando[codigo]; resolve(); };
            document.head.appendChild(script);
        });
    }
    return enciclopediasCarregando[codigo];
}

/* =====================================================================
   PALAVRAS DENTRO DA CENA (`cenaTraduzivel: true` no LIVRO)
   Botões, desenhos com letras e legendas que a página põe em cena.extra e cena.extraAbaixo. O português fica
   no HTML da parte; cada texto passa pelo dicionário da tradução (`textos`), como as legendas. Quando não basta
   trocar a palavra (o bilhete em código tem outras letras em cada idioma), a tradução traz `trocas` na página:
   { 'seletor CSS dentro da folha da ilustração': 'conteúdo novo' }.
   ===================================================================== */
const FORA_DA_CENA = '.barra-lente, .cartoes-area, .scene-placeholder, .scene-hotspot, .scene-busy-overlay';
const originaisDaCena = new WeakMap();   // nó de texto ou elemento → { chave: { pt, posto } }
const trocasFeitas = {};

function traduzirNaCena(no, chave, atual, escrever) {
    const guardado = originaisDaCena.get(no) || {};
    // Se o controlador da página escreveu outra coisa ali, é essa que vale como original
    const pt = guardado[chave] && guardado[chave].posto === atual ? guardado[chave].pt : atual;
    const miolo = pt.trim();
    const posto = miolo ? pt.replace(miolo, () => t(miolo)) : pt;
    guardado[chave] = { pt, posto };
    originaisDaCena.set(no, guardado);
    if (posto !== atual) escrever(posto);
}

function traduzirCena(i) {
    if (!LIVRO.cenaTraduzivel) return;
    const arte = document.querySelector(`#page-${i} .page-art`);
    if (!arte) return;
    (trocasFeitas[i] || []).reverse().forEach(({ el, html }) => { el.innerHTML = html; });
    trocasFeitas[i] = [];
    Object.entries((traducaoDaPagina(i) || {}).trocas || {}).forEach(([seletor, html]) => arte.querySelectorAll(seletor).forEach(el => {
        trocasFeitas[i].push({ el, html: el.innerHTML });
        el.innerHTML = html;
    }));
    const andar = document.createTreeWalker(arte, NodeFilter.SHOW_TEXT);
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
        if (/\p{L}{2}/u.test(no.nodeValue) && !no.parentElement.closest(FORA_DA_CENA)) {
            const este = no;
            traduzirNaCena(este, 'texto', este.nodeValue, v => { este.nodeValue = v; });
        }
    }
    arte.querySelectorAll('[aria-label], [title], img[alt]').forEach(el => {
        if (el.closest(FORA_DA_CENA) || el.classList.contains('scene-img')) return;
        ['aria-label', 'title', 'alt'].forEach(a => {
            const v = el.getAttribute(a);
            if (v) traduzirNaCena(el, a, v, novo => el.setAttribute(a, novo));
        });
    });
    // O que o controlador da página escreve sozinho (contas, placas) é refeito por ele no idioma novo
    const cena = cenaDe(i);
    if (cena.aoTraduzir) cena.aoTraduzir();
}

/* =====================================================================
   CENA = f(lente, progresso)
   ===================================================================== */
function realSceneFor(i, st = estadoDaCena(i)) {
    const cena = cenaDe(i);
    const c = cena.cartoes;

    if (cena.realCena) {
        const r = cena.realCena(st);
        if (r) return { src: img(r.src), badge: r.legenda || cena.legendaReal };
    }
    if (c && c.tipo === 'progressivo') {
        const n = st.usados.size;
        return { src: img(c.etapas[n]), badge: (c.legendas && c.legendas[n]) || cena.legendaReal };
    }
    if (c && c.tipo === 'variante' && st.ultimo) {
        const v = c.variantes[st.ultimo];
        const todas = st.usados.size >= c.itens.length;
        return { src: img(v.src), badge: todas && c.legendaTodas ? c.legendaTodas : v.legenda };
    }
    return { src: img(cena.real), badge: cena.legendaReal };
}

function sceneFor(i) {
    if (lensImaginationState[i]) {
        const cena = cenaDe(i);
        return { src: img(cena.imag), badge: cena.legendaImag };
    }
    return realSceneFor(i);
}

/* Todas as imagens que uma página pode exibir (para pré-carregar e para o service worker) */
function allSceneSrcs(i) {
    const cena = cenaDe(i);
    const c = cena.cartoes || {};
    const srcs = [cena.real, cena.imag];
    if (c.etapas) srcs.push(...c.etapas);
    if (c.variantes) Object.values(c.variantes).forEach(v => srcs.push(v.src));
    (c.itens || []).forEach(item => { if (item.figura) srcs.push(item.figura); });
    (cena.camadas || []).forEach(l => { if (l.src) srcs.push(l.src); });
    (cena.precarregar || []).forEach(src => srcs.push(src));
    return srcs.filter(Boolean).map(img);
}

/* =====================================================================
   MONTAGEM DO LIVRO A PARTIR DA CONFIGURAÇÃO
   ===================================================================== */
/* Barra da lente (logo abaixo da ilustração): chave deslizante Realidade ↔ Imaginação + legenda da cena */
const LENS_BTN_REAL = "lens-toggle-btn chave-lente btn-chunky";
const LENS_BTN_IMAG = "lens-toggle-btn chave-lente btn-chunky lente-imag";
const GRID_COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6' };

/* Texto falado de cada frase, por página (montado a partir do texto canônico de assets/js/texto.js) */
const FALAS = {};

function montarHotspots(i, cena) {
    return (cena.hotspots || []).map((h, k) => {
        const lente = h.lente ? ` hotspot-${h.lente}${h.lente === 'imag' ? ' hidden' : ''}` : '';
        return `<div class="scene-hotspot${lente}" data-hotspot="${k}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;" title="${escapeHtml(t(h.titulo || h.palavra || ''))}"></div>`;
    }).join('');
}

/* Camada: arte com alfa (src) ou um véu pintado em CSS (fundo), ex.: a escuridão antes do amanhecer.
   x/y = ponto de apoio (base, centro) e w/h = tamanho, tudo em % do quadro 16:9. */
function montarCamadas(i, cena) {
    return (cena.camadas || []).map(l => {
        const arte = l.fundo
            ? `<div class="camada-arte" style="height:100%;background:${l.fundo};"></div>`
            : `<div class="camada-arte"><img src="${escapeHtml(img(l.src))}" alt="" draggable="false"${i > 1 ? ' loading="lazy"' : ''}></div>`;
        return `
        <div class="camada${l.anim ? ` anim-${l.anim}` : ''}" data-camada="${escapeHtml(l.id)}" data-emoji="${escapeHtml(l.emoji || '✨')}"
             style="left:${l.x}%;top:${l.y}%;width:${l.w}%;${l.h ? `height:${l.h}%;` : ''}${l.z ? `z-index:${l.z};` : ''}">
            ${arte}
        </div>`;
    }).join('');
}

function montarCartoes(i) {
    const c = cartoesDe(i);
    if (!c || !c.itens || !c.itens.length) return '';
    // Completar a letra que falta: a faixa com a palavra da vez e a bandeja das letras são montadas por mostrarCompletar
    if (c.tipo === 'completar') {
        return `<div id="completar-${i}" class="faixa-completar" aria-live="polite"></div><div id="letras-${i}" class="letras-completar z-20"></div>`;
    }
    // Escolha guiada: a faixa com a frase/pergunta da rodada e a bandeja das opções são montadas por mostrarEscolha
    if (c.tipo === 'escolha') {
        return `<div id="escolha-${i}" class="faixa-escolha" aria-live="polite"></div><div id="opcoes-${i}" class="opcoes-escolha z-20"></div>`;
    }
    // Montar a palavra por sílabas: a faixa com as casinhas da palavra da vez e a bandeja das sílabas são montadas por mostrarSilabas
    if (c.tipo === 'silabas') {
        return `<div id="silabas-${i}" class="faixa-silabas" aria-live="polite"></div><div id="opcoes-silabas-${i}" class="opcoes-silabas z-20"></div>`;
    }
    // Separar palavras grudadas: a tira verde com as letras da faixa é montada por mostrarSeparar
    if (c.tipo === 'separar') {
        return `<div id="separar-${i}" class="faixa-separar" aria-live="polite"></div>`;
    }
    // Uma fileira só sempre que couber (até 5 cartões); mais que isso, duas fileiras
    const n = c.itens.length;
    const cols = GRID_COLS[c.colunas || (n <= 5 ? n : Math.min(Math.ceil(n / 2), 6))];
    const faixa = c.tipo === 'ordem'
        ? `<div id="faixa-${i}" class="faixa-palavras" aria-live="polite"><span class="faixa-vazia">${escapeHtml(t(c.faixaVazia) || ui('faixaVazia'))}</span></div>`
        : c.tipo === 'pedido'
            ? `<div id="pedido-${i}" class="faixa-pedido" aria-live="polite"></div>`
            : '';
    // Nos cartões de ler (ordem, pedido), o emoji entregaria a resposta: só a palavra
    const cards = c.itens.map(item => {
        const domId = item.domId || `card-${i}-${item.id}`;
        const icone = item.icone
            ? `<img src="${escapeHtml(img(item.icone))}" alt="" class="w-7 h-7 sm:w-8 sm:h-8 shrink-0 pointer-events-none" />`
            : (item.emoji && c.tipo !== 'ordem' && c.tipo !== 'pedido' ? `<span class="text-xl sm:text-2xl leading-none pointer-events-none" aria-hidden="true">${item.emoji}</span>` : '');
        return `
            <div id="${escapeHtml(domId)}" data-drop-target="drop-zone-${i}" data-id="${escapeHtml(item.id)}"
                 data-word="${escapeHtml(t(item.palavra))}" data-emoji="${escapeHtml(item.emoji || '✨')}"
                 class="draggable-card bg-white border-2 ${item.borda || 'border-amber-500'} rounded-xl px-1.5 py-1 flex items-center justify-center gap-1.5 min-h-[48px] min-w-0">
                ${icone}
                <span class="font-display font-bold text-xs text-amber-950 uppercase truncate">${escapeHtml(t(item.palavra))}</span>
            </div>`;
    }).join('');
    return `${faixa}<div class="w-full grid ${cols} gap-1.5 z-20">${cards}</div>`;
}

/* Legenda da cena sem o nome da lente ("👓 Lente da Realidade: A Pousada" → "A Pousada"):
   a chave da lente já mostra em qual mundo a criança está */
function legendaCurta(texto) {
    const k = texto.indexOf(':');
    return k > 0 && k < texto.length - 1 ? texto.slice(k + 1).trim() : texto;
}

/* Folha da ilustração: a cena ocupa todo o espaço que sobrar; embaixo, a barra estreita da lente
   (chave deslizante, legenda e 🔄) e, se houver, a bandeja de cartões, com altura máxima limitada */
function montarPaginaArte(i, pagina) {
    const cena = pagina.cena;
    const inicial = sceneFor(i);
    const legenda = t(inicial.badge || '');
    return `
        <div class="book-page page-art">
            <div id="frame-${i}" class="art-plate relative w-full">
                <div class="cena-caixa">
                    <div id="drop-zone-${i}" class="drop-zone-target relative aspect-[16/9] rounded-2xl overflow-hidden border-2 border-amber-400 shadow-md bg-slate-900 flex items-center justify-center">
                        <img id="scene-bg-${i}" src="${escapeHtml(inicial.src)}" alt="${escapeHtml(t(cena.alt) || paginaNoIdioma(i).titulo || '')}" class="w-full h-full object-contain scene-img"${i > 1 ? ' loading="lazy"' : ''} />
                        <div class="scene-placeholder" aria-hidden="true"><span class="ph-emoji">${cena.emoji || '🎨'}</span><span data-ui="ilustracaoACaminho">${escapeHtml(ui('ilustracaoACaminho'))}</span></div>
                        ${montarCamadas(i, cena)}
                        ${cena.extra || ''}
                        ${montarHotspots(i, cena)}
                        <div class="scene-busy-overlay"><div class="scene-spinner"></div></div>
                    </div>
                </div>
                <div class="barra-lente z-20">
                    ${temImaginacao(i) ? `<button type="button" id="lens-btn-${i}" data-lente="${i}" class="${LENS_BTN_REAL}" role="switch" aria-checked="false" aria-label="${escapeHtml(ui('lenteImag'))}" title="${escapeHtml(ui('lenteImag'))}">
                        <span class="chave-lente-lado chave-lente-real" aria-hidden="true">👓 <span data-ui="lenteCurtaReal">${escapeHtml(ui('lenteCurtaReal'))}</span></span>
                        <span class="chave-lente-lado chave-lente-imag" aria-hidden="true">✨ <span data-ui="lenteCurtaImag">${escapeHtml(ui('lenteCurtaImag'))}</span></span>
                    </button>` : ''}
                    <span id="lens-badge-${i}" class="legenda-lente" title="${escapeHtml(legenda)}">${escapeHtml(legendaCurta(legenda))}</span>
                    ${!pagina.capa ? `
                    <button type="button" data-reiniciar-pagina="${i}" class="btn-chunky btn-reiniciar shrink-0 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 border-2 border-amber-400 flex items-center justify-center" title="${escapeHtml(ui('reiniciarPaginaTitulo'))}" aria-label="${escapeHtml(ui('reiniciarPagina'))}">
                        <i class="ph-bold ph-arrow-counter-clockwise"></i>
                    </button>` : ''}
                </div>
                <div id="cartoes-${i}" class="cartoes-area">${montarCartoes(i)}</div>
                ${cena.extraAbaixo || ''}
            </div>
        </div>`;
}

/* Conteúdo da folha de texto no idioma atual (refeito ao trocar de idioma) */
/* Autofalante no início de cada parágrafo: único jeito de comandar a narração pelo texto
   (tocar nas frases não faz nada, para evitar leituras acidentais) */
function botaoParagrafo(idPrimeiraFrase) {
    const rotulo = escapeHtml(ui('ouvirParagrafo'));
    return `<button type="button" class="btn-par-falar" data-ler-par="${idPrimeiraFrase}" data-ui-aria="ouvirParagrafo" data-ui-title="ouvirParagrafo" aria-label="${rotulo}" title="${rotulo}"><i class="ph-fill ph-speaker-high"></i></button>`;
}

/* Autofalante do título (um por página, inclusive a capa): maior e diferente dos parágrafos.
   Lê a página inteira desde o título (frase pN-s0), com a mesma máquina de leitura:
   🔊 começa, ⏸ pausa e ▶ retoma da frase em que parou (comandarTitulo). */
function botaoTitulo() {
    const rotulo = escapeHtml(ui('ouvirDoTitulo'));
    return `<button type="button" class="btn-titulo-falar" data-ler-titulo data-ui-aria="ouvirDoTitulo" data-ui-title="ouvirDoTitulo" aria-label="${rotulo}" title="${rotulo}"><i class="ph-fill ph-speaker-high" aria-hidden="true"></i></button>`;
}

function montarConteudoDoTexto(i) {
    const pagina = paginaNoIdioma(i);
    const ultima = i === totalPages - 1;
    const fim = LIVRO.fim || {};
    const titulo = Texto.tituloDaPagina(pagina, i, obraNoIdioma());
    let topo;
    if (pagina.capa) {
        topo = `
            <div class="inline-flex items-center gap-2 bg-amber-200 text-amber-950 font-display font-bold px-3.5 py-1 rounded-full text-xs sm:text-sm border-2 border-amber-400">
                <span data-etiqueta>${escapeHtml(etiquetaDaCapa(pagina))}</span>
            </div>
            <div class="titulo-com-falar titulo-capa">
                ${botaoTitulo()}
                <h2 class="sentence text-2xl sm:text-4xl font-display font-bold text-amber-950 leading-tight" data-frase="${titulo.id}">
                    ${escapeHtml(obraNoIdioma())}
                    <span class="block text-base sm:text-2xl text-amber-700 mt-1">${escapeHtml(pagina.titulo)}</span>
                </h2>
            </div>`;
    } else {
        // O título é a "frase 0" da leitura guiada (p{i}-s0): capítulo + título
        topo = `
            <div class="titulo-com-falar">
                ${botaoTitulo()}
                <div class="sentence space-y-3 min-w-0" data-frase="${titulo.id}">
                    <div class="inline-flex items-center gap-2 ${pagina.corCapitulo || 'text-amber-700'} font-display font-bold text-xs sm:text-sm uppercase">
                        <span>${escapeHtml(pagina.capitulo)}</span>
                    </div>
                    <h2 class="text-2xl sm:text-3xl font-display font-bold text-amber-950">${escapeHtml(pagina.titulo)}</h2>
                </div>
            </div>`;
    }
    let abrir;
    if (pagina.capa) {
        const salvo = Number(lerPreferencia(chaveProgressoLivro()));
        if (salvo > 0 && salvo < totalPages) {
            abrir = `
                <div class="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                    <button type="button" data-continuar-progresso="${salvo}" class="btn-chunky w-full sm:w-auto bg-rose-500 hover:bg-rose-600 text-white font-display font-bold text-base sm:text-lg px-6 py-3 rounded-3xl border-4 border-rose-700 flex items-center justify-center gap-2.5 shadow-md">
                        <i class="ph-fill ph-play text-xl sm:text-2xl text-amber-200"></i>
                        <span>${escapeHtml(ui('continuarPagina', salvo + 1))}</span>
                    </button>
                    <button type="button" data-nav="1" class="btn-chunky w-full sm:w-auto bg-amber-200 hover:bg-amber-300 text-amber-950 font-display font-bold text-sm sm:text-base px-5 py-2.5 rounded-3xl border-2 border-amber-500 flex items-center justify-center gap-2">
                        <span>${escapeHtml(ui('comecarDoInicio'))}</span>
                    </button>
                </div>`;
        } else {
            abrir = `
                <button type="button" data-nav="next" class="btn-chunky w-full sm:w-auto bg-rose-500 hover:bg-rose-600 text-white font-display font-bold text-lg sm:text-xl px-7 py-3 rounded-3xl border-4 border-rose-700 flex items-center justify-center gap-3">
                    <span>${escapeHtml(ui('abrirLivro'))}</span>
                    <i class="ph-bold ph-arrow-right text-2xl"></i>
                </button>`;
        }
    } else {
        abrir = '';
    }
    const final = ultima ? `
        <div class="fim-parte space-y-2">
            <p class="font-display font-bold text-amber-950 text-sm sm:text-base">${escapeHtml(t(fim.mensagem) || ui('fim'))}</p>
            <div class="flex flex-wrap items-center justify-center gap-2">
                <button type="button" data-acao="ler-de-novo" class="btn-chunky bg-amber-300 hover:bg-amber-400 text-amber-950 font-display font-bold py-2 px-4 rounded-2xl border-2 border-amber-600 flex items-center justify-center gap-2 text-sm">
                    <i class="ph-bold ph-arrow-counter-clockwise text-lg"></i><span>${escapeHtml(ui('lerDeNovo'))}</span>
                </button>
                ${fim.proxima ? `
                <a href="${escapeHtml(enderecoNoIdioma(fim.proxima))}" class="btn-chunky bg-rose-500 hover:bg-rose-600 text-white font-display font-bold py-2 px-4 rounded-2xl border-2 border-rose-700 flex items-center justify-center gap-2 text-sm">
                    <span>${escapeHtml(t(fim.proximaRotulo) || ui('continuarHistoria'))}</span><i class="ph-bold ph-arrow-right text-lg"></i>
                </a>` : `
                <a href="${enderecoNoIdioma('../index.html')}" class="btn-chunky bg-white hover:bg-amber-50 text-amber-950 font-display font-bold py-2 px-4 rounded-2xl border-2 border-amber-500 flex items-center justify-center gap-2 text-sm">
                    <i class="ph-bold ph-books text-lg"></i><span>${escapeHtml(ui('bibliotecaBotao'))}</span>
                </a>`}
            </div>
            ${RASCUNHO ? '' : '<div id="avaliacao-fim" class="avaliacao-fim"></div>'}
        </div>` : '';
    const comando = pagina.comandoAtividade || (pagina.cena && pagina.cena.cartoes && pagina.cena.cartoes.comando);
    const quadroAtividade = comando ? `
        <aside class="quadro-atividade mt-2 flex items-center gap-2.5" aria-label="${escapeHtml(ui('atividadeOpcional'))}">
            <button type="button" class="btn-ouvir-comando shrink-0 w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 border-2 border-amber-600 text-amber-950 flex items-center justify-center transition shadow-sm" data-ouvir-comando="${escapeHtml(t(comando))}" aria-label="${escapeHtml(ui('ouvirInstrucao'))}" title="${escapeHtml(ui('ouvirInstrucao'))}">
                <i class="ph-fill ph-speaker-high text-base pointer-events-none" aria-hidden="true"></i>
            </button>
            <div class="text-xs sm:text-sm font-display font-bold text-amber-950 leading-snug">
                <span class="block text-[10px] uppercase tracking-wider text-amber-700 font-extrabold mb-0.5">🎮 ${escapeHtml(ui('atividadeRotulo'))}</span>
                <span>${escapeHtml(t(comando))}</span>
            </div>
        </aside>` : '';
    const alinhamento = pagina.capa ? 'items-center lg:items-start text-center lg:text-left' : '';
    return `
                <div class="page-text-inner flex flex-col ${alinhamento} space-y-3">
                    ${topo}
                    <p id="page-text-${i}" class="text-base sm:text-lg text-slate-800 font-bold leading-relaxed">${Texto.paginaParaHtml(pagina.texto, i, botaoParagrafo)}</p>
                    ${quadroAtividade}
                    ${quadroDesafio(i)}
                    ${abrir}
                    ${final}
                </div>`;
}

/* Dica da capa: no modo MAIÚSCULAS, as palavras-chave se destacam pela cor, não pelas letras */
function etiquetaDaCapa(pagina) {
    if (pagina.etiqueta) return pagina.etiqueta;
    if (temEnciclopedia()) return ui(textoMaiusculo ? 'etiquetaEnciclopediaMaiusculas' : 'etiquetaEnciclopedia');
    return ui(textoMaiusculo ? 'etiquetaMaiusculas' : 'etiqueta');
}

function montarPaginaTexto(i) {
    return `
        <div class="book-page page-text">
            <div class="page-text-scroll">${montarConteudoDoTexto(i)}
            </div>
        </div>`;
}

/* Texto falado de cada frase da página, no idioma atual */
function montarFalas(i) {
    const pagina = paginaNoIdioma(i);
    FALAS[i] = Texto.falasDaPagina(pagina.texto, i, Texto.tituloDaPagina(pagina, i, obraNoIdioma()));
}

/* O posfácio fecha a coleção sem entrar na conta das partes (`posfacio: true` no LIVRO) */
function rotuloDaParte() {
    if (LIVRO.posfacio) return ui('posfacio');
    return LIVRO.parte ? ui('parte', LIVRO.parte, LIVRO.totalPartes || LIVRO.parte) : '';
}

/* Bandeirinhas dos idiomas e o botão Aa / AA (texto todo em maiúsculas) */
function montarIdiomas() {
    const bandeiras = Object.entries(IDIOMAS).map(([codigo, def]) => `
        <button type="button" class="btn-idioma" data-idioma="${codigo}" lang="${def.lang}" title="${escapeHtml(def.ui.lerNesteIdioma)}" aria-label="${escapeHtml(def.ui.lerNesteIdioma)}" aria-pressed="false">
            <img src="${ICONES}bandeiras/${def.bandeira}.svg" alt="" draggable="false">
        </button>`).join('');
    return `
            <div class="barra-leitura order-last sm:order-none w-full sm:w-auto flex items-center justify-center gap-1 shrink-0">
                <button type="button" id="btn-maiusculas" class="btn-chunky btn-maiusculas btn-barra rounded-xl flex items-center justify-center border-2 font-display font-bold text-sm" aria-pressed="false">
                    <span id="maiusculas-label">Aa</span>
                </button>
                <button type="button" id="btn-nivel" class="btn-chunky btn-nivel btn-barra rounded-xl flex items-center justify-center border-2" aria-pressed="false">
                    <i class="ph-bold ph-puzzle-piece" aria-hidden="true"></i>
                </button>
                <div class="grupo-idiomas flex items-center gap-0.5 bg-white/90 rounded-xl border-2 border-amber-300 p-0.5" role="group">${bandeiras}
                </div>
            </div>`;
}

function montarLivro() {
    LIVRO.paginas.forEach((pagina, i) => montarFalas(i));
    const secoes = LIVRO.paginas.map((pagina, i) => `
        <section id="page-${i}" class="page-slide${i ? ' page-hidden' : ''} spread" aria-label="${escapeHtml(ui('secaoPagina', i + 1))}">
            ${montarPaginaArte(i, pagina)}
            ${montarPaginaTexto(i)}
        </section>`).join('');

    document.body.insertAdjacentHTML('afterbegin', `
    <div id="phonics-modal" class="phonics-backdrop" role="dialog" aria-modal="true" aria-labelledby="phonics-word" aria-hidden="true">
        <button id="phonics-card" type="button" class="phonics-card" data-ui-aria="ouvirPalavra" aria-label="${escapeHtml(ui('ouvirPalavra'))}">
            <span id="phonics-emoji" class="block text-6xl sm:text-7xl leading-none" aria-hidden="true">📖</span>
            <span id="phonics-word" class="block font-display font-bold text-3xl sm:text-5xl text-amber-950 tracking-wider uppercase leading-tight break-words mt-3"></span>
            <span id="phonics-syllables" class="flex flex-wrap items-center justify-center gap-2 mt-4" data-ui-aria="silabas" aria-label="${escapeHtml(ui('silabas'))}"></span>
            <span class="phonics-replay mt-5 mx-auto w-16 h-16 rounded-full bg-emerald-500 border-4 border-emerald-700 text-white text-3xl flex items-center justify-center" aria-hidden="true">
                <i class="ph-fill ph-speaker-high"></i>
            </span>
        </button>
    </div>

    <div id="enciclopedia-modal" class="phonics-backdrop" role="dialog" aria-modal="true" aria-labelledby="enc-titulo" aria-hidden="true">
        <div id="enc-card" class="enc-card">
            <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 font-display font-bold text-xs sm:text-sm text-teal-800 bg-teal-100 border-2 border-teal-300 px-3 py-1 rounded-full" data-ui="encSelo">${escapeHtml(ui('encSelo'))}</span>
                <button id="enc-fechar-x" type="button" class="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-700 text-xl flex items-center justify-center cursor-pointer" data-ui-aria="fechar" aria-label="${escapeHtml(ui('fechar'))}">
                    <i class="ph-bold ph-x"></i>
                </button>
            </div>
            <div class="flex items-center gap-3 mt-3">
                <span id="enc-emoji" class="text-4xl sm:text-5xl leading-none shrink-0" aria-hidden="true">🔬</span>
                <h2 id="enc-titulo" class="font-display font-bold text-2xl sm:text-3xl text-teal-950 leading-tight"></h2>
            </div>
            <figure id="enc-foto-wrap" class="enc-foto-wrap hidden">
                <img id="enc-foto" class="enc-foto" alt="" decoding="async" />
                <figcaption id="enc-credito" class="enc-credito"></figcaption>
            </figure>
            <p id="enc-texto" class="enc-texto"></p>
            <div id="enc-exemplo" class="enc-exemplo hidden"></div>
            <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button id="enc-ouvir" type="button" class="flex-1 min-h-[52px] px-5 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 border-3 border-teal-800 text-white font-display font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow cursor-pointer">
                    <i class="ph-fill ph-speaker-high text-2xl"></i>
                    <span id="enc-ouvir-txt" data-ui="encOuvir">${escapeHtml(ui('encOuvir'))}</span>
                </button>
                <button id="enc-fechar" type="button" class="min-h-[52px] px-5 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 border-3 border-amber-400 text-amber-950 font-display font-bold text-base sm:text-lg cursor-pointer" data-ui="fechar">${escapeHtml(ui('fechar'))}</button>
            </div>
        </div>
    </div>

    <div id="painel-voz" class="phonics-backdrop" role="dialog" aria-modal="true" aria-labelledby="painel-voz-titulo" aria-hidden="true">
        <div class="painel-voz-card">
            <div class="flex items-center justify-between gap-2 mb-3">
                <h2 id="painel-voz-titulo" class="font-display font-bold text-2xl text-amber-950" data-ui="vozDaLeitura">${escapeHtml(ui('vozDaLeitura'))}</h2>
                <button type="button" data-fechar-voz class="btn-chunky w-12 h-12 shrink-0 rounded-2xl bg-amber-400 border-2 border-amber-600 text-amber-950 text-xl flex items-center justify-center" data-ui-aria="fechar" aria-label="${escapeHtml(ui('fechar'))}"><i class="ph-bold ph-x"></i></button>
            </div>
            <div id="painel-voz-corpo" class="space-y-3"></div>
        </div>
    </div>

    <main id="book-container" class="storybook-frame relative w-full max-w-6xl rounded-[24px] sm:rounded-[30px] flex flex-col justify-between overflow-hidden">
        <header id="barra-topo" class="barra-moldura w-full bg-amber-100/95 border-b-4 border-amber-300 px-2 py-1 sm:px-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-1.5 gap-y-1 z-30 shrink-0">
            <div class="flex-1 flex items-center gap-1.5 min-w-0">
                <a id="link-biblioteca" href="${enderecoNoIdioma('../index.html')}" class="btn-chunky btn-barra shrink-0 rounded-xl bg-white hover:bg-amber-50 text-amber-900 flex items-center justify-center border-2 border-amber-500" data-ui-title="bibliotecaTitulo" title="${escapeHtml(ui('bibliotecaTitulo'))}" data-ui-aria="biblioteca" aria-label="${escapeHtml(ui('biblioteca'))}">
                    <i class="ph-bold ph-books"></i>
                </a>
                <div class="min-w-0">
                    <div class="flex items-center gap-1 min-w-0 overflow-hidden">
                        <span id="parte-rotulo" class="text-[10px] font-extrabold uppercase tracking-wider bg-amber-300 text-amber-950 px-1.5 rounded-full shrink-0">${escapeHtml(rotuloDaParte())}</span>
                        ${RASCUNHO ? `<span class="text-[10px] font-extrabold uppercase tracking-wider bg-rose-500 text-white px-1.5 rounded-full shrink-0" data-ui="rascunho">${escapeHtml(ui('rascunho'))}</span>` : ''}
                        <span id="autor-obra" class="hidden xl:inline text-[11px] font-bold text-amber-800 truncate">${escapeHtml(t(LIVRO.autor) || '')}</span>
                    </div>
                    <h1 id="titulo-obra" class="text-xs sm:text-base font-display font-bold text-amber-950 leading-tight truncate">${escapeHtml(obraNoIdioma())}</h1>
                </div>
            </div>
            <div id="page-dots" class="hidden xl:flex items-center gap-1.5 bg-white/90 px-3 py-1 rounded-full border-2 border-amber-300"></div>
            ${montarIdiomas()}
            <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
                <button type="button" id="btn-tts" class="btn-chunky btn-barra flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-display font-semibold px-2 lg:px-3 rounded-xl text-xs sm:text-sm border-2 border-emerald-700" data-ui-title="ouvirTitulo" title="${escapeHtml(ui('ouvirTitulo'))}">
                    <i id="tts-icon" class="ph-fill ph-speaker-high"></i>
                    <span id="tts-label" class="hidden lg:inline">${escapeHtml(ui('ouvirPagina'))}</span>
                </button>
                <button type="button" id="btn-voz" class="btn-chunky btn-barra rounded-xl bg-white hover:bg-amber-50 text-emerald-700 flex items-center justify-center border-2 border-emerald-600" data-ui-title="vozTitulo" title="${escapeHtml(ui('vozTitulo'))}" data-ui-aria="vozAria" aria-label="${escapeHtml(ui('vozAria'))}">
                    <i class="ph-bold ph-user-sound"></i>
                </button>
                <button type="button" id="btn-sfx" class="btn-chunky btn-barra rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 flex items-center justify-center border-2 border-amber-600" data-ui-title="sfxTitulo" title="${escapeHtml(ui('sfxTitulo'))}" data-ui-aria="sfxAria" aria-label="${escapeHtml(ui('sfxAria'))}">
                    <i id="sfx-icon" class="ph-fill ph-music-notes"></i>
                </button>
                <button type="button" id="btn-barras" class="btn-chunky btn-barra rounded-xl bg-white hover:bg-amber-50 text-amber-800 flex items-center justify-center border-2 border-amber-500" aria-pressed="false">
                    <i id="barras-icon" class="ph-bold ph-eye-slash"></i>
                </button>
                <button type="button" id="btn-fullscreen" class="btn-chunky btn-barra rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white flex items-center justify-center border-2 border-indigo-700" data-ui-title="telaCheiaTitulo" title="${escapeHtml(ui('telaCheiaTitulo'))}" data-ui-aria="telaCheiaAria" aria-label="${escapeHtml(ui('telaCheiaAria'))}">
                    <i id="fullscreen-icon" class="ph-bold ph-corners-out"></i>
                </button>
            </div>
        </header>

        <div id="pages-viewport" class="book-viewport">${secoes}</div>

        <footer id="barra-base" class="barra-moldura w-full bg-amber-100/95 border-t-4 border-amber-300 px-2 py-1 sm:px-4 flex items-center justify-between z-30 shrink-0">
            <button type="button" id="btn-prev" class="btn-chunky btn-barra flex items-center gap-1.5 bg-white hover:bg-amber-50 text-amber-950 font-display font-bold px-3 sm:px-4 rounded-xl border-2 border-amber-500 text-xs sm:text-sm disabled:opacity-40 disabled:pointer-events-none">
                <i class="ph-bold ph-arrow-left text-base"></i>
                <span data-ui="anterior">${escapeHtml(ui('anterior'))}</span>
            </button>
            <div class="flex items-center gap-1.5">
                <span id="page-counter-text" class="font-display font-bold text-amber-950 text-xs sm:text-sm bg-amber-200 px-3 py-0.5 rounded-full border-2 border-amber-400">${escapeHtml(ui('pagina', 1, totalPages))}</span>
                <button type="button" id="btn-anotar" class="btn-anotar" aria-label="Anotar revisão ou sugestão" title="Anotar revisão ou sugestão">
                    <i class="ph-bold ph-note-pencil"></i>
                </button>
            </div>
            <button type="button" id="btn-next" class="btn-chunky btn-barra flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white font-display font-bold px-3 sm:px-4 rounded-xl border-2 border-amber-700 text-xs sm:text-sm disabled:opacity-40 disabled:pointer-events-none">
                <span data-ui="proxima">${escapeHtml(ui('proxima'))}</span>
                <i class="ph-bold ph-arrow-right text-base"></i>
            </button>
        </footer>

        <span id="contador-canto" class="contador-canto" aria-live="polite"></span>

        <!-- Com os botões escondidos, eles voltam por estes controles flutuantes nos cantinhos -->
        <button type="button" id="alca-topo" class="alca-barra alca-topo" data-ui-title="mostrarTopo" title="${escapeHtml(ui('mostrarTopo'))}" data-ui-aria="mostrarTopo" aria-label="${escapeHtml(ui('mostrarTopo'))}">
            <i class="ph-bold ph-caret-down"></i>
        </button>
        <!-- Com os botões escondidos, setas pequenas e discretas para virar a página -->
        <button type="button" id="nav-flut-prev" class="nav-flutuante nav-flut-prev" data-ui-title="anterior" title="${escapeHtml(ui('anterior'))}" data-ui-aria="anterior" aria-label="${escapeHtml(ui('anterior'))}">
            <i class="ph-bold ph-caret-left"></i>
        </button>
        <button type="button" id="nav-flut-next" class="nav-flutuante nav-flut-next" data-ui-title="proxima" title="${escapeHtml(ui('proxima'))}" data-ui-aria="proxima" aria-label="${escapeHtml(ui('proxima'))}">
            <i class="ph-bold ph-caret-right"></i>
        </button>
        <button type="button" id="alca-base" class="alca-barra alca-base" data-ui-title="mostrarBase" title="${escapeHtml(ui('mostrarBase'))}" data-ui-aria="mostrarBase" aria-label="${escapeHtml(ui('mostrarBase'))}">
            <i class="ph-bold ph-caret-up"></i>
        </button>
    </main>`);
}


/* =====================================================================
   VOZES DA LEITURA
   Duas fontes, escolhidas no painel "Voz":
   - narração GRAVADA (vozes neurais geradas pelo Gemini, frase por frase,
     em <livro>/audio/<voz>/parte-N/<id>.mp3; lista em <livro>/audio/vozes.js);
   - VOZ DO APARELHO (Web Speech API), reserva automática para qualquer
     frase que ainda não tenha gravação.
   ===================================================================== */
const AUDIO_BASE = LIVRO.audio || './audio/';
const PREF_VOZ = 'cv-voz';               // 'gravada:<id>' ou 'aparelho:<voiceURI>' (nos outros idiomas: cv-voz-<idioma>)
const PREF_VELOCIDADE = 'cv-velocidade'; // 'normal' ou 'devagar'
const VELOCIDADES = { normal: { aparelho: 0.92, gravada: 1 }, devagar: { aparelho: 0.72, gravada: 0.8 } };

let vozDoAparelho = null;
let vozesAparelho = [];
let vozEscolhida = '';
let velocidade = lerPreferencia(PREF_VELOCIDADE) === 'devagar' ? 'devagar' : 'normal';
const narrador = new Audio();
narrador.preload = 'auto';

function lerPreferencia(chave) {
    try { return localStorage.getItem(chave); } catch (e) { return null; }
}

function salvarPreferencia(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (e) { /* sem armazenamento: vale só nesta visita */ }
}

function chavePrefVoz() {
    return idioma === PT ? PREF_VOZ : `${PREF_VOZ}-${idioma}`;
}

/* Vozes melhores primeiro: neurais/"naturais" > aprimoradas > Google > demais; a variante da bandeira
   (pt-BR, en-GB, fr-FR, es-ES) antes das outras do mesmo idioma */
function pontuarVoz(v) {
    const nome = v.name.toLowerCase();
    const lang = v.lang.replace('_', '-').toLowerCase();
    let pontos = lang === IDIOMAS[idioma].voz.toLowerCase() ? 100 : 40;
    if (/natural|neural|online/.test(nome)) pontos += 30;
    if (/enhanced|premium|aprimorad|melhorad/.test(nome)) pontos += 25;
    if (/google/.test(nome)) pontos += 15;
    if (IDIOMAS[idioma].vozesBoas.test(nome)) pontos += 5;
    if (v.localService) pontos += 3;   // funciona sem internet
    return pontos;
}

function nomeAmigavel(v) {
    return v.name.replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s*\(.*?\)\s*/g, ' ')
        .replace(/\s*-\s*(Portuguese|English|French|Spanish).*$/i, '').replace(/(português|english|français|español).*$/i, '').trim() || v.name;
}

/* Vozes do aparelho no idioma atual (a lista chega aos poucos em alguns navegadores) */
function carregarVozesDoAparelho() {
    if (!('speechSynthesis' in window)) return;
    const prefixo = IDIOMAS[idioma].voz.slice(0, 2);
    const todas = window.speechSynthesis.getVoices() || [];
    vozesAparelho = todas.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(prefixo))
        .sort((a, b) => pontuarVoz(b) - pontuarVoz(a));
    const salva = vozEscolhida.startsWith('aparelho:') ? vozEscolhida.slice(9) : null;
    vozDoAparelho = (salva && vozesAparelho.find(v => v.voiceURI === salva)) || vozesAparelho[0] || null;
    if (document.getElementById('painel-voz')?.classList.contains('is-open')) renderPainelVoz();
}

if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = carregarVozesDoAparelho;
}

/* Narrações gravadas declaradas em <livro>/audio/vozes.js (window.VOZES_GRAVADAS), só as do idioma atual
   (`idioma` no vozes.js; sem ele, português) */
function vozesGravadas() {
    if (RASCUNHO && !NARRACAO_NO_RASCUNHO) return [];
    return (Array.isArray(window.VOZES_GRAVADAS) ? window.VOZES_GRAVADAS : []).filter(v => (v.idioma || PT) === idioma);
}

/* Completa: todas as frases da parte gravadas. Prévia (`previa` no vozes.js): só algumas, para o
   humano ouvir no livro enquanto a gravação avança; as demais frases usam a voz do aparelho. */
function gravadaCompleta(voz) {
    return !!voz && (voz.partes || []).includes(LIVRO.parte);
}

function gravadaDisponivel(voz) {
    return gravadaCompleta(voz) || (!!voz && (voz.previa || []).includes(LIVRO.parte));
}

/* Narração gravada do idioma atual; sem ela, a voz do aparelho */
function vozGravadaAtiva() {
    // Primeira visita (nada escolhido): se a narração gravada desta parte estiver pronta, ela é a voz padrão
    if (!vozEscolhida) return vozesGravadas().find(gravadaCompleta) || null;
    if (!vozEscolhida.startsWith('gravada:')) return null;
    const voz = vozesGravadas().find(v => v.id === vozEscolhida.slice(8));
    return gravadaDisponivel(voz) ? voz : null;
}

function carregarVozesGravadas() {
    const script = document.createElement('script');
    script.src = `${AUDIO_BASE}vozes.js`;
    script.onload = () => aquecerFalas(currentPage);   // as falas da página aberta pelo ?page= já ficam prontas
    document.head.appendChild(script);
}

/* Pasta da parte dentro de cada voz: parte-N. A versão nova de uma parte publicada grava à parte
   (`pastaAudio: 'parte-4-rascunho'` no LIVRO), para não misturar com a narração que está no ar */
const PASTA_AUDIO = LIVRO.pastaAudio || `parte-${LIVRO.parte}`;

function urlFrase(voz, id) {
    return `${AUDIO_BASE}${voz.id}/${PASTA_AUDIO}/${id}.mp3`;
}

/* Páginas gravadas inteiras (um MP3 por página, entonação contínua), com o tempo de cada frase:
   <voz>/parte-N/paginas.json = { "p2": { arquivo: "p2.mp3", frases: [{ id, ini, fim }] } } */
const paginasGravadas = {};
function paginasDaVoz(voz) {
    if (!paginasGravadas[voz.id]) {
        paginasGravadas[voz.id] = fetch(`${AUDIO_BASE}${voz.id}/${PASTA_AUDIO}/paginas.json`)
            .then(r => (r.ok ? r.json() : {})).catch(() => ({}));
    }
    return paginasGravadas[voz.id];
}

/* Minutagem palavra a palavra da gravação (docs/TODO-NARRACAO.md §12, tools/minutagem.py), quando existe:
   <voz>/parte-N/minutagem.json = { "p7": { arquivo, hash, frases: [{ id, ini, fim, palavras: [[palavra, ini, fim]] }] } }.
   Serve para as ações e as gravuras conduzidas pela narração caírem na palavra exata (ancoraDaReferencia).
   Busca preguiçosa (só quando uma página com ações ou gravuras sequenciais toca a gravação inteira), uma vez por
   voz; sem o arquivo (traduções, partes antigas), fica {} e tudo segue pela posição proporcional na frase.
   Só é buscada quando o vozes.js anuncia a parte em `minutagem` (sem pedido que dê 404 no console). */
const minutagensGravadas = {};
const temMinutagem = (voz) => !!voz && Array.isArray(voz.minutagem) && voz.minutagem.includes(LIVRO.parte);
function minutagemDaVoz(voz) {
    if (!temMinutagem(voz)) return Promise.resolve({});
    if (!minutagensGravadas[voz.id]) {
        minutagensGravadas[voz.id] = fetch(`${AUDIO_BASE}${voz.id}/${PASTA_AUDIO}/minutagem.json`)
            .then(r => (r.ok ? r.json() : {})).catch(() => ({}));
    }
    return minutagensGravadas[voz.id];
}

/* Palavras-chave gravadas: palavras/ (português) ou palavras-<idioma>/ */
function urlPalavra(slugPalavra) {
    return `${AUDIO_BASE}palavras${idioma === PT ? '' : `-${idioma}`}/${slugPalavra}.mp3`;
}

/* Falas das atividades gravadas (AGENTS.md §2.6): comandos 🎮, cartões falados, pegadinhas e contagens.
   Um MP3 por fala em falas/ (português) ou falas-<idioma>/; o indice.json da pasta liga o texto que o motor passa
   para falar() ao arquivo: { textos: { "<texto>": "<id>" }, frases: { "<id>": "<hash>" } } (letra isolada: "letra:h").
   Texto fora do índice (desafios 🧩, texto mudado depois da gravação) vai direto para a voz do aparelho, sem esperar. */
const indicesFalas = {};
function indiceFalas() {
    const pasta = `falas${idioma === PT ? '' : `-${idioma}`}`;
    if (!indicesFalas[pasta]) {
        const ind = indicesFalas[pasta] = { pasta, textos: null };
        ind.pronto = fetch(`${AUDIO_BASE}${pasta}/indice.json`).then(r => (r.ok ? r.json() : {})).catch(() => ({}))
            .then(j => { ind.textos = (j && j.textos) || {}; return ind; });
    }
    return indicesFalas[pasta];
}

/* URL do MP3 da fala, só se o idioma tiver narração gravada ativa nesta parte (como as palavras-chave) e o índice
   já tiver chegado; senão null (aí fala a voz do aparelho) */
function urlFala(chave) {
    if (!vozesGravadas().some(gravadaDisponivel)) return null;
    const ind = indiceFalas();
    const id = ind.textos && ind.textos[chave];
    return id ? `${AUDIO_BASE}${ind.pasta}/${id}.mp3` : null;
}

/* Pré-carrega as falas da página (fica no cache do navegador/SW: o toque da criança não espera a rede) */
const falasAquecidas = new Set();
function aquecerFalas(i) {
    if (!LIVRO.paginas[i] || !vozesGravadas().some(gravadaDisponivel)) return;
    indiceFalas().pronto.then(() => {
        Texto.falasDaAtividade(paginaNoIdioma(i), cartoesDe(i), t, IDIOMAS[idioma].lang).forEach(f => {
            const src = urlFala(f.chave);
            if (src && !falasAquecidas.has(src)) { falasAquecidas.add(src); fetch(src).catch(() => falasAquecidas.delete(src)); }
        });
        // Completar a letra: as palavras completas ficam em palavras/<slug>.mp3, como as palavras-chave
        Texto.palavrasDoCompletar(paginaNoIdioma(i), cartoesDe(i), t).forEach(p => {
            const src = urlPalavra(p.slug);
            if (!falasAquecidas.has(src)) { falasAquecidas.add(src); fetch(src).catch(() => falasAquecidas.delete(src)); }
        });
    });
}

/* Toca um áudio gravado (a partir de `inicio` segundos); rejeita se o arquivo não existir (aí entra a voz do aparelho) */
function tocarGravacao(src, inicio = 0) {
    pararGravacao();
    return new Promise((resolve, reject) => {
        narrador.onended = () => {
            pararGravacao();
            resolve();
        };
        narrador.onerror = () => {
            pararGravacao();
            reject(new Error('sem gravação'));
        };
        narrador.onloadedmetadata = inicio ? () => { narrador.currentTime = inicio; } : null;
        narrador.src = src;
        narrador.playbackRate = VELOCIDADES[velocidade].gravada;
        const tentativa = narrador.play();
        if (tentativa && tentativa.catch) {
            tentativa.catch(e => {
                pararGravacao();
                reject(e);
            });
        }
    });
}

function pararGravacao() {
    narrador.onended = null;
    narrador.onerror = null;
    narrador.onloadedmetadata = null;
    try {
        narrador.pause();
    } catch (e) {}
}

/* Fala um texto com a voz do aparelho; resolve ao terminar.
   Se uma voz "online" falhar (tablet sem internet), tenta de novo com a melhor voz offline. */
function falarComAparelho(texto, { taxa, voz, aoComecar, aoLimite } = {}) {
    return new Promise((resolve, reject) => {
        if (!('speechSynthesis' in window)) {
            reject(new Error('sem voz'));
            return;
        }
        const usar = voz || vozDoAparelho;
        const utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = usar ? usar.lang : IDIOMAS[idioma].voz;
        if (usar) utterance.voice = usar;
        utterance.rate = taxa || VELOCIDADES[velocidade].aparelho;
        utterance.pitch = 1.03;
        // Ganchos da leitura guiada (gravuras conduzidas pela narração): início da fala e cada palavra dita
        if (aoComecar) utterance.onstart = () => aoComecar();
        if (aoLimite) utterance.onboundary = (e) => { if (typeof e.charIndex === 'number') aoLimite(e.charIndex); };
        utterance.onend = () => resolve();
        utterance.onerror = (e) => {
            const interrompida = e && (e.error === 'interrupted' || e.error === 'canceled');
            const offline = vozesAparelho.find(v => v.localService);
            if (!interrompida && usar && !usar.localService && offline) {
                if (usar === vozDoAparelho) vozDoAparelho = offline;   // até recarregar: não insiste na voz sem internet
                falarComAparelho(texto, { taxa, voz: offline, aoComecar, aoLimite }).then(resolve, reject);
            } else {
                reject(e);
            }
        };
        window.speechSynthesis.speak(utterance);
    });
}

let calandoAudio = false;
function calarTudo() {
    pararGravacao();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (calandoAudio) return;
    calandoAudio = true;
    try {
        const cena = cenaDe(currentPage);
        if (cena && typeof cena.aoPararAudio === 'function') cena.aoPararAudio(apiDaPagina(currentPage));
    } catch (e) {} finally {
        calandoAudio = false;
    }
}

/* =====================================================================
   PAINEL "VOZ": escolher a voz e a velocidade (fica lembrado no tablet)
   ===================================================================== */
function abrirPainelVoz() {
    stopReadingPage();
    renderPainelVoz();
    const painel = document.getElementById('painel-voz');
    painel.classList.add('is-open');
    painel.setAttribute('aria-hidden', 'false');
}

function fecharPainelVoz() {
    const painel = document.getElementById('painel-voz');
    if (!painel.classList.contains('is-open')) return;
    calarTudo();
    painel.classList.remove('is-open');
    painel.setAttribute('aria-hidden', 'true');
}

function opcaoVoz(valor, titulo, detalhe, { ativa, desativada, tags = [] }) {
    return `
        <div class="opcao-voz${ativa ? ' opcao-voz-ativa' : ''}${desativada ? ' opcao-voz-off' : ''}">
            <button type="button" class="flex-1 min-w-0 text-left" data-escolher-voz="${escapeHtml(valor)}" ${desativada ? 'disabled' : ''}>
                <span class="block font-display font-bold text-amber-950 text-base leading-tight">${ativa ? '✅ ' : ''}${escapeHtml(titulo)}</span>
                <span class="block text-xs font-semibold text-slate-600">${escapeHtml(detalhe)}</span>
                ${tags.length ? `<span class="flex flex-wrap gap-1 mt-1">${tags.map(t => `<span class="text-[10px] font-extrabold uppercase bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded-full">${escapeHtml(t)}</span>`).join('')}</span>` : ''}
            </button>
            ${desativada ? '' : `<button type="button" class="btn-chunky shrink-0 w-12 h-12 rounded-full bg-emerald-500 border-2 border-emerald-700 text-white text-xl flex items-center justify-center" data-testar-voz="${escapeHtml(valor)}" aria-label="${escapeHtml(ui('amostraDe', titulo))}"><i class="ph-fill ph-play"></i></button>`}
        </div>`;
}

function renderPainelVoz() {
    const corpo = document.getElementById('painel-voz-corpo');
    const gravadaAtual = vozGravadaAtiva();
    // Narrações gravadas do idioma atual (nome e descrição vêm do vozes.js, já no idioma)
    const gravadas = vozesGravadas().map(v => opcaoVoz(
        `gravada:${v.id}`, v.nome,
        gravadaCompleta(v) ? v.descricao : gravadaDisponivel(v) ? `${v.descricao} ${ui('previa')}` : `${v.descricao} ${ui('emProducao')}`,
        { ativa: gravadaAtual && gravadaAtual.id === v.id, desativada: !gravadaDisponivel(v), tags: [ui('gravada'), ui('maisNatural')] }
    )).join('');

    const aparelhoAtiva = !gravadaAtual;
    const doAparelho = vozesAparelho.map((v, k) => opcaoVoz(
        `aparelho:${v.voiceURI}`, nomeAmigavel(v), v.lang.replace('_', '-'),
        {
            ativa: aparelhoAtiva && vozDoAparelho && vozDoAparelho.voiceURI === v.voiceURI,
            tags: [k === 0 ? ui('recomendada') : null, v.localService ? ui('offline') : ui('online')].filter(Boolean)
        }
    )).join('');

    const aviso = (html) => `<p class="text-sm font-semibold text-slate-700 bg-amber-50 border-2 border-amber-200 rounded-2xl p-3">${html}</p>`;
    corpo.innerHTML = `
        ${gravadas ? `<h3 class="font-display font-bold text-amber-800 text-sm uppercase tracking-wider">${escapeHtml(ui('narracaoGravada'))}</h3>
        <div class="space-y-2">${gravadas}</div>` : ''}
        ${!gravadas && ui('gravadaEmBreve') ? aviso(escapeHtml(ui('gravadaEmBreve'))) : ''}
        <h3 class="font-display font-bold text-amber-800 text-sm uppercase tracking-wider">${escapeHtml(ui('vozesDoAparelho'))}</h3>
        <div class="space-y-2">${doAparelho || aviso(ui('semVoz'))}</div>
        <h3 class="font-display font-bold text-amber-800 text-sm uppercase tracking-wider">${escapeHtml(ui('velocidade'))}</h3>
        <div class="grid grid-cols-2 gap-2">
            <button type="button" data-velocidade="normal" class="btn-chunky rounded-2xl border-2 px-3 py-2 font-display font-bold ${velocidade === 'normal' ? 'bg-amber-400 border-amber-600 text-amber-950' : 'bg-white border-amber-300 text-amber-900'}">${escapeHtml(ui('normal'))}</button>
            <button type="button" data-velocidade="devagar" class="btn-chunky rounded-2xl border-2 px-3 py-2 font-display font-bold ${velocidade === 'devagar' ? 'bg-amber-400 border-amber-600 text-amber-950' : 'bg-white border-amber-300 text-amber-900'}">${escapeHtml(ui('devagar'))}</button>
        </div>`;
}

function testarVoz(valor) {
    calarTudo();
    if (valor.startsWith('gravada:')) {
        const voz = vozesGravadas().find(v => v.id === valor.slice(8));
        if (voz) tocarGravacao(`${AUDIO_BASE}${voz.id}/${voz.amostra || 'amostra.mp3'}`).catch(() => {});
        return;
    }
    const v = vozesAparelho.find(x => x.voiceURI === valor.slice(9));
    falarComAparelho(ui('amostra'), { voz: v || vozDoAparelho }).catch(() => {});
}

function escolherVoz(valor) {
    vozEscolhida = valor;
    salvarPreferencia(chavePrefVoz(), valor);
    if (valor.startsWith('aparelho:')) {
        vozDoAparelho = vozesAparelho.find(v => v.voiceURI === valor.slice(9)) || vozDoAparelho;
    }
    playSound('wordPop');
    renderPainelVoz();
    testarVoz(valor);
}

function escolherVelocidade(valor) {
    velocidade = valor === 'devagar' ? 'devagar' : 'normal';
    salvarPreferencia(PREF_VELOCIDADE, velocidade);
    playSound('wordPop');
    renderPainelVoz();
}

/* =====================================================================
   MODO TELA CHEIA PARA TABLET ANDROID
   ===================================================================== */
function toggleFullscreen() {
    playSound('wordPop');
    const docEl = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
        if (req) {
            req.call(docEl).catch(() => {});
        }
    } else {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
            exit.call(document).catch(() => {});
        }
    }
}

document.addEventListener('fullscreenchange', () => {
    const icon = document.getElementById('fullscreen-icon');
    if (icon) {
        icon.className = document.fullscreenElement ? 'ph-bold ph-corners-in' : 'ph-bold ph-corners-out';
    }
});

/* =====================================================================
   BOTÕES QUE SE ESCONDEM (mais espaço para o livro)
   Ligado pelo 👁 do topo e lembrado no aparelho (cv-barras-auto). As barras de cima e de baixo
   passam a flutuar sobre o livro e somem sozinhas; voltam com um toque no controle do cantinho
   (alca-topo / alca-base) e somem de novo depois de alguns segundos sem uso.
   ===================================================================== */
const BARRAS_PREF = 'cv-barras-auto';
const BARRAS_ESPERA_MS = 4000;
let barrasAuto = false;
const barrasTimer = {};

/* Contador da barra de baixo e o discreto do cantinho (visível com os botões escondidos):
   número da página e quanto do livro já foi lido (capa = 0%, última página = 100%) */
function atualizarContadores() {
    document.getElementById('page-counter-text').textContent = ui('pagina', currentPage + 1, totalPages);
    const pct = totalPages > 1 ? Math.round(currentPage / (totalPages - 1) * 100) : 100;
    const canto = document.getElementById('contador-canto');
    canto.textContent = `${currentPage + 1}/${totalPages} · ${pct}%`;
    canto.setAttribute('aria-label', `${ui('pagina', currentPage + 1, totalPages)} (${pct}%)`);
}

function barraEl(qual) {
    return document.getElementById(qual === 'topo' ? 'barra-topo' : 'barra-base');
}

function esconderBarra(qual) {
    clearTimeout(barrasTimer[qual]);
    barraEl(qual).classList.remove('barra-visivel');
}

/* Mostra a barra e agenda o sumiço (só no modo "esconder") */
function mostrarBarra(qual, espera = BARRAS_ESPERA_MS) {
    if (!barrasAuto) return;
    barraEl(qual).classList.add('barra-visivel');
    clearTimeout(barrasTimer[qual]);
    barrasTimer[qual] = setTimeout(() => esconderBarra(qual), espera);
}

function atualizarBotaoBarras() {
    const btn = document.getElementById('btn-barras');
    if (!btn) return;
    const rotulo = ui(barrasAuto ? 'barrasFixas' : 'barrasAuto');
    btn.title = rotulo;
    btn.setAttribute('aria-label', rotulo);
    btn.setAttribute('aria-pressed', String(barrasAuto));
    document.getElementById('barras-icon').className = barrasAuto ? 'ph-bold ph-eye' : 'ph-bold ph-eye-slash';
}

function definirBarrasAuto(ligado, espera = 1200) {
    barrasAuto = ligado;
    document.body.classList.toggle('barras-auto', ligado);
    ['topo', 'base'].forEach(qual => {
        if (ligado) mostrarBarra(qual, espera);
        else esconderBarra(qual);
    });
    atualizarBotaoBarras();
}

function initBarras() {
    document.getElementById('btn-barras').addEventListener('click', () => {
        playSound('wordPop');
        definirBarrasAuto(!barrasAuto);
        salvarPreferencia(BARRAS_PREF, barrasAuto ? '1' : '0');
    });
    document.getElementById('alca-topo').addEventListener('click', () => { playSound('wordPop'); mostrarBarra('topo'); });
    document.getElementById('alca-base').addEventListener('click', () => { playSound('wordPop'); mostrarBarra('base'); });
    // Enquanto a criança usa uma barra, ela não some
    ['topo', 'base'].forEach(qual => {
        barraEl(qual).addEventListener('pointerdown', () => {
            if (barrasAuto && barraEl(qual).classList.contains('barra-visivel')) mostrarBarra(qual);
        });
    });
    // Ao abrir o livro, os botões aparecem um pouco antes de sumir, para a criança saber que existem
    definirBarrasAuto(lerPreferencia(BARRAS_PREF) === '1', 2500);
}

/* =====================================================================
   SINTETIZADOR DE EFEITOS SONOROS (Web Audio API)
   ===================================================================== */
let audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

/* Efeitos GRAVADOS das cenas (<livro>/audio/efeitos/*.mp3, docs/arquitetura/MOTOR.md §2.1). Tocam no mesmo AudioContext
   que o toque da criança já liberou, então funcionam também quando é a narração que dispara a cena, e podem se sobrepor.
   Sem o arquivo ou com o som desligado, a cena segue em silêncio. */
const efeitosGravados = {};
function carregarEfeito(nome) {
    if (!efeitosGravados[nome]) {
        efeitosGravados[nome] = fetch(`./audio/efeitos/${nome}.mp3`)
            .then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
        efeitosGravados[nome].catch(() => { delete efeitosGravados[nome]; });   // sem rede agora: tenta de novo no próximo toque
    }
    return efeitosGravados[nome];
}
function prepararEfeitos(nomes) { nomes.forEach(n => carregarEfeito(n).catch(() => {})); }
async function tocarEfeitoGravado(nome) {
    if (!soundEnabled) return;
    try {
        const ctx = getAudioContext();
        const pedido = ctx.currentTime;
        let dados = await carregarEfeito(nome);
        if (!(dados instanceof AudioBuffer)) {
            // decodeAudioData esvazia o ArrayBuffer: decodifica uma cópia e guarda o som pronto
            dados = await new Promise((ok, erro) => ctx.decodeAudioData(dados.slice(0), ok, erro));
            efeitosGravados[nome] = Promise.resolve(dados);
        }
        if (!soundEnabled || ctx.currentTime - pedido > 1.5) return;   // chegou tarde demais para a cena
        const fonte = ctx.createBufferSource();
        fonte.buffer = dados;
        fonte.connect(ctx.destination);
        fonte.start();
    } catch (e) { /* sem som, sem problema */ }
}

function playSound(type) {
    if (!soundEnabled) return;
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        if (type === 'wordPop') {
            const notes = [523.25, 659.25, 783.99];
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + i * 0.045);
                gain.gain.setValueAtTime(0.14, now + i * 0.045);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.18);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + i * 0.045);
                osc.stop(now + i * 0.045 + 0.18);
            });
        } else if (type === 'crunch') {
            const notes = [260, 340, 290, 420];
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, now + i * 0.06);
                gain.gain.setValueAtTime(0.12, now + i * 0.06);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.09);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + i * 0.06);
                osc.stop(now + i * 0.06 + 0.09);
            });
        } else if (type === 'lensMagic') {
            const notes = [440, 554.37, 659.25, 880, 1108.73];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.055);
                gain.gain.setValueAtTime(0.15, now + idx * 0.055);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.35);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.055);
                osc.stop(now + idx * 0.055 + 0.35);
            });
        } else if (type === 'fanfare') {
            const notes = [392.00, 523.25, 659.25, 783.99];
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                const start = now + (i === 3 ? 0.33 : i * 0.1);
                const dur = i === 3 ? 0.45 : 0.1;
                osc.frequency.setValueAtTime(freq, start);
                gain.gain.setValueAtTime(0.18, start);
                gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(start);
                osc.stop(start + dur);
            });
        } else if (type === 'hint') {
            // Dica suave (não é "erro"): duas notas descendentes e baixinhas
            [659.25, 523.25].forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + i * 0.12);
                gain.gain.setValueAtTime(0.08, now + i * 0.12);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.2);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + i * 0.12);
                osc.stop(now + i * 0.12 + 0.2);
            });
        } else if (type === 'pageFlip') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.exponentialRampToValueAtTime(560, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.1);
        } else if (type === 'windGust') {
            // Síntese procedural de sopro e rajada de vento
            const bufferSize = Math.floor(ctx.sampleRate * 1.6);
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                data[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = data[i];
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(160, now);
            filter.frequency.exponentialRampToValueAtTime(1100, now + 0.7);
            filter.frequency.exponentialRampToValueAtTime(220, now + 1.6);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.24, now + 0.6);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            noise.start(now);
        }
    } catch (e) {}
}

function toggleSoundEffects() {
    soundEnabled = !soundEnabled;
    const icon = document.getElementById('sfx-icon');
    icon.className = soundEnabled ? 'ph-fill ph-music-notes' : 'ph-fill ph-speaker-slash';
    if (soundEnabled) playSound('wordPop');
}



/* =====================================================================
   1. ALFABETIZAÇÃO: APENAS NAS PALAVRAS DESTACADAS DO TEXTO
   ===================================================================== */
function mapaEnciclopedia() {
    return LIVRO.enciclopedia || window.ENCICLOPEDIA || null;
}

function temEnciclopedia() {
    const m = mapaEnciclopedia();
    return !!(m && Object.keys(m).length);
}

function verbeteEnciclopedia(slugPalavra, wordText) {
    const mapa = mapaEnciclopedia();
    if (!mapa) return null;
    const noIdioma = (window.ENCICLOPEDIA_TRADUCOES || {})[idioma] || null;
    let chave = slugPalavra || Texto.slug(wordText || '');
    // A palavra do idioma ("volcan") leva à chave do verbete em português ("vulcao")
    if (noIdioma && noIdioma.palavras && noIdioma.palavras[chave]) chave = noIdioma.palavras[chave];
    let item = mapa[chave];
    if (typeof item === 'string') { chave = item; item = mapa[chave]; }
    else if (item && item.alias) { chave = item.alias; item = mapa[chave]; }
    return item ? { ...item, ...((noIdioma && noIdioma.verbetes || {})[chave]), _slug: chave } : null;
}

let encTextoAtual = '';
let encAudioAtual = '';

function openEnciclopediaCard(verbete, wordText, emoji) {
    const titulo = verbete.titulo || wordText;
    document.getElementById('enc-emoji').textContent = verbete.emoji || emoji || '🔬';
    document.getElementById('enc-titulo').textContent = titulo;
    document.getElementById('enc-texto').textContent = verbete.texto || '';

    const wrap = document.getElementById('enc-foto-wrap');
    const img = document.getElementById('enc-foto');
    const cred = document.getElementById('enc-credito');
    if (verbete.foto) {
        img.src = verbete.foto;
        img.alt = verbete.alt || titulo;
        img.style.objectFit = verbete.ajuste || 'cover';
        img.style.objectPosition = verbete.foco || 'center';
        cred.textContent = verbete.credito || '';
        cred.classList.toggle('hidden', !verbete.credito);
        wrap.classList.remove('hidden');
        img.onerror = () => { wrap.classList.add('hidden'); };
    } else {
        img.removeAttribute('src');
        wrap.classList.add('hidden');
    }

    const ex = document.getElementById('enc-exemplo');
    if (verbete.exemplo) {
        ex.textContent = `💡 ${verbete.exemplo}`;
        ex.classList.remove('hidden');
    } else {
        ex.textContent = '';
        ex.classList.add('hidden');
    }

    encTextoAtual = `${titulo}. ${verbete.texto || ''}${verbete.exemplo ? ' ' + verbete.exemplo : ''}`.trim();
    const baseAudio = LIVRO.enciclopediaAudio || window.ENCICLOPEDIA_AUDIO || '';
    encAudioAtual = verbete.audio || (baseAudio && verbete._slug ? `${baseAudio}${verbete._slug}.mp3` : '');

    const modal = document.getElementById('enciclopedia-modal');
    const card = document.getElementById('enc-card');
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeEnciclopediaCard() {
    const modal = document.getElementById('enciclopedia-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    calarTudo();
}

const encAquecidos = new Set();
function aquecerEnciclopedia(i) {
    if (!temEnciclopedia() || !LIVRO.paginas[i]) return;
    const sec = document.getElementById(`page-${i}`);
    if (!sec) return;
    const baseAudio = LIVRO.enciclopediaAudio || window.ENCICLOPEDIA_AUDIO || '';
    const fotos = [];
    sec.querySelectorAll('.literacy-word[data-slug]').forEach(el => {
        const v = verbeteEnciclopedia(el.dataset.slug, el.dataset.palavra);
        if (!v) return;
        if (v.foto) fotos.push(v.foto);
        const audio = v.audio || (baseAudio && v._slug ? `${baseAudio}${v._slug}.mp3` : '');
        if (audio && idioma === PT && !encAquecidos.has(audio)) {
            encAquecidos.add(audio);
            fetch(audio).catch(() => encAquecidos.delete(audio));
        }
    });
    if (fotos.length) warmImages(fotos);
}

function lerEnciclopedia(comPop = true) {
    if (!encTextoAtual && !encAudioAtual) return;
    if (comPop) playSound('wordPop');
    calarTudo();
    const modal = document.getElementById('enciclopedia-modal');
    const aparelho = () => {
        if (!modal || !modal.classList.contains('is-open')) return Promise.resolve();
        return encTextoAtual ? falarComAparelho(encTextoAtual, { taxa: VELOCIDADES[velocidade].aparelho * 0.96 }).catch(() => {}) : Promise.resolve();
    };
    if (encAudioAtual && idioma === PT) {
        tocarGravacao(encAudioAtual).catch(err => {
            if (err && err.name === 'AbortError') return;
            if (!modal || !modal.classList.contains('is-open')) return;
            return aparelho();
        });
    } else {
        aparelho();
    }
}

function speakWord(element, wordText, syllablesText, emoji) {
    playSound('wordPop');

    document.querySelectorAll('.literacy-word').forEach(el => el.classList.remove('word-speaking'));
    if (element) {
        element.classList.add('word-speaking');
        setTimeout(() => element.classList.remove('word-speaking'), 1100);
        const rect = element.getBoundingClientRect();
        spawnSparkles(rect.left + rect.width / 2, rect.top, emoji || '✨');
    }

    const slug = element && element.dataset.slug;
    const verbete = verbeteEnciclopedia(slug, wordText);
    if (verbete) {
        stopReadingPage();
        openEnciclopediaCard(verbete, wordText, emoji);
        lerEnciclopedia(false);
        return;
    }

    openPhonicsCard(wordText, syllablesText, emoji, slug);
    stopReadingPage();
    pronounceWord(wordText, slug);
}

let phonicsCurrentWord = '';
let phonicsCurrentSlug = '';

/* Palavra-chave: tenta a gravação pausada (sílabas + palavra, nos idiomas com narração gravada) e, se não houver,
   usa a voz do aparelho */
function pronounceWord(wordText, slugPalavra) {
    calarTudo();
    const aparelho = () => falarComAparelho(wordText.toLocaleLowerCase(IDIOMAS[idioma].lang), { taxa: VELOCIDADES[velocidade].aparelho * 0.92 }).catch(() => {});
    if (!vozesGravadas().some(gravadaDisponivel)) {
        aparelho();
        return;
    }
    tocarGravacao(urlPalavra(slugPalavra || Texto.slug(wordText))).catch(aparelho);
}

/* Fala das atividades (comando 🎮, cartões, pegadinhas, contagens; também as perguntas 🧩): a gravação da
   narradora, se houver (urlFala), senão a voz do aparelho. `letra`: cartão de letra isolada (assinatura soletrada):
   procura "letra:<x>" e, na voz do aparelho, fala o nome da letra ("agá", não "h") */
function falar(texto, { letra = false } = {}) {
    // Uma fala no meio da leitura guiada encerra a leitura de vez (só calar o áudio deixaria a leitura
    // "presa", com o ⏸ aceso e, nas páginas de gravuras sequenciais, os cartões travados)
    if (isReadingPage) stopReadingPage();
    else calarTudo();
    const aparelho = () => falarComAparelho(letra ? Texto.nomeDaLetra(texto, idioma) : texto).catch(() => {});
    const src = urlFala(letra ? `letra:${texto}` : texto);
    // Resolve quando a fala termina (ou é interrompida): a escolha guiada espera o acerto ser lido para trocar a rodada
    return src ? tocarGravacao(src).catch(aparelho) : aparelho();
}

function openPhonicsCard(wordText, syllablesText, emoji, slugPalavra) {
    phonicsCurrentWord = wordText;
    phonicsCurrentSlug = slugPalavra || '';
    document.getElementById('phonics-emoji').textContent = emoji || '📖';
    document.getElementById('phonics-word').textContent = wordText;

    const syllablesEl = document.getElementById('phonics-syllables');
    syllablesEl.replaceChildren(...syllablesText.split('•').map(part => {
        const chip = document.createElement('span');
        chip.className = 'syllable-chip';
        chip.textContent = part.trim();
        return chip;
    }));

    const modal = document.getElementById('phonics-modal');
    const card = document.getElementById('phonics-card');
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
}

function closePhonicsCard() {
    closeEnciclopediaCard();
    const modal = document.getElementById('phonics-modal');
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    calarTudo();
}

function replayPhonicsWord() {
    playSound('wordPop');
    pronounceWord(phonicsCurrentWord, phonicsCurrentSlug);
}


/* =====================================================================
   LEITURA GUIADA: NARRAÇÃO FRASE A FRASE COM DESTAQUE SINCRONIZADO
   ===================================================================== */
let readingSession = 0;

// Texto falado da frase (de assets/js/texto.js): sem travessões, palavras-chave em minúsculas, etc.
function speechTextOf(el) {
    const falas = FALAS[pageIndexOf(el)] || {};
    return falas[el.dataset.frase] || el.textContent.replace(/\s+/g, ' ').trim();
}

function clearSentenceHighlight() {
    document.querySelectorAll('.sentence-reading').forEach(el => el.classList.remove('sentence-reading'));
}

/* Frases do parágrafo que o autofalante `btn` abre (até o próximo autofalante) */
function frasesDoParagrafo(btn) {
    const frases = [];
    for (let n = btn.nextElementSibling; n && !n.matches('.btn-par-falar'); n = n.nextElementSibling) {
        if (n.matches('.sentence')) frases.push(n);
    }
    return frases;
}

/* O autofalante do parágrafo em leitura vira ⏸ (os outros ficam 🔊) */
function sincronizarBotoesParagrafo(lendo) {
    let ativo = null;
    for (let n = lendo && lendo.previousElementSibling; n; n = n.previousElementSibling) {
        if (n.matches('.btn-par-falar')) { ativo = n; break; }
    }
    document.querySelectorAll('.btn-par-falar').forEach(b => {
        const pausa = b === ativo;
        b.classList.toggle('par-lendo', pausa);
        b.querySelector('i').className = pausa ? 'ph-fill ph-pause' : 'ph-fill ph-speaker-high';
        const rotulo = ui(pausa ? 'pausarParagrafo' : 'ouvirParagrafo');
        b.dataset.uiAria = b.dataset.uiTitle = pausa ? 'pausarParagrafo' : 'ouvirParagrafo';
        b.setAttribute('aria-label', rotulo);
        b.title = rotulo;
    });
}

function destacarFrase(el) {
    el.classList.add('sentence-reading');
    sincronizarBotoesParagrafo(el);
    scrollTextToSentence(el);
}

/* Autofalante do parágrafo: ouve (a partir do parágrafo, até o fim da página) ou pausa.
   Depois de uma pausa, o mesmo autofalante retoma da frase em que parou. */
let pausaDaLeitura = null;
function comandarParagrafo(btn) {
    if (btn.classList.contains('par-lendo')) {
        const atual = document.querySelector('.sentence-reading');
        pausaDaLeitura = atual ? { pagina: currentPage, frase: atual.dataset.frase } : null;
        stopReadingPage();
        return;
    }
    const frases = frasesDoParagrafo(btn);
    if (!frases.length) return;
    let inicio = frases[0];
    if (pausaDaLeitura && pausaDaLeitura.pagina === currentPage) {
        const parada = frases.find(f => f.dataset.frase === pausaDaLeitura.frase);
        if (parada) inicio = parada;
    }
    pausaDaLeitura = null;
    lerAPartirDaFrase(inicio);
}

/* Autofalante do título: lendo → pausa (guarda a frase); pausado nesta página → retoma de onde parou;
   senão → lê a página inteira desde o título (frase 0) */
function comandarTitulo() {
    if (isReadingPage) {
        const atual = document.querySelector('.sentence-reading');
        pausaDaLeitura = atual ? { pagina: currentPage, frase: atual.dataset.frase } : null;
        stopReadingPage();
        return;
    }
    const frases = frasesDaPaginaAtual();
    let inicio = 0;
    if (pausaDaLeitura && pausaDaLeitura.pagina === currentPage) {
        const k = frases.findIndex(f => f.dataset.frase === pausaDaLeitura.frase);
        if (k >= 0) inicio = k;
    }
    pausaDaLeitura = null;
    stopReadingPage();
    lerPagina(inicio);
}

/* Estado dos autofalantes do título: ⏸ enquanto lê, ▶ com uma pausa guardada na página, 🔊 no resto */
function sincronizarBotoesTitulo() {
    document.querySelectorAll('.btn-titulo-falar').forEach(b => {
        const pagina = pageIndexOf(b);
        const lendo = isReadingPage && pagina === currentPage;
        const pausado = !lendo && pausaDaLeitura && pausaDaLeitura.pagina === pagina;
        const chave = lendo ? 'pausarParagrafo' : (pausado ? 'retomarLeitura' : 'ouvirDoTitulo');
        b.classList.toggle('titulo-lendo', lendo);
        b.classList.toggle('titulo-pausado', !!pausado);
        b.querySelector('i').className = lendo ? 'ph-fill ph-pause' : (pausado ? 'ph-fill ph-play' : 'ph-fill ph-speaker-high');
        b.dataset.uiAria = b.dataset.uiTitle = chave;
        b.setAttribute('aria-label', ui(chave));
        b.setAttribute('aria-pressed', lendo ? 'true' : 'false');
        b.title = ui(chave);
    });
}

function stopReadingPage() {
    const estavaLendo = isReadingPage;
    readingSession++;
    falaEmCurso = null;
    calarTudo();
    clearSentenceHighlight();
    setReadingPageUI(false);
    if (estavaLendo) {
        const cena = cenaDe(currentPage);
        if (cena && typeof cena.aoPararLeitura === 'function') {
            try { cena.aoPararLeitura(apiDaPagina(currentPage)); } catch (e) {}
        }
    }
}

/* Botão "Ouvir Página": lê a página inteira (ou para a leitura em andamento) */
function toggleReadPageAloud() {
    if (isReadingPage) {
        stopReadingPage();
        return;
    }
    lerPagina(0);
}

/* Toque numa frase: a narração começa por ela e segue até o fim da página */
function lerAPartirDaFrase(frase) {
    const sentences = frasesDaPaginaAtual();
    const inicio = sentences.indexOf(frase);
    if (inicio < 0) return;
    stopReadingPage();
    lerPagina(inicio);
}

// Começa pelo título (frase 0, fora do parágrafo) e segue pelo texto
function frasesDaPaginaAtual() {
    const textEl = document.getElementById(`page-text-${currentPage}`);
    return textEl ? Array.from(textEl.closest('.page-text-inner').querySelectorAll('.sentence')) : [];
}

// Índice 1-based do parágrafo de uma frase dentro de #page-text-N (cada parágrafo começa num .btn-par-falar; título = 0)
function paragrafoDaFrase(el, pagina = currentPage) {
    if (!el) return 0;
    const textEl = document.getElementById(`page-text-${pagina}`);
    if (!textEl || !textEl.contains(el)) return 0;
    const botoes = Array.from(textEl.querySelectorAll('.btn-par-falar'));
    let btn = null;
    for (let n = el.previousElementSibling; n; n = n.previousElementSibling) {
        if (n.matches && n.matches('.btn-par-falar')) { btn = n; break; }
    }
    const idx = btn ? botoes.indexOf(btn) : -1;
    return idx >= 0 ? idx + 1 : 0;
}

/* Leitura guiada a partir da frase `inicio`: frase por frase, com a narração gravada quando houver
   e a voz do aparelho como reserva */
function lerPagina(inicio = 0) {
    const sentences = frasesDaPaginaAtual();
    if (!sentences.length) return;

    calarTudo();
    pausaDaLeitura = null;   // uma leitura nova desfaz a pausa guardada
    const session = ++readingSession;
    const voz = vozGravadaAtiva();
    const paginaAtual = currentPage;
    const cenaAtual = cenaDe(paginaAtual);
    falaEmCurso = null;
    setReadingPageUI(true);
    if (cenaAtual && typeof cenaAtual.aoIniciarLeitura === 'function') {
        try {
            cenaAtual.aoIniciarLeitura(apiDaPagina(paginaAtual), {
                inicio,
                paragrafo: paragrafoDaFrase(sentences[inicio], paginaAtual)
            });
        } catch (e) {}
    }
    // Páginas com gravuras sequenciais: a narração conduz a cena e a atividade espera (narracaoEtapas)
    iniciarNarracaoDaCena(paginaAtual, sentences, inicio);
    if (voz && narracaoCena && temMinutagem(voz)) minutagemDaVoz(voz);   // já vai buscando o mapa fino das palavras (lerPaginaInteira)

    const falhou = () => { if (session === readingSession) stopReadingPage(); };
    // Pequena pausa entre as frases para respeitar o ritmo da leitura (ou gancho entreParagrafos)
    const proxima = (i) => () => {
        if (session !== readingSession) return;
        pararGravacao();
        const pAtual = paragrafoDaFrase(sentences[i], paginaAtual);
        const pProx = sentences[i + 1] ? paragrafoDaFrase(sentences[i + 1], paginaAtual) : 0;
        if (pAtual > 0 && pProx > pAtual && cenaAtual && typeof cenaAtual.entreParagrafos === 'function') {
            Promise.resolve(cenaAtual.entreParagrafos(pAtual, {
                api: apiDaPagina(paginaAtual),
                cancelado: () => session !== readingSession
            })).then(() => {
                if (session === readingSession) speakSentence(i + 1);
            });
            return;
        }
        setTimeout(() => speakSentence(i + 1), voz ? 150 : 250);
    };

    const speakSentence = (i) => {
        if (session !== readingSession) return;
        clearSentenceHighlight();
        if (i >= sentences.length) {
            pararGravacao();
            setReadingPageUI(false);
            const cenaFim = cenaDe(currentPage);
            if (cenaFim && typeof cenaFim.aoTerminarLeitura === 'function') cenaFim.aoTerminarLeitura(apiDaPagina(currentPage));
            return;
        }
        const sentence = sentences[i];
        const text = speechTextOf(sentence);
        if (!text) {
            speakSentence(i + 1);
            return;
        }
        destacarFrase(sentence);

        const comAparelho = () => {
            // Onde a voz do aparelho está dentro da frase: pelas palavras ditas (onboundary) ou, sem elas, pelo tempo
            const fala = falaEmCurso = { modo: 'aparelho', k: i, t0: performance.now(), total: text.length, limite: null };
            return falarComAparelho(text, {
                aoComecar: () => { fala.t0 = performance.now(); },
                aoLimite: (c) => { fala.limite = c; }
            }).then(() => { medirRitmoDoAparelho(fala); return proxima(i)(); }, falhou);
        };
        if (voz) {
            falaEmCurso = { modo: 'gravacao', k: i };
            tocarGravacao(urlFrase(voz, sentence.dataset.frase)).then(proxima(i), () => {
                if (session === readingSession) comAparelho();
            });
        } else {
            comAparelho();
        }
    };

    if (!voz) {
        speakSentence(inicio);
        return;
    }
    const pagina = currentPage;
    paginasDaVoz(voz).then(paginas => {
        if (session !== readingSession) return;
        const gravada = paginas[`p${pagina}`];
        if (gravada) lerPaginaInteira(voz, gravada, sentences, session, inicio, () => speakSentence(inicio));
        else speakSentence(inicio);
    });
}

/* Áudio da página inteira guardado na memória (blob): aceita salto no tempo mesmo quando vem do
   service worker, que não responde trechos (Range). Usado só para começar no meio da página. */
const audiosComSalto = {};
function audioComSalto(src) {
    if (!audiosComSalto[src]) {
        audiosComSalto[src] = fetch(src)
            .then(r => { if (!r.ok) throw new Error('sem gravação'); return r.blob(); })
            .then(blob => URL.createObjectURL(blob))
            .catch((e) => { delete audiosComSalto[src]; throw e; });
    }
    return audiosComSalto[src];
}

/* Página gravada inteira: um só áudio, e o destaque segue o tempo de cada frase (vale também no 🐢).
   Começando na frase `inicio`, o áudio pula para o tempo dela. */
function lerPaginaInteira(voz, gravada, sentences, session, inicio, reserva) {
    const porId = new Map(sentences.map(el => [el.dataset.frase, el]));
    const marcaInicial = inicio > 0 ? gravada.frases.find(f => f.id === sentences[inicio].dataset.frase) : null;
    if (inicio > 0 && !marcaInicial) {
        reserva();   // a frase não está nas marcas da gravação: frase por frase
        return;
    }
    const desde = marcaInicial ? marcaInicial.ini : 0;
    // A posição da narração vem das marcas de tempo de cada frase (gravuras conduzidas pela narração)
    const fala = falaEmCurso = { modo: 'pagina', marcas: gravada.frases, indice: new Map(sentences.map((el, k) => [el.dataset.frase, k])), desde, inicio, minutagem: null };
    // Com a minutagem da gravação, as ações e gravuras caem no tempo exato da palavra (só se for do mesmo MP3)
    if (narracaoCena && narracaoCena.pagina === currentPage && temMinutagem(voz)) {
        minutagemDaVoz(voz).then(m => {
            const pm = m && m[`p${currentPage}`];
            const confere = pm && Array.isArray(pm.frases) && pm.arquivo === gravada.arquivo && (!pm.hash || !gravada.hash || pm.hash === gravada.hash);
            if (confere && falaEmCurso === fala) fala.minutagem = new Map(pm.frases.map(f => [f.id, f]));
        });
    }
    const pagina = currentPage;
    const cena = cenaDe(pagina);
    const fronteiras = [];
    if (cena && typeof cena.entreParagrafos === 'function') {
        const marcasPorId = new Map(gravada.frases.map(f => [f.id, f]));
        for (let k = 0; k < sentences.length - 1; k++) {
            const pAtual = paragrafoDaFrase(sentences[k], pagina);
            const pProx = paragrafoDaFrase(sentences[k + 1], pagina);
            if (pAtual > 0 && pProx > pAtual) {
                const mAtual = marcasPorId.get(sentences[k].dataset.frase);
                const mProx = marcasPorId.get(sentences[k + 1].dataset.frase);
                if (mAtual) {
                    fronteiras.push({
                        p: pAtual,
                        fim: mAtual.fim,
                        proxIni: mProx ? mProx.ini : mAtual.fim,
                        feita: k < inicio
                    });
                }
            }
        }
    }
    let atual = null;
    let quadro = 0;
    let pausadoEntreParagrafos = false;
    const acompanhar = () => {
        if (session !== readingSession) return;
        if (pausadoEntreParagrafos) return;
        const t = narrador.currentTime;
        if (fronteiras.length && t >= desde - 0.05) {
            const f = fronteiras.find(x => !x.feita && t >= x.fim - 0.04);
            if (f) {
                f.feita = true;
                pausadoEntreParagrafos = true;
                try { narrador.pause(); } catch (e) {}
                Promise.resolve(cena.entreParagrafos(f.p, {
                    api: apiDaPagina(pagina),
                    cancelado: () => session !== readingSession
                })).then(() => {
                    pausadoEntreParagrafos = false;
                    if (session !== readingSession) return;
                    try {
                        if (f.proxIni > narrador.currentTime + 0.05) narrador.currentTime = f.proxIni;
                    } catch (e) {}
                    const retomar = narrador.play();
                    if (retomar && retomar.catch) retomar.catch(() => {});
                    quadro = requestAnimationFrame(acompanhar);
                });
                return;
            }
        }
        // Antes de o salto acontecer, o áudio ainda marca 0 s: não destaca o título por engano
        const marca = t >= desde - 0.05 && gravada.frases.find(f => t >= f.ini && t < f.fim);
        const el = marca && porId.get(marca.id);
        if (el && el !== atual) {
            clearSentenceHighlight();
            destacarFrase(el);
            atual = el;
        }
        quadro = requestAnimationFrame(acompanhar);
    };
    const src = `${AUDIO_BASE}${voz.id}/${PASTA_AUDIO}/${gravada.arquivo}`;
    const tocar = desde > 0
        ? audioComSalto(src).then(url => (session === readingSession ? tocarGravacao(url, desde) : null))
        : tocarGravacao(src);
    if (desde > 0) {
        destacarFrase(sentences[inicio]);
        atual = sentences[inicio];
    }
    tocar.then(() => {
        cancelAnimationFrame(quadro);
        if (session !== readingSession) return;
        pararGravacao();
        clearSentenceHighlight();
        setReadingPageUI(false);
        const cenaFim = cenaDe(currentPage);
        if (cenaFim && typeof cenaFim.aoTerminarLeitura === 'function') cenaFim.aoTerminarLeitura(apiDaPagina(currentPage));
    }, () => {
        cancelAnimationFrame(quadro);
        if (session === readingSession) reserva();   // sem o arquivo: frase por frase (e a voz do aparelho)
    });
    quadro = requestAnimationFrame(acompanhar);
}

function setReadingPageUI(reading) {
    isReadingPage = reading;
    if (!reading) {
        sincronizarBotoesParagrafo(null);
        // Fim natural, pausa, parada ou troca de página: a cena volta ao estado da atividade e os cartões se soltam
        encerrarNarracaoDaCena();
    }
    sincronizarBotoesTitulo();
    const btn = document.getElementById('btn-tts');
    const label = document.getElementById('tts-label');
    const icon = document.getElementById('tts-icon');
    if (reading) {
        btn.classList.replace('bg-emerald-500', 'bg-rose-500');
        btn.classList.replace('border-emerald-700', 'border-rose-700');
        label.textContent = ui('pararVoz');
        icon.className = 'ph-fill ph-stop-circle text-base sm:text-lg animate-pulse';
    } else {
        btn.classList.replace('bg-rose-500', 'bg-emerald-500');
        btn.classList.replace('border-rose-700', 'border-emerald-700');
        label.textContent = ui('ouvirPagina');
        icon.className = 'ph-fill ph-speaker-high text-base sm:text-lg';
    }
}

/* =====================================================================
   GRAVURAS CONDUZIDAS PELA NARRAÇÃO (pedido do autor, Issue #78; AGENTS.md §2.2.1)
   Nas páginas com várias gravuras em sequência (as etapas de uma atividade: vestir o cavaleiro, o tombo
   no riacho...), a narração da página conduz a cena: cada gravura aparece quando a leitura chega ao trecho
   da história que ela mostra. Enquanto a narração toca, a atividade espera (cartões esmaecidos, com um
   aviso gentil); quando a narração termina, é pausada ou parada, ou a página muda, a cena volta ao estado
   da atividade (antes de a criança começar, a primeira gravura) e só então os cartões se soltam.
   A cena da narração é derivada do estado, como todo o resto: `estadoDaCena` entrega um estado simulado
   ("como se os n primeiros passos da atividade tivessem sido feitos") e renderScene/setSceneImage
   desenham. O progresso de verdade da criança (pageState) nunca é tocado.
   AÇÕES NO PONTO DA HISTÓRIA (Issue #80): `cena.narracaoAcoes` liga um ponto da leitura (frase, parágrafo ou
   palavra, como nas etapas) a uma ação da página (LIVRO.acoes): quando a narração chega ao "ZUP!", a flecha
   voa sozinha. Usa a mesma máquina (posição da leitura + atividade esperando) e vale sem gravuras sequenciais.
   ===================================================================== */
let narracaoCena = null;   // { pagina, ancoras, sequencia, etapa, disparos, quadro } enquanto a narração conduz a página
let falaEmCurso = null;    // onde a leitura está: { modo: 'pagina' | 'gravacao' | 'aparelho', k (frase), ... }
const LETRAS_POR_SEGUNDO = 14;   // ritmo estimado da voz do aparelho (taxa 1), quando ela não informa as palavras ditas
let letrasPorSegundoMedidas = 0; // o ritmo de verdade da voz do aparelho, medido nas frases já ditas (0: ainda não)

/* Cada frase dita pela voz do aparelho ensina o ritmo dela (letras ÷ segundos, média móvel): as estimativas de
   posição e de tempo até uma palavra (tempoAteNaNarracao) ficam mais certas conforme a leitura anda */
function medirRitmoDoAparelho(fala) {
    const s = (performance.now() - fala.t0) / 1000;
    if (!fala || fala.total < 12 || s < 0.4) return;
    const cps = Math.min(30, Math.max(6, fala.total / s)) / VELOCIDADES[velocidade].aparelho;
    letrasPorSegundoMedidas = letrasPorSegundoMedidas ? letrasPorSegundoMedidas * 0.6 + cps * 0.4 : cps;
}
const letrasPorSegundoDoAparelho = () => (letrasPorSegundoMedidas || LETRAS_POR_SEGUNDO) * VELOCIDADES[velocidade].aparelho;

/* Passos da atividade, na ordem da história: são as etapas da sequência de gravuras */
function passosDaAtividade(i) {
    const c = cartoesDe(i);
    if (!c) return null;
    if (c.tipo === 'pedido') return c.pedidos || null;
    if (c.tipo === 'contagem') return c.sequencia || null;
    if (c.tipo === 'ordem' || c.tipo === 'progressivo') return c.ordem || null;
    if (c.tipo === 'completar') return Texto.ordemDoCompletar(c);
    if (c.tipo === 'escolha') return Texto.ordemDaEscolha(c);
    if (c.tipo === 'silabas') return Texto.ordemDasSilabas(c);
    if (c.tipo === 'separar') return Texto.ordemDoSeparar(c);
    return null;
}

/* Estado "como se os n primeiros passos tivessem sido feitos": só para desenhar a cena da narração */
function estadoSimulado(i, n) {
    const passos = passosDaAtividade(i) || [];
    return { usados: new Set(passos.slice(0, n)), ultimo: passos[n - 1] || null, completo: n >= passos.length, simulado: true };
}

/* Estado que a cena desenha: o da narração enquanto ela conduz a página; senão, o progresso da criança */
function estadoDaCena(i) {
    return narracaoCena && narracaoCena.pagina === i && narracaoCena.sequencia ? estadoSimulado(i, narracaoCena.etapa) : pageState[i];
}

/* A página tem gravuras sequenciais para a narração conduzir? `cena.narracaoEtapas` (lista) liga e
   `false` desliga; sem o campo, liga sozinho quando as etapas da atividade mostram pelo menos 3 gravuras
   diferentes (a inicial e mais duas). Uma gravura só de recompensa no fim não é sequência. */
function temSequenciaNarrada(i) {
    const cena = cenaDe(i);
    const passos = passosDaAtividade(i);
    if (cena.narracaoEtapas === false || !passos || !passos.length) return false;
    if (Array.isArray(cena.narracaoEtapas)) return true;
    // Completar a letra / montar por sílabas / separar palavras: a graça é a criança montar; a narração só conduz se a página pedir (lista)
    if (cartoesDe(i).tipo === 'completar' || cartoesDe(i).tipo === 'silabas' || cartoesDe(i).tipo === 'separar') return false;
    const srcs = new Set();
    for (let n = 0; n <= passos.length; n++) srcs.add(realSceneFor(i, estadoSimulado(i, n)).src);
    return srcs.size >= 3;
}

const semAcento = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const LETRA_OU_DIGITO = /[\p{L}\p{N}]/u;

/* Procura `palavra` no texto falado das frases de índice `de` a `ate`, a partir de `desde` ({ k, c }: frase
   e letra). Primeiro a palavra inteira; depois, como começo de palavra (PEGADA → pegadas).
   Devolve { k, f, c } (f: fração da frase onde a palavra começa, para acompanhar o tempo da fala) ou null. */
function acharPalavra(frases, palavra, de, ate, desde) {
    const alvo = semAcento(palavra).trim();
    if (!alvo) return null;
    for (const inteira of [true, false]) {
        for (let k = Math.max(de, desde ? desde.k : de); k <= ate; k++) {
            const texto = semAcento(speechTextOf(frases[k]));
            let c = desde && k === desde.k ? desde.c : 0;
            while ((c = texto.indexOf(alvo, c)) >= 0) {
                const antes = c > 0 && LETRA_OU_DIGITO.test(texto[c - 1]);
                const depois = inteira && LETRA_OU_DIGITO.test(texto[c + alvo.length] || '');
                if (!antes && !depois) return { k, f: c / Math.max(1, texto.length), c, achou: true };
                c++;
            }
        }
    }
    return null;
}

/* Parágrafos da página como listas de ids de frase (no idioma atual ou, com `original`, em português) */
function paragrafosDaPagina(i, original) {
    const texto = original ? LIVRO.paginas[i].texto : paginaNoIdioma(i).texto;
    return Texto.frasesDaPagina(texto || '', i).map(par => par.map(f => f.id));
}

/* Índices (na lista `frases` da leitura) da primeira e da última frase do parágrafo `p` (1 = o primeiro) */
function faixaDoParagrafo(i, frases, p) {
    const ids = paragrafosDaPagina(i)[p - 1] || [];
    const indices = ids.map(id => frases.findIndex(el => el.dataset.frase === id)).filter(k => k >= 0);
    return indices.length ? [indices[0], indices[indices.length - 1]] : [-1, -1];
}

/* Frase pelo id ('p6-s5' ou só 's5'). Se a tradução dividiu as frases de outro jeito e o id não existe,
   vale o começo do mesmo parágrafo do original */
function indiceDaFraseRef(i, frases, ref) {
    const m = String(ref).match(/^(?:p\d+-)?s(\d+)$/);
    if (!m) return -1;
    const id = `p${i}-s${m[1]}`;
    const k = frases.findIndex(el => el.dataset.frase === id);
    if (k >= 0) return k;
    const par = paragrafosDaPagina(i, true).findIndex(ids => ids.includes(id));
    return par >= 0 ? faixaDoParagrafo(i, frases, par + 1)[0] : -1;
}

/* Onde cada etapa n (1 = a primeira gravura depois da inicial) começa na leitura: lista de { k, f } (ou null,
   etapa que a narração não mostra). Cada item de `cena.narracaoEtapas` pode ser:
   - 'p6-s5' (ou 's5'): a etapa começa nessa frase;
   - 4: começa no 4º parágrafo do texto;
   - { frase: 'p3-s4', palavra: 'CENOURA' }: começa quando a fala chega à palavra, dentro da frase
     (a palavra passa por t(), então vale nas traduções; sem ela, a frase inteira);
   - { paragrafo: 2, palavra: 'FIO' }: a palavra, procurada dentro do parágrafo;
   - null: a narração não mostra essa etapa.
   Sem o campo, cada etapa começa na palavra do cartão daquele passo, procurada depois da etapa anterior
   (sem achar: na frase seguinte). */
const naFrase = (k) => (k >= 0 ? { k, f: 0, c: 0 } : null);

/* Um ponto da leitura escrito na página ('p6-s5', 4, { frase, palavra }, { paragrafo, palavra }, null) → { k, f, c }
   ou null. `desde`: onde procurar uma palavra solta ({ palavra } sem frase nem parágrafo). */
function ancoraDaReferencia(i, frases, e, desde) {
    const ultima = frases.length - 1;
    if (typeof e === 'number') return naFrase(faixaDoParagrafo(i, frases, e)[0]);
    if (typeof e === 'string') return naFrase(indiceDaFraseRef(i, frases, e));
    if (e && typeof e === 'object') {
        const [de, ate] = e.frase ? [indiceDaFraseRef(i, frases, e.frase), indiceDaFraseRef(i, frases, e.frase)]
            : e.paragrafo ? faixaDoParagrafo(i, frases, e.paragrafo)
            : [desde ? desde.k : Math.min(1, ultima), ultima];
        if (de >= 0) return (e.palavra && acharPalavra(frases, t(e.palavra), de, ate, null)) || naFrase(de);
    }
    return null;
}

function ancorasDaNarracao(i, frases) {
    const cena = cenaDe(i);
    const c = cartoesDe(i);
    const passos = passosDaAtividade(i) || [];
    const ultima = frases.length - 1;
    if (ultima < 0) return [];
    const explicitas = Array.isArray(cena.narracaoEtapas) ? cena.narracaoEtapas : null;
    const ancoras = [];
    let desde = { k: Math.min(1, ultima), c: 0 };   // depois do título (frase 0)
    for (let n = 1; n <= passos.length; n++) {
        let a = null;
        if (!explicitas) {
            const item = c.itens.find(it => it.id === passos[n - 1]);
            a = (item && acharPalavra(frases, t(item.palavra), desde.k, ultima, desde))
                || naFrase(Math.min(n === 1 ? desde.k : desde.k + 1, ultima));
        } else {
            a = ancoraDaReferencia(i, frases, explicitas[n - 1], desde);
        }
        ancoras.push(a);
        if (a) desde = { k: a.k, c: a.achou ? a.c + 1 : 0 };
    }
    return ancoras;
}

/* ---- Tempo exato das palavras na gravação (minutagem.json, docs/TODO-NARRACAO.md §12) ----
   As palavras de cada frase são contadas como o tools/minutagem.py conta (mesmo padrão de palavra, comparadas sem
   acento e sem pontuação), então a palavra achada por `acharPalavra` (letra `c` do texto falado) é a mesma da lista. */
const PALAVRA_FALADA = /[\p{L}\p{N}_]+(?:[-'][\p{L}\p{N}_]+)*/gu;
const normalizarPalavra = (w) => semAcento(w).replace(/[^a-z0-9]+/g, '');

/* Segundos (dentro do MP3 da página) em que a voz chega à palavra que começa na letra `c` do texto falado da frase */
function tempoDaPalavraGravada(fala, id, texto, c) {
    const fm = fala.minutagem && fala.minutagem.get(id);
    if (!fm || !Array.isArray(fm.palavras) || !fm.palavras.length) return null;
    const tokens = [];
    for (const m of texto.matchAll(PALAVRA_FALADA)) {
        const n = normalizarPalavra(m[0]);
        if (n) tokens.push({ c: m.index, fim: m.index + m[0].length, n });
    }
    const j = tokens.findIndex(tk => c >= tk.c && c < tk.fim);
    if (j < 0) return null;
    const pal = fm.palavras;
    if (pal.length === tokens.length && normalizarPalavra(pal[j][0]) === tokens[j].n) return pal[j][1];
    // contagens diferentes (texto mexido depois da gravação): a mesma palavra, pela ordem em que aparece na frase
    const ordem = tokens.slice(0, j).filter(tk => tk.n === tokens[j].n).length;
    const iguais = pal.filter(p => normalizarPalavra(p[0]) === tokens[j].n);
    return iguais[ordem] ? iguais[ordem][1] : null;
}

/* Tempo do ponto `a` ({ k, f, c, achou }) dentro do MP3 da página gravada inteira: a palavra exata pela minutagem;
   sem ela, a posição proporcional dentro da frase (ini + f × duração), como antes. null fora da página inteira. */
function tempoDaAncora(a, fala = falaEmCurso, frases = narracaoCena && narracaoCena.frases) {
    if (!a || !fala || fala.modo !== 'pagina' || !frases) return null;
    const comMinutagem = !!fala.minutagem;
    if (a._fala === fala && a._min === comMinutagem) return a._t;
    const el = frases[a.k];
    const id = el && el.dataset.frase;
    const marca = id && fala.marcas.find(m => m.id === id);
    let t = null;
    if (a.achou && comMinutagem) t = tempoDaPalavraGravada(fala, id, speechTextOf(el), a.c);
    if (t === null && marca) t = marca.ini + a.f * (marca.fim - marca.ini);
    a._fala = fala; a._min = comMinutagem; a._t = t;
    return t;
}

/* A leitura ({ k: frase, f: fração da frase já falada, t?: segundos no MP3 da página }) já chegou ao ponto `a`?
   Na página gravada inteira, pelo tempo (exato com a minutagem); senão, pela frase e pela fração dela. */
const chegouEm = (a, pos) => {
    if (!a) return false;
    if (pos.t != null) {
        const ta = tempoDaAncora(a);
        if (ta !== null) return pos.t >= ta;
    }
    return pos.k > a.k || (pos.k === a.k && pos.f >= a.f);
};

/* Quantos segundos faltam (no relógio de verdade) para a narração chegar ao ponto `ref` (as formas de `em`),
   ou null sem narração em curso nesta página. Página gravada inteira: pelo tempo da palavra (exato com a
   minutagem) e a velocidade do áudio. Frase a frase e voz do aparelho: uma estimativa pelas letras que faltam.
   Negativo: o ponto já passou. É o que as ações recebem como `ctx.tempoAte` para medir a própria animação. */
function tempoAteNaNarracao(i, ref) {
    const nc = narracaoCena, fala = falaEmCurso;
    if (!nc || nc.pagina !== i || !fala) return null;
    const a = ancoraDaReferencia(i, nc.frases, ref, null);
    if (!a) return null;
    if (fala.modo === 'pagina') {
        const ta = tempoDaAncora(a, fala, nc.frases);
        return ta === null ? null : (ta - narrador.currentTime) / (narrador.playbackRate || 1);
    }
    const pos = posicaoDaNarracao();
    if (!pos) return null;
    const cps = fala.modo === 'aparelho' ? letrasPorSegundoDoAparelho() : LETRAS_POR_SEGUNDO * VELOCIDADES[velocidade].gravada;
    const pausa = fala.modo === 'aparelho' ? 0.25 : 0.15;
    const dur = (k) => {
        if (k === pos.k && fala.modo === 'gravacao' && isFinite(narrador.duration) && narrador.duration > 0) return narrador.duration / (narrador.playbackRate || 1);
        return Math.max(1, nc.frases[k] ? speechTextOf(nc.frases[k]).length : 1) / cps;
    };
    if (a.k < pos.k) return -1;
    if (a.k === pos.k) return (a.f - pos.f) * dur(pos.k);
    let s = (1 - pos.f) * dur(pos.k);
    for (let k = pos.k + 1; k < a.k; k++) s += pausa + dur(k);
    return s + pausa + a.f * dur(a.k);
}

/* Etapa da sequência num ponto da leitura */
function etapaNaPosicao(ancoras, pos) {
    let etapa = 0;
    ancoras.forEach((a, n) => {
        if (chegouEm(a, pos)) etapa = n + 1;
    });
    return etapa;
}

/* Ações que a narração dispara (`cena.narracaoAcoes`): [{ em: <ponto da leitura>, acao: 'nome', item?: 'id do cartão' }].
   `em` aceita as mesmas formas das etapas ('p5-s10', 3, { frase: 'p5-s10', palavra: 'ZUP' }, { paragrafo: 3, palavra: 'ZUP' }).
   Devolve [{ a, acao, item, feito }] só com as que existem em LIVRO.acoes e cujo ponto foi achado. */
function disparosDaNarracao(i, frases) {
    const lista = cenaDe(i).narracaoAcoes;
    if (!Array.isArray(lista) || !frases.length) return [];
    return lista.map((d, n) => ({ n, a: ancoraDaReferencia(i, frases, d.em, null), acao: d.acao, item: d.item || null, feito: false }))
        .filter(d => d.a && LIVRO.acoes && typeof LIVRO.acoes[d.acao] === 'function');
}

/* Chama a ação n de `cena.narracaoAcoes` da página (no contexto, `ponto` é a própria entrada da lista, para a ação
   ler campos dela, como `marca`). `extra` vai para o contexto: { narracao: true, tempoAte }
   (disparada pela narração), { palavra: true } (palavra de ação tocada no texto), { instantaneo: true } (levar a
   cena ao estado depois da ação, sem animar: a criança tocou numa ação mais adiante na história). */
function chamarAcaoDaPagina(i, n, extra) {
    const d = (cenaDe(i).narracaoAcoes || [])[n];
    if (!d || !LIVRO.acoes || typeof LIVRO.acoes[d.acao] !== 'function') return;
    const card = d.item ? document.querySelector(`#page-${i} .draggable-card[data-id="${d.item}"]`) : null;
    try {
        LIVRO.acoes[d.acao](apiDaPagina(i), { card, item: d.item ? itemDe(i, d.item) : null, ponto: d, ...extra });
    } catch (e) {
        console.error('narracaoAcoes:', e);
    }
    if (passosDeAcao(i).includes(n)) marcarPassoVisto(i, n);
}

/* A narração chegou ao ponto: chama a ação como se fosse o cartão, com `narracao: true` no contexto e
   `tempoAte(ref)` (segundos até outro ponto da fala, para a animação acertar o passo com a voz).
   O progresso da criança não muda (o cartão continua livre para ela repetir depois da história). */
function dispararAcaoDaNarracao(i, d) {
    chamarAcaoDaPagina(i, d.n, { narracao: true, tempoAte: (ref) => tempoAteNaNarracao(i, ref) });
    piscarPalavraDeAcao(i, d.n);
}

/* Onde a narração está agora: página gravada inteira (marcas de tempo), frase gravada ou voz do aparelho */
function posicaoDaNarracao() {
    const fala = falaEmCurso;
    if (!fala) return null;
    if (fala.modo === 'pagina') {
        const tempo = narrador.currentTime;
        if (tempo < fala.desde - 0.05) return null;   // o salto para a frase ainda não aconteceu: espera (senão a ação do começo da frase dispararia antes da voz)
        let marca = fala.marcas.find(m => tempo >= m.ini && tempo < m.fim);
        let f = 1;
        if (marca) f = (tempo - marca.ini) / Math.max(0.01, marca.fim - marca.ini);
        else marca = fala.marcas.filter(m => m.ini <= tempo).pop();   // na pausa entre duas frases
        const k = marca ? fala.indice.get(marca.id) : undefined;
        return k === undefined ? null : { k, f, t: tempo };
    }
    if (fala.modo === 'gravacao') {
        const d = narrador.duration;
        return { k: fala.k, f: d && isFinite(d) ? Math.min(1, narrador.currentTime / d) : 0 };
    }
    if (fala.limite !== null) return { k: fala.k, f: fala.limite / Math.max(1, fala.total) };
    const estimadaMs = (fala.total / letrasPorSegundoDoAparelho()) * 1000;
    return { k: fala.k, f: Math.min(0.98, (performance.now() - fala.t0) / Math.max(1, estimadaMs)) };
}

/* Um quadro por vez: quando a leitura passa de uma etapa, a cena troca (pelo estado → renderScene) */
function acompanharNarracaoDaCena() {
    const nc = narracaoCena;
    if (!nc) return;
    const pos = posicaoDaNarracao();
    if (pos) {
        if (nc.sequencia) {
            const etapa = etapaNaPosicao(nc.ancoras, pos);
            if (etapa !== nc.etapa) {
                nc.etapa = etapa;
                renderScene(nc.pagina);
            }
        }
        for (const d of nc.disparos) {
            if (!d.feito && chegouEm(d.a, pos)) {
                d.feito = true;
                dispararAcaoDaNarracao(nc.pagina, d);
            }
        }
    }
    if (narracaoCena === nc) nc.quadro = requestAnimationFrame(acompanharNarracaoDaCena);
}

/* Começo da leitura da página `i` a partir da frase `inicio` (lerPagina) */
function iniciarNarracaoDaCena(i, frases, inicio) {
    encerrarNarracaoDaCena();
    const ancoras = temSequenciaNarrada(i) ? ancorasDaNarracao(i, frases) : [];
    const sequencia = ancoras.some(Boolean);
    const disparos = disparosDaNarracao(i, frases);
    if (!sequencia && !disparos.length) return;
    // Ação cujo ponto ficou para trás (a leitura começou num parágrafo depois dele): não dispara
    disparos.forEach(d => { d.feito = d.a.k < inicio; });
    // A história recomeça do ponto da leitura: os passos que ficaram para trás são aplicados sem animar e,
    // se a cena já passou do primeiro que vai tocar (a criança tocou palavras de ação adiante), ela volta antes
    const passos = passosDeAcao(i);
    if (passos.length) {
        const proximo = disparos.find(d => !d.feito && passos.includes(d.n));
        prepararCenaParaPasso(i, proximo ? passos.indexOf(proximo.n) : passos.length);
    }
    const page = document.getElementById(`page-${i}`);
    const area = document.getElementById(`cartoes-${i}`);
    if (area) area.dataset.avisoNarracao = ui('ouvindoHistoria');
    if (page) page.classList.add('page-narrando');   // cartões esperando a história (livro.css)
    narracaoCena = { pagina: i, frases, ancoras, sequencia, etapa: sequencia ? etapaNaPosicao(ancoras, { k: inicio, f: 0 }) : 0, disparos, quadro: 0 };
    sincronizarPalavrasDeAcao(i);
    if (sequencia) renderScene(i);
    narracaoCena.quadro = requestAnimationFrame(acompanharNarracaoDaCena);
}

/* Fim da leitura (natural, pausa, parada, troca de página ou de idioma): a cena volta ao estado da
   atividade (antes de a criança começar, a primeira gravura) e só então os cartões se soltam.
   Atividade já feita: a narração passou pelas gravuras e a página volta a ficar como a criança deixou. */
function encerrarNarracaoDaCena() {
    const nc = narracaoCena;
    if (!nc) return;
    narracaoCena = null;
    cancelAnimationFrame(nc.quadro);
    const i = nc.pagina;
    renderScene(i).then(() => {
        if (narracaoCena && narracaoCena.pagina === i) return;   // uma leitura nova já recomeçou nesta página
        const page = document.getElementById(`page-${i}`);
        if (page) page.classList.remove('page-narrando');
        sincronizarPalavrasDeAcao(i);
    });
}

/* =====================================================================
   PALAVRAS DE AÇÃO NO TEXTO (leitura tradicional, sem ouvir; AGENTS.md §2.2.1)
   As palavras do texto que disparam as cenas (o "ZUP!", o "BUM!", o "PUF!", o "cadê Robin?") viram botões no
   próprio texto: `cena.narracaoAcoes[n].tocavel` (true: a palavra da âncora `em`; 'BUM' ou { paragrafo, palavra }:
   outra palavra, procurada no parágrafo da âncora). O texto não muda: o motor acha a ocorrência no parágrafo
   (passando por t(), então vale nas traduções quando a palavra existe) e a embrulha num <span role="button">.
   Tocar nela chama a mesma ação que a narração chamaria ali. As ações tocáveis de uma página são os PASSOS da
   história, em ordem: tocar num passo adiante leva a cena ao estado dos anteriores sem animar (`ctx.instantaneo`)
   e anima só o tocado; tocar num passo de antes, depois de ver os seguintes, recomeça a cena (`cena.aoReiniciar`).
   Durante a narração elas ficam à vista mas sem toque (como os cartões) e piscam quando a voz chega nelas.
   Palavras-chave de alfabetização ({{...}}) nunca viram palavra de ação (cada uma tem o seu toque).
   ===================================================================== */
const passosVistosPorPagina = {};
function passosVistos(i) {
    return passosVistosPorPagina[i] || (passosVistosPorPagina[i] = new Set());
}
function marcarPassoVisto(i, n) { passosVistos(i).add(n); }

/* Índices (em narracaoAcoes) das ações tocáveis: os passos da história, na ordem da lista */
function passosDeAcao(i) {
    const lista = cenaDe(i).narracaoAcoes;
    return Array.isArray(lista) ? lista.map((d, n) => (d && d.tocavel ? n : -1)).filter(n => n >= 0) : [];
}

/* Leva a cena ao ponto da história logo antes do passo `pos` (posição na lista de passos): se algum passo
   depois dele já foi visto, a cena recomeça (aoReiniciar); os passos de antes que faltam entram sem animar */
function prepararCenaParaPasso(i, pos) {
    const passos = passosDeAcao(i), vistos = passosVistos(i);
    if (passos.slice(pos + 1).some(n => vistos.has(n))) {
        const cena = cenaDe(i);
        if (typeof cena.aoReiniciar === 'function') {
            try { cena.aoReiniciar(apiDaPagina(i)); } catch (e) { console.error('aoReiniciar:', e); }
        }
        vistos.clear();
    }
    passos.slice(0, pos).forEach(n => {
        if (!vistos.has(n)) chamarAcaoDaPagina(i, n, { instantaneo: true });
    });
}

/* Onde procurar a palavra tocável da ação `d`: { paragrafo?, frase?, palavra } ou null */
function refDaPalavraTocavel(d) {
    const tc = d && d.tocavel;
    if (!tc) return null;
    const em = d.em;
    const base = typeof em === 'number' ? { paragrafo: em } : typeof em === 'string' ? { frase: em }
        : em && typeof em === 'object' ? { paragrafo: em.paragrafo, frase: em.frase } : {};
    if (tc === true) return em && typeof em === 'object' && em.palavra ? { ...base, palavra: em.palavra } : null;
    if (typeof tc === 'string') return { ...base, palavra: tc };
    if (typeof tc === 'object' && tc.palavra) {
        return tc.paragrafo || tc.frase ? { paragrafo: tc.paragrafo, frase: tc.frase, palavra: tc.palavra } : { ...base, palavra: tc.palavra };
    }
    return null;
}

/* Embrulha a 1ª ocorrência de `palavra` (palavra inteira ou expressão, sem diferença de acento e de caixa)
   dentro das frases `els`, fora das palavras-chave. Devolve o <span> criado ou null. */
function embrulharPalavra(els, palavra, criar) {
    const alvo = semAcento(palavra).trim();
    if (!alvo) return null;
    for (const el of els) {
        const andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
            acceptNode: (no) => (no.parentElement.closest('.literacy-word, .palavra-acao, .btn-par-falar') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
        });
        for (let no = andar.nextNode(); no; no = andar.nextNode()) {
            const txt = no.nodeValue;
            let norm = '';
            const mapa = [];
            for (let k = 0; k < txt.length; k++) {
                const n = semAcento(txt[k]);
                for (let q = 0; q < n.length; q++) { norm += n[q]; mapa.push(k); }
            }
            let c = 0;
            while ((c = norm.indexOf(alvo, c)) >= 0) {
                const fim = c + alvo.length;
                if (!(c > 0 && LETRA_OU_DIGITO.test(norm[c - 1])) && !LETRA_OU_DIGITO.test(norm[fim] || '')) {
                    const ini = mapa[c];
                    let ate = mapa[fim - 1] + 1;
                    while (ate < txt.length && '!?…'.includes(txt[ate])) ate++;   // "ZUP!" e "cadê Robin?" inteiros, com o ▶ depois
                    const meio = no.splitText(ini);
                    meio.splitText(ate - ini);
                    const span = criar(meio.nodeValue);
                    meio.parentNode.replaceChild(span, meio);
                    span.appendChild(meio);
                    return span;
                }
                c++;
            }
        }
    }
    return null;
}

/* Marca no texto da página as palavras de ação (na montagem e depois de cada troca de idioma) */
function marcarPalavrasDeAcao(i) {
    const lista = cenaDe(i) && cenaDe(i).narracaoAcoes;
    const textEl = document.getElementById(`page-text-${i}`);
    if (!Array.isArray(lista) || !textEl) return;
    lista.forEach((d, n) => {
        const ref = refDaPalavraTocavel(d);
        if (!ref) return;
        let ids = null;
        if (ref.frase) {
            const m = String(ref.frase).match(/^(?:p\d+-)?s(\d+)$/);
            ids = m ? [`p${i}-s${m[1]}`] : null;
        } else if (ref.paragrafo) {
            ids = paragrafosDaPagina(i)[ref.paragrafo - 1] || null;
        }
        const els = ids ? ids.map(id => textEl.querySelector(`.sentence[data-frase="${id}"]`)).filter(Boolean)
            : Array.from(textEl.querySelectorAll('.sentence'));
        embrulharPalavra(els, t(ref.palavra), (visivel) => {
            const span = document.createElement('span');
            span.className = 'palavra-acao';
            span.setAttribute('role', 'button');
            span.tabIndex = 0;
            span.dataset.acaoN = String(n);
            const rotulo = ui('verCena', visivel.trim());
            span.setAttribute('aria-label', rotulo);
            span.title = rotulo;
            return span;
        });
    });
    sincronizarPalavrasDeAcao(i);
}

/* Durante a narração da página, as palavras de ação ficam à vista, mas sem toque */
function sincronizarPalavrasDeAcao(i) {
    const narrando = !!(narracaoCena && narracaoCena.pagina === i);
    document.querySelectorAll(`#page-text-${i} .palavra-acao`).forEach(el => {
        if (narrando) el.setAttribute('aria-disabled', 'true');
        else el.removeAttribute('aria-disabled');
        el.tabIndex = narrando ? -1 : 0;
    });
}

/* A voz chegou na palavra de ação: ela acende um instante (a criança vê de onde veio a cena) */
function piscarPalavraDeAcao(i, n) {
    const el = document.querySelector(`#page-text-${i} .palavra-acao[data-acao-n="${n}"]`);
    if (!el) return;
    el.classList.remove('acao-agora');
    void el.offsetWidth;
    el.classList.add('acao-agora');
    clearTimeout(el._piscar);
    el._piscar = setTimeout(() => el.classList.remove('acao-agora'), 1400);
}

/* Toque (ou Enter/Espaço) numa palavra de ação */
function tocarPalavraDeAcao(el) {
    const i = pageIndexOf(el);
    const n = Number(el.dataset.acaoN);
    if ((narracaoCena && narracaoCena.pagina === i) || (isReadingPage && i === currentPage) || sceneBusy[i]) return;
    const pos = passosDeAcao(i).indexOf(n);
    if (pos < 0) return;
    prepararCenaParaPasso(i, pos);
    chamarAcaoDaPagina(i, n, { palavra: true });
    piscarPalavraDeAcao(i, n);
}

/* =====================================================================
   2. TROCA DE ILUSTRAÇÃO COM FEEDBACK INSTANTÂNEO DE CARREGAMENTO
   ===================================================================== */
const sceneBusy = {};
const SCENE_MIN_BUSY_MS = 280;   // curto o bastante para não cansar, longo o bastante para ser percebido
const SCENE_MAX_WAIT_MS = 8000;  // rede lenta: troca mesmo assim em vez de travar a página

function decodeImage(src) {
    const image = new Image();
    image.src = src;
    const ready = image.decode
        ? image.decode().catch(() => {})
        : new Promise(resolve => { image.onload = image.onerror = resolve; });
    return Promise.race([ready, new Promise(resolve => setTimeout(resolve, SCENE_MAX_WAIT_MS))]);
}

function warmImages(srcs) {
    srcs.forEach(src => { new Image().src = src; });
}

/* O pedido mais novo vence: com trocas seguidas (a narração passando pelas gravuras, ou parando no meio
   de uma troca), uma imagem que demorou a decodificar nunca cobre a que foi pedida depois */
const pedidoDeCena = {};

function setSceneImage(pageIdx, src) {
    const sceneImg = document.getElementById(`scene-bg-${pageIdx}`);
    if (!sceneImg) return Promise.resolve();

    const stage = sceneImg.parentElement;
    const page = document.getElementById(`page-${pageIdx}`);
    const pedido = pedidoDeCena[pageIdx] = {};
    const liberar = () => {
        stage.classList.remove('scene-loading');
        stage.removeAttribute('aria-busy');
        page.classList.remove('page-busy');
        sceneBusy[pageIdx] = false;
    };
    if (sceneImg.getAttribute('src') === src) {
        if (sceneBusy[pageIdx]) liberar();   // a troca que estava a caminho ficou sem efeito
        return Promise.resolve();
    }

    sceneBusy[pageIdx] = true;
    stage.classList.add('scene-loading');
    stage.setAttribute('aria-busy', 'true');
    page.classList.add('page-busy');

    // Durante a narração as gravuras já estão pré-carregadas e trocam sem spinner: sem a espera mínima, a troca
    // cai na palavra da história (gravuras conduzidas, AGENTS §2.2.1)
    const narrando = narracaoCena && narracaoCena.pagina === pageIdx;
    const minDelay = new Promise(resolve => setTimeout(resolve, narrando ? 0 : SCENE_MIN_BUSY_MS));
    return Promise.all([decodeImage(src), minDelay]).then(() => {
        if (pedidoDeCena[pageIdx] !== pedido) return;   // chegou um pedido mais novo: ele é que desenha
        stage.classList.remove('scene-missing');
        sceneImg.src = src;
        sceneImg.classList.remove('scene-enter', 'character-joy', 'horse-happy');
        void sceneImg.offsetWidth;
        sceneImg.classList.add('scene-enter');
        liberar();
    });
}

/* Arte ainda não entregue: a cena mostra um aviso e as camadas mostram o emoji provisório,
   para o livro continuar navegável e testável enquanto o Nano-Banana trabalha */
function initArtFallbacks() {
    document.querySelectorAll('.scene-img').forEach(sceneImg => {
        const marcar = () => sceneImg.parentElement.classList.add('scene-missing');
        sceneImg.addEventListener('error', marcar);
        sceneImg.addEventListener('load', () => sceneImg.parentElement.classList.remove('scene-missing'));
        if (sceneImg.complete && sceneImg.naturalWidth === 0) marcar();
    });
    document.querySelectorAll('.camada img').forEach(layerImg => {
        const camada = layerImg.closest('.camada');
        const marcar = () => camada.classList.add('sem-arte');
        layerImg.addEventListener('error', marcar);
        if (layerImg.complete && layerImg.naturalWidth === 0) marcar();
    });
}

/* =====================================================================
   CAMADAS: visibilidade derivada do estado da página
   ===================================================================== */
function camadaVisivel(i, camada) {
    const st = estadoDaCena(i);
    const imag = lensImaginationState[i];
    const lente = camada.lente || 'real';
    if (lente === 'real' && imag) return false;
    if (lente === 'imag' && !imag) return false;
    if (camada.item && !st.usados.has(camada.item)) return false;
    if (camada.ate && st.usados.has(camada.ate)) return false;
    if (camada.quando && !camada.quando(st)) return false;
    return true;
}

function camadaEl(i, id) {
    return document.querySelector(`#page-${i} .camada[data-camada="${id}"]`);
}

function renderCamadas(i) {
    (cenaDe(i).camadas || []).forEach(camada => {
        const el = camadaEl(i, camada.id);
        if (!el) return;
        const visivel = camadaVisivel(i, camada);
        const estava = el.classList.contains('camada-visivel');
        el.classList.toggle('camada-visivel', visivel);
        if (!visivel) {
            el.classList.remove('camada-entrou');
        } else if (!estava && !camada.anim) {
            el.classList.remove('camada-entrou');
            void el.offsetWidth;
            el.classList.add('camada-entrou');
        }
    });
}

/* Animação de uma vez numa camada (cambalhota, pulo, estouro, atravessar) */
function dispararEfeito(i, id, efeito) {
    const el = camadaEl(i, id);
    if (!el) return;
    el.classList.remove(`efeito-${efeito}`);
    void el.offsetWidth;
    el.classList.add(`efeito-${efeito}`);
}

/* Selo da cena e rótulo do botão da lente, no idioma atual */
function atualizarRotulosDaLente(pageIdx, badgeText) {
    const isImag = lensImaginationState[pageIdx];
    const badge = document.getElementById(`lens-badge-${pageIdx}`);
    const legenda = t(badgeText || '');
    badge.textContent = legendaCurta(legenda);
    badge.title = legenda;
    const btn = document.getElementById(`lens-btn-${pageIdx}`);
    if (!btn) return;
    btn.title = !isImag && lenteTrancada(pageIdx) ? ui('lenteTrancada') : ui(isImag ? 'lenteReal' : 'lenteImag');
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-checked', String(isImag));
}

function updateLensUI(pageIdx, badgeText) {
    const isImag = lensImaginationState[pageIdx];
    const btn = document.getElementById(`lens-btn-${pageIdx}`);
    atualizarRotulosDaLente(pageIdx, badgeText);
    if (btn) btn.className = isImag ? LENS_BTN_IMAG : LENS_BTN_REAL;
    atualizarTrava(pageIdx);

    document.querySelectorAll(`#page-${pageIdx} .hotspot-real`).forEach(h => h.classList.toggle('hidden', isImag));
    document.querySelectorAll(`#page-${pageIdx} .hotspot-imag`).forEach(h => h.classList.toggle('hidden', !isImag));

    const cena = cenaDe(pageIdx);
    if (cena.aoTrocarLente) cena.aoTrocarLente(apiDaPagina(pageIdx));
}

/* Redesenha a cena da página a partir do estado (lente + progresso) */
function renderScene(pageIdx) {
    const scene = sceneFor(pageIdx);
    updateLensUI(pageIdx, scene.badge);
    renderCamadas(pageIdx);
    return setSceneImage(pageIdx, scene.src);
}

function inviteImagination(pageIdx) {
    // O leitor contempla a cena pelo tempo que quiser; o botão apenas convida à imaginação
    const btn = document.getElementById(`lens-btn-${pageIdx}`);
    if (btn) {
        btn.classList.remove('convite-lente');
        void btn.offsetWidth;
        btn.classList.add('convite-lente');
        setTimeout(() => btn.classList.remove('convite-lente'), 1600);
    }
}

/* =====================================================================
   3. LENTE DA REALIDADE ↔ LENTE DA IMAGINAÇÃO
   ===================================================================== */
/* Páginas sem Imaginação (ex.: uma história contada, que já é toda imaginação) não têm a chave */
function temImaginacao(i) {
    return !!cenaDe(i).imag;
}

/* A atividade da página está concluída? (cada tipo de cartão tem o seu "acertou") */
function atividadeConcluida(i) {
    const c = cartoesDe(i);
    if (!c || !c.itens || !c.itens.length) return true;
    const st = pageState[i];
    if (st.concluida) return true;
    switch (c.tipo) {
        case 'progressivo':
        case 'ordem': return st.usados.size >= c.ordem.length;
        case 'contagem': return st.usados.size >= c.sequencia.length;
        case 'pedido': return st.usados.size >= c.pedidos.length;
        case 'completar': return st.usados.size >= Texto.ordemDoCompletar(c).length;
        case 'escolha': return st.usados.size >= Texto.ordemDaEscolha(c).length;
        case 'silabas': return st.usados.size >= Texto.ordemDasSilabas(c).length;
        case 'separar': return st.usados.size >= Texto.ordemDoSeparar(c).length;
        default: return todosUsados(i);
    }
}

/* A Imaginação é a recompensa: nas páginas com atividade, a chave só abre depois que a criança acerta
   (regra do humano, 2026-10-25). Voltar para a Realidade nunca é bloqueado. */
function lenteTrancada(i) {
    return temImaginacao(i) && !atividadeConcluida(i);
}

/* Cadeado na chave da lente enquanto a atividade não termina */
function atualizarTrava(i) {
    const btn = document.getElementById(`lens-btn-${i}`);
    if (!btn) return;
    // Só o caminho de ida é trancado: da Imaginação (ex.: aberta por ?imag=1) sempre se volta
    const trancada = lenteTrancada(i) && !lensImaginationState[i];
    btn.classList.toggle('lente-trancada', trancada);
    btn.setAttribute('aria-disabled', String(trancada));
    atualizarRotulosDaLente(i, sceneFor(i).badge);
}

const avisoLente = {};
function avisarLenteTrancada(i) {
    playSound('hint');
    nudge(document.getElementById(`lens-btn-${i}`));
    nudge(document.querySelector(`#cartoes-${i} .draggable-card:not(.card-completed)`));
    const badge = document.getElementById(`lens-badge-${i}`);
    if (!badge) return;
    badge.textContent = ui('lenteTrancada');
    badge.classList.add('legenda-aviso');
    clearTimeout(avisoLente[i]);
    avisoLente[i] = setTimeout(() => {
        badge.classList.remove('legenda-aviso');
        atualizarRotulosDaLente(i, sceneFor(i).badge);
    }, 2600);
}

function toggleLens(pageIdx, event, forceState = null) {
    if (sceneBusy[pageIdx]) return;
    if (!temImaginacao(pageIdx) && forceState !== false) return;
    lensImaginationState[pageIdx] = forceState !== null ? forceState : !lensImaginationState[pageIdx];
    const isImag = lensImaginationState[pageIdx];

    playSound(isImag ? 'lensMagic' : 'wordPop');

    const frame = document.getElementById(`frame-${pageIdx}`);
    const ripple = document.createElement('div');
    ripple.className = 'lens-ripple';
    frame.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);

    const coords = getEventCoords(event);
    if (coords) {
        spawnSparkles(coords.x, coords.y, isImag ? '✨' : '👓');
    }

    renderScene(pageIdx);
}

/* API entregue às ações personalizadas de cada livro (LIVRO.acoes, cena.aoTrocarLente) */
function apiDaPagina(i) {
    return {
        pagina: i,
        estado: pageState[i],
        ocupada: () => !!sceneBusy[i],
        lenteImaginacao: () => lensImaginationState[i],
        definirLente: (imag) => {
            if (imag) pageState[i].concluida = true;
            toggleLens(i, null, imag);
        },
        renderizar: () => renderScene(i),
        efeito: (camadaId, efeito) => dispararEfeito(i, camadaId, efeito),
        convidarImaginacao: () => inviteImagination(i),
        elemento: (seletor) => document.querySelector(`#page-${i} ${seletor}`),
        som: playSound,
        // Fala pedida pelo controlador da página: passa pelo dicionário do idioma (sem tradução, fica o original)
        falar: (texto, opcoes) => falar(t(texto), opcoes),
        faiscas: spawnSparkles
    };
}


/* =====================================================================
   4. MOTOR UNIFICADO DE DRAG-AND-DROP PARA TABLET ANDROID
   ===================================================================== */
function initDraggableCards(raiz = document) {
    const cards = raiz.querySelectorAll('.draggable-card');
    cards.forEach(card => {
        let startX = 0, startY = 0;
        let isDragging = false;
        let ghostEl = null;
        const targetZoneId = card.dataset.dropTarget;

        card.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            startX = e.clientX;
            startY = e.clientY;
            isDragging = false;
            playSound('wordPop');

            const onPointerMove = (moveEv) => {
                const dx = moveEv.clientX - startX;
                const dy = moveEv.clientY - startY;

                if (!isDragging && Math.hypot(dx, dy) > 8) {
                    isDragging = true;
                    ghostEl = card.cloneNode(true);
                    ghostEl.style.position = 'fixed';
                    ghostEl.style.left = `${moveEv.clientX - card.offsetWidth / 2}px`;
                    ghostEl.style.top = `${moveEv.clientY - card.offsetHeight / 2}px`;
                    ghostEl.style.width = `${card.offsetWidth}px`;
                    ghostEl.style.zIndex = '9999';
                    ghostEl.style.pointerEvents = 'none';
                    ghostEl.style.transform = 'scale(1.1) rotate(-3deg)';
                    ghostEl.style.opacity = '0.92';
                    document.body.appendChild(ghostEl);
                }

                if (isDragging && ghostEl) {
                    ghostEl.style.left = `${moveEv.clientX - card.offsetWidth / 2}px`;
                    ghostEl.style.top = `${moveEv.clientY - card.offsetHeight / 2}px`;

                    const dropZone = document.getElementById(targetZoneId);
                    if (dropZone) {
                        const r = dropZone.getBoundingClientRect();
                        const inside = moveEv.clientX >= r.left && moveEv.clientX <= r.right &&
                                       moveEv.clientY >= r.top && moveEv.clientY <= r.bottom;
                        dropZone.classList.toggle('drop-hover', inside);
                    }
                }
            };

            const onPointerUp = (upEv) => {
                window.removeEventListener('pointermove', onPointerMove);
                window.removeEventListener('pointerup', onPointerUp);
                window.removeEventListener('pointercancel', onPointerUp);

                const dropZone = document.getElementById(targetZoneId);
                if (dropZone) dropZone.classList.remove('drop-hover');

                if (ghostEl) {
                    ghostEl.remove();
                    ghostEl = null;
                }

                if (isDragging && dropZone) {
                    const r = dropZone.getBoundingClientRect();
                    const droppedInside = upEv.clientX >= r.left && upEv.clientX <= r.right &&
                                          upEv.clientY >= r.top && upEv.clientY <= r.bottom;
                    if (droppedInside) {
                        triggerCardInteraction(card, { x: upEv.clientX, y: upEv.clientY });
                    }
                } else if (!isDragging) {
                    const r = dropZone ? dropZone.getBoundingClientRect() : card.getBoundingClientRect();
                    triggerCardInteraction(card, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
                }
            };

            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('pointercancel', onPointerUp);
        });
    });
}


function pageIndexOf(el) {
    const page = el.closest('.page-slide');
    return page ? parseInt(page.id.replace('page-', ''), 10) : currentPage;
}

function completeCard(card, coords) {
    card.classList.add('card-completed');
    if (coords) spawnSparkles(coords.x, coords.y, card.dataset.emoji || '✨');
}

function itemDe(i, id) {
    const c = cartoesDe(i);
    return c && c.itens.find(item => item.id === id);
}

function todosUsados(i) {
    const c = cartoesDe(i);
    return c && pageState[i].usados.size >= c.itens.length;
}

function triggerCardInteraction(card, coords) {
    const i = pageIndexOf(card);
    // Uma troca de ilustração já está em andamento: ignora o toque repetido
    if (sceneBusy[i]) return;
    // A narração está conduzindo as gravuras da página: a atividade espera a história terminar
    if (narracaoCena && narracaoCena.pagina === i) return;

    const c = cartoesDe(i);
    const id = card.dataset.id;
    const item = itemDe(i, id) || {};
    const st = pageState[i];

    switch (c.tipo) {
        case 'progressivo':
            handleProgressiveDrop(i, card, coords);
            break;
        case 'ordem':
            handleOrdemPalavra(i, card, coords);
            break;
        case 'contagem':
            handleContagem(i, card, coords);
            break;
        case 'pedido':
            handlePedido(i, card, coords);
            break;
        case 'completar':
            handleCompletar(i, card, coords);
            break;
        case 'escolha':
            handleEscolha(i, card, coords);
            break;
        case 'silabas':
            handleSilabas(i, card, coords);
            break;
        case 'variante': {
            // Itens independentes, em qualquer ordem: a cena mostra a variante do último item
            completeCard(card, coords);
            st.usados.add(id);
            st.ultimo = id;
            playSound(item.som || 'wordPop');
            lensImaginationState[i] = false;
            renderScene(i).then(() => {
                if (todosUsados(i)) {
                    playSound('fanfare');
                    inviteImagination(i);
                }
            });
            break;
        }
        case 'camadas': {
            // Cada item mostra/esconde camadas e pode disparar uma animação; qualquer ordem
            const primeiraVez = !st.usados.has(id);
            completeCard(card, coords);
            st.usados.add(id);
            st.ultimo = id;
            playSound(item.som || 'lensMagic');
            if (lensImaginationState[i]) lensImaginationState[i] = false;
            renderScene(i);
            if (item.animar) dispararEfeito(i, item.animar, item.efeito || 'pulo');
            if (primeiraVez && todosUsados(i)) {
                setTimeout(() => { playSound('fanfare'); inviteImagination(i); }, 500);
            }
            break;
        }
        case 'acao': {
            completeCard(card, coords);
            st.usados.add(id);
            const acao = LIVRO.acoes && LIVRO.acoes[item.acao];
            if (acao) acao(apiDaPagina(i), { card, coords, item });
            break;
        }
        default: {
            // 'livre': só celebra; use com parcimônia (AGENTS §3.3)
            completeCard(card, coords);
            st.usados.add(id);
            const sceneImg = document.getElementById(`scene-bg-${i}`);
            sceneImg.classList.remove('character-joy', 'scene-enter');
            void sceneImg.offsetWidth;
            sceneImg.classList.add('character-joy');
            if (todosUsados(i)) {
                playSound('fanfare');
                inviteImagination(i);
            }
        }
    }
    atualizarTrava(i);
}

/* =====================================================================
   5. LÓGICA DAS INTERAÇÕES VISUAIS
   ===================================================================== */
function tapHotspot(hotspotEl, event) {
    const i = pageIndexOf(hotspotEl);
    const def = (cenaDe(i).hotspots || [])[Number(hotspotEl.dataset.hotspot)];
    if (!def) return;
    const coords = getEventCoords(event);
    if (def.acao && LIVRO.acoes && LIVRO.acoes[def.acao]) {
        LIVRO.acoes[def.acao](apiDaPagina(i), { coords, hotspot: def });
        return;
    }
    playSound('wordPop');
    const imag = lensImaginationState[i];
    if (coords) spawnSparkles(coords.x, coords.y, (imag && def.emojiImag) || def.emoji || '✨');
}

function progressCard(pageIdx, itemId) {
    return document.querySelector(`#page-${pageIdx} .draggable-card[data-id="${itemId}"]`);
}


function nudge(el) {
    if (!el) return;
    el.classList.remove('card-nudge');
    void el.offsetWidth;
    el.classList.add('card-nudge');
}

/* Destaca o próximo item da sequência e esmaece os que ainda vão chegar */


/* Destaca o próximo item da sequência e esmaece os que ainda vão chegar */
function updateProgressHints(pageIdx) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const expected = c.ordem[st.usados.size];
    c.ordem.forEach(id => {
        const card = progressCard(pageIdx, id);
        if (!card) return;
        card.classList.toggle('card-next', id === expected);
        card.classList.toggle('card-waiting', !st.usados.has(id) && id !== expected);
    });
}

// Ilustrações cumulativas (vestir o cavaleiro, cuidar do Rocinante): os itens seguem a ordem do texto
function handleProgressiveDrop(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const itemId = card.dataset.id;

    if (st.usados.has(itemId)) {
        if (coords) spawnSparkles(coords.x, coords.y, card.dataset.emoji || '✨');
        return;
    }

    const expected = c.ordem[st.usados.size];
    if (itemId !== expected) {
        // Fora de ordem: dica gentil apontando o item certo, sem trocar a ilustração
        playSound('hint');
        nudge(card);
        nudge(progressCard(pageIdx, expected));
        return;
    }

    st.usados.add(itemId);
    completeCard(card, coords);
    updateProgressHints(pageIdx);

    const finished = st.usados.size === c.ordem.length;
    playSound(finished ? 'fanfare' : (c.som || 'wordPop'));

    // Vestir e cuidar acontecem no mundo real: volta para a Lente da Realidade se preciso
    lensImaginationState[pageIdx] = false;
    renderScene(pageIdx).then(() => {
        if (finished) inviteImagination(pageIdx);
    });
}

// Palavras na ordem certa (ex.: a carta que Sancho esqueceu): cada acerto é lido em voz alta
function handleOrdemPalavra(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const id = card.dataset.id;
    if (card.classList.contains('card-completed')) return;

    // Palavras repetidas (THE … THE) valem em qualquer um dos cartões iguais
    const expected = c.ordem[st.usados.size];
    const palavraDe = (itemId) => (c.itens.find(item => item.id === itemId) || {}).palavra;
    if (id !== expected && palavraDe(id) !== palavraDe(expected)) {
        playSound('hint');
        nudge(card);
        // Cartão com `dica`: a voz explica (ex.: a distratora CAI, "João quase escorregou, mas não caiu!")
        const dica = (itemDe(pageIdx, id) || {}).dica;
        if (dica) falar(t(dica));
        return;
    }

    st.usados.add(expected);
    completeCard(card, coords);
    falar(card.dataset.word.toLocaleLowerCase(IDIOMAS[idioma].lang), { letra: Texto.cartoesSaoLetras(c, t) });
    escreverNaFaixa(pageIdx);
    // Item com `acao`: o acerto também chama LIVRO.acoes[acao] (ex.: PUXA, MIRA, SOLTA → a flecha voa no SOLTA)
    const itemAcao = itemDe(pageIdx, expected);
    const acaoDoItem = itemAcao && itemAcao.acao && LIVRO.acoes && LIVRO.acoes[itemAcao.acao];
    if (acaoDoItem) acaoDoItem(apiDaPagina(pageIdx), { card, coords, item: itemAcao });

    if (st.usados.size === c.ordem.length) {
        st.completo = true;
        if (!acaoDoItem) setTimeout(() => playSound('fanfare'), 600);   // com ação, quem celebra é ela
        lensImaginationState[pageIdx] = false;
        renderScene(pageIdx).then(() => inviteImagination(pageIdx));
    } else {
        playSound('wordPop');
        // Página com `realCena`: a ilustração acompanha cada acerto (ex.: o leão da Parte 5)
        if (cenaDe(pageIdx).realCena) renderScene(pageIdx);
    }
}

/* Faixa das palavras em ordem: as já acertadas, no idioma atual */
function escreverNaFaixa(pageIdx) {
    const c = cartoesDe(pageIdx);
    const faixa = document.getElementById(`faixa-${pageIdx}`);
    if (!faixa) return;
    const usados = c.ordem.filter(id => pageState[pageIdx].usados.has(id));
    if (!usados.length) {
        faixa.innerHTML = `<span class="faixa-vazia">${escapeHtml(t(c.faixaVazia) || ui('faixaVazia'))}</span>`;
        return;
    }
    faixa.replaceChildren(...usados.map(id => {
        const escrita = document.createElement('span');
        escrita.className = 'palavra-escrita';
        escrita.textContent = t(itemDe(pageIdx, id).palavra);
        return escrita;
    }));
}

// Contagem (ex.: as cabras atravessando o rio): cada toque traz a próxima camada e fala o número
function handleContagem(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const n = st.usados.size;
    if (n >= c.sequencia.length) {
        if (coords) spawnSparkles(coords.x, coords.y, card.dataset.emoji || '✨');
        return;
    }
    const id = c.sequencia[n];
    st.usados.add(id);
    if (coords) spawnSparkles(coords.x, coords.y, card.dataset.emoji || '✨');
    if (lensImaginationState[pageIdx]) lensImaginationState[pageIdx] = false;
    renderScene(pageIdx);
    dispararEfeito(pageIdx, id, c.efeito || 'atravessar');
    if (c.falas && c.falas[n]) falar(t(c.falas[n]));
    if (st.usados.size === c.sequencia.length) {
        card.classList.add('card-completed');
        setTimeout(() => { playSound('fanfare'); inviteImagination(pageIdx); }, 900);
    } else {
        playSound('wordPop');
    }
}


// Pedido (ex.: o lanche de Sancho): a figura mostra o que o personagem quer, e a criança acha a palavra
// que se escreve assim. As pegadinhas (palavras parecidas que não servem: PIÃO, QUEIXO, ÁGUIA) bagunçam
// tudo com uma fala engraçada, e a brincadeira recomeça (pedido do humano, 2026-10-25)
function handlePedido(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const id = card.dataset.id;
    const item = itemDe(pageIdx, id) || {};
    if (st.bagunca || card.classList.contains('card-completed')) return;

    if (item.pegadinha) {
        st.bagunca = true;
        playSound('hint');
        nudge(card);
        const zona = document.getElementById(`drop-zone-${pageIdx}`).getBoundingClientRect();
        spawnSparkles(zona.left + zona.width / 2, zona.top + zona.height * 0.65, item.emoji || '🌀');
        falar(t(item.pegadinha));
        const recomecar = () => {
            if (sceneBusy[pageIdx]) return setTimeout(recomecar, 300);
            reiniciarPagina(pageIdx);
        };
        setTimeout(recomecar, 1600);
        return;
    }

    const esperado = c.pedidos[st.usados.size];
    if (id !== esperado) {
        // Comida certa na hora errada: dica gentil, a figura do pedido balança
        playSound('hint');
        nudge(card);
        nudge(document.querySelector(`#pedido-${pageIdx} .pedido-agora`));
        return;
    }

    st.usados.add(id);
    st.ultimo = id;
    completeCard(card, coords);
    falar(card.dataset.word.toLocaleLowerCase(IDIOMAS[idioma].lang));
    mostrarPedido(pageIdx);
    lensImaginationState[pageIdx] = false;
    if (st.usados.size === c.pedidos.length) {
        setTimeout(() => playSound('fanfare'), 600);
        renderScene(pageIdx).then(() => inviteImagination(pageIdx));
    } else {
        playSound('wordPop');
        renderScene(pageIdx);
    }
}

/* Faixa do pedido: as figuras do que o personagem quer; a da vez brilha, as servidas ganham ✔ */
function mostrarPedido(pageIdx) {
    const c = cartoesDe(pageIdx);
    const faixa = document.getElementById(`pedido-${pageIdx}`);
    if (!c || !faixa) return;
    const st = pageState[pageIdx];
    const daVez = c.pedidos[st.usados.size];
    const figuras = c.pedidos.map(id => {
        const item = itemDe(pageIdx, id) || {};
        const estado = st.usados.has(id) ? 'pedido-servido' : id === daVez ? 'pedido-agora' : 'pedido-depois';
        const arte = item.figura
            ? `<img src="${escapeHtml(img(item.figura))}" alt="" draggable="false">`
            : `<span aria-hidden="true">${item.emoji || '❓'}</span>`;
        return `<span class="pedido-figura ${estado}">${arte}</span>`;
    }).join('');
    faixa.innerHTML = `<span class="pedido-rotulo">${escapeHtml(t(c.rotulo) || ui('pedidoRotulo'))}</span>${figuras}`;
}

/* ---- Completar a letra que falta (tipo 'completar', Issue #87): ex.: vestir o disfarce de João Pequeno ----
   A faixa mostra a palavra da vez com uma lacuna (T Ú _ I C A) e a bandeja, as letras de `opcoes`. Acerto: a letra voa
   para a lacuna, a voz lê a palavra (sílabas e palavra inteira) e a gravura avança (realCena com st.usados.size);
   depois de uma pausa, vem a próxima palavra. Erro: dica falada que monta a palavra com a letra errada, sem castigo;
   depois de 2 erros na mesma palavra, a lacuna mostra a letra certa bem de leve. As regras do texto
   (lacuna, opções, sílabas, dicas) ficam em assets/js/texto.js, as mesmas da exportação das falas. */
const PAUSA_COMPLETAR = 2600;   // ms entre o acerto e a próxima palavra (a voz termina de ler a palavra)

/* Embaralhamento estável (o mesmo a cada abertura): pela "impressão" do id da palavra + letra */
function impressao(s) {
    let h = 2166136261;
    for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
}
function opcoesNaBandeja(item) {
    return Texto.opcoesDoCompletar(item).map(o => ({ o, h: impressao(`${item.id}|${o}`) })).sort((a, b) => a.h - b.h).map(x => x.o);
}

function figuraDoItem(item) {
    return item.figura
        ? `<img src="${escapeHtml(img(item.figura))}" alt="" draggable="false">`
        : `<span aria-hidden="true">${item.emoji || '❓'}</span>`;
}

function mostrarCompletar(pageIdx) {
    const c = cartoesDe(pageIdx);
    const faixa = document.getElementById(`completar-${pageIdx}`);
    const bandeja = document.getElementById(`letras-${pageIdx}`);
    if (!c || !faixa || !bandeja) return;
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDoCompletar(c);
    const daVez = ordem[st.usados.size];
    const rotulo = c.rotulo ? `<span class="pedido-rotulo">${escapeHtml(t(c.rotulo))}</span>` : '';

    if (!daVez) {
        // Fantasia completa: as palavras inteiras, uma ao lado da outra
        faixa.innerHTML = `${rotulo ? `<div class="completar-topo">${rotulo}</div>` : ''}<div class="completar-prontas">${ordem.map(id => {
            const item = itemDe(pageIdx, id) || {};
            return `<span class="completar-pronta"><span class="completar-pronta-fig">${figuraDoItem(item)}</span>${escapeHtml(t(item.palavra))}</span>`;
        }).join('')}</div>`;
        faixa.classList.add('completar-fim');
        bandeja.replaceChildren();
        return;
    }
    faixa.classList.remove('completar-fim');

    const passos = ordem.map(id => {
        const estado = st.usados.has(id) ? 'pedido-servido' : id === daVez ? 'pedido-agora' : 'pedido-depois';
        return `<span class="pedido-figura completar-passo ${estado}">${figuraDoItem(itemDe(pageIdx, id) || {})}</span>`;
    }).join('');
    const item = itemDe(pageIdx, daVez);
    const { letras, ini, fim, falta } = Texto.lacunaDoCompletar(item, t);
    const dica = ((st.erros || {})[daVez] || 0) >= 2 ? ' lacuna-dica' : '';
    const caixa = (l) => `<span class="letra-caixa">${escapeHtml(l)}</span>`;
    const caixas = letras.slice(0, ini).map(caixa).join('')
        + `<span class="letra-caixa letra-lacuna${dica}" data-dica="${escapeHtml(falta)}" style="--n:${fim - ini}"></span>`
        + letras.slice(fim).map(caixa).join('');
    const legivel = [...letras.slice(0, ini), '_', ...letras.slice(fim)].join(' ');
    faixa.innerHTML = `<div class="completar-topo">${rotulo}<span class="completar-passos" aria-hidden="true">${passos}</span></div>
        <div class="completar-palavra" role="img" aria-label="${escapeHtml(legivel)}">
            <span class="completar-figura" aria-hidden="true">${figuraDoItem(item)}</span>
            <span class="completar-letras" aria-hidden="true" style="--len:${letras.length}">${caixas}</span>
        </div>`;

    bandeja.innerHTML = opcoesNaBandeja(item).map(o => `
        <div class="draggable-card carta-letra" data-drop-target="drop-zone-${pageIdx}" data-id="${escapeHtml(item.id)}"
             data-letra="${escapeHtml(o)}" data-word="${escapeHtml(o)}" data-emoji="${escapeHtml(item.emoji || '✨')}"
             role="button" aria-label="${escapeHtml(ui('letraRotulo', o))}">${escapeHtml(o)}</div>`).join('');
    initDraggableCards(bandeja);
}

/* A letra certa voa do cartão até a lacuna (sem voo com prefers-reduced-motion) */
function voarLetra(card, alvo) {
    if (!card || !alvo || semAnimacao() || !document.body.animate) return Promise.resolve();
    const de = card.getBoundingClientRect();
    const para = alvo.getBoundingClientRect();
    const voo = document.createElement('div');
    voo.className = 'letra-voando';
    voo.textContent = card.dataset.letra;
    Object.assign(voo.style, { left: `${de.left}px`, top: `${de.top}px`, width: `${de.width}px`, height: `${de.height}px` });
    document.body.appendChild(voo);
    const dx = para.left + para.width / 2 - (de.left + de.width / 2);
    const dy = para.top + para.height / 2 - (de.top + de.height / 2);
    const escala = Math.max(0.5, Math.min(1.2, para.height / Math.max(1, de.height)));
    const anim = voo.animate([
        { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 40}px) scale(1.15) rotate(-8deg)`, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(${escala}) rotate(0deg)` }
    ], { duration: 520, easing: 'cubic-bezier(0.45, 0, 0.25, 1)', fill: 'forwards' });
    return new Promise(resolve => {
        const fim = () => { voo.remove(); resolve(); };
        anim.onfinish = fim;
        anim.oncancel = fim;
        setTimeout(fim, 900);   // garantia (aba em segundo plano)
    });
}

/* No acerto: a palavra completa, com sílabas pausadas e a palavra inteira. Tenta a gravação de palavras/<slug>.mp3
   (as palavras do 'completar' são exportadas junto das palavras-chave) e, sem ela, falar() (voz do aparelho) */
function falarPalavraCompleta(pageIdx, item) {
    const texto = Texto.falaDaPalavraCompleta(item, t, IDIOMAS[idioma].lang, paginaNoIdioma(pageIdx).texto);
    const silabas = Texto.silabasDoCompletar(item, t, paginaNoIdioma(pageIdx).texto);
    if (!silabas || !vozesGravadas().some(gravadaDisponivel)) {
        falar(texto);
        return;
    }
    if (isReadingPage) stopReadingPage();
    else calarTudo();
    tocarGravacao(urlPalavra(Texto.slug(String(t(item.palavra))))).catch(() => falar(texto));
}

function handleCompletar(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDoCompletar(c);
    const id = ordem[st.usados.size];
    // Entre um acerto e a próxima palavra, os toques esperam; cartão de outra palavra (já trocada) não vale
    if (!id || st.encaixando || card.dataset.id !== id) return;
    const item = itemDe(pageIdx, id);
    const letra = card.dataset.letra;
    const lacuna = document.querySelector(`#completar-${pageIdx} .letra-lacuna`);
    const lang = IDIOMAS[idioma].lang;
    st.erros = st.erros || {};
    clearTimeout(st.tempoErro);

    if (!Texto.letraCerta(item, letra, t)) {
        // Sem castigo: a letra balança e volta, a palavra aparece com ela um instante e a voz ajuda a ouvir a diferença
        st.erros[id] = (st.erros[id] || 0) + 1;
        playSound('hint');
        nudge(card);
        if (lacuna) {
            lacuna.textContent = letra;
            lacuna.classList.remove('lacuna-errada');
            void lacuna.offsetWidth;
            lacuna.classList.add('lacuna-errada');
            st.tempoErro = setTimeout(() => {
                if (lacuna.classList.contains('lacuna-cheia')) return;
                lacuna.textContent = '';
                lacuna.classList.remove('lacuna-errada');
                if (st.erros[id] >= 2) lacuna.classList.add('lacuna-dica');   // não deixa a criança presa
            }, 1300);
        }
        falar(Texto.dicaDoCompletar(item, letra, t, lang, paginaNoIdioma(pageIdx).texto));
        return;
    }

    st.encaixando = true;
    st.usados.add(id);
    st.ultimo = id;
    completeCard(card, coords);
    document.querySelectorAll(`#letras-${pageIdx} .carta-letra`).forEach(outra => { if (outra !== card) outra.classList.add('card-waiting'); });
    voarLetra(card, lacuna).then(() => {
        if (!lacuna || pageState[pageIdx] !== st) return;
        lacuna.textContent = Texto.lacunaDoCompletar(item, t).falta;
        lacuna.classList.remove('lacuna-errada', 'lacuna-dica');
        lacuna.classList.add('lacuna-cheia');
        const palavra = lacuna.closest('.completar-palavra');
        if (palavra) {
            palavra.classList.add('palavra-completa');
            palavra.setAttribute('aria-label', String(t(item.palavra)));
        }
    });
    falarPalavraCompleta(pageIdx, item);
    lensImaginationState[pageIdx] = false;
    const terminou = st.usados.size === ordem.length;
    if (terminou) {
        st.completo = true;
        setTimeout(() => playSound('fanfare'), 600);
        renderScene(pageIdx).then(() => inviteImagination(pageIdx));
    } else {
        playSound('wordPop');
        renderScene(pageIdx);
    }
    // A próxima palavra (ou, no fim, as palavras completas) depois de a criança ver e ouvir esta
    setTimeout(() => {
        if (pageState[pageIdx] !== st) return;   // a página recomeçou no meio da pausa
        st.encaixando = false;
        mostrarCompletar(pageIdx);
    }, terminou ? 1800 : PAUSA_COMPLETAR);
}

/* ---- Escolha guiada (tipo 'escolha'): ex.: os versinhos que rimam na barraca de Robin, conferir a carroça ----
   Cada item é uma rodada. A faixa mostra a pista ESCRITA (um versinho com lacuna ou uma pergunta), com um 🔊 que a lê;
   a bandeja mostra as opções (palavras ou frases curtas), sem emoji: a criança LÊ para escolher. Acerto: a resposta
   entra na faixa (com o finalzinho da rima destacado, se houver `rima`), a voz lê o resultado, a gravura avança
   (realCena com st.usados.size) e, quando a fala acaba, vem a próxima rodada, com a pista lida. Erro: a dica da opção
   (o porquê, sem castigo e sem recomeçar); depois de 2 erros na rodada, a opção certa brilha de leve. As regras do texto
   (pista, acerto, dicas) ficam em assets/js/texto.js, as mesmas da exportação das falas. */
const PAUSA_ESCOLHA = 700;        // ms depois de a voz terminar o acerto, antes da próxima rodada
const ESPERA_MAX_ESCOLHA = 7000;  // se a voz não avisar o fim (aparelho sem voz), a rodada troca assim mesmo

/* Destaca o finalzinho comum (a rima) de uma palavra: COST<b>ELA</b> */
function marcarRima(palavra, rima) {
    const p = String(palavra);
    const r = String(rima || '');
    if (!r || !p.toLocaleUpperCase().endsWith(r.toLocaleUpperCase())) return escapeHtml(p);
    return `${escapeHtml(p.slice(0, p.length - r.length))}<span class="rima-destaque">${escapeHtml(p.slice(p.length - r.length))}</span>`;
}

/* Destaca o comecinho comum (a aliteração) de uma palavra: <b>CA</b>FÉ · <b>CA</b>NECA */
function marcarInicio(palavra, inicio) {
    const p = String(palavra);
    const ini = String(inicio || '');
    if (!ini || !p.toLocaleUpperCase().startsWith(ini.toLocaleUpperCase())) return escapeHtml(p);
    return `<span class="rima-destaque">${escapeHtml(p.slice(0, ini.length))}</span>${escapeHtml(p.slice(ini.length))}`;
}

/* A frase da faixa em HTML: palavras em MAIÚSCULAS em destaque (a palavra-alvo) e a lacuna (vazia ou já preenchida) */
function fraseDaEscolhaHtml(item, resposta) {
    const frase = String(t(item.frase) || '');
    const rima = resposta ? t(item.rima) : '';
    const inicio = resposta ? t(item.inicio) : '';
    const destacar = (s) => (rima ? marcarRima(s, rima) : inicio ? marcarInicio(s, inicio) : escapeHtml(s));
    const palavras = (s) => s.split(/((?<!\p{L})\p{Lu}{2,}(?!\p{L}))/u).map((parte, k) => (k % 2
        ? `<b class="escolha-alvo">${destacar(parte)}</b>`
        : escapeHtml(parte))).join('');
    const k = frase.indexOf('___');
    if (k < 0) return palavras(frase);
    const lacuna = resposta
        ? `<span class="escolha-lacuna lacuna-cheia">${destacar(resposta)}</span>`
        : '<span class="escolha-lacuna" aria-label="___"></span>';
    return `${palavras(frase.slice(0, k))}${lacuna}${palavras(frase.slice(k + 3))}`;
}

function mostrarEscolha(pageIdx) {
    const c = cartoesDe(pageIdx);
    const faixa = document.getElementById(`escolha-${pageIdx}`);
    const bandeja = document.getElementById(`opcoes-${pageIdx}`);
    if (!c || !faixa || !bandeja) return;
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDaEscolha(c);
    const daVez = ordem[st.usados.size];
    const lang = IDIOMAS[idioma].lang;
    const rotulo = c.rotulo ? `<span class="pedido-rotulo">${escapeHtml(t(c.rotulo))}</span>` : '';

    if (!daVez) {
        // Tudo certo: as respostas, uma embaixo da outra (rimas lado a lado: COSTELA · BELA)
        faixa.innerHTML = `${rotulo ? `<div class="escolha-topo">${rotulo}</div>` : ''}<div class="escolha-prontas">${ordem.map(id => {
            const item = itemDe(pageIdx, id) || {};
            const certa = Texto.opcaoCerta(item);
            const resposta = certa ? String(t(certa.texto)) : '';
            const alvo = (String(t(item.frase) || '').match(/(?<!\p{L})\p{Lu}{2,}(?!\p{L})/u) || [])[0];
            const conteudo = item.rima && alvo
                ? `${marcarRima(alvo, t(item.rima))} <span aria-hidden="true">·</span> ${marcarRima(resposta, t(item.rima))}`
                : item.inicio && alvo
                    ? `${marcarInicio(alvo, t(item.inicio))} <span aria-hidden="true">·</span> ${marcarInicio(resposta, t(item.inicio))}`
                    : escapeHtml(resposta);
            return `<span class="escolha-pronta">${conteudo}</span>`;
        }).join('')}</div>`;
        faixa.classList.add('escolha-fim');
        bandeja.replaceChildren();
        return;
    }
    faixa.classList.remove('escolha-fim');

    const item = itemDe(pageIdx, daVez);
    const passos = ordem.map((id, k) => {
        const estado = st.usados.has(id) ? 'pedido-servido' : id === daVez ? 'pedido-agora' : 'pedido-depois';
        return `<span class="escolha-passo ${estado}">${k + 1}</span>`;
    }).join('');
    const pista = Texto.pistaDaEscolha(item, t, lang);
    faixa.innerHTML = `<div class="escolha-topo">${rotulo}<span class="escolha-passos" aria-hidden="true">${passos}</span></div>
        <div class="escolha-linha">
            <button type="button" class="btn-ouvir-pista" data-ouvir-comando="${escapeHtml(pista)}" aria-label="${escapeHtml(ui('ouvirInstrucao'))}" title="${escapeHtml(ui('ouvirInstrucao'))}">
                <i class="ph-fill ph-speaker-high pointer-events-none" aria-hidden="true"></i>
            </button>
            <span class="escolha-frase">${fraseDaEscolhaHtml(item)}</span>
        </div>`;

    const opcoes = Texto.opcoesDaEscolha(item);
    const frases = opcoes.some(o => /\s/.test(String(t(o.texto)).trim()));
    const dica = ((st.erros || {})[daVez] || 0) >= 2;
    bandeja.classList.toggle('opcoes-frases', frases);
    bandeja.innerHTML = opcoes.map((o, k) => `
        <div class="draggable-card carta-opcao${dica && o.certa ? ' opcao-dica' : ''}" data-drop-target="drop-zone-${pageIdx}" data-id="${escapeHtml(item.id)}"
             data-opcao="${k}" data-word="${escapeHtml(t(o.texto))}" data-emoji="${escapeHtml(item.emoji || '✨')}"
             role="button">${escapeHtml(t(o.texto))}</div>`).join('');
    initDraggableCards(bandeja);
}

function handleEscolha(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDaEscolha(c);
    const id = ordem[st.usados.size];
    // Entre um acerto e a próxima rodada, os toques esperam; cartão de outra rodada (já trocada) não vale
    if (!id || st.encaixando || card.dataset.id !== id) return;
    const item = itemDe(pageIdx, id);
    const opcao = Texto.opcoesDaEscolha(item)[Number(card.dataset.opcao)];
    if (!opcao) return;
    const lang = IDIOMAS[idioma].lang;
    st.erros = st.erros || {};

    if (!opcao.certa) {
        // Sem castigo e sem recomeçar: o cartão balança, fica vermelhinho um instante e a voz explica o porquê
        st.erros[id] = (st.erros[id] || 0) + 1;
        playSound('hint');
        nudge(card);
        card.classList.remove('opcao-errada');
        void card.offsetWidth;
        card.classList.add('opcao-errada');
        setTimeout(() => card.classList.remove('opcao-errada'), 1200);
        if (st.erros[id] >= 2) {
            const certa = Array.from(document.querySelectorAll(`#opcoes-${pageIdx} .carta-opcao`))
                .find(el => (Texto.opcoesDaEscolha(item)[Number(el.dataset.opcao)] || {}).certa);
            if (certa) certa.classList.add('opcao-dica');   // não deixa a criança presa
        }
        falar(Texto.dicaDaEscolha(item, opcao, t, lang));
        return;
    }

    st.encaixando = true;
    st.usados.add(id);
    st.ultimo = id;
    completeCard(card, coords);
    document.querySelectorAll(`#opcoes-${pageIdx} .carta-opcao`).forEach(outra => { if (outra !== card) outra.classList.add('card-waiting'); });
    // A resposta entra na faixa: na lacuna do versinho (com a rima destacada) ou embaixo da pergunta
    const frase = document.querySelector(`#escolha-${pageIdx} .escolha-frase`);
    if (frase) {
        const temLacuna = String(t(item.frase) || '').includes('___');
        frase.innerHTML = temLacuna
            ? fraseDaEscolhaHtml(item, String(t(opcao.texto)))
            : `${fraseDaEscolhaHtml(item)}<span class="escolha-resposta">✔ ${escapeHtml(t(opcao.texto))}</span>`;
        frase.classList.add('frase-completa');
    }
    const fala = falar(Texto.acertoDaEscolha(item, t, lang));
    lensImaginationState[pageIdx] = false;
    const terminou = st.usados.size === ordem.length;
    if (terminou) {
        st.completo = true;
        setTimeout(() => playSound('fanfare'), 600);
        renderScene(pageIdx).then(() => inviteImagination(pageIdx));
    } else {
        playSound('wordPop');
        renderScene(pageIdx);
    }
    // A próxima rodada vem quando a voz termina de ler o acerto (com um mínimo, para a criança ver a resposta)
    const inicio = performance.now();
    let seguiu = false;
    const seguir = () => {
        if (seguiu) return;
        seguiu = true;
        const espera = Math.max(0, 1600 - (performance.now() - inicio)) + PAUSA_ESCOLHA;
        setTimeout(() => {
            if (pageState[pageIdx] !== st) return;   // a página recomeçou no meio da pausa
            st.encaixando = false;
            mostrarEscolha(pageIdx);
            // A pista da rodada nova é lida, se a criança ainda está nesta página e nada mais está falando
            const nova = ordem[st.usados.size];
            if (!terminou && nova && currentPage === pageIdx && !isReadingPage && !(narracaoCena && narracaoCena.pagina === pageIdx)) {
                falar(Texto.pistaDaEscolha(itemDe(pageIdx, nova), t, lang));
            }
        }, espera);
    };
    Promise.resolve(fala).then(seguir, seguir);
    setTimeout(seguir, ESPERA_MAX_ESCOLHA);
}

/* ---- Montar a palavra por sílabas (tipo 'silabas'): ex.: o recibo do Barão na Parte 4 de Robin Hood ----
   Cada item é uma palavra dividida em sílabas (`silabas: ['CON', 'TA']`), com opções na bandeja (sílabas certas
   embaralhadas + 1 ou mais distratoras com dica fonética). Sem castigo: sílaba errada ou fora da ordem balança,
   fala a dica e depois de 2 erros na casinha da vez a sílaba certa brilha de leve. Ao completar todas as casinhas,
   lê a palavra inteira, avança a gravura e passa para a próxima palavra (no fim, celebra e mostra as palavras prontas). */
const PAUSA_SILABAS = 700;
const ESPERA_MAX_SILABAS = 6500;

function mostrarSilabas(pageIdx) {
    const c = cartoesDe(pageIdx);
    const faixa = document.getElementById(`silabas-${pageIdx}`);
    const bandeja = document.getElementById(`opcoes-silabas-${pageIdx}`);
    if (!c || !faixa || !bandeja) return;
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDasSilabas(c);
    const daVez = ordem[st.usados.size];
    const lang = IDIOMAS[idioma].lang;
    const rotulo = c.rotulo ? `<span class="pedido-rotulo">${escapeHtml(t(c.rotulo))}</span>` : '';

    if (!daVez) {
        faixa.innerHTML = `${rotulo ? `<div class="escolha-topo">${rotulo}</div>` : ''}<div class="escolha-prontas">${ordem.map(id => {
            const item = itemDe(pageIdx, id) || {};
            const palavra = String(t(item.palavra) || Texto.partesDasSilabas(item, t).join(''));
            return `<span class="escolha-pronta">${escapeHtml(palavra)}</span>`;
        }).join('')}</div>`;
        faixa.classList.add('silabas-fim');
        bandeja.replaceChildren();
        return;
    }
    faixa.classList.remove('silabas-fim');

    const item = itemDe(pageIdx, daVez);
    const partes = Texto.partesDasSilabas(item, t);
    const feitas = st.silabaIdx || 0;
    const passos = ordem.map((id, k) => {
        const estado = st.usados.has(id) ? 'pedido-servido' : id === daVez ? 'pedido-agora' : 'pedido-depois';
        return `<span class="escolha-passo ${estado}">${k + 1}</span>`;
    }).join('');
    const pista = Texto.pistaDasSilabas(item, t, lang);
    const casinhas = partes.map((s, k) => {
        if (k < feitas) return `<span class="silaba-casinha casinha-cheia">${escapeHtml(s)}</span>`;
        if (k === feitas) return `<span class="silaba-casinha casinha-agora" data-slot="${k}" aria-label="___"></span>`;
        return `<span class="silaba-casinha" data-slot="${k}" aria-label="___"></span>`;
    }).join('');
    faixa.innerHTML = `<div class="escolha-topo">${rotulo}<span class="escolha-passos" aria-hidden="true">${passos}</span></div>
        <div class="escolha-linha">
            <button type="button" class="btn-ouvir-pista" data-ouvir-comando="${escapeHtml(pista)}" aria-label="${escapeHtml(ui('ouvirInstrucao'))}" title="${escapeHtml(ui('ouvirInstrucao'))}">
                <i class="ph-fill ph-speaker-high pointer-events-none" aria-hidden="true"></i>
            </button>
            <div class="silabas-casinhas">${casinhas}</div>
        </div>`;

    const opcoes = Texto.opcoesDasSilabas(item, t);
    const usadaCont = {};
    partes.slice(0, feitas).forEach(s => { const k = s.toLocaleUpperCase(); usadaCont[k] = (usadaCont[k] || 0) + 1; });
    const esperada = (partes[feitas] || '').toLocaleUpperCase();
    const chaveErro = `${daVez}:${feitas}`;
    const dica = ((st.erros || {})[chaveErro] || 0) >= 2;
    let brilhou = false;
    const visiveis = [];
    opcoes.forEach(s => {
        const k = s.toLocaleUpperCase();
        if (usadaCont[k] > 0) { usadaCont[k]--; return; }
        const marcarDica = dica && !brilhou && k === esperada;
        if (marcarDica) brilhou = true;
        visiveis.push(`<div class="draggable-card carta-silaba${marcarDica ? ' opcao-dica' : ''}" data-drop-target="drop-zone-${pageIdx}" data-id="${escapeHtml(item.id)}"
             data-silaba="${escapeHtml(s)}" data-word="${escapeHtml(s)}" data-emoji="${escapeHtml(item.emoji || '✨')}"
             role="button">${escapeHtml(s)}</div>`);
    });
    bandeja.innerHTML = visiveis.join('');
    initDraggableCards(bandeja);
}

function handleSilabas(pageIdx, card, coords) {
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDasSilabas(c);
    const id = ordem[st.usados.size];
    if (!id || st.encaixando || card.dataset.id !== id) return;
    const item = itemDe(pageIdx, id);
    const partes = Texto.partesDasSilabas(item, t);
    const feitas = st.silabaIdx || 0;
    const esperada = partes[feitas];
    const escolhida = card.dataset.silaba || '';
    const lang = IDIOMAS[idioma].lang;
    st.erros = st.erros || {};
    const chaveErro = `${id}:${feitas}`;

    if (escolhida.toLocaleUpperCase() !== String(esperada || '').toLocaleUpperCase()) {
        st.erros[chaveErro] = (st.erros[chaveErro] || 0) + 1;
        playSound('hint');
        nudge(card);
        card.classList.remove('opcao-errada');
        void card.offsetWidth;
        card.classList.add('opcao-errada');
        setTimeout(() => card.classList.remove('opcao-errada'), 1200);
        const casinha = document.querySelector(`#silabas-${pageIdx} .silaba-casinha.casinha-agora`);
        if (casinha) {
            clearTimeout(st.tempoErro);
            casinha.textContent = escolhida;
            casinha.classList.remove('casinha-errada');
            void casinha.offsetWidth;
            casinha.classList.add('casinha-errada');
            st.tempoErro = setTimeout(() => {
                if (casinha.classList.contains('casinha-cheia')) return;
                casinha.textContent = '';
                casinha.classList.remove('casinha-errada');
            }, 1100);
        }
        if (st.erros[chaveErro] >= 2) {
            const certa = Array.from(document.querySelectorAll(`#opcoes-silabas-${pageIdx} .carta-silaba`))
                .find(el => String(el.dataset.silaba || '').toLocaleUpperCase() === String(esperada || '').toLocaleUpperCase());
            if (certa) certa.classList.add('opcao-dica');
        }
        const distr = Texto.distratorasDasSilabas(item, t).find(d => d.texto.toLocaleUpperCase() === escolhida.toLocaleUpperCase());
        const dicaTexto = distr ? Texto.dicaDistratoraSilabas(item, distr.texto, t, lang) : Texto.dicaOrdemDasSilabas(item, t, lang);
        falar(dicaTexto);
        return;
    }

    st.silabaIdx = feitas + 1;
    completeCard(card, coords);
    const palavraFeita = st.silabaIdx >= partes.length;

    if (!palavraFeita) {
        playSound('wordPop');
        mostrarSilabas(pageIdx);
        return;
    }

    // Palavra inteira formada!
    st.encaixando = true;
    st.silabaIdx = 0;
    st.usados.add(id);
    st.ultimo = id;
    document.querySelectorAll(`#silabas-${pageIdx} .silaba-casinha`).forEach((el, k) => {
        el.textContent = partes[k] || '';
        el.classList.remove('casinha-agora', 'casinha-errada');
        el.classList.add('casinha-cheia');
    });
    document.querySelectorAll(`#opcoes-silabas-${pageIdx} .carta-silaba`).forEach(outra => { if (outra !== card) outra.classList.add('card-waiting'); });
    const fala = falar(Texto.acertoDasSilabas(item, t, lang));
    lensImaginationState[pageIdx] = false;
    const terminou = st.usados.size === ordem.length;
    if (terminou) {
        st.completo = true;
        setTimeout(() => playSound('fanfare'), 600);
        renderScene(pageIdx).then(() => inviteImagination(pageIdx));
    } else {
        playSound('wordPop');
        renderScene(pageIdx);
    }
    const inicio = performance.now();
    let seguiu = false;
    const seguir = () => {
        if (seguiu) return;
        seguiu = true;
        const espera = Math.max(0, 1500 - (performance.now() - inicio)) + PAUSA_SILABAS;
        setTimeout(() => {
            if (pageState[pageIdx] !== st) return;
            st.encaixando = false;
            mostrarSilabas(pageIdx);
            const nova = ordem[st.usados.size];
            if (!terminou && nova && currentPage === pageIdx && !isReadingPage && !(narracaoCena && narracaoCena.pagina === pageIdx)) {
                falar(Texto.pistaDasSilabas(itemDe(pageIdx, nova), t, lang));
            }
        }, espera);
    };
    Promise.resolve(fala).then(seguir, seguir);
    setTimeout(seguir, ESPERA_MAX_SILABAS);
}

/* ---- Separar palavras grudadas (tipo 'separar', EF01LP12): ex.: as faixas da marcha na Parte 5 de Robin Hood ----
   Cada item é uma rodada: { id, frase: 'É DAR A MÃO', pista?, fala?, dicas?: { [letrasAntes]: '...' }, emoji? }.
   As letras aparecem coladas numa tira verde de pano. Tocar na última letra de qualquer palavra abre o espaço,
   destaca e lê cada palavra que ficou fechada dos dois lados; erro balança a letra e fala a dica (sem recomeçar).
   Depois de 2 erros na rodada, a próxima letra certa que falta brilha de leve. */
const PAUSA_SEPARAR = 700;
const ESPERA_MAX_SEPARAR = 7500;

function palavraFechadaNoSeparar(w, espacos, totalLetras) {
    return (w.ini === 0 || espacos.has(w.ini)) && (w.fim === totalLetras || espacos.has(w.fim));
}

function falarPalavraSeparada(palavra, lang) {
    const texto = String(palavra || '').toLocaleLowerCase(lang);
    if (!texto) return;
    if (vozesGravadas().some(gravadaDisponivel)) {
        if (isReadingPage) stopReadingPage();
        else calarTudo();
        tocarGravacao(urlPalavra(Texto.slug(palavra))).catch(() => falar(texto));
        return;
    }
    falar(texto);
}

function mostrarSeparar(pageIdx) {
    const c = cartoesDe(pageIdx);
    const faixa = document.getElementById(`separar-${pageIdx}`);
    if (!c || !faixa) return;
    const st = pageState[pageIdx];
    const ordem = Texto.ordemDoSeparar(c);
    const daVez = ordem[st.usados.size];
    const lang = IDIOMAS[idioma].lang;
    const rotulo = c.rotulo ? `<span class="pedido-rotulo">${escapeHtml(t(c.rotulo))}</span>` : '';

    if (!daVez) {
        faixa.innerHTML = `${rotulo ? `<div class="escolha-topo">${rotulo}</div>` : ''}<div class="separar-prontas">${ordem.map(id => {
            const item = itemDe(pageIdx, id) || {};
            return `<span class="separar-pronta">${escapeHtml(String(t(item.frase) || ''))}</span>`;
        }).join('')}</div>`;
        faixa.classList.add('separar-fim');
        return;
    }
    faixa.classList.remove('separar-fim');

    const item = itemDe(pageIdx, daVez);
    const { letras, posicoes, limites } = Texto.posicoesDoSeparar(item, t);
    const espacos = st.espacos instanceof Set ? st.espacos : (st.espacos = new Set());
    const passos = ordem.map((id, k) => {
        const estado = st.usados.has(id) ? 'pedido-servido' : id === daVez ? 'pedido-agora' : 'pedido-depois';
        return `<span class="escolha-passo ${estado}">${k + 1}</span>`;
    }).join('');
    const pista = Texto.pistaDoSeparar(item, t, lang);
    const dicaAtiva = ((st.erros || {})[daVez] || 0) >= 2;
    const proximaCerta = dicaAtiva ? posicoes.find(p => !espacos.has(p)) : null;

    // Agrupa letras contíguas entre espaços abertos: a tira só quebra linha em espaço já aberto
    const cortes = [0, ...Array.from(espacos).filter(p => p > 0 && p < letras.length).sort((a, b) => a - b), letras.length];
    const blocosHtml = [];
    for (let b = 0; b < cortes.length - 1; b++) {
        const ini = cortes[b];
        const fim = cortes[b + 1];
        const palavraInteira = limites.some(w => w.ini === ini && w.fim === fim && palavraFechadaNoSeparar(w, espacos, letras.length));
        const letrasHtml = [];
        for (let k = ini; k < fim; k++) {
            const pos = k + 1;
            const letra = letras[k];
            const ehUltima = k === letras.length - 1;
            const jaAberta = espacos.has(pos);
            if (ehUltima || jaAberta) {
                letrasHtml.push(`<span class="separar-letra separar-letra-fixa${jaAberta ? ' letra-aberta' : ''}" aria-hidden="true">${escapeHtml(letra)}</span>`);
            } else {
                const brilha = proximaCerta === pos ? ' opcao-dica' : '';
                letrasHtml.push(`<button type="button" class="separar-letra${brilha}" data-separar-page="${pageIdx}" data-separar-id="${escapeHtml(item.id)}" data-separar-pos="${pos}" role="button" aria-label="${escapeHtml(ui('letraSeparar', letra))}">${escapeHtml(letra)}</button>`);
            }
        }
        blocosHtml.push(`<span class="separar-bloco${palavraInteira ? ' bloco-fechado' : ''}">${letrasHtml.join('')}</span>`);
        if (b < cortes.length - 2) {
            blocosHtml.push('<span class="separar-espaco" aria-hidden="true"></span>');
        }
    }
    const denso = letras.length >= 16 ? ' tira-densa' : '';
    faixa.innerHTML = `<div class="escolha-topo">${rotulo}<span class="escolha-passos" aria-hidden="true">${passos}</span></div>
        <div class="escolha-linha separar-linha">
            <button type="button" class="btn-ouvir-pista" data-ouvir-comando="${escapeHtml(pista)}" aria-label="${escapeHtml(ui('ouvirInstrucao'))}" title="${escapeHtml(ui('ouvirInstrucao'))}">
                <i class="ph-fill ph-speaker-high pointer-events-none" aria-hidden="true"></i>
            </button>
            <div class="separar-tira${denso}" data-total="${letras.length}">${blocosHtml.join('')}</div>
        </div>`;
}

function handleSeparar(pageIdx, btn, ev) {
    if (sceneBusy[pageIdx]) return;
    const c = cartoesDe(pageIdx);
    const st = pageState[pageIdx];
    if (!c || c.tipo !== 'separar' || !st || st.encaixando) return;
    const ordem = Texto.ordemDoSeparar(c);
    const id = ordem[st.usados.size];
    if (!id || btn.dataset.separarId !== id) return;
    const item = itemDe(pageIdx, id);
    const pos = Number(btn.dataset.separarPos);
    if (!item || !pos) return;
    const { letras, posicoes, limites } = Texto.posicoesDoSeparar(item, t);
    const espacos = st.espacos instanceof Set ? st.espacos : (st.espacos = new Set());
    if (espacos.has(pos)) return;
    const lang = IDIOMAS[idioma].lang;
    st.erros = st.erros || {};

    if (!posicoes.includes(pos)) {
        st.erros[id] = (st.erros[id] || 0) + 1;
        playSound('hint');
        nudge(btn);
        btn.classList.remove('letra-errada');
        void btn.offsetWidth;
        btn.classList.add('letra-errada');
        setTimeout(() => btn.classList.remove('letra-errada'), 1100);
        if (st.erros[id] >= 2) {
            const proximaCerta = posicoes.find(p => !espacos.has(p));
            const alvo = proximaCerta && document.querySelector(`#separar-${pageIdx} .separar-letra[data-separar-pos="${proximaCerta}"]`);
            if (alvo) alvo.classList.add('opcao-dica');
        }
        falar(Texto.dicaDoSeparar(item, pos, t, lang));
        return;
    }

    // Acerto: abre o espaço!
    const fechadasAntes = new Set(limites.filter(w => palavraFechadaNoSeparar(w, espacos, letras.length)).map(w => w.ini));
    espacos.add(pos);
    const coords = getEventCoords(ev);
    if (coords) spawnSparkles(coords.x, coords.y, item.emoji || '✨');
    const novasFechadas = limites.filter(w => !fechadasAntes.has(w.ini) && palavraFechadaNoSeparar(w, espacos, letras.length));
    const rodadaPronta = posicoes.every(p => espacos.has(p));

    if (!rodadaPronta) {
        playSound('wordPop');
        mostrarSeparar(pageIdx);
        if (novasFechadas.length === 1) {
            falarPalavraSeparada(novasFechadas[0].texto, lang);
        } else if (novasFechadas.length > 1) {
            falar(novasFechadas.map(w => w.texto.toLocaleLowerCase(lang)).join(', '));
        }
        return;
    }

    // Todos os espaços da faixa foram abertos! Mostra a frase separada e acesa antes de trocar a rodada
    st.encaixando = true;
    mostrarSeparar(pageIdx);
    st.usados.add(id);
    st.ultimo = id;
    const fala = falar(Texto.acertoDoSeparar(item, t, lang));
    lensImaginationState[pageIdx] = false;
    const terminou = st.usados.size === ordem.length;
    if (terminou) {
        st.completo = true;
        setTimeout(() => playSound('fanfare'), 600);
        renderScene(pageIdx).then(() => inviteImagination(pageIdx));
    } else {
        playSound('wordPop');
        renderScene(pageIdx);
    }
    const inicio = performance.now();
    let seguiu = false;
    const seguir = () => {
        if (seguiu) return;
        seguiu = true;
        const espera = Math.max(0, 1600 - (performance.now() - inicio)) + PAUSA_SEPARAR;
        setTimeout(() => {
            if (pageState[pageIdx] !== st) return;
            st.espacos = new Set();
            st.encaixando = false;
            mostrarSeparar(pageIdx);
            const nova = ordem[st.usados.size];
            if (!terminou && nova && currentPage === pageIdx && !isReadingPage && !(narracaoCena && narracaoCena.pagina === pageIdx)) {
                falar(Texto.pistaDoSeparar(itemDe(pageIdx, nova), t, lang));
            }
        }, espera);
    };
    Promise.resolve(fala).then(seguir, seguir);
    setTimeout(seguir, ESPERA_MAX_SEPARAR);
}

/* =====================================================================
   PARTÍCULAS VISUAIS, NAVEGAÇÃO DE PÁGINAS E SWIPE PARA TABLET
   ===================================================================== */
function getEventCoords(event) {
    if (!event) return null;
    if (event.clientX && event.clientY) {
        return { x: event.clientX, y: event.clientY };
    }
    if (event.touches && event.touches[0]) {
        return { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }
    return null;
}

function spawnSparkles(x, y, emoji = '✨') {
    for (let i = 0; i < 6; i++) {
        const el = document.createElement('div');
        el.className = 'tap-sparkle text-2xl';
        el.textContent = emoji;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        const angle = (Math.PI * 2 * i) / 6;
        const dist = 40 + Math.random() * 30;
        el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        el.style.setProperty('--ty', `${Math.sin(angle) * dist - 16}px`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 850);
    }
}

function renderPaginationDots() {
    const container = document.getElementById('page-dots');
    container.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('button');
        dot.onclick = () => goToPage(i);
        dot.className = i === currentPage
            ? 'w-7 h-3 rounded-full bg-amber-500 transition-all'
            : 'w-3 h-3 rounded-full bg-amber-300 hover:bg-amber-400 transition-all';
        dot.setAttribute('aria-label', ui('irParaPagina', i + 1));
        container.appendChild(dot);
    }
}

/* =====================================================================
   ROLAGEM INDEPENDENTE DO TEXTO
   ===================================================================== */
function textScrollerOf(pageIdx) {
    return document.querySelector(`#page-${pageIdx} .page-text-scroll`);
}

// Mostra o esmaecido e a seta "continua" quando ainda há texto abaixo
function updateScrollHint(pageIdx) {
    const scroller = textScrollerOf(pageIdx);
    if (!scroller) return;
    const more = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight > 12;
    scroller.parentElement.classList.toggle('has-more', more);
}

function scrollTextToSentence(sentence) {
    const scroller = sentence.closest('.page-text-scroll');
    if (!scroller) return;
    const s = sentence.getBoundingClientRect();
    const c = scroller.getBoundingClientRect();
    const margin = 32;
    if (s.top < c.top + margin || s.bottom > c.bottom - margin) {
        scroller.scrollBy({ top: s.top - c.top - c.height / 3, behavior: 'smooth' });
    }
}

function initTextScrolling() {
    document.querySelectorAll('.page-text').forEach(pageText => {
        const scroller = pageText.querySelector('.page-text-scroll');
        const fade = document.createElement('div');
        fade.className = 'page-text-fade';
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'scroll-more';
        more.setAttribute('aria-label', ui('continuarLendo'));
        more.dataset.uiAria = 'continuarLendo';
        more.innerHTML = '<i class="ph-bold ph-arrow-down"></i>';
        more.addEventListener('click', () => {
            playSound('wordPop');
            scroller.scrollBy({ top: scroller.clientHeight * 0.7, behavior: 'smooth' });
        });
        pageText.append(fade, more);
        scroller.addEventListener('scroll', () => updateScrollHint(pageIndexOf(scroller)), { passive: true });
    });
    window.addEventListener('resize', () => updateScrollHint(currentPage));
}

/* =====================================================================
   VIRADA DE PÁGINA (acompanha o dedo)
   Uma camada (.turn-layer) de cópias inertes (sem ids, sem toques) cobre o livro durante a virada:
   embaixo, a metade da página nova que a folha vai revelando e a metade da antiga que fica parada;
   em cima, a folha que gira em torno da lombada (frente: a página antiga; verso: a nova), cortada
   em tiras que giram cada uma um pouco mais que a anterior: a folha se curva como papel.
   - Paisagem (lombada vertical): a folha gira em rotateY; avançar vira a do texto (direita).
   - Retrato (lombada horizontal): a folha gira em rotateX, na vertical; avançar levanta a do texto
     (de baixo) pela borda de cima, e ela pousa sobre a ilustração; voltar baixa a da ilustração.
   O progresso p (0 → 1) vem do dedo (initViradaPeloDedo) ou de uma animação (botões ‹ ›, setas).
   A página real só troca quando a virada é confirmada, em goToPage; até lá nada muda (nem o áudio).
   ===================================================================== */
const TURN_MS = 750;
const LIMIAR_VIRADA = 0.5;   // soltar depois de 50% do caminho (a folha em pé) vira; antes, a folha volta
const FLICK_VEL = 0.6;       // px/ms: um peteleco rápido no sentido da virada vira mesmo antes dos 50%...
const FLICK_MIN = 0.04;      // ...desde que a folha já tenha andado um pouquinho (4%)
const FATIAS = 8;            // tiras em que a folha é cortada para poder se curvar
const CURVA_FOLHA = 50;      // graus de curvatura (da lombada à ponta) no meio da virada
let isTurning = false;

const curvaSuave = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);   // botões
const curvaSaida = (k) => 1 - Math.pow(1 - k, 3);                                        // depois do dedo

function semAnimacao() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
function emPaisagem() { return window.matchMedia('(orientation: landscape)').matches; }

/* Anima um número de `de` até `para` em `ms` (requestAnimationFrame); `aCada(valor)` desenha */
function animarValor(de, para, ms, curva, aCada) {
    return new Promise(resolve => {
        if (ms <= 0 || de === para) { aCada(para); resolve(); return; }
        const t0 = performance.now();
        const passo = (agora) => {
            const k = Math.min(1, Math.max(0, (agora - t0) / ms));
            aCada(de + (para - de) * curva(k));
            if (k < 1) requestAnimationFrame(passo);
            else resolve();
        };
        requestAnimationFrame(passo);
    });
}

function inertClone(el) {
    const clone = el.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    clone.classList.remove('page-hidden');
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('inert', '');
    // cloneNode não copia o desenho de um <canvas> (cena da pág. 7 de Robin Hood P2): copia o quadro atual
    const telas = el.querySelectorAll('canvas');
    if (telas.length) {
        const copias = clone.querySelectorAll('canvas');
        telas.forEach((c, k) => {
            const d = copias[k];
            if (!d || !c.width || !c.height) return;
            try { d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0); } catch (e) { /* fica o fundo */ }
        });
    }
    return clone;
}

function rectIn(el, container) {
    const r = el.getBoundingClientRect();
    const c = container.getBoundingClientRect();
    return { left: r.left - c.left, top: r.top - c.top, width: r.width, height: r.height };
}

function placeBox(box, rect) {
    box.style.left = `${rect.left}px`;
    box.style.top = `${rect.top}px`;
    box.style.width = `${rect.width}px`;
    box.style.height = `${rect.height}px`;
}

function copyTextScroll(fromPage, clone) {
    const src = fromPage.querySelector('.page-text-scroll');
    const dst = clone.querySelector('.page-text-scroll') || (clone.classList.contains('page-text-scroll') ? clone : null);
    if (src && dst) dst.scrollTop = src.scrollTop;
}

/* Folhas (ilustração e texto) de uma página, na posição em que a página atual está.
   A página escondida é medida sem ser pintada (no retrato, a altura das folhas muda de página para
   página): ela aparece invisível só durante a medição, dentro da mesma tarefa, e volta a .page-hidden. */
function medirFolhas(section, base) {
    const escondida = section.classList.contains('page-hidden');
    if (escondida) {
        section.style.visibility = 'hidden';
        section.classList.remove('page-hidden');
    }
    const s = section.getBoundingClientRect();
    const folha = (sel) => {
        const b = section.querySelector(sel).getBoundingClientRect();
        return { left: base.left + b.left - s.left, top: base.top + b.top - s.top, width: b.width, height: b.height };
    };
    const out = { art: folha('.page-art'), text: folha('.page-text') };
    if (escondida) {
        section.classList.add('page-hidden');
        section.style.visibility = '';
    }
    return out;
}

/* Monta a camada da virada de `oldSection` para `newSection` sem trocar a página real.
   Devolve { progresso, definir(p), animar(alvo, ms, curva), remover() } ou null (movimento reduzido). */
function prepararVirada(oldSection, newSection, forward) {
    if (semAnimacao()) return null;
    const viewport = document.getElementById('pages-viewport');
    const paisagem = emPaisagem();
    const base = rectIn(oldSection, viewport);
    const velho = medirFolhas(oldSection, base);
    const novo = medirFolhas(newSection, base);

    // Avançar vira a folha do texto; voltar, a da ilustração
    const ladoGira = forward ? '.page-text' : '.page-art';
    const ladoFica = forward ? '.page-art' : '.page-text';
    const leafRect = forward ? velho.text : velho.art;
    const paradaRect = forward ? velho.art : velho.text;
    const reveladaRect = forward ? novo.text : novo.art;
    const versoRect = forward ? novo.art : novo.text;

    const layer = document.createElement('div');
    layer.className = 'turn-layer';
    const caixa = (conteudo, rect, classe) => {
        const box = document.createElement('div');
        box.className = classe;
        placeBox(box, rect);
        box.appendChild(conteudo);
        layer.appendChild(box);
        return box;
    };
    // Embaixo: o que a folha revela (página nova) e a metade da antiga que não se mexe
    const revelada = caixa(inertClone(newSection.querySelector(ladoGira)), reveladaRect, 'turn-static');
    const sombra = document.createElement('div');
    sombra.className = 'turn-cast';
    sombra.style.background = paisagem
        ? `linear-gradient(to ${forward ? 'right' : 'left'}, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)`
        : `linear-gradient(to ${forward ? 'bottom' : 'top'}, rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)`;
    revelada.appendChild(sombra);
    const paradaClone = inertClone(oldSection.querySelector(ladoFica));
    const parada = caixa(paradaClone, paradaRect, 'turn-static');

    // Sombra que a folha joga na metade parada depois de passar do meio do caminho
    const sombraParada = document.createElement('div');
    sombraParada.className = 'turn-cast';
    sombraParada.style.background = paisagem
        ? `linear-gradient(to ${forward ? 'left' : 'right'}, rgba(0,0,0,0.4), rgba(0,0,0,0) 70%)`
        : `linear-gradient(to ${forward ? 'top' : 'bottom'}, rgba(0,0,0,0.4), rgba(0,0,0,0) 70%)`;
    parada.appendChild(sombraParada);

    // A folha: presa na lombada (a borda dela que encosta na outra folha) e cortada em FATIAS tiras
    // paralelas à lombada. Cada tira gira um pouco mais que a anterior, e a folha se curva como
    // papel de verdade (a ponta, que o dedo puxa, vai na frente; a lombada vem atrás).
    // "p" = eixo principal (o do arrasto): x na paisagem, y no retrato; "c" = o outro eixo.
    const leaf = document.createElement('div');
    leaf.className = 'turn-leaf';
    placeBox(leaf, leafRect);
    const [pIni, pTam, cIni, cTam] = paisagem ? ['left', 'width', 'top', 'height'] : ['top', 'height', 'left', 'width'];
    const dir = forward ? 1 : -1;                 // para que lado a folha se estende a partir da lombada
    const sinalCss = paisagem ? -dir : dir;       // sinal do giro que levanta a folha para o leitor
    const comprimento = leafRect[pTam];
    // Divisas das tiras (distância da lombada), em pixels inteiros: divisa quebrada vira risco na dobra
    const divisa = [];
    for (let i = 0; i <= FATIAS; i++) divisa.push(i === FATIAS ? comprimento : Math.round(comprimento * i / FATIAS));
    // O verso pousa exatamente sobre a folha correspondente da página nova (que pode ter outro
    // tamanho): a rotação de 180° espelha a posição em torno da lombada (x → 2·lombada − x)
    const lombada = paisagem
        ? (forward ? leafRect.left : leafRect.left + leafRect.width)
        : (forward ? leafRect.top : leafRect.top + leafRect.height);
    const versoPos = paisagem
        ? { left: 2 * lombada - leafRect.left - versoRect.width - versoRect.left, top: versoRect.top - leafRect.top, width: versoRect.width, height: versoRect.height }
        : { left: versoRect.left - leafRect.left, top: 2 * lombada - leafRect.top - versoRect.height - versoRect.top, width: versoRect.width, height: versoRect.height };
    const frentePos = { left: 0, top: 0, width: leafRect.width, height: leafRect.height };
    const frenteSel = oldSection.querySelector(ladoGira);
    const versoSel = newSection.querySelector(ladoFica);
    const frentes = [];
    const fatias = [];
    for (let i = 0; i < FATIAS; i++) {
        const larguraFatia = divisa[i + 1] - divisa[i];
        const ini = dir > 0 ? divisa[i] : comprimento - divisa[i + 1];
        const fatia = document.createElement('div');
        fatia.className = 'turn-fatia';
        fatia.style[pIni] = `${ini}px`;
        fatia.style[pTam] = `${larguraFatia}px`;
        fatia.style[cIni] = '0px';
        fatia.style[cTam] = `${leafRect[cTam]}px`;
        fatia.style.transformOrigin = paisagem
            ? (dir > 0 ? 'left center' : 'right center')
            : (dir > 0 ? 'center top' : 'center bottom');
        const ultima = i === FATIAS - 1;
        const shades = [];
        [['turn-front', frentePos, frenteSel], ['turn-back', versoPos, versoSel]].forEach(([cls, pos, origem]) => {
            const verso = cls === 'turn-back';
            // Trecho da folha (no eixo principal) que esta face mostra: a tira e 1 px de sobra para
            // dentro das vizinhas (forra a borda suavizada da dobra, que senão vira um risco claro);
            // na última tira, o verso vai até o fim da folha nova
            let a = ini, b = ini + larguraFatia;
            const paraLombada = i > 0 ? 1 : 0, paraPonta = ultima ? 0 : 1;
            a -= dir > 0 ? paraLombada : paraPonta;
            b += dir > 0 ? paraPonta : paraLombada;
            if (ultima && verso) {
                if (dir > 0) b = Math.max(b, pos[pIni] + pos[pTam]);
                else a = Math.min(a, pos[pIni]);
            }
            const face = document.createElement('div');
            face.className = `turn-face ${cls}`;
            face.style[pIni] = `${a - ini}px`;
            face.style[pTam] = `${b - a}px`;
            face.style[cIni] = `${pos[cIni]}px`;
            face.style[cTam] = `${pos[cTam]}px`;
            if (verso) face.style.transform = paisagem ? 'rotateY(180deg)' : 'rotateX(180deg)';
            const conteudo = document.createElement('div');
            conteudo.className = 'turn-conteudo';
            // O verso é espelhado em torno do centro da própria face: a conta do deslocamento inverte
            conteudo.style[pIni] = `${verso ? b - pos[pIni] - pos[pTam] : pos[pIni] - a}px`;
            conteudo.style[pTam] = `${pos[pTam]}px`;
            conteudo.style[cIni] = '0px';
            conteudo.style[cTam] = `${pos[cTam]}px`;
            const clone = inertClone(origem);
            if (!verso) frentes.push(clone);
            conteudo.appendChild(clone);
            face.appendChild(conteudo);
            const shade = document.createElement('div');
            shade.className = 'turn-shade';
            face.appendChild(shade);
            shades.push(shade);
            fatia.appendChild(face);
        });
        leaf.appendChild(fatia);
        fatias.push({ el: fatia, shades });
    }
    layer.appendChild(leaf);
    // A camada vai direto no <body>, por cima do livro e fora do recorte de #pages-viewport: a folha
    // levantada pode passar da borda do livro, e o Chrome erra o recorte de um ancestral sobre as
    // tiras inclinadas (a folha saía serrilhada)
    const vp = viewport.getBoundingClientRect();
    placeBox(layer, { left: vp.left, top: vp.top, width: vp.width, height: vp.height });
    document.body.appendChild(layer);
    // A cópia da página antiga continua na mesma rolagem de texto
    frentes.forEach(clone => copyTextScroll(oldSection, clone));
    copyTextScroll(oldSection, paradaClone);

    let tweenId = 0;
    const virada = {
        progresso: 0,
        // Desenha a folha no progresso p: só transform e opacity (GPU), sem medir nada
        definir(p) {
            virada.progresso = p;
            const s = Math.sin(Math.PI * p);
            const ponta = 180 * p;              // ângulo da ponta da folha (a que o dedo puxa)
            const curva = CURVA_FOLHA * s;      // quanto a lombada vem atrás da ponta: zero pousada
            let u = 0, z = 0;                   // onde começa a tira: distância da lombada e altura
            for (let i = 0; i < FATIAS; i++) {
                const ang = ponta - curva * (1 - i / (FATIAS - 1));
                const rad = ang * Math.PI / 180;
                const sen = Math.sin(rad);
                const larguraFatia = divisa[i + 1] - divisa[i];
                const desloc = (dir * (u - divisa[i])).toFixed(2);
                fatias[i].el.style.transform = paisagem
                    ? `translate3d(${desloc}px,0,${z.toFixed(2)}px) rotateY(${(sinalCss * ang).toFixed(2)}deg)`
                    : `translate3d(0,${desloc}px,${z.toFixed(2)}px) rotateX(${(sinalCss * ang).toFixed(2)}deg)`;
                // Cada tira escurece conforme se inclina: a luz desenha a curva do papel
                const escuro = (0.34 * sen).toFixed(3);
                fatias[i].shades[0].style.opacity = escuro;
                fatias[i].shades[1].style.opacity = escuro;
                u += larguraFatia * Math.cos(rad);
                z += larguraFatia * sen;
            }
            sombra.style.opacity = (Math.min(1, p * 5) * (1 - p)).toFixed(3);
            sombraParada.style.opacity = (Math.min(1, (1 - p) * 5) * p * p).toFixed(3);
            // No retrato as folhas podem ter alturas diferentes: a metade parada some no finzinho,
            // quando o verso já cobre o lugar dela
            parada.style.opacity = p < 0.8 ? '1' : Math.max(0, (1 - p) / 0.2).toFixed(3);
        },
        animar(alvo, ms, curva) {
            const id = ++tweenId;
            return animarValor(virada.progresso, alvo, ms, curva, (p) => { if (id === tweenId) virada.definir(p); });
        },
        remover() { tweenId++; layer.remove(); }
    };
    virada.definir(0);
    return virada;
}

/* Elástico da primeira e da última página: a página real escorrega um pouquinho e volta */
function puxarElastico(section, paisagem, desloc) {
    section.style.transform = desloc ? (paisagem ? `translateX(${desloc}px)` : `translateY(${desloc}px)`) : '';
}

/* Gestos de virar a página (dedo, caneta ou mouse), de acordo com o desenho do livro aberto:
   paisagem → arrastar para os lados; retrato → para cima avança e para baixo volta. No retrato o
   texto rola na vertical: o gesto só vira se começou fora de uma área rolável ou se ela já estava no
   limite. A folha acompanha o dedo; soltar antes de LIMIAR_VIRADA (50%) devolve a folha e nada muda;
   depois disso (ou com um peteleco rápido no sentido certo) a virada se completa e a página troca.
   Nada aqui para ou pausa a narração: só a troca confirmada (goToPage) faz isso. */
function initViradaPeloDedo() {
    const viewportEl = document.getElementById('pages-viewport');
    let g = null;              // gesto em andamento
    let quadro = 0;            // requestAnimationFrame pendente do arrasto
    let suprimirClique = false;

    // Estado de rolagem da área rolável mais próxima do toque (se não houver, vale como "nos dois limites")
    const limitesDeRolagem = (alvo) => {
        for (let n = alvo; n && n !== viewportEl; n = n.parentElement) {
            const oy = getComputedStyle(n).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
                return { topo: n.scrollTop <= 1, fim: n.scrollTop + n.clientHeight >= n.scrollHeight - 1 };
            }
        }
        return { topo: true, fim: true };
    };
    const bloqueado = () => isTurning || !!document.querySelector('.phonics-backdrop.is-open') || !!document.getElementById('portao-adulto');

    function comecar(x, y, alvo) {
        g = null;
        // Arrastar um cartão até a cena não pode virar a página
        if (bloqueado() || !alvo || !alvo.closest || alvo.closest('.draggable-card, .separar-letra')) return;
        g = { x0: x, y0: y, estado: 'possivel', lim: limitesDeRolagem(alvo), amostras: [], p: 0, desloc: 0 };
    }

    // No primeiro movimento: é virada (true), não é (false) ou ainda não dá para saber (null)
    function decidir(x, y) {
        const dx = x - g.x0, dy = y - g.y0;
        if (Math.hypot(dx, dy) < 10) return null;
        const paisagem = emPaisagem();
        const principal = paisagem ? dx : dy;
        const cruzado = paisagem ? dy : dx;
        if (Math.abs(principal) < Math.abs(cruzado) * 1.2) return false;
        const forward = principal < 0;
        if (!paisagem && (forward ? !g.lim.fim : !g.lim.topo)) return false;   // o texto ainda rola: rola
        if (bloqueado()) return false;
        g.paisagem = paisagem;
        g.sinal = forward ? -1 : 1;   // sentido do dedo que vira
        g.secao = document.getElementById(`page-${currentPage}`);
        const destino = currentPage + (forward ? 1 : -1);
        if (destino < 0 || destino >= totalPages) {
            g.estado = 'elastico';
            return true;
        }
        g.destino = destino;
        const folha = g.secao.querySelector(forward ? '.page-text' : '.page-art').getBoundingClientRect();
        g.tamanho = Math.max(1, paisagem ? folha.width : folha.height);
        g.virada = prepararVirada(g.secao, document.getElementById(`page-${destino}`), forward);
        g.estado = 'virando';
        isTurning = true;   // botões, setas e outro gesto esperam esta virada acabar
        return true;
    }

    function desenhar() {
        quadro = 0;
        if (!g) return;
        if (g.estado === 'virando' && g.virada) g.virada.definir(g.p);
        if (g.estado === 'elastico' && !semAnimacao()) puxarElastico(g.secao, g.paisagem, g.desloc);
    }

    function mover(x, y, t) {
        const andou = (g.paisagem ? x - g.x0 : y - g.y0) * g.sinal;   // > 0: no sentido da virada
        if (g.estado === 'elastico') {
            const d = Math.max(0, andou);
            g.desloc = g.sinal * 36 * (1 - Math.exp(-d / 140));
        } else {
            g.p = Math.min(1, Math.max(0, andou / g.tamanho));
            g.amostras.push([t, andou]);
            while (g.amostras.length > 2 && t - g.amostras[0][0] > 100) g.amostras.shift();
        }
        if (!quadro) quadro = requestAnimationFrame(desenhar);
    }

    function terminar(cancelado) {
        const gesto = g;
        g = null;
        if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
        if (!gesto || gesto.estado === 'possivel') return;
        if (gesto.estado === 'elastico') {
            const de = gesto.desloc;
            animarValor(de, 0, 260, curvaSaida, (d) => puxarElastico(gesto.secao, gesto.paisagem, d))
                .then(() => puxarElastico(gesto.secao, gesto.paisagem, 0));
            return;
        }
        // Velocidade dos últimos ~100 ms, no sentido da virada (px/ms)
        const a = gesto.amostras;
        const vel = a.length > 1 ? (a[a.length - 1][1] - a[0][1]) / Math.max(1, a[a.length - 1][0] - a[0][0]) : 0;
        let confirmar = !cancelado && (gesto.p >= LIMIAR_VIRADA || (vel > FLICK_VEL && gesto.p >= FLICK_MIN));
        if (vel < -FLICK_VEL) confirmar = false;   // voltou o dedo depressa: desistiu
        if (confirmar) {
            if (gesto.virada) {
                goToPage(gesto.destino, { virada: gesto.virada });
            } else {
                isTurning = false;
                goToPage(gesto.destino);   // movimento reduzido: troca instantânea
            }
            return;
        }
        // Desistiu (ou gesto acidental): a folha volta e nada muda
        if (!gesto.virada) { isTurning = false; return; }
        gesto.virada.animar(0, Math.max(160, 480 * gesto.p), curvaSaida).then(() => {
            gesto.virada.remover();
            isTurning = false;
        });
    }

    // Toque (dedo): touch events, para poder deixar o texto rolar e só "pegar" o gesto que vira
    viewportEl.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) {
            if (g) terminar(true);   // segundo dedo: desiste
            return;
        }
        comecar(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });
    viewportEl.addEventListener('touchmove', (e) => {
        if (!g || e.touches.length !== 1) return;
        const toque = e.touches[0];
        if (g.estado === 'possivel') {
            const d = decidir(toque.clientX, toque.clientY);
            if (d === null) return;
            if (d === false) { g = null; return; }
        }
        if (e.cancelable) e.preventDefault();   // o gesto é da virada: o navegador não rola nada
        mover(toque.clientX, toque.clientY, e.timeStamp);
    }, { passive: false });
    viewportEl.addEventListener('touchend', () => { if (g) terminar(false); }, { passive: true });
    viewportEl.addEventListener('touchcancel', () => { if (g) terminar(true); }, { passive: true });

    // Mouse e caneta: pointer events com captura
    viewportEl.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch' || e.button !== 0) return;
        comecar(e.clientX, e.clientY, e.target);
        if (g) g.ponteiro = e.pointerId;
    });
    viewportEl.addEventListener('pointermove', (e) => {
        if (!g || e.pointerType === 'touch' || e.pointerId !== g.ponteiro) return;
        if (g.estado === 'possivel') {
            const d = decidir(e.clientX, e.clientY);
            if (d === null) return;
            if (d === false) { g = null; return; }
            try { viewportEl.setPointerCapture(e.pointerId); } catch (err) {}
            suprimirClique = true;   // o clique que vem depois de arrastar não aperta nenhum botão
        }
        mover(e.clientX, e.clientY, e.timeStamp);
    });
    const soltarPonteiro = (cancelado) => (e) => {
        if (!g || e.pointerType === 'touch' || e.pointerId !== g.ponteiro) return;
        terminar(cancelado);
        setTimeout(() => { suprimirClique = false; }, 0);
    };
    viewportEl.addEventListener('pointerup', soltarPonteiro(false));
    viewportEl.addEventListener('pointercancel', soltarPonteiro(true));
    window.addEventListener('click', (e) => {
        if (!suprimirClique) return;
        suprimirClique = false;
        e.stopPropagation();
        e.preventDefault();
    }, true);
}



/* =====================================================================
   REINICIAR PÁGINA (pedido do leitor) E REINICIAR LIVRO (M-5)
   ===================================================================== */
function reiniciarPagina(i, opcoes = {}) {
    if (sceneBusy[i]) return;
    lensImaginationState[i] = lenteInicialImag(LIVRO.paginas[i]);
    pageState[i] = { usados: new Set(), ultimo: null };
    passosVistos(i).clear();   // as palavras de ação recomeçam a história do começo
    const area = document.getElementById(`cartoes-${i}`);
    if (area) {
        area.innerHTML = montarCartoes(i);
        initDraggableCards(area);
    }
    const c = cartoesDe(i);
    if (c && c.tipo === 'progressivo') updateProgressHints(i);
    if (c && c.tipo === 'ordem') escreverNaFaixa(i);
    if (c && c.tipo === 'pedido') mostrarPedido(i);
    if (c && c.tipo === 'completar') mostrarCompletar(i);
    if (c && c.tipo === 'escolha') mostrarEscolha(i);
    if (c && c.tipo === 'silabas') mostrarSilabas(i);
    if (c && c.tipo === 'separar') mostrarSeparar(i);
    const cenaR = cenaDe(i);
    if (cenaR && typeof cenaR.aoReiniciar === 'function') cenaR.aoReiniciar(apiDaPagina(i));   // ex.: a flecha volta para o arco
    renderScene(i);
    if (!opcoes.silencioso) {
        playSound('wordPop');
        const frame = document.getElementById(`frame-${i}`);
        if (frame) {
            const ripple = document.createElement('div');
            ripple.className = 'lens-ripple';
            frame.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }
    }
}

function reiniciarLivro() {
    stopReadingPage();
    closePhonicsCard();
    for (let i = 0; i < totalPages; i++) {
        reiniciarPagina(i, { silencioso: true });
    }
    salvarPreferencia(chaveProgressoLivro(), '0');
    if (!RASCUNHO) try {
        const ultRaw = localStorage.getItem('cv-ultimo-livro');
        if (ultRaw) {
            const ult = JSON.parse(ultRaw);
            if (ult.parte === LIVRO.parte) {
                ult.pagina = 0;
                localStorage.setItem('cv-ultimo-livro', JSON.stringify(ult));
            }
        }
    } catch (e) {}
    goToPage(0);
    playSound('fanfare');
}

/* Troca de página. options.animate === false: sem virada (abrir por ?page=N);
   options.virada: a virada que o dedo começou (initViradaPeloDedo), completada daqui em diante. */
function goToPage(index, options = {}) {
    if (index < 0 || index >= totalPages || index === currentPage || (isTurning && !options.virada)) {
        if (options.virada) { options.virada.remover(); isTurning = false; }
        return;
    }
    closePhonicsCard();
    fecharDesafio();
    stopReadingPage();
    pausaDaLeitura = null;

    const animate = options.animate !== false;
    if (animate) playSound('pageFlip');

    const oldSection = document.getElementById(`page-${currentPage}`);
    const newSection = document.getElementById(`page-${index}`);
    const forward = index > currentPage;
    // A camada da virada é montada antes da troca (copia a página antiga como ela está)
    const virada = options.virada || (animate ? prepararVirada(oldSection, newSection, forward) : null);
    const showNew = () => {
        oldSection.classList.add('page-hidden');
        newSection.classList.remove('page-hidden');
        const scroller = newSection.querySelector('.page-text-scroll');
        if (scroller) scroller.scrollTop = 0;
    };

    currentPage = index;
    if (index > 0) {
        salvarPreferencia(chaveProgressoLivro(), String(index));
        if (!RASCUNHO) try {
            const ultimo = {
                obra: LIVRO.obra,
                parte: LIVRO.parte,
                totalPartes: LIVRO.totalPartes,
                posfacio: !!LIVRO.posfacio,
                pagina: index,
                totalPaginas: totalPages,
                url: enderecoNoIdioma(window.location.pathname, PT),   // o idioma fica na preferência, não no "Continuar"
                data: Date.now()
            };
            localStorage.setItem('cv-ultimo-livro', JSON.stringify(ultimo));
        } catch (e) {}
    }
    // A página real troca já (por baixo da camada, que cobre o livro até a folha pousar)
    showNew();
    if (virada) {
        isTurning = true;
        const fim = options.virada
            ? virada.animar(1, Math.max(200, TURN_MS * 0.8 * (1 - virada.progresso)), curvaSaida)
            : virada.animar(1, TURN_MS, curvaSuave);
        fim.then(() => {
            virada.remover();
            isTurning = false;
            updateScrollHint(currentPage);
        });
    }
    updateScrollHint(currentPage);

    document.getElementById('btn-prev').disabled = currentPage === 0;
    document.getElementById('btn-next').disabled = currentPage === totalPages - 1;
    document.getElementById('nav-flut-prev').disabled = currentPage === 0;
    document.getElementById('nav-flut-next').disabled = currentPage === totalPages - 1;
    atualizarContadores();

    renderPaginationDots();

    // Aquece o cache com todas as ilustrações desta página e da próxima (e as falas gravadas das atividades)
    aquecerFalas(currentPage);
    aquecerEnciclopedia(currentPage);
    warmImages(allSceneSrcs(currentPage));
    if (currentPage + 1 < totalPages) {
        warmImages(allSceneSrcs(currentPage + 1));
        aquecerEnciclopedia(currentPage + 1);
    }
    if (window.CVColaboracao && window.CVColaboracao.aoIrParaPagina) {
        window.CVColaboracao.aoIrParaPagina(currentPage);
    }
    if (window.CVContador) window.CVContador.aoIrParaPagina();   // avanço na parte, em totais anônimos
}

function nextPage() {
    if (currentPage < totalPages - 1) goToPage(currentPage + 1);
}

function prevPage() {
    if (currentPage > 0) goToPage(currentPage - 1);
}

/* =====================================================================
   IDIOMA E LETRAS MAIÚSCULAS (barra do topo)
   ===================================================================== */

/* Textos fixos da moldura: data-ui (texto), data-ui-title e data-ui-aria */
function traduzirInterface() {
    document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = ui(el.dataset.ui); });
    document.querySelectorAll('[data-ui-title]').forEach(el => { el.title = ui(el.dataset.uiTitle); });
    document.querySelectorAll('[data-ui-aria]').forEach(el => el.setAttribute('aria-label', ui(el.dataset.uiAria)));
    document.getElementById('parte-rotulo').textContent = rotuloDaParte();
    document.getElementById('titulo-obra').textContent = obraNoIdioma();
    document.getElementById('autor-obra').textContent = t(LIVRO.autor) || '';
    document.getElementById('link-biblioteca').setAttribute('href', enderecoNoIdioma('../index.html'));
    if (!RASCUNHO) document.title = tituloDaAba();
    atualizarContadores();
    document.querySelectorAll('[data-idioma]').forEach(btn => {
        const ativo = btn.dataset.idioma === idioma;
        btn.classList.toggle('idioma-ativo', ativo);
        btn.setAttribute('aria-pressed', String(ativo));
    });
    setReadingPageUI(isReadingPage);
    renderPaginationDots();
    atualizarBotaoMaiusculas();
    atualizarBotaoNivel();
    atualizarBotaoBarras();
    if (window.CVColaboracao) window.CVColaboracao.aoMudarIdioma();
}

/* Cartões da página no idioma atual. Se a tradução troca as palavras (cartões em ordem), a bandeja
   é refeita e a brincadeira daquela página recomeça. */
function traduzirCartoes(i) {
    const c = cartoesDe(i);
    const area = document.getElementById(`cartoes-${i}`);
    if (!c || !area) return;
    // Completar: a faixa e as letras são refeitas no idioma atual (uma tradução pode trazer as suas palavras e letras)
    if (c.tipo === 'completar') { mostrarCompletar(i); return; }
    if (c.tipo === 'escolha') { mostrarEscolha(i); return; }
    if (c.tipo === 'silabas') { mostrarSilabas(i); return; }
    if (c.tipo === 'separar') { if (pageState[i]) { pageState[i].espacos = new Set(); pageState[i].encaixando = false; } mostrarSeparar(i); return; }
    const ids = Array.from(area.querySelectorAll('.draggable-card')).map(card => card.dataset.id).sort().join('|');
    if (ids !== c.itens.map(item => item.id).sort().join('|')) {
        pageState[i] = { usados: new Set(), ultimo: null };
        area.innerHTML = montarCartoes(i);
        initDraggableCards(area);
        if (c.tipo === 'progressivo') updateProgressHints(i);
        if (c.tipo === 'pedido') mostrarPedido(i);
        renderScene(i);
        return;
    }
    area.querySelectorAll('.draggable-card').forEach(card => {
        const item = itemDe(i, card.dataset.id);
        if (!item) return;
        card.dataset.word = t(item.palavra);
        const rotulo = card.querySelector('span.font-display');
        if (rotulo) rotulo.textContent = t(item.palavra);
    });
    if (c.tipo === 'ordem') escreverNaFaixa(i);
    if (c.tipo === 'pedido') mostrarPedido(i);
}

/* Refaz os textos de uma página no idioma atual (a cena e o progresso continuam como estão) */
function traduzirPagina(i) {
    const page = document.getElementById(`page-${i}`);
    const cena = cenaDe(i);
    montarFalas(i);
    page.querySelector('.page-text-inner').outerHTML = montarConteudoDoTexto(i);
    marcarPalavrasDeAcao(i);
    sincronizarBotoesTitulo();
    page.setAttribute('aria-label', ui('secaoPagina', i + 1));
    document.getElementById(`scene-bg-${i}`).alt = t(cena.alt) || paginaNoIdioma(i).titulo || '';
    page.querySelectorAll('.scene-hotspot').forEach(h => {
        const def = (cena.hotspots || [])[Number(h.dataset.hotspot)];
        if (def) h.title = t(def.titulo || def.palavra || '');
    });
    traduzirCartoes(i);
    const btnRe = page.querySelector(`[data-reiniciar-pagina="${i}"]`);
    if (btnRe) {
        btnRe.title = ui('reiniciarPaginaTitulo');
        btnRe.setAttribute('aria-label', ui('reiniciarPagina'));
    }
    atualizarRotulosDaLente(i, sceneFor(i).badge);
    traduzirCena(i);
}

function aplicarIdioma() {
    const def = IDIOMAS[idioma];
    document.documentElement.lang = def.lang;
    vozEscolhida = lerPreferencia(chavePrefVoz()) || '';
    carregarVozesDoAparelho();
}

/* Toque numa bandeirinha: carrega a tradução da parte e troca os textos sem sair da página */
function trocarIdioma(codigo, botao) {
    if (!IDIOMAS[codigo] || codigo === idioma) return;
    if (!idiomaLiberado(codigo)) {
        abrirPortao(codigo, false).then(ok => { if (ok) trocarIdioma(codigo, botao); });
        return;
    }
    carregarTraducao(codigo).then(() => {
        closePhonicsCard();
        fecharDesafio();
        stopReadingPage();
        idioma = codigo;
        salvarPreferencia(PREF_IDIOMA, codigo);
        sincronizarEndereco();
        aplicarIdioma();
        for (let i = 0; i < totalPages; i++) traduzirPagina(i);
        traduzirInterface();
        aquecerFalas(currentPage);
        // Modo Desafio: os quadros já foram refeitos por traduzirPagina; fora do português, avisa
        if (modoDesafio && window.CamadaDesafios) window.CamadaDesafios.aoTrocarIdioma();
        updateScrollHint(currentPage);
        playSound('wordPop');
    }, () => {
        // Esta parte ainda não tem tradução neste idioma
        playSound('hint');
        nudge(botao);
        avisarSemTraducao(codigo);
    });
}

/* Aviso gentil, no idioma escolhido, de que esta parte ainda está só em português (pedido do humano,
   2026-10-26). A escolha do idioma continua guardada: as outras partes abrem traduzidas. */
function avisarSemTraducao(codigo) {
    const texto = IDIOMAS[codigo] && IDIOMAS[codigo].ui.semTraducao;
    if (!texto || RASCUNHO) return;
    document.getElementById('aviso-sem-traducao')?.remove();
    const aviso = document.createElement('div');
    aviso.id = 'aviso-sem-traducao';
    aviso.setAttribute('role', 'status');
    aviso.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] bg-amber-950/95 text-amber-100 border-2 border-amber-400 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center gap-3 backdrop-blur-sm';
    aviso.innerHTML = `
        <span class="font-display font-semibold text-xs sm:text-sm">${escapeHtml(texto)}</span>
        <button type="button" class="text-amber-300 hover:text-white p-1 text-sm leading-none" aria-label="OK">✕</button>
    `;
    aviso.querySelector('button').addEventListener('click', () => aviso.remove());
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 8000);
}

/* =====================================================================
   PORTÃO DO ADULTO (pedido do humano, 2026-10-26)
   Na primeira abertura de uma obra neste aparelho, um aviso pede que um adulto leia o livro antes
   (ou junto) e libere informando o ano em que nasceu (decisão do humano, 2026-12-30; antes era uma
   conta de cabeça, que cansava e afastava leitores). O ano é conferido aqui mesmo e esquecido: nunca
   vai para o armazenamento, o contador, o endereço ou o console. O adulto escolhe liberar só o português ou
   todos os idiomas; um idioma ainda não liberado pede o aviso de novo. É ciência informada, não
   segurança: o texto não promete que só adultos passam. Fica guardado por obra (vale para todas as
   partes) em cv-adulto-v<versão>-<obra>, com 'pt' ou 'todos'. Mudou o texto do aviso de um jeito que
   todos precisam ler de novo? Suba VERSAO_PORTAO. Rascunhos e ?adulto=1 (testes) não pedem.
   ===================================================================== */
const VERSAO_PORTAO = 1;
const CONTATO = 'geraldotfilho@gmail.com';

const TEXTOS_PORTAO = {
    'pt-BR': {
        titulo: '👋 Chame um adulto, por favor!',
        paragrafos: [
            'Este livro foi feito para a criança ler <strong>junto com um adulto</strong>. Antes de liberar, recomendamos que você leia a história uma primeira vez, sozinho ou com a criança, para ver se ela combina com a sua família.',
            'Adaptamos os clássicos com cuidado: sem violência como centro da história, sem humilhação como piada, sem medo gratuito e sem preconceito. Mas cada família tem os seus valores, e quem melhor conhece a criança é você.',
            'Usamos inteligência artificial para ajudar no texto, nas ilustrações e nas vozes, sempre com revisão humana em português. <strong>As traduções para inglês, francês e espanhol foram feitas com IA e ainda não foram revisadas por falantes nativos</strong>: podem ter erros ou frases estranhas.',
            (email) => `Projeto gratuito, oferecido como está, sem garantias. Encontrou algo errado ou inadequado? Escreva para <a href="mailto:${email}?subject=Cl%C3%A1ssicos%20Vivos">${email}</a>. <a href="../sobre.html">Saiba mais sobre o projeto</a>.`
        ],
        ano: 'Para liberar, em que ano você nasceu?', continuar: 'Continuar',
        sigilo: 'O ano não é guardado nem sai deste aparelho.',
        anoInvalido: 'Não entendemos esse ano. Escreva os quatro números, por favor.',
        chameAdulto: 'Este passo é para um adulto. Chame alguém com 18 anos ou mais para liberar o livro com você.',
        escolha: 'Liberar quais idiomas neste aparelho?', soPt: 'Só o português', todos: 'Todos os idiomas',
        voltar: 'Voltar à biblioteca', agoraNao: 'Agora não'
    },
    en: {
        titulo: '👋 Please call a grown-up!',
        paragrafos: [
            'This book is meant for children to read <strong>together with an adult</strong>. Before unlocking it, we recommend that you read the story once, on your own or with the child, to check that it suits your family.',
            'We adapt the classics with care: no violence at the centre of the story, no humiliation as a joke, no needless fear and no prejudice. But every family has its own values, and you know your child best.',
            'We use artificial intelligence to help with the text, the illustrations and the voices, always with human review in Portuguese, the original language. <strong>The English, French and Spanish translations were made with AI and have not yet been reviewed by native speakers</strong>: they may contain mistakes or odd sentences.',
            (email) => `A free project, offered as it is, without warranties. Found something wrong or inappropriate? Write to <a href="mailto:${email}?subject=Cl%C3%A1ssicos%20Vivos">${email}</a>. <a href="../sobre.html">Learn more about the project</a>.`
        ],
        ano: 'To unlock, what year were you born?', continuar: 'Continue',
        sigilo: 'The year is not saved and never leaves this device.',
        anoInvalido: 'We could not understand that year. Please type all four digits.',
        chameAdulto: 'This step is for a grown-up. Please ask someone aged 18 or over to unlock the book with you.',
        escolha: 'Which languages should be unlocked on this device?', soPt: 'Portuguese only', todos: 'All languages',
        voltar: 'Back to the library', agoraNao: 'Not now'
    },
    fr: {
        titulo: '👋 Appelle un adulte, s’il te plaît !',
        paragrafos: [
            'Ce livre est fait pour que l’enfant lise <strong>avec un adulte</strong>. Avant de le débloquer, nous vous recommandons de lire l’histoire une première fois, seul ou avec l’enfant, pour vérifier qu’elle convient à votre famille.',
            'Nous adaptons les classiques avec soin : pas de violence au centre de l’histoire, pas d’humiliation pour faire rire, pas de peur gratuite ni de préjugés. Mais chaque famille a ses valeurs, et c’est vous qui connaissez le mieux votre enfant.',
            'Nous utilisons l’intelligence artificielle pour le texte, les illustrations et les voix, toujours avec une relecture humaine en portugais, la langue d’origine. <strong>Les traductions en anglais, en français et en espagnol ont été faites avec l’IA et n’ont pas encore été relues par des locuteurs natifs</strong> : elles peuvent contenir des erreurs ou des phrases étranges.',
            (email) => `Projet gratuit, proposé tel quel, sans garantie. Vous avez trouvé une erreur ou un contenu inadapté ? Écrivez à <a href="mailto:${email}?subject=Cl%C3%A1ssicos%20Vivos">${email}</a>. <a href="../sobre.html">En savoir plus sur le projet</a>.`
        ],
        ano: 'Pour débloquer, votre année de naissance :', continuar: 'Continuer',
        sigilo: 'L’année n’est pas conservée et ne quitte pas cet appareil.',
        anoInvalido: 'Nous n’avons pas compris cette année. Écrivez les quatre chiffres, s’il vous plaît.',
        chameAdulto: 'Cette étape est pour un adulte. Demande à une personne de 18 ans ou plus de débloquer le livre avec toi.',
        escolha: 'Quelles langues débloquer sur cet appareil ?', soPt: 'Portugais seulement', todos: 'Toutes les langues',
        voltar: 'Retour à la bibliothèque', agoraNao: 'Pas maintenant'
    },
    es: {
        titulo: '👋 ¡Llama a un adulto, por favor!',
        paragrafos: [
            'Este libro está pensado para que el niño lo lea <strong>junto con un adulto</strong>. Antes de desbloquearlo, le recomendamos leer la historia una primera vez, solo o con el niño, para ver si encaja con su familia.',
            'Adaptamos los clásicos con cuidado: sin violencia como centro de la historia, sin humillaciones como chiste, sin miedo gratuito y sin prejuicios. Pero cada familia tiene sus valores, y quien mejor conoce al niño es usted.',
            'Usamos inteligencia artificial para ayudar con el texto, las ilustraciones y las voces, siempre con revisión humana en portugués, el idioma original. <strong>Las traducciones al inglés, francés y español se hicieron con IA y todavía no las han revisado hablantes nativos</strong>: pueden tener errores o frases extrañas.',
            (email) => `Proyecto gratuito, ofrecido tal cual, sin garantías. ¿Encontró algo incorrecto o inadecuado? Escriba a <a href="mailto:${email}?subject=Cl%C3%A1ssicos%20Vivos">${email}</a>. <a href="../sobre.html">Más información sobre el proyecto</a>.`
        ],
        ano: 'Para desbloquear, ¿en qué año nació usted?', continuar: 'Continuar',
        sigilo: 'El año no se guarda ni sale de este aparato.',
        anoInvalido: 'No entendimos ese año. Escriba los cuatro números, por favor.',
        chameAdulto: 'Este paso es para un adulto. Llama a alguien de 18 años o más para desbloquear el libro contigo.',
        escolha: '¿Qué idiomas desbloquear en este aparato?', soPt: 'Solo portugués', todos: 'Todos los idiomas',
        voltar: 'Volver a la biblioteca', agoraNao: 'Ahora no'
    }
};

function chavePortao() {
    const obra = String(LIVRO.obra || 'livro').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    return `cv-adulto-v${VERSAO_PORTAO}-` + obra.replace(/[^a-z0-9]+/g, '-');
}

function idiomaLiberado(codigo) {
    if (RASCUNHO || new URLSearchParams(window.location.search).get('adulto') === '1') return true;
    const liberado = lerPreferencia(chavePortao());
    return liberado === 'todos' || (liberado === 'pt' && codigo === PT);
}

/* O ano informado no aviso: 'adulto' (completa 18 anos ou mais neste ano), 'menor' ou 'invalido'
   (incompleto, futuro ou de mais de 120 anos atrás) */
function conferirAnoDeNascimento(texto) {
    if (!/^\d{4}$/.test(texto)) return 'invalido';
    const idade = new Date().getFullYear() - Number(texto);
    if (idade < 0 || idade > 120) return 'invalido';
    return idade >= 18 ? 'adulto' : 'menor';
}

/* Mostra o aviso no idioma pedido. Resolve true se o idioma ficou liberado; false se o adulto
   escolheu só o português para um outro idioma ou fechou ("Agora não"). Na abertura do livro
   (`naAbertura`), não há "Agora não": o caminho de saída é voltar à biblioteca. */
function abrirPortao(codigo, naAbertura) {
    return new Promise(resolve => {
        document.getElementById('portao-adulto')?.remove();
        const tx = TEXTOS_PORTAO[codigo] || TEXTOS_PORTAO[PT];
        const def = IDIOMAS[codigo] || IDIOMAS[PT];
        const portao = document.createElement('div');
        portao.id = 'portao-adulto';
        portao.className = 'portao-fundo';
        portao.setAttribute('role', 'dialog');
        portao.setAttribute('aria-modal', 'true');
        portao.setAttribute('aria-labelledby', 'portao-titulo');
        portao.lang = def.lang;
        portao.innerHTML = `
            <div class="portao-cartao">
                <h2 id="portao-titulo" class="portao-titulo">${escapeHtml(tx.titulo)}</h2>
                ${tx.paragrafos.map(p => `<p>${typeof p === 'function' ? p(CONTATO).replace('../sobre.html', enderecoNoIdioma('../sobre.html', codigo)) : p}</p>`).join('')}
                <form class="portao-desafio" novalidate>
                    <label for="portao-ano">${escapeHtml(tx.ano)}</label>
                    <input id="portao-ano" type="text" inputmode="numeric" autocomplete="off" maxlength="4" aria-describedby="portao-sigilo portao-erro">
                    <button type="submit" class="portao-botao">${escapeHtml(tx.continuar)}</button>
                    <small id="portao-sigilo" class="portao-sigilo">🔒 ${escapeHtml(tx.sigilo)}</small>
                </form>
                <p id="portao-erro" class="portao-erro" aria-live="polite"></p>
                <div class="portao-escolha" hidden>
                    <p><strong>${escapeHtml(tx.escolha)}</strong></p>
                    <div class="portao-opcoes">
                        <button type="button" class="portao-botao" data-portao-liberar="pt">${escapeHtml(tx.soPt)}</button>
                        <button type="button" class="portao-botao" data-portao-liberar="todos">${escapeHtml(tx.todos)}</button>
                    </div>
                </div>
                ${naAbertura
                    ? `<a href="${enderecoNoIdioma('../index.html', codigo)}" class="portao-sair">${escapeHtml(tx.voltar)}</a>`
                    : `<button type="button" class="portao-sair" data-portao-fechar>${escapeHtml(tx.agoraNao)}</button>`}
            </div>
        `;
        const campo = portao.querySelector('#portao-ano');
        const erro = portao.querySelector('#portao-erro');
        const limparAno = () => { campo.value = ''; };
        const fechar = (ok) => {
            limparAno();
            window.removeEventListener('pagehide', limparAno);
            portao.remove();
            resolve(ok);
        };
        // Saiu pelo link: o botão Voltar do navegador não pode trazer o ano de volta
        window.addEventListener('pagehide', limparAno);

        campo.addEventListener('input', () => { campo.value = campo.value.replace(/\D/g, ''); });
        portao.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            const resultado = conferirAnoDeNascimento(campo.value);
            limparAno();
            if (resultado === 'adulto') {
                portao.querySelector('form').hidden = true;
                erro.textContent = '';
                portao.querySelector('.portao-escolha').hidden = false;
                portao.querySelector('[data-portao-liberar="todos"]').focus();
            } else {
                erro.textContent = resultado === 'menor' ? tx.chameAdulto : tx.anoInvalido;
                nudge(campo);
                campo.focus();
            }
        });
        portao.querySelectorAll('[data-portao-liberar]').forEach(btn => btn.addEventListener('click', () => {
            salvarPreferencia(chavePortao(), btn.dataset.portaoLiberar);
            fechar(idiomaLiberado(codigo));
        }));
        portao.querySelector('[data-portao-fechar]')?.addEventListener('click', () => fechar(false));

        document.body.appendChild(portao);
        campo.focus({ preventScroll: true });
    });
}

/* Na abertura do livro: se a obra (ou o idioma guardado) ainda não foi liberada neste aparelho */
function conferirPortaoNaAbertura() {
    if (idiomaLiberado(idioma)) return;
    stopReadingPage();
    abrirPortao(idioma, true).then(ok => {
        // O adulto liberou só o português, mas o livro abriu em outro idioma: volta para o português
        if (!ok) trocarIdioma(PT);
    });
}

function atualizarBotaoMaiusculas() {
    const btn = document.getElementById('btn-maiusculas');
    btn.setAttribute('aria-pressed', String(textoMaiusculo));
    btn.classList.toggle('maiusculas-ativo', textoMaiusculo);
    btn.title = ui(textoMaiusculo ? 'minusculas' : 'maiusculas');
    btn.setAttribute('aria-label', btn.title);
    document.getElementById('maiusculas-label').textContent = textoMaiusculo ? 'AA' : 'Aa';
}

/* Texto todo em MAIÚSCULAS: as letras de forma ajudam quem está começando a ler sozinho */
function aplicarMaiusculas() {
    document.body.classList.toggle('texto-maiusculo', textoMaiusculo);
    document.querySelectorAll('[data-etiqueta]').forEach(el => {
        el.textContent = etiquetaDaCapa(paginaNoIdioma(pageIndexOf(el)));
    });
    atualizarBotaoMaiusculas();
}

function alternarMaiusculas() {
    textoMaiusculo = !textoMaiusculo;
    salvarPreferencia(PREF_MAIUSCULAS, textoMaiusculo ? '1' : '0');
    aplicarMaiusculas();
    playSound('wordPop');
    updateScrollHint(currentPage);
}

/* =====================================================================
   MODO DESAFIO (segunda camada, para quem já lê sozinho; docs/DESAFIOS.md, AGENTS.md §2.9)
   Aqui ficam só os ganchos: o botão 🧩, a preferência e o carregamento sob demanda.
   O motor da camada (quadros, caderno e as 7 etapas) fica em assets/js/desafios.js (+ desafios.css),
   e os dados de cada parte em <livro>/desafios/parte-N.js (window.DESAFIOS). Nada disso é baixado
   com o modo desligado, e então o livro é exatamente o de sempre.
   Preferência: cv-nivel ('1' desligado, '2' ligado). Testes: ?nivel=2 (força, sem gravar) e ?desafio=1.
   ===================================================================== */
const PREF_NIVEL = 'cv-nivel';
const NIVEL_NA_URL = new URLSearchParams(window.location.search).get('nivel');
let modoDesafio = NIVEL_NA_URL ? NIVEL_NA_URL === '2' : lerPreferencia(PREF_NIVEL) === '2';
// Pasta de assets/ a partir do próprio <script src=".../assets/js/livro.js"> (padrão: ../assets/)
const ASSETS_BASE = ((document.querySelector('script[src*="assets/js/livro.js"]') || {}).getAttribute?.('src') || '../assets/js/livro.js').replace(/js\/livro\.js.*$/, '');

/* Quadro do desafio no fim da folha de texto (chamado por montarConteudoDoTexto; vazio com o modo desligado) */
function quadroDesafio(i) {
    return modoDesafio && window.CamadaDesafios ? window.CamadaDesafios.quadro(i) : '';
}

/* Fecha o caderno de desafios, se estiver aberto (troca de página, de idioma, Esc) */
function fecharDesafio() {
    if (window.CamadaDesafios) window.CamadaDesafios.fechar();
}

function atualizarBotaoNivel() {
    const btn = document.getElementById('btn-nivel');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(modoDesafio));
    btn.classList.toggle('nivel-ativo', modoDesafio);
    btn.title = ui(modoDesafio ? 'nivelDesligar' : 'nivelLigar');
    btn.setAttribute('aria-label', btn.title);
}

/* Carrega um <script>/<link> uma vez só (funciona em file:// e, pelo service worker, offline) */
const recursosCarregando = {};
function carregarRecurso(url, tipo) {
    if (!recursosCarregando[url]) {
        recursosCarregando[url] = new Promise((resolve, reject) => {
            const el = document.createElement(tipo === 'css' ? 'link' : 'script');
            if (tipo === 'css') { el.rel = 'stylesheet'; el.href = url; } else { el.src = url; }
            el.onload = resolve;
            el.onerror = () => { el.remove(); delete recursosCarregando[url]; reject(new Error('não carregou: ' + url)); };
            document.head.appendChild(el);
        });
    }
    return recursosCarregando[url];
}

/* O motor da camada (desafios.css + desafios.js); os dados da parte, quem pede é o próprio motor */
function carregarCamadaDesafios() {
    if (window.CamadaDesafios) return Promise.resolve(window.CamadaDesafios);
    return Promise.all([
        carregarRecurso(ASSETS_BASE + 'css/desafios.css', 'css').catch(() => {}),
        carregarRecurso(ASSETS_BASE + 'js/desafios.js', 'js')
    ]).then(() => window.CamadaDesafios);
}

/* Liga/desliga a camada. `doUsuario`: veio de um toque no 🧩 (mostra o aviso de "ligado") */
function aplicarModoDesafio(doUsuario) {
    document.body.classList.toggle('modo-desafio', modoDesafio);
    atualizarBotaoNivel();
    if (!modoDesafio) {
        if (window.CamadaDesafios) window.CamadaDesafios.desligar();
        return;
    }
    carregarCamadaDesafios().then(camada => {
        if (camada && modoDesafio) camada.ligar({ doUsuario });
    }, () => {});
}

function alternarModoDesafio() {
    modoDesafio = !modoDesafio;
    salvarPreferencia(PREF_NIVEL, modoDesafio ? '2' : '1');
    playSound('wordPop');
    aplicarModoDesafio(true);
}

/* =====================================================================
   EVENTOS (delegados: o HTML montado não tem onclick embutido)
   ===================================================================== */
function initEventos() {
    document.addEventListener('click', (e) => {
        const btnSeparar = e.target.closest('.separar-letra[data-separar-pos]');
        if (btnSeparar) {
            handleSeparar(Number(btnSeparar.dataset.separarPage), btnSeparar, e);
            return;
        }
        const btnComando = e.target.closest('[data-ouvir-comando]');
        if (btnComando) {
            falar(btnComando.dataset.ouvirComando);
            return;
        }
        const palavraAcao = e.target.closest('.palavra-acao');
        if (palavraAcao) {
            tocarPalavraDeAcao(palavraAcao);
            return;
        }
        const palavra = e.target.closest('.literacy-word');
        if (palavra) {
            speakWord(palavra, palavra.dataset.palavra, palavra.dataset.silabas, palavra.dataset.emoji);
            return;
        }
        const autofalanteTitulo = e.target.closest('.btn-titulo-falar');
        if (autofalanteTitulo) {
            comandarTitulo();
            return;
        }
        const autofalante = e.target.closest('.btn-par-falar');
        if (autofalante) {
            comandarParagrafo(autofalante);
            return;
        }
        const bandeira = e.target.closest('[data-idioma]');
        if (bandeira) {
            trocarIdioma(bandeira.dataset.idioma, bandeira);
            return;
        }
        const lente = e.target.closest('[data-lente]');
        if (lente) {
            const i = Number(lente.dataset.lente);
            if (!lensImaginationState[i] && lenteTrancada(i)) avisarLenteTrancada(i);
            else toggleLens(i, e);
            return;
        }
        const hotspot = e.target.closest('.scene-hotspot');
        if (hotspot) {
            tapHotspot(hotspot, e);
            return;
        }
        const escolher = e.target.closest('[data-escolher-voz]');
        if (escolher) {
            escolherVoz(escolher.dataset.escolherVoz);
            return;
        }
        const testar = e.target.closest('[data-testar-voz]');
        if (testar) {
            testarVoz(testar.dataset.testarVoz);
            return;
        }
        const vel = e.target.closest('[data-velocidade]');
        if (vel) {
            escolherVelocidade(vel.dataset.velocidade);
            return;
        }
        if (e.target.closest('[data-fechar-voz]') || e.target.id === 'painel-voz') {
            fecharPainelVoz();
            return;
        }
        const reiniciarBtn = e.target.closest('[data-reiniciar-pagina]');
        if (reiniciarBtn) {
            reiniciarPagina(Number(reiniciarBtn.dataset.reiniciarPagina));
            return;
        }
        const lerDeNovo = e.target.closest('[data-acao="ler-de-novo"]');
        if (lerDeNovo) {
            reiniciarLivro();
            return;
        }
        const continuarProg = e.target.closest('[data-continuar-progresso]');
        if (continuarProg) {
            goToPage(Number(continuarProg.dataset.continuarProgresso));
            return;
        }
        const nav = e.target.closest('[data-nav]');
        if (nav) {
            if (nav.dataset.nav === 'next') nextPage();
            else goToPage(Number(nav.dataset.nav));
        }
    });

    document.getElementById('btn-prev').addEventListener('click', prevPage);
    document.getElementById('btn-next').addEventListener('click', nextPage);
    document.getElementById('nav-flut-prev').addEventListener('click', prevPage);
    document.getElementById('nav-flut-next').addEventListener('click', nextPage);
    document.getElementById('btn-tts').addEventListener('click', toggleReadPageAloud);
    document.getElementById('btn-voz').addEventListener('click', abrirPainelVoz);
    document.getElementById('btn-sfx').addEventListener('click', toggleSoundEffects);
    document.getElementById('btn-fullscreen').addEventListener('click', toggleFullscreen);
    initBarras();
    document.getElementById('btn-maiusculas').addEventListener('click', alternarMaiusculas);
    document.getElementById('btn-nivel').addEventListener('click', alternarModoDesafio);
    document.getElementById('phonics-card').addEventListener('click', replayPhonicsWord);

    // Cartão de alfabetização: fecha só com toque FORA do cartão (no fundo escurecido) ou com Esc
    document.getElementById('phonics-modal').addEventListener('click', (e) => {
        if (e.target.id === 'phonics-modal') closePhonicsCard();
    });
    document.getElementById('enciclopedia-modal').addEventListener('click', (e) => {
        if (e.target.id === 'enciclopedia-modal') closeEnciclopediaCard();
    });
    document.getElementById('enc-fechar-x').addEventListener('click', closeEnciclopediaCard);
    document.getElementById('enc-fechar').addEventListener('click', closeEnciclopediaCard);
    document.getElementById('enc-ouvir').addEventListener('click', lerEnciclopedia);

    // Palavra de ação no texto (role="button"): Enter ou Espaço também tocam
    document.addEventListener('keydown', (e) => {
        const pa = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.palavra-acao');
        if (!pa) return;
        e.preventDefault();
        tocarPalavraDeAcao(pa);
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePhonicsCard();
            fecharPainelVoz();
            fecharDesafio();
            if (window.CVColaboracao) window.CVColaboracao.fecharModal();
        }
        if (document.querySelector('.phonics-backdrop.is-open') || document.getElementById('portao-adulto')) return;
        if (e.key === 'ArrowRight') nextPage();
        if (e.key === 'ArrowLeft') prevPage();
    });

    // Virar a página arrastando (a folha acompanha o dedo): initViradaPeloDedo, na seção da virada
    initViradaPeloDedo();
}

/* =====================================================================
   INICIALIZAÇÃO
   ===================================================================== */

/* =====================================================================
   AVISO DE ATUALIZAÇÃO DO PWA (M-9)
   ===================================================================== */
function monitorarAtualizacoesSW(reg) {
    if (!reg) return;

    function exibirAviso() {
        if (document.getElementById('sw-update-toast')) return;
        const toast = document.createElement('div');
        toast.id = 'sw-update-toast';
        toast.className = 'fixed bottom-4 right-4 z-50 bg-amber-950/95 text-amber-100 border-2 border-amber-400 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center gap-3 backdrop-blur-sm';
        toast.innerHTML = `
            <span class="font-display font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                <span class="text-base">✨</span>
                <span>${escapeHtml(ui('livroAtualizado'))}</span>
            </span>
            <button type="button" class="btn-chunky bg-amber-400 hover:bg-amber-300 text-amber-950 font-display font-bold text-xs sm:text-sm px-3 py-1 rounded-xl border border-amber-600 flex items-center gap-1">
                <i class="ph-bold ph-arrow-counter-clockwise"></i>
                <span>${escapeHtml(ui('atualizarBtn'))}</span>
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

    const abertoEm = Date.now();
    let atualizacaoPendente = false;
    let recarregando = false;

    function recarregarSeguro() {
        if (recarregando) return;
        try {
            const ultimo = Number(sessionStorage.getItem('cv-sw-reload') || 0);
            if (Date.now() - ultimo < 10000) { exibirAviso(); return; }
            sessionStorage.setItem('cv-sw-reload', String(Date.now()));
        } catch {}
        recarregando = true;
        window.location.reload();
    }

    function lidarComNovaVersao() {
        const modalAberto = !!document.querySelector('.phonics-backdrop.is-open');
        // Se acabou de abrir o livro ou está na capa sem leitura em andamento, aplica na hora sem incomodar
        if (!isReadingPage && !modalAberto && (currentPage === 0 || Date.now() - abertoEm < 8000)) {
            recarregarSeguro();
            return;
        }
        // No meio da leitura, não interrompe a criança: mostra o aviso e aplica ao voltar do segundo plano
        atualizacaoPendente = true;
        exibirAviso();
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
        if (document.visibilityState !== 'visible') return;
        if (atualizacaoPendente && !isReadingPage) { recarregarSeguro(); return; }
        checarAtualizacao();
    });
    window.addEventListener('online', () => checarAtualizacao(true));

    const tinhaControle = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (tinhaControle) lidarComNovaVersao();
    });
}

function iniciarLivro() {
    aplicarIdioma();
    montarLivro();
    for (let i = 0; i < totalPages; i++) marcarPalavrasDeAcao(i);   // "ZUP!", "BUM!"... tocáveis no texto
    if (idioma !== PT) for (let i = 0; i < totalPages; i++) traduzirCena(i);   // botões e letras dentro das gravuras
    traduzirInterface();
    aplicarMaiusculas();
    initEventos();
    carregarVozesGravadas();
    initArtFallbacks();
    renderPaginationDots();
    initDraggableCards();
    document.getElementById('btn-prev').disabled = true;

    for (let i = 0; i < totalPages; i++) {
        const c = cartoesDe(i);
        if (c && c.tipo === 'progressivo') updateProgressHints(i);
        if (c && c.tipo === 'pedido') mostrarPedido(i);
        if (c && c.tipo === 'completar') mostrarCompletar(i);
        if (c && c.tipo === 'escolha') mostrarEscolha(i);
        if (c && c.tipo === 'silabas') mostrarSilabas(i);
    if (c && c.tipo === 'separar') mostrarSeparar(i);
        renderCamadas(i);
        atualizarTrava(i);
        if (lensImaginationState[i]) updateLensUI(i, sceneFor(i).badge);   // página que abre na Imaginação
    }
    initTextScrolling();
    updateScrollHint(currentPage);
    warmImages(allSceneSrcs(0).concat(totalPages > 1 ? allSceneSrcs(1) : []));

    // Navegação direta e testes automatizados (?page=1&imag=1)
    const params = new URLSearchParams(window.location.search);
    const p = parseInt(params.get('page'));
    if (!isNaN(p) && p >= 0 && p < totalPages) {
        goToPage(p, { animate: false });
        if (params.get('imag') === '1' || params.get('imag') === 'true') {
            toggleLens(p, null, true);
        }
    }

    conferirPortaoNaAbertura();

    // Modo Desafio lembrado no aparelho (ou ?nivel=2): carrega a camada sob demanda
    if (modoDesafio) aplicarModoDesafio(false);

    // Contador anônimo de visitas, avanço e instalações (assets/js/contador.js); rascunhos não contam
    if (!RASCUNHO) {
        const contador = document.createElement('script');
        contador.async = true;
        contador.src = '../assets/js/contador.js';
        document.head.appendChild(contador);
    }

    // Colaboração (revisões do autor, sugestões e avaliações 0–5 estrelas no fim da parte)
    window.CVContexto = () => {
        const pag = paginaNoIdioma(currentPage);
        const obraSlug = String(LIVRO.obra || 'livro').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
        const pathLimpo = (enderecoNoIdioma(location.pathname, PT).match(/([^/]+\/parte-\d+\.html)$/) || [])[1] || location.pathname.replace(/^\/+/, '');
        return {
            obra: LIVRO.obra || 'Clássicos Vivos',
            parte: LIVRO.parte || 1,
            posfacio: !!LIVRO.posfacio,
            pagina: currentPage,
            paginaTotal: totalPages,
            capitulo: pag.capitulo || '',
            tituloPagina: pag.titulo || '',
            lente: lensImaginationState[currentPage] ? 'imag' : 'real',
            idioma,
            rascunho: RASCUNHO,
            slug: `${obraSlug}-parte-${LIVRO.parte || 1}`,
            arquivo: pathLimpo,
            urlPagina: location.href
        };
    };
    carregarRecurso(ASSETS_BASE + 'js/colaboracao.js', 'js').catch(() => {});

    // Leitura offline: registra o service worker quando servido por http(s) (ex.: GitHub Pages)
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register(LIVRO.serviceWorker || '../sw.js', { updateViaCache: 'none' }).then(reg => monitorarAtualizacoesSW(reg)).catch(() => {});
    }
}

/* Idioma da leitura: ?lang=en (testes), o do endereço (parte-N.en.html) ou o último escolhido no tablet; a tradução
   carrega antes de montar o livro */
function prepararIdioma() {
    const doEndereco = IDIOMAS[IDIOMA_DO_ENDERECO] ? IDIOMA_DO_ENDERECO : '';
    // Quem chega pelo Google sem idioma escolhido fica neste nas próximas partes; a escolha já guardada não muda
    if (doEndereco && !lerPreferencia(PREF_IDIOMA)) salvarPreferencia(PREF_IDIOMA, doEndereco);
    const pedido = new URLSearchParams(window.location.search).get('lang') || doEndereco || lerPreferencia(PREF_IDIOMA) || PT;
    const codigo = IDIOMAS[pedido] ? pedido : PT;
    return carregarTraducao(codigo).then(() => { idioma = codigo; }, () => {
        idioma = PT;
        if (codigo !== PT) domPronto.then(() => setTimeout(() => avisarSemTraducao(codigo), 600));
    });
}

const domPronto = new Promise(resolve => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resolve);
    else resolve();
});
Promise.all([prepararIdioma(), domPronto]).then(iniciarLivro);
