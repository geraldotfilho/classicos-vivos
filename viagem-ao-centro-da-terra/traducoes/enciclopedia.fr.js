/* =========================================================================
   Mini Enciclopédia em francês — Viagem ao Centro da Terra (as quatro Partes)
   Tradução dos verbetes de ../enciclopedia.js (o original em português, que
   manda). Aqui só há texto: foto, emoji e enquadramento vêm do original.
   De propósito, o francês corrige a ciência ou a legenda em: islandia, baleia,
   cogumelo, terremoto, inge-lehmann, gravura (texto), ictiossauro, telegrafo e
   mary-anning (alt).
   - palavras: a palavra-chave como aparece no livro francês (slug: minúsculas,
     sem acento, hífen no lugar do espaço) → a chave do verbete em português;
   - verbetes: os campos traduzidos, pela chave em português.
   Vocabulário: docs/traducao/GLOSSARIO-VIAGEM-FR.md §8. Verbete novo ou mudado
   no original: mudar aqui também. O motor carrega este arquivo sozinho
   (carregarEnciclopedia, em assets/js/livro.js).
   ========================================================================= */
window.ENCICLOPEDIA_TRADUCOES = window.ENCICLOPEDIA_TRADUCOES || {};
window.ENCICLOPEDIA_TRADUCOES.fr = {
    palavras: {
        'geologue': 'geologo', 'geologues': 'geologo',
        'islande': 'islandia',
        'pole-nord': 'polo-norte',
        'loupe': 'lupa', 'loupes': 'lupa',
        'aimant': 'ima', 'aimants': 'ima',
        'volcan': 'vulcao', 'volcans': 'vulcao',
        'code': 'codigo', 'codes': 'codigo', 'code-secret': 'codigo',
        'ombre': 'sombra', 'ombres': 'sombra',
        'sneffels': 'sneffels',
        'mine': 'mina', 'mines': 'mina',
        'caverne': 'caverna', 'cavernes': 'caverna',
        'thermometre': 'termometro', 'thermometres': 'termometro',
        'boussole': 'bussola', 'boussoles': 'bussola',
        'abime': 'abismo', 'abimes': 'abismo',
        'cratere': 'cratera', 'crateres': 'cratera',
        'lave': 'lava', 'laves': 'lava',
        'coquillage': 'concha', 'coquillages': 'concha',
        'fossile': 'fossil', 'fossiles': 'fossil',
        'charbon': 'carvao', 'charbons': 'carvao',
        'ocean': 'oceano', 'oceans': 'oceano',
        'baleine': 'baleia', 'baleines': 'baleia',
        'kilometre': 'quilometro', 'kilometres': 'quilometro',
        'tonnerre': 'trovao', 'tonnerres': 'trovao',
        'champignon': 'cogumelo', 'champignons': 'cogumelo',
        'ichtyosaure': 'ictiossauro', 'ichtyosaures': 'ictiossauro',
        'plesiosaure': 'plesiossauro', 'plesiosaures': 'plesiossauro',
        'geyser': 'geiser', 'geysers': 'geiser',
        'eclair': 'raio', 'eclairs': 'raio', 'foudre': 'raio',
        'mastodonte': 'mastodonte', 'mastodontes': 'mastodonte',
        'rouille': 'ferrugem',
        'tremblement-de-terre': 'terremoto', 'tremblements-de-terre': 'terremoto',
        'stromboli': 'stromboli',
        'inge-lehmann': 'inge-lehmann',
        'jules-verne': 'julio-verne',
        'nantes': 'nantes',
        'telegraphe': 'telegrafo', 'telegraphes': 'telegrafo',
        'gravure': 'gravura', 'gravures': 'gravura',
        'mary-anning': 'mary-anning',
        'iguanodon': 'iguanodonte', 'iguanodons': 'iguanodonte',
        'santos-dumont': 'santos-dumont',
        'radeau': 'jangada', 'radeaux': 'jangada'
    },
    verbetes: {
        'geologo': {
            titulo: 'Géologue',
            alt: 'Géologue et enfants qui observent des couches de roche naturelle en plein air',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 2.0)',
            texto: 'C’est un scientifique qui étudie les roches, les montagnes, les volcans et tout ce qui forme la planète Terre. En regardant une pierre de près, le géologue découvre comment elle est née, il y a des millions d’années.',
            exemplo: 'Les géologues emportent une loupe, un carnet et un marteau spécial : ils détachent de petits éclats de roche pour observer les grains à l’intérieur.'
        },
        'islandia': {
            titulo: 'Islande',
            alt: 'Paysage volcanique enneigé, en Islande',
            credito: 'Photo : Wikimedia Commons (CC BY 3.0)',
            texto: 'C’est une île tout au nord du monde, près du pôle Nord. On l’appelle la terre de glace et de feu. On y trouve de grands glaciers blancs, des volcans et des sources d’eau chaude qui jaillissent du sol.',
            exemplo: 'En Islande, au début de l’été, le soleil se cache à peine, et le ciel reste clair toute la nuit !'
        },
        'polo-norte': {
            titulo: 'Pôle Nord',
            alt: 'Navire brise-glace qui avance sur la mer gelée de l’Arctique',
            credito: 'Photo : Garde côtière des États-Unis / Wikimedia Commons (domaine public)',
            texto: 'C’est le point le plus au nord de la planète Terre, au milieu de l’océan Arctique. Il y fait si froid qu’une grande partie de la mer est couverte d’épaisses couches de glace.',
            exemplo: 'En Antarctique, tout au sud, il y a de la terre ferme sous la glace. Au pôle Nord, non : sous la glace, il n’y a que l’océan profond !'
        },
        'lupa': {
            titulo: 'Loupe',
            alt: 'Loupe classique en verre, avec un manche, pour observer les détails de près',
            credito: 'Photo : Wikimedia Commons (CC BY 2.0)',
            texto: 'C’est un verre bombé, qu’on appelle une lentille. Quand on regarde à travers, les choses minuscules paraissent bien plus grandes. La courbe du verre dévie la lumière et agrandit l’image.',
            exemplo: 'Sous une loupe, un grain de sable qui a l’air d’un simple point devient une petite pierre, pleine de couleurs et de formes différentes.'
        },
        'ima': {
            titulo: 'Aimant',
            alt: 'Pierre magnétique (de la magnétite) qui attire un aimant en métal',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 3.0)',
            texto: 'C’est un objet qui attire le fer et l’acier sans même les toucher, grâce à une force invisible : le magnétisme. Chaque aimant a deux côtés : un pôle nord et un pôle sud.',
            exemplo: 'Sur la porte du frigo, c’est un aimant qui tient les petits mots. Et il existe même une pierre qui est un vrai aimant naturel : la magnétite !'
        },
        'vulcao': {
            titulo: 'Volcan',
            alt: 'Le volcan Augustine, couvert de neige, qui laisse échapper de la fumée',
            credito: 'Photo : USGS / Wikimedia Commons (domaine public)',
            texto: 'C’est une ouverture dans la croûte de la Terre, par où peuvent sortir de la roche fondue, des cendres et des gaz venus de tout en bas. Beaucoup de volcans ont la forme d’une montagne et passent des siècles bien tranquilles, à dormir.',
            exemplo: 'Certains volcans, endormis depuis très longtemps, ont même le sommet couvert de neige.'
        },
        'codigo': {
            titulo: 'Code secret',
            alt: 'Ancien disque à chiffrer, qui servait à écrire des messages en code',
            credito: 'Photo : Wikimedia Commons (domaine public)',
            texto: 'C’est une façon de mélanger des lettres ou des symboles pour cacher un message. La règle du mélange, décidée à l’avance, s’appelle la « clé ». Pour lire le message, il faut la découvrir !',
            exemplo: 'Écrire une phrase en commençant par la fin, ou remplacer chaque lettre par celle qui la suit dans l’alphabet : voilà des façons simples de fabriquer un code !'
        },
        'sombra': {
            titulo: 'Ombre',
            alt: 'Cadran solaire : l’ombre se pose sur les chiffres des heures',
            credito: 'Photo : Wikimedia Commons (domaine public)',
            texto: 'C’est la partie sombre qui apparaît quand un objet se met devant la lumière et ne laisse pas passer ses rayons. Quand le soleil monte dans le ciel, l’ombre raccourcit. Quand il est bas, elle s’allonge.',
            exemplo: 'Avant les horloges à aiguilles, on se servait de cadrans solaires : pour savoir l’heure, on regardait où pointait l’ombre.'
        },
        'sneffels': {
            titulo: 'Le volcan Sneffels',
            alt: 'Le volcan Snæfellsjökull, couvert de neige, sous le ciel d’Islande',
            credito: 'Photo : Wikimedia Commons (CC BY 2.0)',
            texto: 'Le Sneffels existe pour de vrai ! Il se trouve en Islande, et son nom islandais est Snæfellsjökull. C’est un volcan endormi de plus de 1 400 mètres de haut, avec un glacier blanc au sommet.',
            exemplo: 'C’est ce vrai volcan que Jules Verne a choisi comme porte d’entrée pour l’aventure d’Axel et de son oncle.'
        },
        'mina': {
            titulo: 'Mine souterraine',
            alt: 'Entrée du tunnel d’une mine souterraine, creusé dans la roche',
            credito: 'Photo : Wikimedia Commons (domaine public)',
            texto: 'Ce sont de longs tunnels creusés sous le sol. On va y chercher des pierres, du charbon, du sel ou des métaux, comme le fer et l’or, cachés dans la Terre.',
            exemplo: 'Dans les mines très profondes, l’air devient très chaud tout en bas. Alors les ingénieurs y envoient de l’air frais avec des ventilateurs géants.'
        },
        'caverna': {
            titulo: 'Caverne',
            alt: 'Intérieur d’une caverne naturelle, avec des formations rocheuses',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 2.5)',
            texto: 'C’est un espace vide à l’intérieur des roches ou des montagnes. La nature met des milliers d’années à le creuser. Souvent, c’est l’eau de pluie qui dissout la pierre, tout doucement.',
            exemplo: 'Le soleil n’entre pas dans une caverne. Alors, à l’intérieur, il fait souvent un peu froid, même les jours les plus chauds de l’été.'
        },
        'termometro': {
            titulo: 'Thermomètre',
            alt: 'Ancien thermomètre en verre, à côté de son étui',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 4.0)',
            texto: 'C’est l’instrument qui mesure la température : il montre si quelque chose est chaud ou froid. Dans le petit tube de verre, il y a un liquide qui s’allonge quand il chauffe et qui rétrécit quand il refroidit.',
            exemplo: 'On s’en sert aussi pour voir si on a de la fièvre, ou pour savoir quelle température il fait aujourd’hui !'
        },
        'bussola': {
            titulo: 'Boussole',
            alt: 'Boussole magnétique dont l’aiguille montre le nord',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 4.0)',
            texto: 'C’est un instrument qui aide à trouver son chemin, grâce à une aiguille de fer aimantée. Comme la Terre elle-même est une sorte d’aimant géant, l’aiguille tourne toute seule et montre toujours le nord.',
            exemplo: 'Si tu approches un aimant tout près d’une boussole, l’aiguille s’affole et montre l’aimant au lieu du nord !'
        },
        'abismo': {
            titulo: 'Abîme',
            alt: 'Canyon profond, avec de hautes parois de roche et un fleuve tout en bas',
            credito: 'Photo : Wikimedia Commons (CC BY 3.0)',
            texto: 'C’est un précipice, un canyon ou un trou si profond qu’on a le vertige rien qu’en regardant en bas. Parfois, on ne voit même pas le fond.',
            exemplo: 'Il leur faut des millions d’années, mais les fleuves peuvent creuser d’énormes abîmes dans la roche, comme le Grand Canyon.'
        },
        'cratera': {
            titulo: 'Cratère',
            alt: 'Vue aérienne d’un grand cratère volcanique au sommet d’une montagne',
            credito: 'Photo : Wikimedia Commons (domaine public)',
            texto: 'C’est le grand creux en forme de bol, à la bouche d’un volcan. Ce sont des explosions qui l’ont formé, en ouvrant un passage dans la roche.',
            exemplo: 'La Lune aussi est pleine de cratères, mais les siens viennent de pierres de l’espace qui se sont écrasées sur son sol !'
        },
        'lava': {
            titulo: 'Lave et tunnel de lave',
            alt: 'Tunnel de lave naturel, aux parois lisses, formé quand la lave a refroidi à l’extérieur et coulé à l’intérieur',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 2.5)',
            texto: 'La lave, c’est de la roche si chaude qu’elle a fondu et qu’elle coule comme une bouillie brillante. Quand les bords refroidissent et durcissent en premier, la lave chaude du milieu continue de couler. Derrière elle, il reste un long passage vide : c’est un tunnel de lave !',
            exemplo: 'En Islande et à Hawaï, il y a de vrais tunnels de lave, si grands qu’on peut y marcher debout.'
        },
        'concha': {
            titulo: 'Coquillage fossile',
            alt: 'Coquillage ancien en spirale (une ammonite), conservé dans une pierre',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 3.0)',
            texto: 'C’est la petite maison dure qui protège certains animaux de la mer. Quand on trouve des coquillages prisonniers de la pierre, dans une montagne, c’est la preuve qu’il y a des millions d’années, cet endroit était au fond de la mer !',
            exemplo: 'Même en haut de la plus haute montagne du monde, l’Everest, les scientifiques ont trouvé des coquillages de mer changés en pierre.'
        },
        'fossil': {
            titulo: 'Fossile',
            alt: 'Fossiles de trilobites, de petits animaux marins qui ressemblaient à des cloportes et vivaient il y a des millions d’années',
            credito: 'Photo : Wikimedia Commons (CC BY 4.0)',
            texto: 'C’est le reste ou la trace d’un animal ou d’une plante qui vivait il y a très longtemps. La boue l’a recouvert et, après des millions d’années, il s’est changé en pierre. Les fossiles sont comme des photos du passé de la Terre.',
            exemplo: 'Les trilobites de la photo ressemblaient à des cloportes de mer, et ils ont vécu bien avant les dinosaures !'
        },
        'carvao': {
            titulo: 'Charbon',
            alt: 'Morceau de charbon, une pierre noire et brillante',
            credito: 'Photo : Wikimedia Commons (CC BY 4.0)',
            texto: 'C’est une roche noire, faite de forêts entières qui existaient il y a des centaines de millions d’années. Ces forêts ont été enterrées sous la boue et le sable, puis écrasées par le poids des couches du dessus.',
            exemplo: 'Parfois, quand on casse un morceau de charbon, on trouve à l’intérieur le dessin parfait d’une feuille très ancienne.'
        },
        'oceano': {
            titulo: 'Océan',
            alt: 'L’océan Pacifique vu de l’espace par un satellite',
            credito: 'Photo : NOAA / Wikimedia Commons (domaine public)',
            texto: 'C’est l’immense étendue d’eau salée qui couvre presque les trois quarts de la surface de notre planète. Si la Terre, vue de l’espace, ressemble à une petite bille bleue, c’est grâce aux océans.',
            exemplo: 'Dans les coins les plus profonds de l’océan, la lumière du soleil n’arrive pas, et l’eau est glacée.'
        },
        'baleia': {
            titulo: 'Baleine',
            alt: 'Baleine à bosse qui bondit hors de l’eau',
            credito: 'Photo : Wikimedia Commons (CC BY 4.0)',
            texto: 'La baleine bleue est le plus grand animal qui ait jamais vécu sur la Terre ! Les baleines vivent dans l’océan et elles ont des nageoires, mais ce ne sont pas des poissons : ce sont des mammifères, et elles doivent remonter à la surface pour respirer.',
            exemplo: 'Le jet qui sort du haut de sa tête, c’est l’air chaud de ses poumons : la baleine le souffle quand elle remonte respirer.'
        },
        'quilometro': {
            titulo: 'Kilomètre',
            alt: 'Long pont qui traverse un grand fleuve, pour montrer une longue distance',
            credito: 'Photo : Wikimedia Commons (CC BY 2.0)',
            texto: 'C’est une unité pour mesurer les longues distances. Un kilomètre, c’est mille mètres : à peu près dix terrains de foot mis bout à bout !',
            exemplo: 'En marchant sans se presser, on met environ 15 minutes à faire un kilomètre.'
        },
        'trovao': {
            titulo: 'Tonnerre',
            alt: 'Orage de nuit, avec des éclairs qui illuminent le ciel au-dessus de la mer',
            credito: 'Photo : Wikimedia Commons (CC BY 2.0)',
            texto: 'C’est le grand bruit que fait l’éclair quand il chauffe l’air et le pousse d’un seul coup. L’éclair et le tonnerre naissent ensemble, mais la lumière arrive en un clin d’œil, et le son voyage bien plus lentement.',
            exemplo: 'Pour savoir à quelle distance est l’orage, compte les secondes entre l’éclair et le tonnerre. Chaque fois que tu comptes 3 secondes, ça fait environ 1 kilomètre !'
        },
        'cogumelo': {
            titulo: 'Champignons',
            alt: 'Groupe de champignons qui poussent ensemble dans la forêt',
            credito: 'Photo : Wikimedia Commons (CC BY 3.0)',
            texto: 'Les champignons ne sont ni des plantes ni des animaux : ils forment un groupe à part ! Ils n’ont pas besoin de la lumière du soleil pour se nourrir. Et ils aident la nature : ils changent les vieilles feuilles et les vieux troncs en bonne terre.',
            exemplo: 'Il y a environ 400 millions d’années vivait un être géant, haut comme une maison : Prototaxites. Était-ce un énorme champignon ? Certains scientifiques pensent que oui, d’autres que non !'
        },
        'ictiossauro': {
            titulo: 'Ichtyosaure',
            alt: 'Fossile d’un ichtyosaure au long museau, exposé dans un musée',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 3.0)',
            texto: 'C’était un reptile marin du temps des dinosaures. Il avait un corps allongé, un peu comme celui d’un dauphin, un long museau plein de dents pointues et des yeux énormes pour chasser les poissons.',
            exemplo: 'Son nom veut dire « lézard-poisson », mais ce n’était ni un poisson ni un dinosaure. Pour respirer, il devait remonter à la surface, comme les baleines !'
        },
        'plesiossauro': {
            titulo: 'Plésiosaure',
            alt: 'Squelette fossile d’un plésiosaure au long cou, dans un musée',
            credito: 'Photo : Wikimedia Commons (CC BY 2.0)',
            texto: 'C’était un autre grand reptile des mers d’autrefois. Il est célèbre pour son très long cou, sa petite tête et ses quatre larges nageoires, qui battaient dans l’eau presque comme des ailes.',
            exemplo: 'Les plésiosaures et les ichtyosaures ont disparu il y a des millions d’années. Aujourd’hui, on ne les connaît que par leurs fossiles.'
        },
        'geiser': {
            titulo: 'Geyser',
            alt: 'Le geyser Strokkur, en Islande, qui lance vers le ciel un haut jet d’eau chaude',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 2.0)',
            texto: 'C’est une source naturelle dont l’eau est chauffée sous la terre par des roches très chaudes. En bas, l’eau devient si chaude que la pression la fait jaillir : un très haut jet d’eau et de vapeur sort du sol !',
            exemplo: 'En Islande, le geyser Strokkur lance un jet qui peut monter jusqu’à vingt mètres. Et quelques minutes plus tard, il recommence !'
        },
        'raio': {
            titulo: 'Éclair',
            alt: 'Éclair lumineux qui traverse le ciel sombre pendant un orage',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 3.0)',
            texto: 'C’est une étincelle électrique gigantesque. Elle saute entre les nuages d’orage, ou d’un nuage jusqu’au sol. Il y a tellement d’électricité dans l’air que, parfois, les cheveux se dressent juste avant que la foudre tombe !',
            exemplo: 'Un éclair est environ cinq fois plus chaud que la surface du Soleil ! Alors, quand le tonnerre gronde, le mieux, c’est de rester dans la maison.'
        },
        'mastodonte': {
            titulo: 'Mastodonte',
            alt: 'Squelette complet d’un mastodonte aux longues défenses courbes, dans un musée',
            credito: 'Photo : Wikimedia Commons (CC BY 4.0)',
            texto: 'C’était un très vieux cousin des éléphants d’aujourd’hui, tout poilu, avec une longue trompe et d’énormes défenses courbes. Il vivait dans les forêts et mangeait des feuilles, des branches et des pommes de pin.',
            exemplo: 'Les derniers mastodontes vivaient il y a environ dix mille ans. Ils ont disparu à la fin de la dernière période glaciaire.'
        },
        'ferrugem': {
            titulo: 'Rouille',
            alt: 'Surface en fer couverte de rouille orangée',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 3.0)',
            texto: 'C’est la petite croûte orange et rugueuse qui apparaît sur le fer quand il reste longtemps au contact de l’eau et de l’oxygène de l’air. Avec les années, la rouille rend le métal de plus en plus fragile.',
            exemplo: 'C’est pour ça qu’on peint les ponts, les bateaux et les portails en fer, couche après couche : la peinture empêche l’eau et l’air de toucher le fer !'
        },
        'terremoto': {
            titulo: 'Tremblement de terre',
            alt: 'Sismographe qui enregistre des ondes de secousses sur un rouleau de papier',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 3.0)',
            texto: 'Le sol se met à trembler quand de grands blocs de roche de la croûte de la Terre bougent et frottent les uns contre les autres. Les ondes de ces secousses voyagent à travers la planète entière.',
            exemplo: 'Avec des appareils appelés sismographes, les scientifiques « écoutent » ces ondes et découvrent comment la Terre est faite à l’intérieur !'
        },
        'stromboli': {
            titulo: 'Le volcan Stromboli',
            alt: 'Vue aérienne de l’île volcanique de Stromboli, entourée par la mer bleue, en Italie',
            credito: 'Photo : Wikimedia Commons (CC BY-SA 4.0)',
            texto: 'Le Stromboli existe pour de vrai ! C’est une petite île volcanique du sud de l’Italie, au milieu de la mer bleue. Le volcan est réveillé depuis des milliers d’années, et il crache de petites giclées de lave plusieurs fois par heure.',
            exemplo: 'Autrefois, les marins l’appelaient le « phare de la Méditerranée », parce que la nuit, en mer, on voit sa lueur de très loin.'
        },
        'inge-lehmann': {
            titulo: 'Inge Lehmann',
            alt: 'Portrait ancien de la scientifique danoise Inge Lehmann',
            credito: 'Photo : Wikimedia Commons (domaine public)',
            texto: 'C’était une brillante scientifique et mathématicienne danoise. En 1936, en étudiant les ondes des tremblements de terre, elle a découvert qu’au beau milieu de la Terre, il y a un noyau interne. Plus tard, d’autres scientifiques ont confirmé qu’il est bien solide !',
            exemplo: 'Sans jamais descendre dans un volcan, Inge Lehmann a découvert le cœur de la Terre, rien qu’en écoutant et en mesurant des secousses.'
        },
        'julio-verne': {
            titulo: 'Jules Verne',
            alt: 'Photographie ancienne de Jules Verne, avec sa barbe et ses cheveux en bataille',
            credito: 'Photo : Nadar, vers 1878, Wikimedia Commons (domaine public)',
            texto: 'C’était un écrivain français, né en 1828. Il a écrit plus de cinquante livres d’aventures. On y fait des voyages impossibles, avec des calculs et de la vraie science.',
            exemplo: 'C’est lui qui a inventé l’oncle d’Axel, et aussi un sous-marin, un voyage vers la Lune et un tour du monde en quatre-vingts jours !'
        },
        'nantes': {
            titulo: 'Nantes',
            alt: 'Photographie très ancienne des quais de Nantes, avec des bateaux sur le fleuve',
            credito: 'Photo : Victor Girard, XIXe siècle, Wikimedia Commons (domaine public)',
            texto: 'C’est une ville de France, au bord d’un fleuve, la Loire, près de la mer. Jules Verne y est né, sur une île au milieu du fleuve.',
            exemplo: 'Aujourd’hui, cette île n’est plus une île : on a rempli de terre les bras du fleuve qui en faisaient le tour, et on peut y aller à pied.'
        },
        'telegrafo': {
            titulo: 'Télégraphe',
            alt: 'Dessin de 1865 : le grand bateau qui devait poser le fil du télégraphe au fond de l’océan',
            credito: 'Image : Harper’s Weekly, 1865, Wikimedia Commons (domaine public)',
            texto: 'C’est une machine qui envoie des messages par un fil, grâce à l’électricité. Chaque lettre devient une combinaison de signaux courts et longs. À l’autre bout du fil, quelqu’un les transforme de nouveau en lettres.',
            exemplo: 'L’appel au secours SOS, c’est trois signaux courts, trois longs, trois courts. Tu peux même le siffler !'
        },
        'gravura': {
            titulo: 'Gravure',
            alt: 'Détail d’une gravure de 1867 : des champignons géants, dessinés rien qu’avec des traits',
            credito: 'Dessin : Riou, 1867, Wikimedia Commons (domaine public)',
            texto: 'C’est un dessin fait pour devenir un tampon. Dans un bloc de bois, quelqu’un creuse tout ce qui doit rester blanc. Ensuite, il met de l’encre et appuie le bloc sur le papier. Comme ça, le même dessin peut se retrouver dans des milliers de livres.',
            exemplo: 'Tu peux en faire une : avec un crayon, creuse des traits dans une barquette en polystyrène bien propre, étale de la peinture dessus et presse-la contre une feuille.'
        },
        'mary-anning': {
            titulo: 'Mary Anning',
            alt: 'Portrait peint de Mary Anning, avec un grand chapeau clair et une cape verte',
            credito: 'Tableau : avant 1842, Wikimedia Commons (domaine public)',
            texto: 'C’était une Anglaise qui cherchait des fossiles sur la plage depuis qu’elle était petite. Avec son frère, elle a trouvé un ichtyosaure. Ensuite, elle a trouvé le premier plésiosaure entier. Beaucoup de scientifiques ont appris des choses grâce à elle.',
            exemplo: 'Son chien s’appelait Tray. Il montait la garde à côté des fossiles, pour qu’elle retrouve l’endroit.'
        },
        'iguanodonte': {
            titulo: 'Iguanodon',
            alt: 'Statue d’un iguanodon dans un parc de Londres, avec un os pointu sur le nez',
            credito: 'Photo : Chris Sampson, Wikimedia Commons (CC BY 2.0)',
            texto: 'C’était un grand dinosaure qui mangeait des plantes. Il avait un pouce pointu à chaque main. Les premiers scientifiques n’ont trouvé qu’un seul de ces pouces, et ils ont cru que c’était une corne.',
            exemplo: 'Son nom veut dire « dent d’iguane », parce que ses dents ressemblaient à celles d’un iguane, en beaucoup plus grand.'
        },
        'santos-dumont': {
            titulo: 'Santos-Dumont',
            alt: 'Photographie du long ballon de Santos-Dumont à côté de la tour Eiffel, en 1901',
            credito: 'Photo : 13 juillet 1901, Wikimedia Commons (aucune restriction connue)',
            texto: 'C’était un inventeur brésilien. Il a grandi dans une plantation de café, au Brésil, puis il a vécu à Paris. Là, il a construit de longs ballons à moteur, qui allaient où il voulait. En 1906, devant une foule de gens, il a volé avec le 14-Bis.',
            exemplo: 'Quand il était petit, il lisait les livres de Jules Verne, et il a voulu faire pour de vrai ce qu’il y avait dedans.'
        },
        'jangada': {
            titulo: 'Radeau',
            alt: 'Le radeau d’Axel, fait de troncs attachés, avec une couverture en guise de voile',
            credito: 'Scène de la Partie 3 de ce livre',
            texto: 'C’est un bateau tout simple, fait de troncs attachés les uns aux autres. Le bois flotte, alors le radeau ne coule pas. Au Brésil, dans la région du Nordeste, des pêcheurs partent en mer sur un radeau à voile : la jangada.',
            exemplo: 'Axel, son oncle et Hans ont traversé une mer entière sur un radeau !'
        }
    }
};
