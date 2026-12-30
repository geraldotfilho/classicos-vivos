/* =====================================================================
   Clássicos Vivos — A página para adultos (sobre.html): traduções, abas e Modo Autor
   - O PORTUGUÊS mora no próprio sobre.html, uma vez só. Cada texto tem uma chave (`data-t`), e aqui ficam as
     traduções dessa chave (en, fr, es). Mudou o português? Mude a chave nos três idiomas.
   - Cada parte do acervo: título em `<letra>Nt` e resumo em `<letra>N` (q = Dom Quixote, r = Robin Hood, v = Viagem).
   - `npm run conferir:sobre` acusa chave que falta ou sobra, parte publicada fora do acervo, título diferente da
     capa do livro e número de páginas errado.
   - A bandeirinha e a lista de rascunhos são do i18n-site.js, que avisa a troca de idioma por `cv-idioma-mudou`.
   ===================================================================== */
(function () {
    'use strict';

    const TEXTOS = {
        en: {
            parte: (n, p) => `${n === 'posfacio' ? 'Afterword' : `Part ${n}`} · ${p} pages`,
            abasAria: 'Sections of this page',
            aba1: 'How it works', aba2: 'Our recipe', aba3: 'Collection', aba4: 'Who makes it',

            intro: 'An open library of digital books that brings children closer to the great classics of literature. The stories are illustrated, narrated and made to be touched, on a tablet, side by side with an adult.',
            fato1a: '3 classics', fato1b: '17 parts and an afterword',
            fato2a: 'Ages 5 to 8', fato2b: 'Journey: 6 to 10',
            fato3a: 'Free', fato3b: 'no adverts, no sign-up',
            fato4a: 'Offline', fato4b: 'once downloaded',
            irEstante: 'Go to the bookshelf',

            avisoTitulo: 'Before you start',
            aviso1: '<strong>Read together.</strong> These books are made for a child to read with an adult. Read each story first, or with the child, and see whether it fits your family’s values.',
            aviso2: '<strong>The first time.</strong> When a classic is opened for the first time on a device, a notice asks an adult for their year of birth and lets them choose between Portuguese only or all languages.',
            aviso3: '<strong>Made with artificial intelligence.</strong> It takes part in the text, the illustrations and the voices, with human review in Portuguese. <strong>The translations have not yet been reviewed by native speakers</strong> and may contain mistakes or odd sentences.',
            privTitulo: 'Privacy: what we count and what you send',
            priv1: '<strong>What we count:</strong> to see how far the project reaches, we add up visits, installs, and how many readings of each part are started, reach the middle and are finished. These are anonymous totals (GoatCounter), with no cookies and no way of knowing who was reading. Visits carry only general details, such as the country, the type of browser, the screen size and the site the visit came from.',
            priv2: '<strong>Without internet:</strong> anything read offline is noted on the device, for up to 60 days, and is counted when the connection returns. The page where the child stopped never leaves the device.',
            priv3: '<strong>What you send:</strong> if an adult gives stars, leaves a comment or sends a suggestion, we receive what they wrote (name and email are optional). Stars are sent with a random code for the device, so that the same rating is not counted twice.',
            priv4: '<strong>The year of birth:</strong> the first-time notice asks what year the adult was born. The year is checked on the device itself: it is neither saved nor sent. All that is saved is that the classic was unlocked, and whether in Portuguese only or in all languages.',

            ajudaTitulo: 'How the books help children read',
            ajudaTodos: 'In every book',
            aj1t: '🔊 Guided reading', aj1: 'The Listen button tells the story and highlights each sentence as it is read, so the child can follow along.',
            aj2t: '💬 Words that open up', aj2: 'Tapping a highlighted word shows its syllables and how it sounds. In Journey to the Centre of the Earth, it opens a Mini Encyclopedia with photos.',
            aj3t: '👆 Play from the story', aj3: 'Dressing the knight, putting words in order, counting goats: each activity helps a character and changes the scene. No points and no clock.',
            aj4t: '🔠 Capital letters', aj4: 'One tap turns the whole text into CAPITAL LETTERS, for children who are just starting to read.',
            ajudaObra: 'And each classic has its own way',
            ob1t: '👓 Don Quixote', ob1: 'Two lenses: the scene as it is, or as Don Quixote imagines it. And, for children who already read alone, a Challenge Mode (only in Portuguese for now).',
            ob2t: '🎵 Robin Hood', ob2: 'Original songs, written for the story, with the words on screen to sing along.',
            ob3t: '🔬 Journey to the Centre of the Earth', ob3: 'Nine science and maths labs to try out between chapters.',

            usoTitulo: 'How to use it on a tablet',
            uso1: '<strong>Read without internet.</strong> On the bookshelf, open a collection and tap Download on the part you want. It will then open anywhere. Offline, recordings you have already heard will play; for the rest, the device’s own voice reads.',
            uso2: '<strong>Install it as an app.</strong> In Chrome on Android, open the menu and tap “Add to Home screen”. On an iPad, tap Share and then “Add to Home Screen”.',
            uso3: '<strong>Choose the voice.</strong> At the top of the book, switch between the recorded narration and the device voices, at normal or slow speed.',
            uso4: '<strong>Start anywhere.</strong> Tap a sentence and the reading begins there.',
            uso5: '<strong>Switch to capital letters.</strong> The Aa button puts the whole text in capitals, and another tap brings it back.',
            uso6: '<strong>Change the language.</strong> The flags change the text and the voice, and your choice applies to the whole library. Where there is no translation yet, the book stays in Portuguese.',
            uso7: '<strong>Turn on Challenge Mode.</strong> In Don Quixote, the puzzle piece brings riddles for readers aged 8 to 10 (in Portuguese for now).',
            uso8: '<strong>Play again.</strong> The Restart button takes the page’s activities back to the beginning.',
            usoNota: 'The books were designed for tablets, upright or sideways. They also work on phones and computers.',
            prox2: 'See our recipe',

            recTitulo: 'Our recipe for adapting a classic',
            recIntro: 'How a work of hundreds of pages becomes a book that a 6-year-old understands and wants to read again. Here are our commitments, the path each part follows and the role of artificial intelligence.',
            pilTitulo: 'Six commitments',
            pil1t: '🏛️ True to the spirit of the work', pil1: 'We shorten, merge and sometimes add scenes, without losing the thread of the story, the humour or the author’s big questions.',
            pil2t: '🛡️ Protecting childhood', pil2: 'Out go explicit violence, cruelty, humiliation as a joke, prejudice and needless fear. Danger and conflict stay, at a child’s size.',
            pil3t: '📏 Text for a 6-year-old', pil3: 'Short, direct sentences with everyday words. Difficult words that matter stay, and the story itself explains them.',
            pil4t: '🎯 Play with a purpose', pil4: 'Every activity grows out of the plot and practises something. No scoreboard, no lost lives and no red “wrong”.',
            pil5t: '🔎 Checked facts', pil5: 'What we say about science, history and the authors is researched, and the source is noted in the project.',
            pil6t: '👦 Read by a child', pil6: 'Before the final version, father and son read the book on the tablet. The child has the last word.',
            fluTitulo: 'How each part is made',
            fluIntro: 'There are six steps and two stops for unhurried reading. In each one, we show what artificial intelligence does (🤖) and what a person decides (👤).',
            e1t: 'The map of the work', e1: 'The original, in the public domain, is studied from beginning to end. We choose the episodes and divide the story into parts, each with a beginning, a middle and an end.',
            e1i: '🤖 Claude and Gemini compare the plan with the original text and research the sources.', e1h: '👤 Geraldo decides what goes in and what stays out, and approves the plan.',
            e2t: 'The text in Portuguese', e2: 'The story is written chapter by chapter, at the pace of someone reading aloud, with key words highlighted.',
            e2i: '🤖 Claude and Gemini write and revise, following the style rules of each classic.', e2h: '👤 Geraldo reads, comments passage by passage and decides what changes.',
            e3t: 'The activities', e3: 'Syllables, letters, counting, word order: each activity helps a character. In Journey to the Centre of the Earth, they become labs.',
            e3i: '🤖 AI proposes the activities with a literacy teacher’s eye and helps with the programming.', e3h: '👤 Geraldo tries them out and removes anything that is mere decoration.',
            p1t: '🛑 Stop: the father reads alone', p1: 'The draft is read on the tablet, from start to finish, before the final art. If the story does not hold up without pictures, it goes back a step.',
            e4t: 'The illustrations', e4: 'Each classic has its own style: watercolour in Don Quixote, cut paper in Robin Hood and modelling clay in Journey to the Centre of the Earth.',
            e4i: '🤖 The images are generated with Google’s Nano Banana, from detailed descriptions and scenes already approved.', e4h: '👤 Each scene is compared with the text. Any that does not match is redone.',
            p2t: '🛑 Stop: the child’s turn', p2: 'Geraldo reads the illustrated book with his son and notices where he laughs, where he gets lost and what he wants to touch again. After that, the text is closed.',
            e5t: 'The voices and the songs', e5: 'One voice tells the story, and the main characters have voices of their own. The highlighted sentences follow the reading.',
            e5i: '🤖 The voices come from Gemini, the songs from Lyria, and a program checks that no word was cut off.', e5h: '👤 Geraldo approves the song lyrics, listens and asks for a new recording of anything that did not sound right.',
            e6t: 'The other languages', e6: 'Only once the Portuguese is ready. The translation recreates the syllables, rhymes and wordplay of each language.',
            e6i: '🤖 AI translates, revises and checks that nothing was left behind.', e6h: '👤 What is missing is a reader who grew up with the language. You can help.',
            iaTitulo: '💡 Our philosophy on artificial intelligence',
            ia1: 'This project was born from a father who loves books and children’s education, with no claim to match the quality of a professional publishing house. We make everything independently, by hand and with deep humility, guided by the sincere wish to bring children closer to great stories.',
            ia2: 'Along the way, <strong>we recognise artificial intelligence, in all honesty, as our co-author</strong>. Creativity, a feeling for teaching, affection and the protection of childhood guide every decision, and that is human. But without AI it would be impossible to find the time and energy to make all this in the middle of everyday life.',
            natTitulo: '🌍 Did you grow up speaking English, French or Spanish?',
            nat1: 'The books are written in Portuguese and translated with artificial intelligence. Read a story before sharing it with children and tell us what sounded odd: a word, a rhyme, a custom that does not fit.',
            natBtn: 'See how to write to us',
            prox3: 'See the collection',

            aceTitulo: 'Collection',
            aceIntro: 'Three complete classics, all narrated. Tap a cover to open the book.',
            nomeQuixote: 'Don Quixote of La Mancha', autQuixote: 'by Miguel de Cervantes',
            desQuixote: 'The gentleman who read too many stories sets out into the world with his friend Sancho, and his imagination transforms everything he sees.',
            fiQ1: '👧 Ages 5 to 8', fiQ2: '🎨 Watercolour', fiQ3: '🌍 Portuguese, English, French and Spanish',
            vol1: 'First volume (1605)', vol2: 'Second volume (1615)',
            q1t: 'The Knight of Super Imagination', q1: 'The old suit of armour, Rocinante the horse, loyal Sancho Panza and the duel with the windmills.',
            q2t: 'Woolly Armies and the Magic Helmet', q2: 'The tumble at the windmills, supper with the goatherds, the battle of the sheep and a helmet that shines in the rain.',
            q3t: 'The Sierra Morena and Princess Micomicona', q3: 'A lost suitcase in the mountains, lovesick somersaults, a letter for Dulcinea and Princess Micomicona.',
            q4t: 'The Helmet, the Basin and the Enchanted Cage', q4: 'The basin that becomes a helmet, the enchanted cage, Sancho’s picnic, a runaway goat and the way home.',
            q5t: 'The Famous Book and the Knight of the Lions', q5: 'The book that tells the two friends’ adventures, the Knight of the Mirrors and the lion that yawned.',
            q6t: 'The Puppet Show, the Boat and the Flying Horse', q6: 'A fortune-telling monkey, a puppet show, an enchanted boat and a flight on a wooden horse.',
            q7t: 'Sancho, Governor of the Island', q7: 'Sancho governs an island with no sea, solves detective cases and misses his friend.',
            q8t: 'The Knight of the White Moon', q8: 'The first sight of the sea, a talking bronze head and the duel with the Knight of the White Moon.',
            nomeRobin: 'Robin Hood', autRobin: 'after Howard Pyle and the traditional legends',
            desRobin: 'Robin, Marian and the Green Band face the Sheriff’s unfair tax with cleverness, songs and the help of the people.',
            fiR1: '👧 Ages 5 to 8', fiR2: '🎨 Cut paper', fiR3: '🌍 Portuguese, English and Spanish',
            r1t: 'The Secret of Sherwood Forest', r1: 'The Sheriff’s unfair tax, the duel on the bridge with Little John and the rescue of the flour.',
            r2t: 'The Golden Arrow and the Rescue in the Tower', r2: 'The archery contest, the Golden Arrow and the rescue of Clara Scarlet from the tower.',
            r3t: 'The Butcher and the Castle Kitchen', r3: 'Robin dressed as a butcher, Little John in disguise at the games and a wooden-spoon duel in the kitchen.',
            r4t: 'Cauã’s Song', r4: 'Cauã the singer spreads the story of the Green Band, and nobody can lock up a good song.',
            r5t: 'The Power of the Song', r5: 'Maid Marian rallies the villages, and the people climb the hill to the palace with lanterns.',
            r6t: 'The Hooded Guest and the New Laws', r6: 'The hooded visitor, the evidence on the table, fairer laws and a great party for everyone.',
            nomeViagem: 'Journey to the Centre of the Earth', autViagem: 'by Jules Verne',
            desViagem: 'A note in code leads Axel, his uncle and Hans the guide into a volcano. Along the way, the child does the experiments too.',
            fiV1: '🧒 Ages 6 to 10', fiV2: '🎨 Modelling clay', fiV3: '🔬 9 labs (in Portuguese)', fiV4: '🌍 Portuguese, English and French',
            v1t: 'The Paper That Fell from the Book', v1: 'A note in code, a big question (is it hot or cold in the middle of the Earth?) and the climb down into the volcano.',
            v2t: 'Inside the Rock', v2: 'Glittering tunnels, fossils in the walls, Hans’s Stream and the voice in the wall.',
            v3t: 'What Lay Down Below', v3: 'The underground sea, the giant mushrooms, the ball of fire and the mystery of the compass.',
            v4t: 'Who Made Us Up?', v4: 'Who Jules Verne was, what the world was like in 1864, and the 1867 engravings next to ours.',
            seguirTitulo: 'What comes next',
            novaSelo: 'Next adaptation', novaNome: 'A New Journey to the Centre of the Earth',
            novaDesc: 'Bound for Antarctica: a new story, inspired by Jules Verne, with other characters and the science of our time. Its place on the shelf is already saved. The story is still to be written.',
            rasTitulo: 'Books in progress',
            rasIntro: 'Would you like to read before publication? Turn on the switch to see the drafts. They are only in Portuguese and may have provisional text and illustrations still on their way.',
            rasChave: 'Show the drafts',
            prox4: 'Meet the maker',

            quemTitulo: 'Who makes Clássicos Vivos',
            citacao: '“Geraldo Travassos — proud native of Pernambuco (Brazil), passionate father, hungry for knowledge, lover of books, fan of science, advocate of respectful education, and technology enthusiast.”',
            bio: 'Clássicos Vivos was born from a father’s wish to bring his son closer to the greatest treasures of literature, in a lively and gentle way. The classics often stay out of children’s reach, because of old-fashioned language or needless violence. Geraldo joined his love of books and technology to create a library open to every family.',
            conTitulo: 'Talk to us',
            conIntro: 'Found a mistake, an odd translation or something that does not seem right for children? Choose whichever way is easiest for you.',
            con1t: '✏️ Inside the book', con1: 'Tap the pencil at the bottom of the page twice. Your suggestion arrives with the right book and page. At the end of each part, you can also give stars and leave a comment.',
            con2t: '✉️ By email', con2: 'To report a problem, propose a partnership or talk about books and education. If it is a mistake, please tell us the book, part, page and language.',
            con2b: 'Write an email',
            con3t: '🛠️ On GitHub', con3: 'For programmers and anyone already on GitHub: open an Issue or send a contribution.',
            con3b: 'Open GitHub',
            licTitulo: '🕊️ An open project',
            lic1: 'Use, copy, share and readapt as you like: it is free as in freedom! Just keep the credit to <strong>Clássicos Vivos</strong>. The texts and illustrations are licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, and the code under the <a href="https://github.com/geraldotfilho/classicos-vivos/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT licence</a>.',
            lic2: 'As other people may copy and change the books, the official version is the one published at <strong>geraldotfilho.github.io/classicos-vivos</strong>. It is a personal, free project, offered as it is, without warranties.'
        },

        fr: {
            parte: (n, p) => `${n === 'posfacio' ? 'Postface' : `Partie ${n}`} · ${p} pages`,
            abasAria: 'Sections de cette page',
            aba1: 'Le principe', aba2: 'Notre recette', aba3: 'Catalogue', aba4: 'Qui le fait',

            intro: 'Une bibliothèque ouverte de livres numériques qui rapproche les enfants des grands classiques de la littérature. Les histoires sont illustrées, racontées et faites pour être touchées du doigt, sur tablette, à côté d’un adulte.',
            fato1a: '3 œuvres', fato1b: '17 parties et une postface',
            fato2a: '5 à 8 ans', fato2b: 'Voyage : de 6 à 10',
            fato3a: 'Gratuit', fato3b: 'sans publicité ni inscription',
            fato4a: 'Hors ligne', fato4b: 'après téléchargement',
            irEstante: 'Aller à la bibliothèque',

            avisoTitulo: 'Avant de commencer',
            aviso1: '<strong>Lisez ensemble.</strong> Ces livres sont faits pour que l’enfant lise avec un adulte. Lisez chaque histoire avant, ou avec lui, et voyez si elle correspond aux valeurs de votre famille.',
            aviso2: '<strong>La première fois.</strong> Quand une œuvre est ouverte pour la première fois sur l’appareil, un message demande à un adulte d’indiquer son année de naissance et de choisir : le portugais seulement ou toutes les langues.',
            aviso3: '<strong>Fait avec l’intelligence artificielle.</strong> Elle participe au texte, aux illustrations et aux voix, avec une relecture humaine en portugais. <strong>Les traductions n’ont pas encore été relues par des locuteurs natifs</strong> et peuvent contenir des erreurs ou des phrases étranges.',
            privTitulo: 'Vie privée : ce que nous comptons et ce que vous envoyez',
            priv1: '<strong>Ce que nous comptons :</strong> pour savoir jusqu’où va le projet, nous additionnons les visites, les installations et le nombre de lectures de chaque partie qui commencent, arrivent à la moitié et se terminent. Ce sont des totaux anonymes (GoatCounter), sans cookies et sans savoir qui a lu. Les visites ne comportent que des informations générales, comme le pays, le type de navigateur, la taille de l’écran et le site d’origine.',
            priv2: '<strong>Sans internet :</strong> ce qui est lu est noté sur l’appareil, pendant 60 jours au maximum, et compté au retour de la connexion. La page où l’enfant s’est arrêté ne quitte pas l’appareil.',
            priv3: '<strong>Ce que vous envoyez :</strong> si un adulte donne des étoiles, laisse un commentaire ou envoie une suggestion, nous recevons ce qu’il a écrit (le nom et l’e-mail sont facultatifs). Les étoiles sont envoyées avec un code aléatoire de l’appareil, pour que la même note ne soit pas comptée deux fois.',
            priv4: '<strong>L’année de naissance :</strong> le message de la première fois demande à l’adulte son année de naissance. Elle est vérifiée sur l’appareil même : elle n’est ni conservée ni envoyée. Seul est enregistré le fait que l’œuvre a été débloquée, en portugais seulement ou dans toutes les langues.',

            ajudaTitulo: 'Comment les livres aident à lire',
            ajudaTodos: 'Dans tous les livres',
            aj1t: '🔊 Lecture guidée', aj1: 'Le bouton Écouter raconte l’histoire et surligne chaque phrase lue, pour que l’enfant suive des yeux.',
            aj2t: '💬 Des mots qui s’ouvrent', aj2: 'Toucher un mot en valeur montre ses syllabes et sa prononciation. Dans Voyage au centre de la Terre, il ouvre une Mini Encyclopédie avec des photos.',
            aj3t: '👆 Des jeux nés de l’histoire', aj3: 'Habiller le chevalier, remettre des mots en ordre, compter des chèvres : l’activité aide un personnage et change la scène. Sans points ni chronomètre.',
            aj4t: '🔠 Lettres majuscules', aj4: 'Un toucher suffit pour passer tout le texte en LETTRES MAJUSCULES, pour ceux qui commencent à lire.',
            ajudaObra: 'Et chaque œuvre a sa manière',
            ob1t: '👓 Don Quichotte', ob1: 'Deux lentilles : la scène telle qu’elle est, ou telle que Don Quichotte l’imagine. Et, pour ceux qui lisent déjà seuls, un Mode Défi (en portugais pour l’instant).',
            ob2t: '🎵 Robin des Bois', ob2: 'Des chansons originales, écrites pour l’histoire, avec les paroles à l’écran pour chanter ensemble.',
            ob3t: '🔬 Voyage au centre de la Terre', ob3: 'Neuf laboratoires de sciences et de mathématiques à essayer entre deux chapitres.',

            usoTitulo: 'Comment l’utiliser sur tablette',
            uso1: '<strong>Lisez sans internet.</strong> Sur l’étagère, ouvrez la collection et touchez Télécharger sur la partie voulue. Elle s’ouvrira ensuite partout. Hors ligne, les enregistrements déjà écoutés sont joués ; pour le reste, c’est la voix de l’appareil qui lit.',
            uso2: '<strong>Installez-le comme une application.</strong> Dans Chrome sur Android, ouvrez le menu et touchez « Ajouter à l’écran d’accueil ». Sur iPad, touchez Partager, puis « Sur l’écran d’accueil ».',
            uso3: '<strong>Choisissez la voix.</strong> En haut du livre, passez de la narration enregistrée aux voix de l’appareil, à vitesse normale ou lente.',
            uso4: '<strong>Commencez où vous voulez.</strong> Touchez une phrase, et la lecture part de là.',
            uso5: '<strong>Passez en majuscules.</strong> Le bouton Aa met tout le texte en majuscules, et un autre toucher le remet comme avant.',
            uso6: '<strong>Changez de langue.</strong> Les drapeaux changent le texte et la voix, et votre choix vaut pour toute la bibliothèque. Là où il n’y a pas encore de traduction, le livre reste en portugais.',
            uso7: '<strong>Activez le Mode Défi.</strong> Dans Don Quichotte, la pièce de puzzle propose des énigmes aux lecteurs de 8 à 10 ans (en portugais pour l’instant).',
            uso8: '<strong>Rejouez.</strong> Le bouton Recommencer remet les activités de la page au début.',
            usoNota: 'Les livres ont été conçus pour la tablette, debout ou couchée. Ils fonctionnent aussi sur téléphone et sur ordinateur.',
            prox2: 'Voir notre recette',

            recTitulo: 'Notre recette d’adaptation',
            recIntro: 'Comment une œuvre de plusieurs centaines de pages devient un livre qu’un enfant de 6 ans comprend et veut relire. Voici nos engagements, le chemin de chaque partie et le rôle de l’intelligence artificielle.',
            pilTitulo: 'Six engagements',
            pil1t: '🏛️ Fidèle à l’esprit de l’œuvre', pil1: 'Nous résumons, réunissons et ajoutons parfois des scènes, sans perdre le fil de l’histoire, l’humour ni les grandes questions de l’auteur.',
            pil2t: '🛡️ Protection de l’enfance', pil2: 'Pas de violence explicite, de cruauté, d’humiliation pour faire rire, de préjugés ni de peur gratuite. Le danger et le conflit restent, à la mesure de l’enfant.',
            pil3t: '📏 Un texte pour 6 ans', pil3: 'Des phrases courtes et directes, avec des mots de tous les jours. Les mots difficiles qui comptent restent, et c’est l’histoire qui les explique.',
            pil4t: '🎯 Jouer pour une raison', pil4: 'Chaque activité naît de l’intrigue et exerce quelque chose. Pas de score, pas de vies perdues et pas de « faux » en rouge.',
            pil5t: '🔎 Des faits vérifiés', pil5: 'Ce que nous disons des sciences, de l’histoire et des auteurs est recherché, et la source est notée dans le projet.',
            pil6t: '👦 Lu par un enfant', pil6: 'Avant la version finale, le père et le fils lisent le livre sur la tablette. C’est l’enfant qui a le dernier mot.',
            fluTitulo: 'Comment naît chaque partie',
            fluIntro: 'Il y a six étapes et deux arrêts pour lire tranquillement. Pour chacune, nous montrons ce que fait l’intelligence artificielle (🤖) et ce qu’une personne décide (👤).',
            e1t: 'La carte de l’œuvre', e1: 'L’œuvre, du domaine public, est étudiée du début à la fin. Nous choisissons les épisodes et divisons l’histoire en parties, chacune avec un début, un milieu et une fin.',
            e1i: '🤖 Claude et Gemini comparent le plan au texte original et recherchent les sources.', e1h: '👤 Geraldo décide de ce qui entre et de ce qui sort, et approuve le plan.',
            e2t: 'Le texte en portugais', e2: 'L’histoire est écrite chapitre par chapitre, au rythme d’une lecture à voix haute, avec des mots-clés mis en valeur.',
            e2i: '🤖 Claude et Gemini écrivent et relisent, selon les règles de style de chaque œuvre.', e2h: '👤 Geraldo lit, commente passage par passage et décide de ce qui change.',
            e3t: 'Les activités', e3: 'Syllabes, lettres, comptage, ordre des mots : chaque activité aide un personnage. Dans Voyage au centre de la Terre, elles deviennent des laboratoires.',
            e3i: '🤖 L’IA propose les activités avec le regard d’une enseignante de lecture et aide à programmer.', e3h: '👤 Geraldo les essaie et retire ce qui n’est que décoration.',
            p1t: '🛑 Arrêt : le père lit seul', p1: 'Le brouillon est lu sur la tablette, du début à la fin, avant les dessins définitifs. Si l’histoire ne tient pas sans images, elle revient à l’étape précédente.',
            e4t: 'Les illustrations', e4: 'Chaque œuvre a son style : aquarelle dans Don Quichotte, papier découpé dans Robin des Bois et pâte à modeler dans Voyage au centre de la Terre.',
            e4i: '🤖 Les images sont créées avec Nano Banana, de Google, à partir de descriptions détaillées et des scènes déjà approuvées.', e4h: '👤 Chaque scène est comparée au texte. Celle qui ne correspond pas est refaite.',
            p2t: '🛑 Arrêt : au tour de l’enfant', p2: 'Geraldo lit le livre illustré avec son fils et observe où il rit, où il se perd et ce qu’il veut toucher encore. Après cela, le texte est fixé.',
            e5t: 'Les voix et les chansons', e5: 'Une voix raconte l’histoire, et les personnages principaux ont leur propre voix. Les phrases surlignées suivent la lecture.',
            e5i: '🤖 Les voix viennent de Gemini, les chansons de Lyria, et un programme vérifie qu’aucun mot n’a été coupé.', e5h: '👤 Geraldo approuve les paroles des chansons, écoute et fait réenregistrer ce qui sonne mal.',
            e6t: 'Les autres langues', e6: 'Seulement quand le portugais est prêt. La traduction recrée les syllabes, les rimes et les jeux de mots de chaque langue.',
            e6i: '🤖 L’IA traduit, relit et vérifie que rien n’a été oublié.', e6h: '👤 Il manque la lecture de quelqu’un qui parle la langue depuis l’enfance. Vous pouvez aider.',
            iaTitulo: '💡 Notre philosophie sur l’intelligence artificielle',
            ia1: 'Ce projet est né d’un père passionné par les livres et l’éducation des enfants, sans aucune prétention d’égaler la qualité d’une maison d’édition professionnelle. Nous créons tout de manière indépendante, artisanale et avec une profonde humilité, guidés par le désir sincère de rapprocher les enfants des grandes histoires.',
            ia2: 'Sur ce chemin, <strong>nous reconnaissons l’intelligence artificielle, en toute honnêteté, comme notre co-autrice</strong>. La créativité, la sensibilité pédagogique, l’affection et la protection de l’enfance guident chaque décision, et cela est humain. Mais sans l’IA, il serait impossible de trouver le temps et l’énergie de produire tout cela au milieu du quotidien.',
            natTitulo: '🌍 Parlez-vous français, anglais ou espagnol depuis l’enfance ?',
            nat1: 'Les livres sont écrits en portugais et traduits avec l’intelligence artificielle. Lisez une histoire avant de la présenter aux enfants et dites-nous ce qui vous a semblé étrange : un mot, une rime, une coutume qui ne va pas.',
            natBtn: 'Voir comment nous écrire',
            prox3: 'Voir le catalogue',

            aceTitulo: 'Catalogue',
            aceIntro: 'Trois œuvres complètes, toutes racontées. Touchez une couverture pour ouvrir le livre.',
            nomeQuixote: 'Don Quichotte de la Manche', autQuixote: 'de Miguel de Cervantes',
            desQuixote: 'Le gentilhomme qui a lu trop d’histoires part à l’aventure avec son ami Sancho, et son imagination transforme tout ce qu’il voit.',
            fiQ1: '👧 5 à 8 ans', fiQ2: '🎨 Aquarelle', fiQ3: '🌍 Portugais, anglais, français et espagnol',
            vol1: 'Premier volume (1605)', vol2: 'Second volume (1615)',
            q1t: 'Le Chevalier à la Super Imagination', q1: 'L’armure de l’arrière-grand-père, le cheval Rossinante, l’ami Sancho Panza et le duel avec les moulins.',
            q2t: 'Les armées de laine et le casque enchanté', q2: 'La chute aux moulins, le dîner avec les chevriers, la bataille des moutons et le casque qui brille sous la pluie.',
            q3t: 'La Sierra Morena et la princesse Micomicona', q3: 'La valise perdue dans la montagne, les cabrioles d’amour, la lettre à Dulcinée et la princesse Micomicona.',
            q4t: 'Le casque, le plat à barbe et la cage enchantée', q4: 'Le plat à barbe qui devient casque, la cage enchantée, le pique-nique de Sancho, la chèvre fugueuse et le retour à la maison.',
            q5t: 'Le Livre Célèbre et le Chevalier aux Lions', q5: 'Le livre qui raconte les aventures des deux amis, le Chevalier aux Miroirs et le lion qui a bâillé.',
            q6t: 'Le Petit Théâtre, la Barque et le Cheval Volant', q6: 'Le singe devin, le théâtre de marionnettes, la barque enchantée et le vol sur le cheval de bois.',
            q7t: 'Sancho, Gouverneur de l’Île', q7: 'Sancho gouverne une île sans mer, résout des enquêtes et s’ennuie de son ami.',
            q8t: 'Le Chevalier de la Blanche Lune', q8: 'La première vue de la mer, la tête de bronze qui parle et le duel avec le Chevalier de la Blanche Lune.',
            nomeRobin: 'Robin des Bois', autRobin: 'd’après Howard Pyle et les légendes traditionnelles',
            desRobin: 'Robin, Marianne et la Bande Verte affrontent l’impôt injuste du shérif avec de la ruse, des chansons et l’aide du peuple.',
            fiR1: '👧 5 à 8 ans', fiR2: '🎨 Papier découpé', fiR3: '🌍 Portugais, anglais et espagnol pour l’instant',
            r1t: 'Le Secret de la Forêt de Sherwood', r1: 'L’impôt injuste du shérif, le duel sur le pont avec Petit-Jean et le sauvetage de la farine.',
            r2t: 'La Flèche d’Or et le Sauvetage dans la Tour', r2: 'Le concours de tir à l’arc, la Flèche d’Or et le sauvetage de Clara Écarlate dans la tour.',
            r3t: 'Le Boucher et la Cuisine du Château', r3: 'Robin habillé en boucher, Petit-Jean déguisé aux jeux et le duel à la cuillère de bois dans la cuisine.',
            r4t: 'La Chanson de Cauã', r4: 'Le chanteur Cauã répand l’histoire de la Bande Verte, et personne ne peut enfermer une bonne histoire.',
            r5t: 'La Force de la Chanson', r5: 'Marianne appelle les villages, et le peuple monte la colline avec des lanternes jusqu’au palais.',
            r6t: 'L’Hôte Encapuchonné et les Nouvelles Lois', r6: 'Le visiteur à capuche, les preuves sur la table, des lois plus justes et la grande fête du peuple.',
            nomeViagem: 'Voyage au centre de la Terre', autViagem: 'de Jules Verne',
            desViagem: 'Un message codé conduit Axel, son oncle et le guide Hans à l’intérieur d’un volcan. En chemin, l’enfant fait aussi les expériences.',
            fiV1: '🧒 6 à 10 ans', fiV2: '🎨 Pâte à modeler', fiV3: '🔬 9 laboratoires', fiV4: '🌍 Portugais, anglais et français',
            v1t: 'Le parchemin tombé du livre', v1: 'Un message codé, une question, chaud ou froid au centre de la Terre, et la descente dans le volcan.',
            v2t: 'Au cœur de la pierre', v2: 'Des tunnels qui brillent, des fossiles dans les parois, le ruisseau de Hans et la voix qui voyage dans la pierre.',
            v3t: 'Ce qu’il y avait tout en bas', v3: 'La mer souterraine, les champignons géants, la tempête à boule de feu et le mystère de la boussole.',
            v4t: 'Qui nous a inventés ?', v4: 'Qui était Jules Verne, comment était le monde en 1864, et les gravures de 1867 à côté des nôtres.',
            seguirTitulo: 'À venir',
            novaSelo: 'Prochaine adaptation', novaNome: 'Un nouveau voyage au centre de la Terre',
            novaDesc: 'Cap sur l’Antarctique : une histoire nouvelle, inspirée de Jules Verne, avec d’autres personnages et la science de notre temps. Sa place sur l’étagère est déjà réservée. L’histoire reste à écrire.',
            rasTitulo: 'Livres en préparation',
            rasIntro: 'Envie de lire avant la publication ? Activez l’interrupteur pour voir les brouillons. Ils sont seulement en portugais et peuvent avoir un texte provisoire et des illustrations à venir.',
            rasChave: 'Afficher les brouillons',
            prox4: 'Découvrir qui le fait',

            quemTitulo: 'Qui fait Clássicos Vivos',
            citacao: '« Geraldo Travassos — fier enfant du Pernambouc (Brésil), père passionné, assoiffé de savoir, amoureux des livres, féru de science, défenseur d’une éducation bienveillante et enthousiaste des nouvelles technologies. »',
            bio: 'Clássicos Vivos est né du désir d’un père de rapprocher son fils des plus grands trésors de la littérature, d’une manière vivante et tendre. Les classiques restent souvent loin des petits, à cause de leur langue ancienne ou d’une violence inutile. Geraldo a uni son amour des livres et de la technologie pour créer une bibliothèque ouverte à toutes les familles.',
            conTitulo: 'Écrivez-nous',
            conIntro: 'Vous avez trouvé une erreur, une traduction étrange ou quelque chose qui ne semble pas adapté aux enfants ? Choisissez le chemin le plus simple pour vous.',
            con1t: '✏️ Dans le livre', con1: 'Touchez deux fois le crayon, en bas de la page. La suggestion arrive avec le bon livre et la bonne page. À la fin de chaque partie, vous pouvez aussi donner des étoiles et commenter.',
            con2t: '✉️ Par e-mail', con2: 'Pour signaler un problème, proposer un partenariat ou parler de livres et d’éducation. Si c’est une erreur, indiquez le livre, la partie, la page et la langue.',
            con2b: 'Écrire un e-mail',
            con3t: '🛠️ Sur GitHub', con3: 'Pour ceux qui programment ou utilisent déjà GitHub : ouvrez une Issue ou envoyez une contribution.',
            con3b: 'Ouvrir GitHub',
            licTitulo: '🕊️ Un projet ouvert',
            lic1: 'Utilisez, copiez, partagez et réadaptez à volonté : c’est libre, au sens de la liberté ! Il suffit de créditer <strong>Clássicos Vivos</strong>. Les textes et les illustrations sont sous licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, et le code, sous <a href="https://github.com/geraldotfilho/classicos-vivos/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">licence MIT</a>.',
            lic2: 'Comme d’autres personnes peuvent copier et modifier les livres, la version officielle est celle publiée sur <strong>geraldotfilho.github.io/classicos-vivos</strong>. C’est un projet personnel et gratuit, proposé tel quel, sans garantie.'
        },

        es: {
            parte: (n, p) => `${n === 'posfacio' ? 'Epílogo' : `Parte ${n}`} · ${p} páginas`,
            abasAria: 'Secciones de esta página',
            aba1: 'Cómo funciona', aba2: 'Nuestra receta', aba3: 'Colección', aba4: 'Quién lo hace',

            intro: 'Una biblioteca abierta de libros digitales que acerca a los niños a los grandes clásicos de la literatura. Las historias están ilustradas, narradas y hechas para tocar con el dedo, en la tableta, al lado de un adulto.',
            fato1a: '3 obras', fato1b: '17 partes y un epílogo',
            fato2a: '5 a 8 años', fato2b: 'Viaje: de 6 a 10',
            fato3a: 'Gratis', fato3b: 'sin anuncios ni registro',
            fato4a: 'Sin internet', fato4b: 'después de descargar',
            irEstante: 'Ir a la estantería',

            avisoTitulo: 'Antes de empezar',
            aviso1: '<strong>Lean juntos.</strong> Los libros están hechos para que el niño lea con un adulto. Lea cada historia antes, o con él, y vea si encaja con los valores de su familia.',
            aviso2: '<strong>La primera vez.</strong> Cuando una obra se abre por primera vez en el aparato, un aviso pide que un adulto indique el año en que nació y elija: solo el portugués o todos los idiomas.',
            aviso3: '<strong>Hecho con inteligencia artificial.</strong> Participa en el texto, las ilustraciones y las voces, con revisión humana en portugués. <strong>Las traducciones todavía no las han revisado hablantes nativos</strong> y pueden tener errores o frases extrañas.',
            privTitulo: 'Privacidad: qué contamos y qué envía usted',
            priv1: '<strong>Qué contamos:</strong> para saber hasta dónde llega el proyecto, sumamos las visitas, las instalaciones y cuántas lecturas de cada parte empiezan, llegan a la mitad y terminan. Son totales anónimos (GoatCounter), sin cookies y sin saber quién leyó. Las visitas traen solo datos generales, como el país, el tipo de navegador, el tamaño de la pantalla y el sitio de origen.',
            priv2: '<strong>Sin internet:</strong> lo que se lee queda anotado en el aparato, hasta 60 días, y se cuenta cuando vuelve la conexión. La página en la que se detuvo el niño no sale del aparato.',
            priv3: '<strong>Qué envía usted:</strong> si un adulto pone estrellas, comenta o manda una sugerencia, recibimos lo que escribió (el nombre y el correo son opcionales). Con las estrellas va un código aleatorio del aparato, para que la misma nota no cuente dos veces.',
            priv4: '<strong>El año de nacimiento:</strong> el aviso de la primera vez pregunta en qué año nació el adulto. El año se comprueba en el propio aparato: no se guarda ni se envía. Solo queda guardado que la obra se desbloqueó, y si fue en portugués o en todos los idiomas.',

            ajudaTitulo: 'Cómo ayudan los libros a leer',
            ajudaTodos: 'En todos los libros',
            aj1t: '🔊 Lectura guiada', aj1: 'El botón Escuchar cuenta la historia y resalta cada frase leída, para que el niño la siga con los ojos.',
            aj2t: '💬 Palabras que se abren', aj2: 'Tocar una palabra destacada muestra las sílabas y la pronunciación. En Viaje al centro de la Tierra, abre una Mini Enciclopedia con fotos.',
            aj3t: '👆 Juegos que nacen de la historia', aj3: 'Vestir al caballero, ordenar palabras, contar cabras: la actividad ayuda a un personaje y cambia la escena. Sin puntos y sin reloj.',
            aj4t: '🔠 Letras mayúsculas', aj4: 'Con un toque, todo el texto pasa a LETRAS MAYÚSCULAS, para quien está empezando a leer.',
            ajudaObra: 'Y cada obra tiene su manera',
            ob1t: '👓 Don Quijote', ob1: 'Dos lentes: la escena como es o como Don Quijote la imagina. Y, para quien ya lee solo, un Modo Desafío (por ahora, en portugués).',
            ob2t: '🎵 Robin Hood', ob2: 'Canciones originales, escritas para la historia, con la letra en la pantalla para cantar juntos.',
            ob3t: '🔬 Viaje al centro de la Tierra', ob3: 'Nueve laboratorios de ciencias y matemáticas para probar entre un capítulo y otro.',

            usoTitulo: 'Cómo usarlo en la tableta',
            uso1: '<strong>Lea sin internet.</strong> En la estantería, abra la colección y toque Descargar en la parte que quiera. Después se abre en cualquier lugar. Sin conexión, suenan las grabaciones ya escuchadas; en lo demás, lee la voz del aparato.',
            uso2: '<strong>Instálelo como aplicación.</strong> En Chrome para Android, abra el menú y toque «Añadir a pantalla de inicio». En el iPad, toque Compartir y luego «Añadir a pantalla de inicio».',
            uso3: '<strong>Elija la voz.</strong> Arriba en el libro, cambie entre la narración grabada y las voces del aparato, a velocidad normal o despacio.',
            uso4: '<strong>Empiece donde quiera.</strong> Toque una frase, y la lectura parte de ella.',
            uso5: '<strong>Cambie a mayúsculas.</strong> El botón Aa pasa todo el texto a mayúsculas, y otro toque lo devuelve a lo normal.',
            uso6: '<strong>Cambie el idioma.</strong> Las banderitas cambian el texto y la voz, y la elección vale para toda la biblioteca. Donde aún no hay traducción, el libro sigue en portugués.',
            uso7: '<strong>Active el Modo Desafío.</strong> En Don Quijote, la pieza de rompecabezas muestra enigmas para lectores de 8 a 10 años (por ahora, en portugués).',
            uso8: '<strong>Juegue otra vez.</strong> El botón Reiniciar devuelve las actividades de la página al principio.',
            usoNota: 'Los libros se diseñaron para tableta, en vertical u horizontal. También funcionan en el móvil y en el ordenador.',
            prox2: 'Ver nuestra receta',

            recTitulo: 'Nuestra receta de adaptación',
            recIntro: 'Cómo una obra de cientos de páginas se convierte en un libro que un niño de 6 años entiende y quiere volver a leer. Aquí están nuestros compromisos, el camino de cada parte y el papel de la inteligencia artificial.',
            pilTitulo: 'Seis compromisos',
            pil1t: '🏛️ Fiel al espíritu de la obra', pil1: 'Resumimos, juntamos y a veces añadimos escenas, sin perder el hilo de la historia, el humor ni las grandes preguntas del autor.',
            pil2t: '🛡️ Protección de la infancia', pil2: 'Salen la violencia explícita, la crueldad, la humillación como chiste, el prejuicio y el miedo gratuito. El peligro y el conflicto se quedan, a la medida del niño.',
            pil3t: '📏 Texto para 6 años', pil3: 'Frases cortas y directas, con palabras de todos los días. Las palabras difíciles que importan se quedan, y la propia historia las explica.',
            pil4t: '🎯 Jugar con motivo', pil4: 'Toda actividad nace de la trama y ejercita algo. Sin marcador, sin vidas perdidas y sin «mal» en rojo.',
            pil5t: '🔎 Datos comprobados', pil5: 'Lo que contamos sobre ciencia, historia y los autores se investiga, y la fuente queda anotada en el proyecto.',
            pil6t: '👦 Leído por un niño', pil6: 'Antes de la versión final, padre e hijo leen el libro en la tableta. El niño tiene la última palabra.',
            fluTitulo: 'Cómo nace cada parte',
            fluIntro: 'Son seis etapas y dos paradas para leer con calma. En cada una mostramos qué hace la inteligencia artificial (🤖) y qué decide una persona (👤).',
            e1t: 'El mapa de la obra', e1: 'La obra, de dominio público, se estudia de principio a fin. Elegimos los episodios y dividimos la historia en partes, cada una con comienzo, medio y fin.',
            e1i: '🤖 Claude y Gemini comparan el plan con el texto original e investigan las fuentes.', e1h: '👤 Geraldo decide qué entra y qué sale, y aprueba el plan.',
            e2t: 'El texto en portugués', e2: 'La historia se escribe capítulo a capítulo, al ritmo de quien lee en voz alta, con palabras clave destacadas.',
            e2i: '🤖 Claude y Gemini escriben y revisan, según las reglas de estilo de cada obra.', e2h: '👤 Geraldo lee, comenta fragmento por fragmento y decide qué cambia.',
            e3t: 'Las actividades', e3: 'Sílabas, letras, conteo, orden de las palabras: cada actividad ayuda a un personaje. En Viaje al centro de la Tierra, se convierten en laboratorios.',
            e3i: '🤖 La IA propone las actividades con mirada de maestra de lectura y ayuda a programar.', e3h: '👤 Geraldo las prueba y quita lo que sea solo adorno.',
            p1t: '🛑 Parada: el padre lee solo', p1: 'El borrador se lee en la tableta, de principio a fin, antes del arte final. Si la historia no engancha sin los dibujos, vuelve a la etapa anterior.',
            e4t: 'Las ilustraciones', e4: 'Cada obra tiene su estilo: acuarela en Don Quijote, papel recortado en Robin Hood y plastilina en Viaje al centro de la Tierra.',
            e4i: '🤖 Las imágenes se generan con Nano Banana, de Google, a partir de descripciones detalladas y de las escenas ya aprobadas.', e4h: '👤 Cada escena se compara con el texto. La que no encaja se rehace.',
            p2t: '🛑 Parada: el turno del niño', p2: 'Geraldo lee el libro ilustrado con su hijo y observa dónde se ríe, dónde se pierde y qué quiere volver a tocar. Después de eso, el texto queda cerrado.',
            e5t: 'Las voces y las canciones', e5: 'Una voz cuenta la historia, y los personajes principales tienen voz propia. Las frases resaltadas acompañan la lectura.',
            e5i: '🤖 Las voces son de Gemini, las canciones, de Lyria, y un programa comprueba que no se haya cortado ninguna palabra.', e5h: '👤 Geraldo aprueba las letras de las canciones, escucha y pide volver a grabar lo que no sonó bien.',
            e6t: 'Los otros idiomas', e6: 'Solo cuando el portugués está listo. La traducción recrea las sílabas, las rimas y los juegos de palabras de cada lengua.',
            e6i: '🤖 La IA traduce, revisa y comprueba que no falte nada.', e6h: '👤 Falta la lectura de quien habla la lengua desde pequeño. Usted puede ayudar.',
            iaTitulo: '💡 Nuestra filosofía sobre la inteligencia artificial',
            ia1: 'Este proyecto nace de un padre apasionado por los libros y la educación infantil, sin ninguna pretensión de tener la calidad de una editorial profesional. Creamos todo de forma independiente, artesanal y con profunda humildad, guiados por el deseo sincero de acercar a los niños a las grandes historias.',
            ia2: 'En este camino, <strong>reconocemos a la inteligencia artificial, con total honestidad, como nuestra coautora</strong>. La creatividad, la sensibilidad pedagógica, el cariño y la protección de la infancia guían cada decisión, y eso es humano. Pero sin la IA sería imposible encontrar tiempo y fuerzas para producir todo esto en medio de la rutina diaria.',
            natTitulo: '🌍 ¿Habla español, inglés o francés desde pequeño?',
            nat1: 'Los libros se escriben en portugués y se traducen con inteligencia artificial. Lea una historia antes de presentársela a los niños y cuéntenos qué le sonó extraño: una palabra, una rima, una costumbre que no encaja.',
            natBtn: 'Ver cómo escribirnos',
            prox3: 'Ver la colección',

            aceTitulo: 'Colección',
            aceIntro: 'Tres obras completas, todas narradas. Toque una portada para abrir el libro.',
            nomeQuixote: 'Don Quijote de la Mancha', autQuixote: 'de Miguel de Cervantes',
            desQuixote: 'El hidalgo que leyó demasiadas historias sale al mundo con su amigo Sancho, y su imaginación transforma todo lo que ve.',
            fiQ1: '👧 5 a 8 años', fiQ2: '🎨 Acuarela', fiQ3: '🌍 Portugués, inglés, francés y español',
            vol1: 'Primer volumen (1605)', vol2: 'Segundo volumen (1615)',
            q1t: 'El Caballero de la Superimaginación', q1: 'La armadura del bisabuelo, el caballo Rocinante, el amigo Sancho Panza y el duelo con los molinos.',
            q2t: 'Ejércitos de lana y el yelmo encantado', q2: 'La caída en los molinos, la cena con los cabreros, la batalla de las ovejas y el yelmo que brilla bajo la lluvia.',
            q3t: 'Sierra Morena y la princesa Micomicona', q3: 'La maleta perdida en la sierra, las volteretas de amor, la carta para Dulcinea y la princesa Micomicona.',
            q4t: 'El yelmo, la bacía y la jaula encantada', q4: 'La bacía que se vuelve yelmo, la jaula encantada, la merienda de Sancho, la cabra fugitiva y la vuelta a casa.',
            q5t: 'El Libro Famoso y el Caballero de los Leones', q5: 'El libro que cuenta las aventuras de los dos amigos, el Caballero de los Espejos y el león que bostezó.',
            q6t: 'El Teatrillo, el Barco y el Caballo Volador', q6: 'El mono adivino, el teatrillo de títeres, el barco encantado y el vuelo en el caballo de madera.',
            q7t: 'Sancho, gobernador de la ínsula', q7: 'Sancho gobierna una isla sin mar, resuelve casos de detective y echa de menos a su amigo.',
            q8t: 'El Caballero de la Blanca Luna', q8: 'La primera vista del mar, la cabeza de bronce que habla y el duelo con el Caballero de la Blanca Luna.',
            nomeRobin: 'Robin Hood', autRobin: 'a partir de Howard Pyle y las leyendas tradicionales',
            desRobin: 'Robin, Marian y la Banda Verde se enfrentan al impuesto injusto del sheriff con ingenio, canciones y la ayuda del pueblo.',
            fiR1: '👧 5 a 8 años', fiR2: '🎨 Papel recortado', fiR3: '🌍 Portugués, inglés y español',
            r1t: 'El secreto del bosque de Sherwood', r1: 'El impuesto injusto del sheriff, el duelo en el puente con Pequeño Juan y el rescate de la harina.',
            r2t: 'La Flecha de Oro y el rescate en la torre', r2: 'El torneo de tiro con arco, la Flecha de Oro y el rescate de Clara Escarlata en la torre.',
            r3t: 'El carnicero y la cocina del castillo', r3: 'Robin vestido de carnicero, Pequeño Juan disfrazado en los juegos y el duelo de cucharas de palo en la cocina.',
            r4t: 'La canción de Cauá', r4: 'El cantor Cauá difunde la fama de la Banda Verde, y nadie puede encerrar una buena historia.',
            r5t: 'La fuerza de la canción', r5: 'Lady Marian llama a las aldeas, y el pueblo sube la colina con faroles hasta el palacio.',
            r6t: 'El huésped encapuchado y las nuevas leyes', r6: 'El visitante encapuchado, las pruebas sobre la mesa, leyes más justas y la gran fiesta del pueblo.',
            nomeViagem: 'Viaje al centro de la Tierra', autViagem: 'de Julio Verne',
            desViagem: 'Una nota en código lleva a Axel, a su tío y al guía Hans al interior de un volcán. En el camino, el niño también hace los experimentos.',
            fiV1: '🧒 6 a 10 años', fiV2: '🎨 Plastilina', fiV3: '🔬 9 laboratorios', fiV4: '🌍 Portugués, inglés y francés',
            v1t: 'El papel que cayó del libro', v1: 'Una nota en código, la duda de si el centro de la Tierra es caliente o frío y el descenso al volcán.',
            v2t: 'Por dentro de la piedra', v2: 'Túneles que brillan, fósiles en las paredes, el arroyo de Hans y la voz que viaja por la piedra.',
            v3t: 'Lo que había allá abajo', v3: 'El mar subterráneo, los hongos gigantes, la tormenta con bola de fuego y el misterio de la brújula.',
            v4t: '¿Quién nos inventó?', v4: 'Quién fue Julio Verne, cómo era el mundo en 1864 y los grabados de 1867 junto a los nuestros.',
            seguirTitulo: 'Lo que viene',
            novaSelo: 'Próxima adaptación', novaNome: 'Un nuevo viaje al centro de la Tierra',
            novaDesc: 'Rumbo a la Antártida: una historia nueva, inspirada en Julio Verne, con otros personajes y la ciencia de nuestro tiempo. Su lugar en la estantería ya está guardado. La historia todavía se va a escribir.',
            rasTitulo: 'Libros en preparación',
            rasIntro: '¿Quiere leer antes de la publicación? Active el interruptor para ver los borradores. Están solo en portugués y pueden tener texto provisional e ilustraciones en camino.',
            rasChave: 'Mostrar los borradores',
            prox4: 'Conocer a quien lo hace',

            quemTitulo: 'Quién hace Clássicos Vivos',
            citacao: '“Geraldo Travassos — pernambucano orgulloso, padre apasionado, hambriento de conocimiento, amante de los libros, seguidor de la ciencia, defensor de una educación respetuosa y entusiasta de la tecnología.”',
            bio: 'Clássicos Vivos nació del deseo de un padre de acercar a su hijo a los mayores tesoros de la literatura, de un modo vivo y cariñoso. Los clásicos suelen quedar lejos de los pequeños, por el lenguaje antiguo o por una violencia innecesaria. Geraldo unió su amor por los libros y por la tecnología para crear una biblioteca abierta a cualquier familia.',
            conTitulo: 'Escríbanos',
            conIntro: '¿Encontró un error, una traducción extraña o algo que no parece adecuado para niños? Elija el camino más fácil para usted.',
            con1t: '✏️ Dentro del libro', con1: 'Toque dos veces el lápiz, abajo en la página. La sugerencia llega con el libro y la página correctos. Al final de cada parte, también puede poner estrellas y comentar.',
            con2t: '✉️ Por correo', con2: 'Para avisar de un problema, proponer una colaboración o conversar sobre libros y educación. Si es un error, diga el libro, la parte, la página y el idioma.',
            con2b: 'Escribir un correo',
            con3t: '🛠️ En GitHub', con3: 'Para quien programa o ya usa GitHub: abra una Issue o envíe una contribución.',
            con3b: 'Abrir GitHub',
            licTitulo: '🕊️ Un proyecto abierto',
            lic1: 'Use, copie, comparta y readapte a su gusto: ¡es libre como en libertad! Basta con mantener los créditos a <strong>Clássicos Vivos</strong>. Los textos y las ilustraciones tienen licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, y el código, <a href="https://github.com/geraldotfilho/classicos-vivos/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">licencia MIT</a>.',
            lic2: 'Como otras personas pueden copiar y modificar los libros, la versión oficial es la publicada en <strong>geraldotfilho.github.io/classicos-vivos</strong>. Es un proyecto personal y gratuito, ofrecido tal cual, sin garantías.'
        }
    };

    if (typeof document === 'undefined') { globalThis.TEXTOS_SOBRE = TEXTOS; return; }   // tools/conferir-sobre.mjs

    /* ---------- Idiomas: o português é guardado do próprio HTML antes da primeira troca ---------- */
    const comTexto = [...document.querySelectorAll('[data-t]')].map(el => ({ el, chave: el.dataset.t, pt: el.innerHTML }));
    const comAria = [...document.querySelectorAll('[data-t-aria]')].map(el => ({ el, chave: el.dataset.tAria, pt: el.getAttribute('aria-label') }));
    const rotulos = [...document.querySelectorAll('[data-parte]')].map(el => ({ el, pt: el.textContent }));

    function traduzir() {
        const tx = TEXTOS[window.CV_I18N ? window.CV_I18N.getIdioma() : 'pt-BR'];
        comTexto.forEach(({ el, chave, pt }) => { el.innerHTML = (tx && tx[chave]) || pt; });
        comAria.forEach(({ el, chave, pt }) => el.setAttribute('aria-label', (tx && tx[chave]) || pt));
        rotulos.forEach(({ el, pt }) => { el.textContent = tx ? tx.parte(el.dataset.parte, el.dataset.paginas) : pt; });
    }
    window.addEventListener('cv-idioma-mudou', traduzir);
    traduzir();

    /* ---------- Abas (endereço com #acervo etc.; #obra-robin abre a aba Acervo naquele ponto) ---------- */
    const ABAS = ['proposta', 'receita', 'acervo', 'quemfaz'];
    const barra = document.getElementById('abas');

    function abrirAba(id, { subir = false, endereco = true } = {}) {
        ABAS.forEach(a => {
            const botao = document.getElementById(`tab-btn-${a}`);
            const ativa = a === id;
            botao.setAttribute('aria-selected', String(ativa));
            botao.classList.toggle('tab-ativo', ativa);
            botao.tabIndex = ativa ? 0 : -1;
            document.getElementById(`tab-painel-${a}`).classList.toggle('hidden', !ativa);
        });
        if (endereco) try { history.replaceState(null, '', `#${id}`); } catch (e) {}
        // Quem troca de aba no meio da rolagem começa a aba nova pelo alto (as abas continuam à vista)
        if (subir) {
            const topo = barra.parentElement.getBoundingClientRect().top + window.scrollY + barra.parentElement.firstElementChild.offsetHeight;
            if (window.scrollY > topo) window.scrollTo(0, topo);
        }
    }

    function abrirPeloEndereco() {
        const alvo = window.location.hash.slice(1);
        if (ABAS.includes(alvo)) return abrirAba(alvo);
        const secao = alvo && document.getElementById(alvo);
        const painel = secao && secao.closest('[role="tabpanel"]');
        abrirAba(painel ? painel.id.replace('tab-painel-', '') : 'proposta', { endereco: !painel });
        if (painel) secao.scrollIntoView();
    }

    barra.addEventListener('click', (e) => {
        const botao = e.target.closest('[data-aba-alvo]');
        if (botao) abrirAba(botao.dataset.abaAlvo, { subir: true });
    });
    barra.addEventListener('keydown', (e) => {
        const i = ABAS.indexOf(document.activeElement.dataset.abaAlvo);
        if (i < 0) return;
        const novo = { ArrowRight: (i + 1) % 4, ArrowDown: (i + 1) % 4, ArrowLeft: (i + 3) % 4, ArrowUp: (i + 3) % 4, Home: 0, End: 3 }[e.key];
        if (novo === undefined) return;
        e.preventDefault();
        abrirAba(ABAS[novo], { subir: true });
        document.getElementById(`tab-btn-${ABAS[novo]}`).focus({ preventScroll: true });
    });
    document.querySelectorAll('[data-ir-aba]').forEach(botao => botao.addEventListener('click', () => {
        abrirAba(botao.dataset.irAba, { subir: true });
        document.getElementById(`tab-btn-${botao.dataset.irAba}`).focus({ preventScroll: true });
    }));
    window.addEventListener('hashchange', abrirPeloEndereco);
    abrirPeloEndereco();

    /* ---------- Modo Autor neste aparelho (colaboracao.js) ---------- */
    const C = window.CVColaboracao;
    if (!C) return;
    const $ = (id) => document.getElementById(id);
    const estado = $('sobre-autor-estado');
    $('sobre-link-admin').href = C.obterApiBase().replace(/\/api$/, '') + '/admin';

    function atualizarAutor() {
        const ativo = C.autorAtivo();
        const fila = C.contarFila();
        estado.textContent = ativo ? '🔑 Modo Autor ativo neste aparelho.' : 'Modo Autor desligado neste aparelho.';
        estado.className = ativo ? 'font-bold text-emerald-700' : 'font-bold text-slate-600';
        $('sobre-autor-form').classList.toggle('hidden', ativo);
        $('sobre-autor-sair').classList.toggle('hidden', !ativo);
        $('sobre-autor-sync').classList.toggle('hidden', !fila);
        if (fila) $('sobre-autor-sync').textContent = `Enviar ${fila} anotação(ões) da fila offline`;
    }

    $('sobre-autor-entrar').addEventListener('click', async () => {
        const campo = $('sobre-autor-chave');
        const botao = $('sobre-autor-entrar');
        const chave = campo.value.trim();
        if (!chave) return;
        botao.disabled = true;
        try {
            await C.verificarChaveAutor(chave);
            campo.value = '';
            atualizarAutor();
        } catch (err) {
            estado.textContent = err.message || 'Chave inválida.';
            estado.className = 'font-bold text-rose-700';
        } finally {
            botao.disabled = false;
        }
    });
    $('sobre-autor-sair').addEventListener('click', () => { C.sairAutor(); atualizarAutor(); });
    $('sobre-autor-sync').addEventListener('click', async () => {
        const r = await C.sincronizarFila();
        atualizarAutor();
        estado.textContent = `Sincronizado: ${r.enviados} enviada(s), ${r.restantes} restante(s).`;
    });
    atualizarAutor();
})();
