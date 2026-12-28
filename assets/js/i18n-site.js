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
            rascunhosTitulo: 'Livros em produção',
            rascunhosIntro: 'Na estante, os livros em produção aparecem com um cadeado. Para ler os rascunhos (por exemplo, para revisar o texto antes da publicação), ligue a chave abaixo. Rascunhos podem ter texto provisório e ilustrações a caminho.',
            rascunhosToggle: 'Mostrar os rascunhos',
            rascunhosVazio: 'Nenhum livro em produção no momento.',
            situacaoRascunho: '📝 Rascunho',
            situacaoFila: '⏳ Na fila',
            abrirRascunho: 'Abrir',
            continuarLendo: 'Continuar lendo',
            continuarSubtitulo: (parte, pag, obra) => `${obra || 'Dom Quixote'} · Parte ${parte} (Página ${pag})`,
            voltarBiblioteca: 'Voltar para a biblioteca',
            paraPais: 'Para pais, mães e educadores',
            sobreTituloPrincipal: 'Sobre o Clássicos Vivos',
            introSobre: 'Uma biblioteca aberta de livros digitais interativos que aproxima crianças em fase de alfabetização e letramento (<strong>5 a 8 anos</strong>) das grandes obras da literatura universal, com ilustrações em aquarela, narração e interações pensadas para o toque no tablet.',
            comoAjudam: 'Como os livros ajudam a ler',
            beneficios: [
                { titulo: '🗣️ Palavras em destaque', desc: 'Tocar numa PALAVRA MAIÚSCULA abre um cartão com a palavra separada em sílabas e a pronúncia em voz alta.' },
                { titulo: '🔊 Leitura guiada', desc: '"Ouvir Página" narra o texto frase por frase, destacando a frase lida para a criança acompanhar.' },
                { titulo: '👓 Duas lentes', desc: 'Cada cena pode ser vista como ela é (Realidade) ou como Dom Quixote a imagina (Imaginação). O texto não muda: muda o olhar.' },
                { titulo: '👆 Interações com sentido', desc: 'Vestir o cavaleiro, alimentar o Rocinante, soprar o vento: cada toque transforma a ilustração, sem competir com a leitura.' }
            ],
            acervoTitulo: 'Acervo',
            autorQuixote: '· Miguel de Cervantes',
            p1Desc: '<strong>Parte 1: O Cavaleiro da Super Imaginação</strong> (8 páginas): o fidalgo leitor, a armadura do bisavô, Rocinante e Dulcineia, a pousada-castelo, a sagração sob a lua cheia, o escudeiro Sancho Pança e o duelo contra os moinhos-gigantes.',
            p2Desc: '<strong>Parte 2: Exércitos de Lã e o Elmo Encantado</strong>: a carga contra os gigantes e o tombo nos moinhos, a lança de carvalho, os pastores e a Idade de Ouro, a batalha das ovelhas, o Cavaleiro da Triste Figura, as cabras que atravessam o rio e o elmo de Mambrino.',
            p3Desc: '<strong>Parte 3: Serra Morena e a Princesa Micomicona</strong>: a mala perdida, as cambalhotas, a carta para Dulcineia, os amigos disfarçados, a princesa Micomicona, a batalha dos odres e a volta à pousada.',
            p4Desc: '<strong>Parte 4: O Elmo, a Bacia e a Jaula Encantada</strong>: o bacielmo, a jaula que vira carruagem de magos, o piquenique de Sancho, o Cavaleiro do Lago, a cabra fujona, a romaria e a volta para casa.',
            p5Desc: '<strong>Parte 5: O Livro Famoso e o Cavaleiro dos Leões</strong>: o livro que conta as aventuras dos dois heróis, a terceira saída, a carroça dos atores, o Cavaleiro dos Espelhos e o escudeiro narigudo, o requeijão no bacielmo e o leão que bocejou.',
            p6Desc: '<strong>Parte 6: O Teatrinho, o Barco e o Cavalo Voador</strong>: a casa sossegada de Dom Diego, a festa das panelas, a Gruta de Montesinos, o macaco adivinho e o teatrinho de Mestre Pedro, o barco encantado, o encontro com a duquesa, as damas barbudas e o voo em Clavilenho.',
            p7Desc: '<strong>Parte 7: Sancho, Governador da Ilha</strong>: os conselhos de Dom Quixote, o caso dos cinco chapeuzinhos, o doutor Pedro Rezio, a bengala das moedas e a ponte, o colar de corais para Teresa, a primeira assinatura, o ataque de mentira, a queda no buraco e a despedida do palácio.',
            p8Desc: '<strong>Parte 8: O Cavaleiro da Branca Lua</strong>: as redes dos pastores, o livro mentiroso, a primeira vista do mar, a cabeça de bronze, a oficina onde nascem os livros, o duelo com a Branca Lua, os nomes de pastor, o abraço em Sansão e as histórias perto da lareira.',
            todasIlustradas: 'Toda a aventura de Dom Quixote em dois volumes (Partes 1 a 4 no primeiro; Partes 5 a 8 no segundo) está ilustrada, interativa e na estante (Partes 5 a 8 por enquanto só em português).',
            autorRobinHood: '· Howard Pyle e lendas tradicionais',
            rh1Desc: '<strong>Parte 1: O Segredo da Floresta de Xervedo</strong> (12 páginas): o imposto injusto do Xerife de Nortigão, o moinho de Mestre Tomé e Grilo, o encontro com Lady Mariana, o duelo na ponte com João Pequeno, o esconderijo no Grande Carvalho e o resgate silencioso da farinha das famílias (em português e em inglês, como as Partes 2 e 3; as próximas partes em inglês e os outros idiomas em breve).',
            rh3Desc: '<strong>Parte 3: O Açougueiro e a Cozinha do Castelo</strong> (17 páginas): a mentira do Xerife no palácio, Robin vestido de açougueiro vendendo carne pelo preço justo, o rebanho que ninguém compra, João Pequeno disfarçado de Reinaldo da Folha nos jogos de equilíbrio, o duelo de colher de pau na cozinha do castelo e Mestra Marta entrando para o Bando Verde (em português e em inglês).',
            rh4Desc: '<strong>Parte 4: A Canção de Cauã</strong> (18 páginas, com 3 canções inéditas): o cantor Cauã espalhando a fama do Bando Verde pelas feiras, a pergunta da verdade na estrada com o Barão e Dona Rosa do Prado, a Rainha Leonor desconfiando da mentira do Xerife, o decreto contra a música, a fuga de Lady Mariana com as provas pelo Riacho Fundo e o hino <em>Esperançar</em> ecoando da prisão pelo reino inteiro (em português).',
            rh5Desc: '<strong>Parte 5: A Força da Canção</strong> (13 páginas, com <em>O Blues da Gaita</em> e a Parte 2 de <em>Esperançar</em>): Lady Mariana despistando Gisberto e mobilizando as aldeias com Dona Rosa do Prado, os panos verdes se espalhando pelo reino, as testemunhas reunidas, a verdade correndo pelos corredores do palácio até a Rainha Leonor e o povo inteiro marchando com lanternas até o portão (em português).',
        rh6Desc: '<strong>Parte 6: O Hóspede Encapuzado e as Novas Leis</strong> (16 páginas, com o hino <em>Quem Divide, Multiplica</em>): o visitante misterioso na cela e subindo a colina no meio do povo, o portão se abrindo por dentro, as provas na mesa, a Rainha Leonor assumindo o comando, o novo combinado de justiça restaurativa, imposto justo, Guardiões das Provas e Casa do Povo, e a grande festa de portas abertas (em português).',
            autorViagem: '· Júlio Verne · 6 a 10 anos',
            vg1Desc: '<strong>Parte 1: O papel que caiu do livro</strong> (17 páginas, com 3 laboratórios de ciências): o tio geólogo que não sabe esperar, o bilhete em código de Arne Saknussemm, a dúvida se o centro da Terra é quente ou frio, o termômetro de Grauben, o guia Hans na Islândia, o vulcão Sneffels e a descida pelo poço (em português, com narração gravada).',
            vg2Desc: '<strong>Parte 2: Por dentro da pedra</strong> (12 páginas, com 3 laboratórios de ciências): o túnel de lava que brilha, as paredes listradas com fósseis, o último gole de água, o riacho que Hans escuta atrás da pedra, o oceano em cima da cabeça, a voz que viaja no escuro e o que espera na saída da gruta (em português, com narração gravada).',
            vg3Desc: '<strong>Parte 3: O que havia lá embaixo</strong> (17 páginas, com 3 laboratórios de ciências): a floresta de cogumelos gigantes, o mar subterrâneo, a jangada, o ictiossauro e o plesiossauro, o gêiser, a tempestade com bola de fogo, a floresta sem sombra com mastodontes, a subida pelo vulcão Stromboli, o mistério da bússola e o que é de verdade (em português, com narração gravada).',
            comoUsarTitulo: 'Como usar no tablet',
            comoUsarItens: [
                'Funciona <strong>sem internet</strong>: depois da primeira visita, o navegador guarda os livros. No Chrome Android, use <em>"Adicionar à tela inicial"</em> para abrir como aplicativo, em tela cheia.',
                'Toque em <strong>🗣️ Voz</strong>, no topo do livro, para escolher quem lê: a <strong>narração gravada</strong> (quando disponível) ou uma das vozes do aparelho, e a velocidade (normal ou devagar). A escolha fica guardada no tablet.',
                '<strong>Toque numa frase</strong> do texto para a narração começar por ela. O botão <strong>Aa</strong> mostra o texto todo em <strong>LETRAS MAIÚSCULAS</strong> (as letras de forma ajudam quem está começando a ler sozinho).',
                'As <strong>bandeirinhas</strong> no topo trocam o idioma do texto: português (original), inglês, francês e espanhol. O idioma escolhido fica gravado e vale para toda a biblioteca.',
                'Botão <strong>🔄 Recomeçar</strong>: cada página tem um botão para reiniciar as interações e brincadeiras daquela página específica.',
                'Melhor experiência em tablets (retrato ou paisagem). Também funciona no celular e no computador.'
            ],
            licenca1: 'Projeto aberto e gratuito. Código sob licença MIT; textos adaptados e ilustrações sob CC BY 4.0: completamente livres para usar, reproduzir, copiar, compartilhar e readaptar para qualquer fim (livre como em liberdade!), bastando manter os créditos ao <strong>Clássicos Vivos</strong>.',
            licenca2: 'Sugestões e contribuições: <a class="text-indigo-700 underline" href="https://github.com/geraldotfilho/classicos-vivos/issues">github.com/geraldotfilho/classicos-vivos</a>',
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
            vgBadgeDisponivel: '3 Partes · 6 a 10 anos',
            vg1TituloCurto: 'O papel que caiu do livro',
            vg2TituloCurto: 'Por dentro da pedra',
            vg3TituloCurto: 'O que havia lá embaixo',
            vgLerParte1: 'Ler Viagem ao Centro da Terra, parte 1',
            vgLerParte2: 'Ler Viagem ao Centro da Terra, parte 2',
            vgLerParte3: 'Ler Viagem ao Centro da Terra, parte 3',
            vgEmProducaoAria3: 'Viagem ao Centro da Terra, parte 3: em breve',
            boxsetViagemAria: 'Coleção Viagem ao Centro da Terra (6 a 10 anos): coleção completa com 3 partes. Toque para abrir.',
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
            toastBaixado: (n) => `Parte ${n} pronta para leitura offline! ✨`,
            toastLimpo: (n) => `Arquivos locais da Parte ${n} removidos do tablet.`,
            limparVolumeAria: (n) => `Limpar arquivos locais da Parte ${n}`,
            baixarVolumeAria: (n) => `Baixar Parte ${n} para ler offline`,
            atualizarVolumeAria: (n) => `Atualizar Parte ${n} para a nova edição`,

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

            // Abas (sobre.html)
            abaProposta: 'Proposta & Como Funciona',
            abaReceita: 'A Nossa Receita',
            abaAcervo: 'Acervo & Produção',
            abaQuemFaz: 'Quem Faz & Contato',

            // Aba 2: Receita de adaptação
            receitaTitulo: 'A Nossa Receita de Adaptação',
            receitaIntro: 'Como transformar as maiores obras-primas da literatura universal em livros digitais interativos, acolhedores e formativos para crianças de 5 a 8 anos (com leitor de referência de 6 anos). Nossa receita combina objetivos pedagógicos inegociáveis com um fluxo de trabalho transparente entre sensibilidade humana e inteligência artificial:',
            metasTitulo: 'Metas & Princípios Inegociáveis (O Que Buscamos)',
            metasIntro: 'Estes cinco pilares funcionam como os objetivos fundamentais e critérios de qualidade que toda adaptação precisa alcançar antes de ser considerada concluída:',
            fluxoTitulo: 'O Nosso Fluxo de Criação Passo a Passo',
            fluxoIntro: 'Criar cada livro é um encontro constante entre a curadoria artesanal humana e o que há de mais avançado em inteligência artificial. Eis exatamente como uma parte nasce, etapa por etapa, com os modelos utilizados e onde o olhar humano intervém:',
            rotuloIa: 'Modelos de IA',
            rotuloHumano: 'Olhar & Decisão Humana',
            fluxoEtapas: [
                {
                    etapa: 'Etapa 1: Mapeamento da Obra & Arquitetura',
                    fase: 'Fase 0 · Estrutura',
                    desc: 'Estudo minucioso da obra em domínio público, seleção criteriosa de episódios (condensação sem perder o fio da história), divisão em partes (7 a 9 páginas por parte, arcos com início, meio e fim) e planejamento dos fios narrativos (o que plantar e colher ao longo do livro).',
                    ia: 'LLMs de alta capacidade de raciocínio (Claude Opus 5.5 ou superior) auxiliam no cotejo estrutural com o texto original e no levantamento de temas.',
                    humano: 'O autor humano define o recorte, elimina arcaísmos nocivos e aprova o plano geral antes de qualquer texto narrativo ser escrito.'
                },
                {
                    etapa: 'Etapa 2: Redação Literária e Alfabetização Fonética',
                    fase: 'Fase 1 · Texto em Português',
                    desc: 'Criação do texto original em língua portuguesa com frases curtas e ordem direta para o leitor de 6 anos. São selecionadas de 25 a 30 palavras-chave silabadas por livro (com pronúncia pausada e emojis) para apoiar o letramento.',
                    ia: 'Modelos de linguagem sugerem simplificações de períodos complexos mantendo o humor, a cadência e o lirismo clássico.',
                    humano: 'Lapidação artesanal por Geraldo Travassos. Cada frase é lida em voz alta para conferir ritmo, afeto e acolhimento.'
                },
                {
                    etapa: 'Etapa 3: Interações, Cartões e Rascunho Funcional',
                    fase: 'Fases 1b e 2 · Código e Mecânicas',
                    desc: 'Planejamento das brincadeiras interativas que nascem do enredo (vestir armaduras, ordenar palavras, contagens, piquenique com rimas e lentes de realidade/imaginação). O livro é montado no motor web como rascunho funcional antes de gerar qualquer imagem final.',
                    ia: 'LLMs auxiliam na programação do frontend leve (HTML5 semântico, Tailwind CSS, síntese sonora de efeitos via Web Audio API).',
                    humano: 'Validação da ergonomia de toque (alvos ≥ 48px), clareza pedagógica e testes técnicos no navegador.'
                },
                {
                    etapa: '🛑 Parada Humana 1: Leitura do Rascunho pelo Autor no Tablet',
                    fase: 'Fase 3 · Parada Crítica',
                    parada: true,
                    desc: 'Antes de investir recursos na geração de arte final ou narração, o autor instala o rascunho funcional no tablet e lê a história completa sozinho (sem a criança), conferindo a cadência do texto e a mecânica das telas.',
                    ia: 'Nenhum modelo de IA atua aqui: avaliação crítica solitária do autor.',
                    humano: 'O pai avalia o ritmo, a clareza sintática, a adequação ética e a ergonomia dos botões. A estrutura de páginas e capítulos só é congelada após esse crivo autoral.'
                },
                {
                    etapa: 'Etapa 4: Pintura em Aquarela Digital e Camadas Táteis',
                    fase: 'Fase 4 · Arte Visual',
                    desc: 'Geração das ilustrações panorâmicas (1376 × 768 px) em formato WebP leve, no estilo aquarela suave com iluminação lírica, e recorte de camadas transparentes que reagem ao toque.',
                    ia: 'Google Imagen 3 / Nano Banana 2 e 3 (via API Batch ou geração direta no Antigravity), guiados por prompts artesanais detalhados; scripts de recorte e otimização WebP.',
                    humano: 'Curadoria artística visual minuciosa: cada pintura é avaliada. Se um olhar parecer frio ou a cena não transmitir ternura, o prompt é retrabalhado até a ilustração ficar perfeita.'
                },
                {
                    etapa: '🛑 Parada Humana 2: Leitura da Obra Ilustrada com o Filho',
                    fase: 'Fase 5 · Congelamento do Texto',
                    parada: true,
                    desc: 'É aqui que a criança entra no processo! Com o livro totalmente ilustrado em aquarela, o pai senta com seu filho de 6 anos para ler a história no tablet, observando o encantamento e a resposta visual de cada toque.',
                    ia: 'Nenhum modelo de IA atua aqui: momento 100% humano de escuta atenta e conexão familiar.',
                    humano: 'Observação real das reações da criança: o riso, a curiosidade e o brilho nos olhos. O texto narrativo em português é 100% congelado para gravação e tradução.'
                },
                {
                    etapa: 'Etapa 5: Narração Expressiva com Vozes Neurais',
                    fase: 'Fase 6 · Áudio e Acessibilidade',
                    desc: 'Gravação da leitura guiada frase por frase e de página inteira (com destaque visual sincronizado), além da pronúncia silabada de cada palavra-chave.',
                    ia: 'API Gemini Voice / TTS neural (gemini-3.8-flash-tts com vozes expressivas como Aoede para a narradora e Puck, Fenrir e Kore para os personagens); modelo Whisper local (gratuito) para conferência automática das transcrições.',
                    humano: 'Escuta atenta com fones de ouvido para calibrar pausas, aplicar janelas suaves contra chiados de áudio e garantir um tom acolhedor de conto de fadas.'
                },
                {
                    etapa: 'Etapa 6: Internacionalização e Adaptação Cultural',
                    fase: 'Fase 7 · Idiomas Globais',
                    desc: 'Adaptação literária para Inglês, Espanhol e Francês, recriando jogos de palavras, trocadilhos sonoros e separação silábica culturalmente adequada para cada língua.',
                    ia: 'Agentes LLM especializados em tradução literária infanto-juvenil.',
                    humano: 'Testes automatizados de consistência (traducoes.mjs) e convite aberto a leitores nativos para revisarem o texto antes da leitura com crianças.'
                }
            ],
            filosofiaIaTitulo: 'A Nossa Filosofia sobre Inteligência Artificial',
            filosofiaIaTexto: '<p class="leading-relaxed">Este projeto nasce de um pai apaixonado por livros e educação infantil, mas não temos nenhuma pretensão de ter a mesma qualidade de uma editora profissional — longe disso. Criamos tudo de forma independente, artesanal e com profunda humildade, guiados apenas pelo desejo sincero de aproximar as crianças das grandes histórias.</p><p class="leading-relaxed">Nesse caminho, <strong>reconhecemos a inteligência artificial com total honestidade como nossa co-autora</strong>. O cérebro humano criativo por trás de tudo, a sensibilidade pedagógica, a curadoria do afeto e a proteção inegociável da infância guiam cada linha e cada decisão. Mas a IA é sim nossa co-autora: sem ela, seria simplesmente impossível encontrar tempo e fôlego para produzir nada disso em meio à rotina corrida do dia a dia.</p>',
            pilares: [
                {
                    titulo: '🏛️ Fidelidade ao espírito e essência do clássico',
                    desc: 'Não descaracterizamos a força poética, os arcos narrativos fundamentais ou os dilemas morais do autor original. Resumimos e selecionamos episódios com cuidado para que o fio da história nunca se perca.'
                },
                {
                    titulo: '🛡️ Proteção da infância',
                    desc: 'Removemos violência explícita, crueldade física ou moral, humilhação usada como piada, preconceitos e medo gratuito. Preservamos o conflito ético e o perigo simbólico necessários ao amadurecimento, mas de forma segura e saudável.'
                },
                {
                    titulo: '📏 Adequação de ritmo e linguagem (leitor de 6 anos)',
                    desc: 'Frases em ordem direta, ritmo leve e parágrafos curtos. Vocabulário acolhedor com palavras-chave destacadas para apoiar a alfabetização fonética e o letramento.'
                },
                {
                    titulo: '🎯 Gamificação literária com propósito',
                    desc: 'Toda interação nasce do enredo e transforma a cena. Sem placares, cronômetros, vidas perdidas ou advertências em vermelho: a brincadeira ensina, engaja e alfabetiza sem dispersar.'
                },
                {
                    titulo: '🛑 Paradas de aprovação e escuta real',
                    desc: 'O rascunho funcional é revisado no tablet pelo autor a solas, e a obra ilustrada é experimentada e aprovada com seu filho antes de qualquer publicação definitiva.'
                }
            ],
            transparenciaTitulo: 'Transparência de Idiomas & Convite aos Leitores Nativos',
            transparenciaTexto: '<p class="leading-relaxed">Todos os textos da biblioteca são <strong>criados e lapidados originalmente em língua portuguesa</strong> pelo criador do projeto, passando por minuciosa revisão artesanal até chegarem à versão final definitiva.</p><p class="leading-relaxed">Apenas após essa consolidação em português, os livros são traduzidos com o suporte de agentes avançados de inteligência artificial para os demais idiomas (inglês, espanhol e francês).</p><p class="leading-relaxed bg-amber-100/90 border border-amber-300 rounded-xl p-3 text-amber-950 font-semibold">Convidamos carinhosamente pais, mães e educadores nativos desses idiomas a <strong>lerem as histórias antes de apresentá-las às crianças</strong> e colaborarem reportando qualquer detalhe, sutileza cultural ou inconsistência de tradução!</p>',

            // Aba 4: Quem Faz & Contato
            quemFazTitulo: 'Quem Faz o Clássicos Vivos',
            geraldoCitacao: '“Geraldo Travassos — pernambucano orgulhoso, pai apaixonado, faminto por conhecimento, amante dos livros, fã da ciência, defensor de uma educação respeitosa e entusiasta da tecnologia.”',
            geraldoBio: 'O Clássicos Vivos nasceu de forma afetiva e artesanal: do desejo de um pai em aproximar seu filho dos maiores tesouros da literatura mundial de um jeito vivo, acolhedor e contemporâneo. Ao notar que os clássicos costumam ficar distantes dos pequenos pela linguagem arcaica ou pela violência desnecessária, Geraldo uniu o amor pelos livros e pela tecnologia para criar uma biblioteca viva, acolhedora e acessível a qualquer família.',
            contatoTitulo: 'Canais de Contato e Contribuição',
            contatoGithubTexto: 'Para quem usa o GitHub, também dá para abrir uma Issue ou Discussão no repositório do projeto:',
            contatoGithubBtn: 'Abrir uma Issue no GitHub',
            contatoEmailTexto: 'Para contato pessoal, parcerias pedagógicas ou conversas sobre literatura e educação:',
            contatoEmail: 'geraldotfilho@gmail.com',
            contatoFamiliasTexto: 'Encontrou um erro, uma tradução estranha ou algo que não parece adequado para crianças? Conte para nós por e-mail (se puder, diga o livro, a parte, a página e o idioma):',
            contatoFamiliasBtn: 'Avisar sobre um problema',
            avisoPaisTitulo: 'Aviso aos pais e responsáveis',
            avisoPaisTexto: '<p class=\"leading-relaxed\">Os livros foram feitos para a criança ler <strong>junto com um adulto</strong>. Recomendamos que você leia cada história antes (ou junto com a criança) e decida se ela combina com os valores da sua família. Na primeira vez que um livro é aberto no aparelho, um aviso pede a um adulto que o libere resolvendo uma conta, e escolha se libera só o português ou todos os idiomas.</p><p class=\"leading-relaxed\">Usamos inteligência artificial no texto, nas ilustrações e nas vozes, com revisão humana em português. <strong>As traduções foram feitas com IA e ainda não foram revisadas por falantes nativos</strong>: podem ter erros ou frases estranhas.</p><p class=\"leading-relaxed\">O Clássicos Vivos é um projeto pessoal e gratuito, oferecido como está, sem garantias.</p><p class=\"leading-relaxed\"><strong>O que contamos:</strong> para saber até onde o projeto chega, somamos as visitas, as instalações e quantas leituras de cada parte começam, chegam à metade e terminam. São totais anônimos (GoatCounter), sem cookies e sem saber quem leu; as visitas trazem só dados gerais, como o país, o tipo de navegador, o tamanho da tela e o site de origem. O que é lido sem internet fica anotado no aparelho, por até 60 dias, e entra na conta quando a conexão volta. A página em que a criança parou não sai do aparelho.</p><p class=\"leading-relaxed\"><strong>O que você envia:</strong> se um adulto der estrelas, comentar ou mandar uma sugestão, recebemos o que ele escreveu (nome e e-mail são opcionais). Com as estrelas vai um código aleatório do aparelho, para a mesma nota não contar duas vezes.</p><p class=\"leading-relaxed\">Como o projeto é aberto, outras pessoas podem copiar e modificar os livros; a versão oficial é a publicada em <strong>geraldotfilho.github.io/classicos-vivos</strong>.</p>'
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
            rascunhosTitulo: 'Books in progress',
            rascunhosIntro: 'On the shelf, books in progress show a padlock. To read the drafts (for example, to review the text before it is published), turn on the switch below. Drafts may have provisional text and illustrations still on their way.',
            rascunhosToggle: 'Show the drafts',
            rascunhosVazio: 'No books in progress right now.',
            situacaoRascunho: '📝 Draft',
            situacaoFila: '⏳ Queued',
            abrirRascunho: 'Open',
            continuarLendo: 'Continue reading',
            continuarSubtitulo: (parte, pag, obra) => `${obra || 'Don Quixote'} · Part ${parte} (Page ${pag})`,
            voltarBiblioteca: 'Back to the library',
            paraPais: 'For parents and educators',
            sobreTituloPrincipal: 'About Living Classics',
            introSobre: 'An open library of interactive digital books that brings children learning to read (<strong>ages 5 to 8</strong>) closer to masterpieces of world literature, featuring watercolour illustrations, narration, and touch-first interactions for tablets.',
            comoAjudam: 'How the books support reading',
            beneficios: [
                { titulo: '🗣️ Highlighted words', desc: 'Tapping a CAPITAL WORD opens a card with the word split into syllables and read aloud.' },
                { titulo: '🔊 Guided reading', desc: '"Listen" narrates the text sentence by sentence, highlighting each sentence for the child to follow along.' },
                { titulo: '👓 Two lenses', desc: 'Each scene can be viewed as it is (Reality) or as Don Quixote imagines it (Imagination). The story stays the same: only the vision changes.' },
                { titulo: '👆 Meaningful interactions', desc: 'Dressing the knight, feeding Rocinante, blowing the wind: every gesture transforms the artwork without competing with reading.' }
            ],
            acervoTitulo: 'Collection',
            autorQuixote: '· Miguel de Cervantes',
            p1Desc: '<strong>Part 1: The Knight of Super Imagination</strong> (8 pages): the book-loving gentleman, the great-grandfather\'s armour, Rocinante and Dulcinea, the castle-inn, knighthood under the full moon, squire Sancho Panza, and the duel against the giant windmills.',
            p2Desc: '<strong>Part 2: Woolly Armies and the Magic Helmet</strong>: the charge against giants, the oak branch lance, the goatherds and the Golden Age, the battle of the sheep, the Knight of the Rueful Countenance, and the helmet of Mambrino.',
            p3Desc: '<strong>Part 3: The Sierra Morena and Princess Micomicona</strong>: the lost suitcase, the acrobatics, the letter to Dulcinea, disguised friends, Princess Micomicona, and the battle of the wine skins.',
            p4Desc: '<strong>Part 4: The Helmet, the Basin and the Enchanted Cage</strong>: the basin-helmet, the cage that becomes a wizards\' carriage, Sancho\'s picnic, the Knight of the Lake, the runaway goat, the procession and the journey home.',
            p5Desc: '<strong>Part 5: The Famous Book and the Knight of the Lions</strong>: the book that tells the two heroes\' adventures, the third journey, the actors\' cart, the Knight of the Mirrors and his big-nosed squire, the curd cheese in the basin-helmet and the lion that yawned.',
            p6Desc: '<strong>Part 6: The Puppet Show, the Boat and the Flying Horse</strong>: Don Diego\'s quiet house, the feast of the cauldrons, the Cave of Montesinos, the fortune-telling monkey and Master Peter\'s puppet show, the enchanted boat, meeting the duchess, the bearded ladies and the flight on Clavileño.',
            p7Desc: '<strong>Part 7: Sancho, Governor of the Island</strong>: Don Quixote\'s advice, the case of the five tiny caps, Doctor Pedro Recio, the coin-filled cane and the bridge riddle, the coral necklace for Teresa, Sancho\'s first signature, the fake attack, the pit and leaving the palace.',
            p8Desc: '<strong>Part 8: The Knight of the White Moon</strong>: the shepherds\' nets, the false book, the first sight of the sea, the bronze talking head, the printing workshop, the duel with the White Moon, shepherd names, hugging Sansón and stories by the hearth.',
            todasIlustradas: 'The entire adventure of Don Quixote in two volumes (Parts 1 to 4 in the first; Parts 5 to 8 in the second) is fully illustrated, interactive and on the shelf (Parts 5 to 8 for now only in Portuguese).',
            autorRobinHood: '· Howard Pyle and traditional legends',
            rh1Desc: '<strong>Part 1: The Secret of Sherwood Forest</strong> (12 pages): the Sheriff of Nottingham\'s unfair tax, the mill of Master Thomas and Cricket, meeting Maid Marian, the bridge duel with Little John, the Great Oak hideout and the silent rescue of the families\' flour (now in English, like Parts 2 and 3; the next parts in English are on their way).',
            rh3Desc: '<strong>Part 3: The Butcher and the Castle Kitchen</strong> (17 pages): the Sheriff\'s lie at the palace, Robin dressed as a butcher selling meat at a fair price, the herd nobody can buy, Little John disguised as Reynold Greenleaf at the balance games, the wooden-spoon duel in the castle kitchen and Mistress Marta joining the Green Band (now in English too).',
            rh4Desc: '<strong>Part 4: Cauã\'s Song</strong> (18 pages, with 3 original songs): minstrel Cauã spreading the Green Band\'s story from market to market, the question of truth on the road with the Baron and Mrs Rosa Meadows, Queen Eleanor doubting the Sheriff\'s lie, the decree banning the song, Maid Marian escaping with the proof along the Deep Stream, and the hymn <em>Hope Is a Doing Word</em> ringing out from the jail across the kingdom (now in English too; the songs are still sung in Portuguese).',
            rh5Desc: '<strong>Part 5: The Power of the Song</strong> (13 pages, with <em>The Harmonica Blues</em> and Part 2 of <em>Hope Is a Doing Word</em>): Maid Marian outsmarting Gisborne and rallying the villages with Mrs Rosa Meadows, strips of green cloth spreading across the kingdom, the witnesses coming together, truth running through the palace halls to Queen Eleanor, and the people marching with lanterns to the gate (now in English too; the songs are still sung in Portuguese).',
        rh6Desc: '<strong>Part 6: The Hooded Guest and the New Laws</strong> (16 pages, with the anthem <em>When We Share, It Multiplies</em>): the mysterious visitor in the cell and climbing the hill among the people, the gate opening from the inside, the evidence on the table, Queen Eleanor taking charge, the new agreement of repair instead of revenge, fair taxes, the Guardians of the Evidence and the People’s House, and the great feast with the gate wide open (now in English too; the anthem is still sung in Portuguese).',
            autorViagem: '· Jules Verne · Ages 6–10',
            vg1Desc: '<strong>Part 1: The Paper That Fell from the Book</strong> (17 pages, with 3 science labs): the impatient geologist uncle, Arne Saknussemm’s coded note, the mystery of whether Earth’s core is hot or cold, Grauben’s thermometer, guide Hans in Iceland, Mount Sneffels and the descent into the shaft (in Portuguese for now, with recorded narration).',
            vg2Desc: '<strong>Part 2: Inside the Stone</strong> (12 pages, with 3 science labs): the glowing lava tunnel, striped fossil walls, the last sip of water, the stream Hans hears behind the rock, an ocean overhead, a voice travelling through the dark and what waits at the cave exit (in Portuguese for now, with recorded narration).',
            vg3Desc: '<strong>Part 3: What Lay Down Below</strong> (17 pages, with 3 science labs): the giant mushroom forest, the underground sea, the raft, the ichthyosaur and plesiosaur, the geyser, the fireball storm, the shadowless forest with mastodons, Mount Stromboli, the compass mystery and what is real (in Portuguese for now, with recorded narration).',
            comoUsarTitulo: 'How to use on a tablet',
            comoUsarItens: [
                'Works <strong>offline</strong>: after the first visit, the browser saves the books. In Chrome Android, tap <em>"Add to Home Screen"</em> to open as a full-screen app.',
                'Tap <strong>🗣️ Voice</strong> at the top of the book to choose the narrator or device voices, and speech speed. Settings are remembered on your device.',
                '<strong>Tap any sentence</strong> to start guided reading right from there. The <strong>Aa</strong> button displays all text in <strong>CAPITAL LETTERS</strong> for emerging readers.',
                'The <strong>flags</strong> at the top switch language: Portuguese (original), English, French, and Spanish. Your chosen language is remembered across the library.',
                '<strong>🔄 Restart button</strong>: each page has a dedicated button to reset that page\'s interactive activities.',
                'Optimised for tablets (portrait or landscape). Also works on smartphones and computers.'
            ],
            licenca1: 'Open and free project. Code under MIT licence; adapted texts and illustrations under CC BY 4.0: completely free to use, reproduce, copy, share, and remix for any purpose (free as in freedom!), simply keeping attribution to <strong>Living Classics</strong>.',
            licenca2: 'Suggestions and contributions: <a class="text-indigo-700 underline" href="https://github.com/geraldotfilho/classicos-vivos/issues">github.com/geraldotfilho/classicos-vivos</a>',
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
            vgBadgeDisponivel: '3 Parts · Ages 6–10',
            vg1TituloCurto: 'The Paper That Fell from the Book',
            vg2TituloCurto: 'Inside the Stone',
            vg3TituloCurto: 'What Lay Down Below',
            vgLerParte1: 'Read Journey to the Center of the Earth, part 1',
            vgLerParte2: 'Read Journey to the Center of the Earth, part 2',
            vgLerParte3: 'Read Journey to the Center of the Earth, part 3',
            vgEmProducaoAria3: 'Journey to the Center of the Earth, part 3: coming soon',
            boxsetViagemAria: 'Journey to the Center of the Earth Collection (ages 6 to 10): Complete collection with 3 parts. Tap to open.',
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
            toastBaixado: (n) => `Part ${n} ready for offline reading! ✨`,
            toastLimpo: (n) => `Local files for Part ${n} removed from tablet.`,
            limparVolumeAria: (n) => `Clear local files for Part ${n}`,
            baixarVolumeAria: (n) => `Download Part ${n} for offline reading`,
            atualizarVolumeAria: (n) => `Update Part ${n} to new edition`,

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

            // Abas (sobre.html)
            abaProposta: 'Vision & How It Works',
            abaReceita: 'Our Adaptation Recipe',
            abaAcervo: 'Collection & In Progress',
            abaQuemFaz: 'Creator & Contact',

            // Aba 2: Receita de adaptação
            receitaTitulo: 'Our Adaptation Recipe',
            receitaIntro: 'How we adapt the greatest masterpieces of world literature into warm, formative interactive books for children aged 5 to 8 (with a reference reader aged 6). Our recipe combines non-negotiable pedagogical goals with a transparent workflow blending human sensitivity and artificial intelligence:',
            metasTitulo: 'Core Goals & Non-Negotiable Principles (What We Seek)',
            metasIntro: 'These five pillars serve as the fundamental goals and quality criteria that every adaptation must achieve before publication:',
            fluxoTitulo: 'Our Step-by-Step Creation Workflow',
            fluxoIntro: 'Crafting each book is a continuous partnership between meticulous human curation and cutting-edge artificial intelligence. Here is exactly how a book comes to life, step by step, showing the models used and where human judgment intervenes:',
            rotuloIa: 'AI Models',
            rotuloHumano: 'Human Judgment & Oversight',
            fluxoEtapas: [
                {
                    etapa: 'Step 1: Story Mapping & Architectural Blueprint',
                    fase: 'Phase 0 · Structure',
                    desc: 'Thorough study of the public-domain original, thoughtful episode selection (condensing without losing the narrative thread), division into chapters (7 to 9 pages per part, complete story arcs), and planning key motifs (planting and harvesting narrative payoffs).',
                    ia: 'Frontier reasoning LLMs (Claude Opus 5.5 or higher) assist in structural text comparison, thematic mapping, and condensation planning.',
                    humano: 'The author chooses what stays and what is cut (removing outdated tropes and violence) and approves the outline before any narrative prose is written.'
                },
                {
                    etapa: 'Step 2: Literary Writing & Phonics-Based Literacy',
                    fase: 'Phase 1 · Original Text in Portuguese',
                    desc: 'Original prose composition with short, active sentences tailored to a 6-year-old reference reader. Selecting and syllabifying 25 to 30 keywords per book (with audio and emojis) to nurture early literacy.',
                    ia: 'Language models suggest accessible phrasing and vocabulary simplifications while preserving humor, rhythm, and classical charm.',
                    humano: 'Meticulous line-by-line craft by Geraldo Travassos. Every sentence is read aloud to ensure tenderness, cadence, and warmth.'
                },
                {
                    etapa: 'Step 3: Interactive Design, Cards & Functional Draft',
                    fase: 'Phases 1b & 2 · Code & Mechanics',
                    desc: 'Designing story-driven playful interactions (equipping armor, ordering words, counting, rhyming games, and reality/imagination lenses). The book is built into the lightweight offline web engine as a functional draft before any final artwork is generated.',
                    ia: 'LLMs assist in coding clean frontend modules (semantic HTML5, Tailwind CSS, procedural audio synthesis via Web Audio API).',
                    humano: 'Evaluating touch ergonomics (touch targets ≥ 48px), pedagogical clarity, and browser performance.'
                },
                {
                    etapa: '🛑 Human Checkpoint 1: Solo Draft Review on Tablet by the Author',
                    fase: 'Phase 3 · Critical Stop',
                    parada: true,
                    desc: 'Before allocating resources to final artwork or narration, the author installs the functional draft on the tablet and reads the entire story alone (without the child), assessing prose rhythm and screen mechanics.',
                    ia: 'No AI operates here: independent critical author review.',
                    humano: 'The father inspects narrative flow, sentence length, direct word order, and touch ergonomics. Page sequence is frozen only after this solo approval.'
                },
                {
                    etapa: 'Step 4: Digital Watercolour Painting & Tactile Layers',
                    fase: 'Phase 4 · Visual Art',
                    desc: 'Generating wide panoramic paintings (1376 × 768 px) in lightweight WebP format, featuring a delicate watercolour style with warm lighting, plus transparent interactive layers that react to touch.',
                    ia: 'Google Imagen 3 / Nano Banana 2 & 3 (via Batch API or Antigravity generation) guided by descriptive prompts; Python/Node scripts for cutout layering and WebP optimization.',
                    humano: 'Rigorous manual art curation: every image is inspected. If an expression feels cold or a scene lacks warmth, the prompt is reworked until it feels just right.'
                },
                {
                    etapa: '🛑 Human Checkpoint 2: Reading the Illustrated Book with the Child',
                    fase: 'Phase 5 · Text Freeze',
                    parada: true,
                    desc: 'This is where the child enters! With full watercolour artwork loaded, the father reads the book together with his 6-year-old son on the tablet, observing genuine joy and touch feedback.',
                    ia: '100% human moment of active listening and family connection.',
                    humano: 'Observing the child\'s authentic reactions: laughter, wonder, and visual engagement. The Portuguese narrative prose is 100% frozen for voice recording and translation.'
                },
                {
                    etapa: 'Step 5: Expressive Narration with Neural Voices',
                    fase: 'Phase 6 · Audio & Accessibility',
                    desc: 'Recording guided sentence-by-sentence and full-page voiceovers (with synchronized karaoke highlighting), alongside syllable-by-syllable keyword pronunciations.',
                    ia: 'Gemini Voice API / neural TTS (gemini-3.8-flash-tts with distinct expressive voices like Aoede for the narrator and Puck, Fenrir, and Kore for characters); local Whisper model for automated transcript verification.',
                    humano: 'Attentive listening with headphones to adjust pacing, apply Hann ramps against audio pops/clicks, and guarantee a cozy storytelling warmth.'
                },
                {
                    etapa: 'Step 6: Multilingual Adaptation & Cultural Transcreation',
                    fase: 'Phase 7 · Global Languages',
                    desc: 'Literary transcreation into English, Spanish, and French, recreating wordplay, rhyming jokes, and language-specific syllable breakdowns for young learners.',
                    ia: 'Specialized LLM agents focused on children\'s literary translation.',
                    humano: 'Automated test verification (traducoes.mjs) and an open invitation to native-speaking families and educators to review stories before reading with children.'
                }
            ],
            filosofiaIaTitulo: 'Our Philosophy on Artificial Intelligence',
            filosofiaIaTexto: '<p class="leading-relaxed">This project is born from a father who loves books and education, but we make no claim whatsoever of matching the polish of a professional publishing house — far from it. Everything here is created independently, humbly, and from the heart, guided simply by the genuine desire to bring children closer to great stories.</p><p class="leading-relaxed">Along this journey, <strong>we honestly recognize artificial intelligence as our co-author</strong>. The creative human brain behind it all, the pedagogical sensitivity, parental warmth, and non-negotiable protection of childhood guide every line and decision. But AI is indeed our co-author: without it, it would have been simply impossible to find the time and energy to produce any of this amidst a demanding daily routine.</p>',
            pilares: [
                {
                    titulo: '🏛️ Faithful to the spirit of the classic',
                    desc: 'We preserve the poetic essence, core story arcs, and moral dilemmas of the original author without distorting the story. Episodes are carefully selected and summarized so the narrative thread is never lost.'
                },
                {
                    titulo: '🛡️ Protecting childhood',
                    desc: 'We remove explicit violence, cruelty, humiliation, and gratuitous fear, keeping conflicts healthy and age-appropriate.'
                },
                {
                    titulo: '📏 Rhythm and language for age 6',
                    desc: 'Direct sentences, gentle rhythm, and concise paragraphs. Welcoming vocabulary with highlighted keywords to support phonics and early literacy.'
                },
                {
                    titulo: '🎯 Meaningful literary gamification',
                    desc: 'Every interaction springs from the plot and transforms the artwork. No scoreboards, timers, or penalties: technology enchants and teaches without distraction.'
                },
                {
                    titulo: '🛑 Human review checkpoints',
                    desc: 'The functional draft is thoroughly reviewed by the author on tablet, and the fully illustrated book is experienced and approved with his child before publication.'
                }
            ],
            transparenciaTitulo: 'Language Transparency & Call for Native Readers',
            transparenciaTexto: '<p class="leading-relaxed">All texts in the library are <strong>originally created and refined in Portuguese</strong> by the project creator, undergoing thorough human revision before publication.</p><p class="leading-relaxed">Only after full consolidation in Portuguese are the stories translated into English, Spanish, and French with advanced AI assistance.</p><p class="leading-relaxed bg-amber-100/90 border border-amber-300 rounded-xl p-3 text-amber-950 font-semibold">We warmly invite native-speaking parents and educators to <strong>read the stories before sharing them with children</strong> and help us by reporting any subtleties, cultural nuances, or translation suggestions!</p>',

            // Aba 4: Quem Faz & Contato
            quemFazTitulo: 'Who Makes Clássicos Vivos',
            geraldoCitacao: '“Geraldo Travassos — proud native of Pernambuco (Brazil), passionate father, hungry for knowledge, lover of books, fan of science, advocate of respectful education, and technology enthusiast.”',
            geraldoBio: 'Clássicos Vivos was born from a father\'s loving wish to bring the treasures of world literature to his child in a living, gentle, and modern format. Realising that classics often feel distant to young children due to archaic vocabulary or needless violence, Geraldo combined his love for books and technology to craft an interactive library accessible to every family.',
            contatoTitulo: 'Contact & Collaboration',
            contatoGithubTexto: 'If you use GitHub, you can also open an Issue or Discussion in the project repository:',
            contatoGithubBtn: 'Open an Issue on GitHub',
            contatoEmailTexto: 'For personal contact, pedagogical partnerships, or educational dialogue:',
            contatoEmail: 'geraldotfilho@gmail.com',
            contatoFamiliasTexto: 'Found a mistake, an odd translation or something that does not seem right for children? Tell us by email (if you can, mention the book, part, page and language):',
            contatoFamiliasBtn: 'Report a problem',
            avisoPaisTitulo: 'A note for parents and carers',
            avisoPaisTexto: '<p class=\"leading-relaxed\">These books are meant for children to read <strong>together with an adult</strong>. We recommend that you read each story first (or together with the child) and decide whether it fits your family’s values. The first time a book is opened on a device, a notice asks an adult to unlock it by solving a sum and to choose whether to unlock Portuguese only or all languages.</p><p class=\"leading-relaxed\">We use artificial intelligence for the text, illustrations and voices, with human review in Portuguese. <strong>The translations were made with AI and have not yet been reviewed by native speakers</strong>: they may contain mistakes or odd sentences.</p><p class=\"leading-relaxed\">Clássicos Vivos is a personal, free project, offered as it is, without warranties.</p><p class=\"leading-relaxed\"><strong>What we count:</strong> to see how far the project reaches, we add up visits, installs, and how many readings of each part are started, reach the middle and are finished. These are anonymous totals (GoatCounter), with no cookies and no way of knowing who was reading; visits carry only general details, such as the country, the type of browser, the screen size and the site the visit came from. Anything read without internet is noted on the device, for up to 60 days, and is counted when the connection returns. The page where the child stopped never leaves the device.</p><p class=\"leading-relaxed\"><strong>What you send:</strong> if an adult gives stars, leaves a comment or sends a suggestion, we receive what they wrote (name and email are optional). Stars are sent with a random code for the device, so that the same rating is not counted twice.</p><p class=\"leading-relaxed\">As the project is open, others may copy and modify the books; the official version is the one published at <strong>geraldotfilho.github.io/classicos-vivos</strong>.</p>'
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
            rascunhosTitulo: 'Livres en préparation',
            rascunhosIntro: 'Sur l\'étagère, les livres en préparation ont un cadenas. Pour lire les brouillons (par exemple, pour relire le texte avant la publication), activez l\'interrupteur ci-dessous. Les brouillons peuvent avoir un texte provisoire et des illustrations à venir.',
            rascunhosToggle: 'Afficher les brouillons',
            rascunhosVazio: 'Aucun livre en préparation pour le moment.',
            situacaoRascunho: '📝 Brouillon',
            situacaoFila: '⏳ En attente',
            abrirRascunho: 'Ouvrir',
            continuarLendo: 'Continuer la lecture',
            continuarSubtitulo: (parte, pag, obra) => `${obra || 'Don Quichotte'} · Partie ${parte} (Page ${pag})`,
            voltarBiblioteca: 'Retour à la bibliothèque',
            paraPais: 'Pour parents et éducateurs',
            sobreTituloPrincipal: 'À propos de Classiques Vivants',
            introSobre: 'Une bibliothèque ouverte de livres numériques interactifs qui fait découvrir aux enfants en apprentissage de la lecture (<strong>5 à 8 ans</strong>) les chefs-d\'œuvre de la littérature universelle, avec des illustrations à l\'aquarelle, narration et interactions pensées pour tablette tactile.',
            comoAjudam: 'Comment les livres aident à lire',
            beneficios: [
                { titulo: '🗣️ Mots en valeur', desc: 'Toucher un MOT EN MAJUSCULES ouvre une carte avec le mot découpé en syllabes et lu à voix haute.' },
                { titulo: '🔊 Lecture guidée', desc: '« Écouter » lit le texte phrase par phrase, en surlignant chaque phrase pour aider l\'enfant à suivre.' },
                { titulo: '👓 Deux lentilles', desc: 'Chaque scène peut être vue telle quelle (Réalité) ou telle que Don Quichotte l\'imagine (Imagination). Le texte ne change pas : le regard change.' },
                { titulo: '👆 Interactions signifiantes', desc: 'Habiller le chevalier, nourrir Rossinante, souffler le vent : chaque geste transforme l\'illustration sans gêner la lecture.' }
            ],
            acervoTitulo: 'Catalogue',
            autorQuixote: '· Miguel de Cervantes',
            p1Desc: '<strong>Partie 1 : Le Chevalier à la Super Imagination</strong> (8 pages) : le gentilhomme lecteur, l\'armure de l\'arrière-grand-père, Rossinante et Dulcinée, l\'auberge-château, l\'adoubement sous la pleine lune, l\'écuyer Sancho Panza et les moulins à vent.',
            p2Desc: '<strong>Partie 2 : Les Armées de Laine et le Casque Enchanté</strong> : la charge contre les géants, la lance de chêne, les chevriers et l\'Âge d\'or, la bataille des moutons, le Chevalier à la Triste Figure et le casque de Mambrin.',
            p3Desc: '<strong>Partie 3 : La Sierra Morena et la Princesse Micomicona</strong> : la valise perdue, les cabrioles, la lettre à Dulcinée, les amis déguisés, la princesse Micomicona et la bataille des outres.',
            p4Desc: '<strong>Partie 4 : Le Casque, le Plat à Barbe et la Cage Enchantée</strong> : le bacielmo, la cage qui devient le carrosse des magiciens, le pique-nique de Sancho, le Chevalier du Lac, la chèvre fugueuse, la procession et le retour à la maison.',
            p5Desc: '<strong>Partie 5 : Le Livre Célèbre et le Chevalier aux Lions</strong> : le livre qui raconte les aventures des deux héros, la troisième sortie, la charrette des comédiens, le Chevalier aux Miroirs et son écuyer au grand nez, le fromage frais dans le bacielmo et le lion qui a bâillé.',
            p6Desc: '<strong>Partie 6 : Le Petit Théâtre, la Barque et le Cheval Volant</strong> : la maison paisible de Don Diego, le festin des marmites, la Grotte de Montesinos, le singe devin et le théâtre de maître Pierre, la barque enchantée, la rencontre avec la duchesse, les dames barbues et le vol sur Clavilègne.',
            p7Desc: '<strong>Partie 7 : Sancho, Gouverneur de l’Île</strong> : les conseils de Don Quichotte, l’affaire des cinq petits chapeaux, le docteur Pedro Recio, le bâton aux pièces et l’énigme du pont, le collier de corail pour Teresa, la première signature, la fausse attaque, la chute dans le trou et le départ du palais.',
            p8Desc: '<strong>Partie 8 : Le Chevalier de la Blanche Lune</strong> : les filets des bergers, le livre menteur, la première vue de la mer, la tête de bronze, l’atelier d’imprimerie, le duel avec la Blanche Lune, les noms de berger, l’étreinte de Sansón et les histoires au coin du feu.',
            todasIlustradas: 'Toute l\'aventure de Don Quichotte en deux volumes (parties 1 à 4 dans le premier ; parties 5 à 8 dans le second) est illustrée, interactive et sur l\'étagère (parties 5 à 8 pour l\'instant seulement en portugais).',
            autorRobinHood: '· Howard Pyle et légendes traditionnelles',
            rh1Desc: '<strong>Partie 1 : Le Secret de la Forêt de Sherwood</strong> (12 pages) : l’impôt injuste du shérif de Nottingham, le moulin de Maître Tomé et Grilo, la rencontre avec Marianne, le duel sur le pont avec Petit-Jean, la cachette du Grand Chêne et le sauvetage silencieux de la farine des familles (en portugais pour l’instant ; prochaines parties et langues bientôt).',
            rh3Desc: '<strong>Partie 3 : Le Boucher et la Cuisine du Château</strong> (17 pages) : le mensonge du shérif au palais, Robin déguisé en boucher qui vend la viande au juste prix, le troupeau que personne ne peut acheter, Petit-Jean déguisé en Renaud Feuillevert aux jeux d’équilibre, le duel à la cuillère de bois dans la cuisine du château et Maîtresse Marta qui rejoint la Bande Verte (en portugais pour l’instant).',
            rh4Desc: '<strong>Partie 4 : La Chanson de Cauã</strong> (18 pages, avec 3 chansons inédites) : le chanteur Cauã répandant l’histoire de la Bande Verte sur les foires, la question de la vérité sur la route avec le Baron et Dona Rosa do Prado, la reine Éléonore qui doute du mensonge du shérif, le décret contre la musique, Marianne qui s’échappe avec les preuves par le ruisseau et l’hymne <em>Esperançar</em> qui résonne de la prison à travers tout le royaume (en portugais pour l’instant).',
            rh5Desc: '<strong>Partie 5 : La Force de la Chanson</strong> (13 pages, avec <em>Le Blues de l’Harmonica</em> et la partie 2 d’<em>Esperançar</em>) : Marianne qui sème Gisborne et mobilise les villages avec Dona Rosa do Prado, les rubans verts partout dans le royaume, les témoins réunis, la vérité qui court dans les couloirs du palais jusqu’à la reine Éléonore et tout le peuple qui marche avec des lanternes jusqu’à la grille (en portugais pour l’instant).',
        rh6Desc: '<strong>Partie 6 : L’Hôte Encapuchonné et les Nouvelles Lois</strong> (16 pages, avec l’hymne <em>Quem Divide, Multiplica</em>) : le visiteur mystérieux dans la cellule puis gravissant la colline au milieu du peuple, la grille qui s’ouvre de l’intérieur, les preuves sur la table, la reine Éléonore qui prend les rênes, le nouveau pacte de justice réparatrice, d’impôt juste, des Gardiens des Preuves et de la Maison du Peuple, et la grande fête portes ouvertes (en portugais pour l’instant).',
            autorViagem: '· Jules Verne · 6 à 10 ans',
            vg1Desc: '<strong>Partie 1 : Le papier tombé du livre</strong> (17 pages, avec 3 laboratoires de sciences) : l’oncle géologue pressé, le billet codé d’Arne Saknussemm, le mystère du centre chaud ou froid, le thermomètre de Grauben, le guide Hans en Islande, le volcan Sneffels et la descente dans le puits (en portugais pour l’instant, avec narration enregistrée).',
            vg2Desc: '<strong>Partie 2 : À l’intérieur de la pierre</strong> (12 pages, avec 3 laboratoires de sciences) : le tunnel de lave brillant, les parois à fossiles, la dernière gorgée d’eau, le ruisseau que Hans entend derrière la pierre, l’océan au-dessus de leurs têtes et la voix qui voyage dans le noir (en portugais pour l’instant, avec narration enregistrée).',
            vg3Desc: '<strong>Partie 3 : Ce qu’il y avait là-dessous</strong> (17 pages, avec 3 laboratoires de sciences) : la forêt de champignons géants, la mer souterraine, le radeau, l’ichtyosaure et le plésiosaure, le geyser, la tempête à boule de feu, la forêt sans ombre aux mastodontes, le volcan Stromboli, le mystère de la boussole et ce qui est vrai (en portugais pour l’instant, avec narration enregistrée).',
            comoUsarTitulo: 'Comment utiliser sur tablette',
            comoUsarItens: [
                'Fonctionne <strong>hors ligne</strong> : après la première visite, le navigateur enregistre les livres. Sur Chrome Android, touchez <em>« Ajouter à l\'écran d\'accueil »</em> pour ouvrir en plein écran.',
                'Touchez <strong>🗣️ Voix</strong> en haut du livre pour choisir le narrateur ou les voix de l\'appareil, ainsi que la vitesse de lecture.',
                '<strong>Touchez une phrase</strong> pour démarrer la lecture guidée à partir de celle-ci. Le bouton <strong>Aa</strong> affiche tout le texte en <strong>LETTRES MAJUSCULES</strong>.',
                'Les <strong>drapeaux</strong> en haut changent la langue : portugais (original), anglais, français et espagnol. Votre choix est mémorisé sur toute la bibliothèque.',
                'Bouton <strong>🔄 Recommencer</strong> : chaque page dispose d\'un bouton pour réinitialiser les activités de cette page.',
                'Expérience optimale sur tablette (portrait ou paysage). Fonctionne également sur mobile et ordinateur.'
            ],
            licenca1: 'Projet ouvert et gratuit. Code sous licence MIT ; textes et illustrations sous licence CC BY 4.0 : entièrement libres d\'utilisation, de reproduction, de copie, de partage et de réadaptation pour tout usage (libre au sens de la liberté !), avec mention de <strong>Classiques Vivants</strong>.',
            licenca2: 'Suggestions et contributions : <a class="text-indigo-700 underline" href="https://github.com/geraldotfilho/classicos-vivos/issues">github.com/geraldotfilho/classicos-vivos</a>',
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
            vgBadgeDisponivel: '3 Parties · 6 à 10 ans',
            vg1TituloCurto: 'Le papier tombé du livre',
            vg2TituloCurto: 'À l’intérieur de la pierre',
            vg3TituloCurto: 'Ce qu’il y avait là-dessous',
            vgLerParte1: 'Lire Voyage au centre de la Terre, partie 1',
            vgLerParte2: 'Lire Voyage au centre de la Terre, partie 2',
            vgLerParte3: 'Lire Voyage au centre de la Terre, partie 3',
            vgEmProducaoAria3: 'Voyage au centre de la Terre, partie 3 : bientôt',
            boxsetViagemAria: 'Collection Voyage au centre de la Terre (6 à 10 ans) : Collection complète en 3 parties. Toucher pour ouvrir.',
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
            toastBaixado: (n) => `Partie ${n} prête pour la lecture hors ligne ! ✨`,
            toastLimpo: (n) => `Fichiers locaux de la Partie ${n} supprimés de la tablette.`,
            limparVolumeAria: (n) => `Nettoyer les fichiers locaux de la Partie ${n}`,
            baixarVolumeAria: (n) => `Télécharger la Partie ${n} pour lecture hors ligne`,
            atualizarVolumeAria: (n) => `Mettre à jour la Partie ${n} vers la nouvelle édition`,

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

            // Abas (sobre.html)
            abaProposta: 'Projet & Fonctionnement',
            abaReceita: 'Notre Recette d\'Adaptation',
            abaAcervo: 'Catalogue & En Préparation',
            abaQuemFaz: 'Créateur & Contact',

            // Aba 2: Receita de adaptação
            receitaTitulo: 'Notre Recette d\'Adaptation',
            receitaIntro: 'Comment adapter les chefs-d\'œuvre de la littérature universelle en livres numériques interactifs, chaleureux et formateurs pour enfants de 5 à 8 ans (lecteur de référence de 6 ans). Notre recette allie des exigences pédagogiques fondamentales à un flux de travail transparent unissant sensibilité humaine et intelligence artificielle :',
            metasTitulo: 'Objectifs & Principes Non Négociables (Ce Que Nous Visons)',
            metasIntro: 'Ces cinq piliers constituent les objectifs fondamentaux et les critères d\'excellence que chaque adaptation doit atteindre avant publication :',
            fluxoTitulo: 'Notre Processus de Création Étape par Étape',
            fluxoIntro: 'La création de chaque livre repose sur une collaboration étroite entre l\'artisanat humain et l\'intelligence artificielle la plus avancée. Voici précisément comment un livre prend vie, avec les modèles utilisés et la vigilance humaine :',
            rotuloIa: 'Modèles d\'IA',
            rotuloHumano: 'Regard & Décision Humaine',
            fluxoEtapas: [
                {
                    etapa: 'Étape 1 : Cartographie de l\'Œuvre & Architecture',
                    fase: 'Phase 0 · Structure',
                    desc: 'Étude attentive du classique dans le domaine public, sélection rigoureuse des épisodes (condenser sans perdre le fil du récit), découpage en tomes (7 à 9 pages par tome) et planification des motifs narratifs.',
                    ia: 'Modèles LLM de haut niveau de raisonnement (Claude Opus 5.5 ou supérieur) pour la comparaison structurelle et l\'analyse thématique avec l\'original.',
                    humano: 'L\'auteur choisit ce qui est conservé et ce qui est écarté (suppression de la violence et des archaïsmes) et valide le plan général.'
                },
                {
                    etapa: 'Étape 2 : Écriture Littéraire & Apprentissage Phonétique',
                    fase: 'Phase 1 · Texte en Portugais',
                    desc: 'Création du texte original en portugais avec des phrases courtes et directes pour un lecteur de 6 ans. Sélection de 25 à 30 mots-clés découpés en syllabes par livre pour encourager la lecture autonome.',
                    ia: 'Modèles de langage pour suggérer des formulations simples et poétiques tout en préservant le charme et l\'humour classique.',
                    humano: 'Travail minutieux par Geraldo Travassos. Chaque phrase est lue à voix haute pour s\'assurer de sa douceur et de son rythme.'
                },
                {
                    etapa: 'Étape 3 : Interactions, Cartes & Brouillon Fonctionnel',
                    fase: 'Phases 1b et 2 · Code et Mécaniques',
                    desc: 'Conception d\'activités ludiques nées de l\'histoire (habiller le chevalier, ordonner les mots, compter, pique-nique avec rimes et lentilles réalité/imagination). Le livre fonctionne comme brouillon avant même de générer l\'art final.',
                    ia: 'Les LLM assistent la programmation du moteur web autonome (HTML5, Tailwind CSS, synthèse sonore Web Audio API).',
                    humano: 'Validation de l\'ergonomie tactile (zones de contact ≥ 48px) et essais techniques dans le navigateur.'
                },
                {
                    etapa: '🛑 Étape d\'Arrêt Humain 1 : Relecture Solitaire du Brouillon sur Tablette',
                    fase: 'Phase 3 · Arrêt Critique',
                    parada: true,
                    desc: 'Avant d\'engager des ressources d\'art final ou de voix, l\'auteur installe le brouillon fonctionnel sur tablette et lit l\'histoire seul (sans l\'enfant), en vérifiant la fluidité du texte et la mécanique des pages.',
                    ia: 'Aucune IA ici : regard critique et solitaire de l\'auteur.',
                    humano: 'Le père évalue le rythme, la clarté syntaxique et l\'ergonomie tactile. Le découpage des pages n\'est figé qu\'après cette validation rigoureuse.'
                },
                {
                    etapa: 'Étape 4 : Peinture à l\'Aquarelle Numérique & Couches Tactiles',
                    fase: 'Phase 4 · Art Visuel',
                    desc: 'Génération de peintures panoramiques (1376 × 768 px) au format WebP léger, dans un style aquarelle délicat avec lumière douce, et détourage d\'éléments transparents réactifs.',
                    ia: 'Google Imagen 3 / Nano Banana 2 et 3 (via API Batch ou génération assistée) guidés par des prompts minutieux ; scripts d\'optimisation WebP.',
                    humano: 'Curation artistique exigeante : chaque image est examinée. Si un visage paraît distant ou si l\'atmosphère manque de tendresse, le prompt est retravaillé.'
                },
                {
                    etapa: '🛑 Étape d\'Arrêt Humain 2 : Lecture de l\'Œuvre Illustrée avec l\'Enfant',
                    fase: 'Phase 5 · Gel du Texte',
                    parada: true,
                    desc: 'C\'est ici que l\'enfant entre en scène ! Avec les aquarelles finalisées, le père lit l\'histoire sur tablette avec son fils de 6 ans, observant son émerveillement et ses interactions.',
                    ia: 'Instant 100 % humain d\'écoute bienveillante et de complicité familiale.',
                    humano: 'Observation attentive des réactions réelles de l\'enfant : rires, curiosité et regard captivé. Le texte en portugais est figé à 100 % pour la voix et les traductions.'
                },
                {
                    etapa: 'Étape 5 : Narration Expressive avec Voix Neurales',
                    fase: 'Phase 6 · Audio & Accessibilité',
                    desc: 'Enregistrement de la lecture guidée phrase par phrase et pleine page (avec surlignage synchronisé), ainsi que la prononciation syllabique des mots-clés.',
                    ia: 'API Gemini Voice / TTS neural (gemini-3.8-flash-tts avec des voix expressives pour le narrateur et les personnages) ; modèle local Whisper pour le contrôle automatique de transcription.',
                    humano: 'Écoute attentive au casque pour affiner le rythme, éliminer tout bruit numérique et garantir une intonation chaleureuse.'
                },
                {
                    etapa: 'Étape 6 : Internationalisation & Adaptation Culturelle',
                    fase: 'Phase 7 · Langues Mondiales',
                    desc: 'Adaptation littéraire en anglais, espagnol et français, en recréant les rimes, devinettes et découpages syllabiques propres à chaque langue.',
                    ia: 'Agents LLM spécialisés en traduction littéraire jeunesse.',
                    humano: 'Tests unitaires de cohérence (traducoes.mjs) et invitation ouverte aux familles et enseignants natifs pour relire les textes avant de les partager.'
                }
            ],
            filosofiaIaTitulo: 'Notre Philosophie sur l\'Intelligence Artificielle',
            filosofiaIaTexto: '<p class="leading-relaxed">Ce projet est né d\'un père passionné par les livres et l\'éducation pour enfants, mais nous n\'avons nullement la prétention d\'égaler la qualité d\'une maison d\'édition professionnelle — bien au contraire. Tout est créé de manière indépendante, artisanale et avec une profonde modestie, guidé par le seul souhait sincère de rapprocher les enfants des grands récits.</p><p class="leading-relaxed">Dans cette démarche, <strong>nous reconnaissons avec une entière honnêteté l\'intelligence artificielle comme notre co-autrice</strong>. Le cerveau créatif humain derrière tout cela, la sensibilité pédagogique, la tendresse et la protection inaltérable de l\'enfance guident chaque ligne et décision. Mais l\'IA est bel et bien notre co-autrice : sans elle, il aurait été tout bonnement impossible de trouver le temps et l\'énergie de produire tout cela au milieu d\'un quotidien bien rempli.</p>',
            pilares: [
                {
                    titulo: '🏛️ Fidélité à l\'esprit du classique',
                    desc: 'Nous préservons l\'essence poétique, les arcs narratifs majeurs et les dilemmes moraux de l\'auteur original. Les épisodes sont résumés avec soin pour ne jamais rompre le fil du récit.'
                },
                {
                    titulo: '🛡️ Protection de l\'enfance',
                    desc: 'Nous écartons la violence explicite, la cruauté, l\'humiliation et la peur gratuite, tout en maintenant des conflits sains et adaptés.'
                },
                {
                    titulo: '📏 Rythme et langage pour 6 ans',
                    desc: 'Phrases directes, rythme fluide et courts paragraphes. Vocabulaire accessible avec mots-clés mis en valeur pour soutenir l\'apprentissage de la lecture.'
                },
                {
                    titulo: '🎯 Gamification littéraire signifiante',
                    desc: 'Chaque geste tactile naît du récit et transforme la scène, sans compteurs, vies perdues ou distractions inutiles.'
                },
                {
                    titulo: '🛑 Étapes d\'approbation et écoute réelle',
                    desc: 'Le brouillon fonctionnel est relu sur tablette par l\'auteur et l\'œuvre illustrée est partagée et approuvée avec son enfant avant toute publication.'
                }
            ],
            transparenciaTitulo: 'Transparence Linguistique & Appel aux Locuteurs Natifs',
            transparenciaTexto: '<p class="leading-relaxed">Tous les textes de la bibliothèque sont <strong>créés et polis originellement en langue portugaise</strong> par le créateur du projet, avec une relecture artisanale rigoureuse.</p><p class="leading-relaxed">Ce n\'est qu\'après cette consolidation en portugais que les récits sont traduits vers le français, l\'anglais et l\'espagnol avec l\'appui d\'une IA avancée.</p><p class="leading-relaxed bg-amber-100/90 border border-amber-300 rounded-xl p-3 text-amber-950 font-semibold">Nous invitons chaleureusement les parents et enseignants francophones à <strong>lire les histoires avant de les faire découvrir aux enfants</strong> et à nous signaler toute nuance culturelle ou suggestion de traduction !</p>',

            // Aba 4: Quem Faz & Contato
            quemFazTitulo: 'Qui Crée Clássicos Vivos',
            geraldoCitacao: '« Geraldo Travassos — fier habitant du Pernambouc (Brésil), père passionné, assoiffé de savoir, amoureux des livres, féru de science, défenseur d\'une éducation bienveillante et enthousiaste des nouvelles technologies. »',
            geraldoBio: 'Clássicos Vivos est né de l\'élan affectueux d\'un père désireux d\'initier son enfant aux plus grands chefs-d\'œuvre de la littérature sous une forme vivante, sensible et moderne. Constatant que les classiques intimident souvent les plus jeunes par leur vocabulaire ancien ou leur violence inutile, Geraldo a allié son amour des livres et de la technologie pour bâtir une bibliothèque interactive ouverte à chaque foyer.',
            contatoTitulo: 'Contact & Contribution',
            contatoGithubTexto: 'Si vous utilisez GitHub, vous pouvez aussi ouvrir une Issue ou une Discussion dans le dépôt du projet :',
            contatoGithubBtn: 'Ouvrir une Issue sur GitHub',
            contatoEmailTexto: 'Pour contact direct, partenariats éducatifs ou échanges littéraires :',
            contatoEmail: 'geraldotfilho@gmail.com',
            contatoFamiliasTexto: 'Vous avez trouvé une erreur, une traduction étrange ou un contenu qui ne semble pas adapté aux enfants ? Écrivez-nous (si possible, indiquez le livre, la partie, la page et la langue) :',
            contatoFamiliasBtn: 'Signaler un problème',
            avisoPaisTitulo: 'Avis aux parents',
            avisoPaisTexto: '<p class=\"leading-relaxed\">Ces livres sont faits pour que l’enfant lise <strong>avec un adulte</strong>. Nous vous recommandons de lire chaque histoire avant (ou avec l’enfant) et de décider si elle correspond aux valeurs de votre famille. La première fois qu’un livre est ouvert sur l’appareil, un message demande à un adulte de le débloquer en résolvant un calcul et de choisir entre le portugais seulement ou toutes les langues.</p><p class=\"leading-relaxed\">Nous utilisons l’intelligence artificielle pour le texte, les illustrations et les voix, avec une relecture humaine en portugais. <strong>Les traductions ont été faites avec l’IA et n’ont pas encore été relues par des locuteurs natifs</strong> : elles peuvent contenir des erreurs ou des phrases étranges.</p><p class=\"leading-relaxed\">Clássicos Vivos est un projet personnel et gratuit, proposé tel quel, sans garantie.</p><p class=\"leading-relaxed\"><strong>Ce que nous comptons :</strong> pour savoir jusqu’où va le projet, nous additionnons les visites, les installations et le nombre de lectures de chaque partie qui commencent, arrivent à la moitié et se terminent. Ce sont des totaux anonymes (GoatCounter), sans cookies et sans savoir qui a lu ; les visites ne comportent que des informations générales, comme le pays, le type de navigateur, la taille de l’écran et le site d’origine. Ce qui est lu sans internet est noté sur l’appareil, pendant 60 jours au maximum, et compté au retour de la connexion. La page où l’enfant s’est arrêté ne quitte pas l’appareil.</p><p class=\"leading-relaxed\"><strong>Ce que vous envoyez :</strong> si un adulte donne des étoiles, laisse un commentaire ou envoie une suggestion, nous recevons ce qu’il a écrit (le nom et l’e-mail sont facultatifs). Les étoiles sont envoyées avec un code aléatoire de l’appareil, pour que la même note ne soit pas comptée deux fois.</p><p class=\"leading-relaxed\">Le projet étant ouvert, d’autres personnes peuvent copier et modifier les livres ; la version officielle est celle publiée sur <strong>geraldotfilho.github.io/classicos-vivos</strong>.</p>'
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
            rascunhosTitulo: 'Libros en preparación',
            rascunhosIntro: 'En la estantería, los libros en preparación tienen un candado. Para leer los borradores (por ejemplo, para revisar el texto antes de publicarlo), activa el interruptor de abajo. Los borradores pueden tener texto provisional e ilustraciones en camino.',
            rascunhosToggle: 'Mostrar los borradores',
            rascunhosVazio: 'Ningún libro en preparación por ahora.',
            situacaoRascunho: '📝 Borrador',
            situacaoFila: '⏳ En cola',
            abrirRascunho: 'Abrir',
            continuarLendo: 'Continuar leyendo',
            continuarSubtitulo: (parte, pag, obra) => `${obra || 'Don Quijote'} · Parte ${parte} (Pág. ${pag})`,
            voltarBiblioteca: 'Volver a la biblioteca',
            paraPais: 'Para madres, padres y educadores',
            sobreTituloPrincipal: 'Acerca de Clásicos Vivos',
            introSobre: 'Una biblioteca abierta de libros digitales interactivos que acerca a los niños en fase de alfabetización (<strong>5 a 8 años</strong>) a las grandes obras de la literatura universal, con ilustraciones en acuarela, narración e interacciones táctiles pensadas para tabletas.',
            comoAjudam: 'Cómo ayudan los libros a leer',
            beneficios: [
                { titulo: '🗣️ Palabras destacadas', desc: 'Tocar una PALABRA EN MAYÚSCULAS abre una tarjeta con la palabra dividida en sílabas y leída en voz alta.' },
                { titulo: '🔊 Lectura guiada', desc: '«Escuchar» lee el texto frase por frase, resaltando la frase leída para que el niño la siga.' },
                { titulo: '👓 Dos lentes', desc: 'Cada escena puede verse como es (Realidad) o como Don Quijote la imagina (Imaginación). El texto no cambia: cambia la mirada.' },
                { titulo: '👆 Interacciones con sentido', desc: 'Vestir al caballero, alimentar a Rocinante, soplar el viento: cada toque transforma la ilustración sin distraer de la lectura.' }
            ],
            acervoTitulo: 'Colección',
            autorQuixote: '· Miguel de Cervantes',
            p1Desc: '<strong>Parte 1: El Caballero de la Superimaginación</strong> (8 páginas): el hidalgo lector, la armadura del bisabuelo, Rocinante y Dulcinea, la venta-castillo, la vela de las armas, el escudero Sancho Panza y el duelo con los molinos.',
            p2Desc: '<strong>Parte 2: Ejércitos de Lana y el Yelmo Encantado</strong>: la carga contra los gigantes, el ramo de encina, los cabreros y la Edad de Oro, la batalla de las ovejas, el Caballero de la Triste Figura y el yelmo de Mambrino.',
            p3Desc: '<strong>Parte 3: Sierra Morena y la Princesa Micomicona</strong>: la maleta perdida, las zapatetas, la carta a Dulcinea, los amigos disfrazados, la princesa Micomicona y la batalla de los cueros de vino.',
            p4Desc: '<strong>Parte 4: El Yelmo, la Bacía y la Jaula Encantada</strong>: el bacielmo, la jaula que se vuelve carroza de magos, la merienda de Sancho, el Caballero del Lago, la cabra fujona, la romería y la vuelta a casa.',
            p5Desc: '<strong>Parte 5: El Libro Famoso y el Caballero de los Leones</strong>: el libro que cuenta las aventuras de los dos héroes, la tercera salida, la carreta de los actores, el Caballero de los Espejos y su escudero narigudo, el requesón en el bacielmo y el león que bostezó.',
            p6Desc: '<strong>Parte 6: El Teatrillo, el Barco y el Caballo Volador</strong>: la casa tranquila de Don Diego, la fiesta de las ollas, la Cueva de Montesinos, el mono adivino y el teatrillo de Maese Pedro, el barco encantado, el encuentro con la duquesa, las damas barbudas y el vuelo en Clavileño.',
            p7Desc: '<strong>Parte 7: Sancho, Gobernador de la Ínsula</strong>: los consejos de Don Quijote, el caso de las cinco caperuzas, el doctor Pedro Recio, el báculo con monedas y el puente, el collar de corales para Teresa, la primera firma, el ataque de mentira, la caída en el hoyo y la despedida del palacio.',
            p8Desc: '<strong>Parte 8: El Caballero de la Blanca Luna</strong>: las redes de los pastores, el libro mentiroso, la primera vista del mar, la cabeza de bronce, el taller donde nacen los libros, el duelo con la Blanca Luna, los nombres de pastor, el abrazo a Sansón y las historias junto al hogar.',
            todasIlustradas: 'Toda la aventura de Don Quijote en dos volúmenes (partes 1 a 4 en el primero; partes 5 a 8 en el segundo) está ilustrada, interactiva y en la estantería (partes 5 a 8 por ahora solo en portugués).',
            autorRobinHood: '· Howard Pyle y leyendas tradicionales',
            rh1Desc: '<strong>Parte 1: El Secreto del Bosque de Sherwood</strong> (12 páginas): el impuesto injusto del Sheriff de Nottingham, el molino del Maestro Tomé y Grilo, el encuentro con Lady Marian, el duelo en el puente con Pequeño Juan, el escondite del Gran Roble y el rescate silencioso de la harina de las familias (en portugués por ahora; próximas partes e idiomas pronto).',
            rh3Desc: '<strong>Parte 3: El Carnicero y la Cocina del Castillo</strong> (17 páginas): la mentira del Sheriff en el palacio, Robin vestido de carnicero vendiendo carne a precio justo, el rebaño que nadie puede comprar, Pequeño Juan disfrazado de Reinaldo de la Hoja en los juegos de equilibrio, el duelo con cuchara de palo en la cocina del castillo y Maestra Marta uniéndose a la Banda Verde (en portugués por ahora).',
            rh4Desc: '<strong>Parte 4: La Canción de Cauã</strong> (18 páginas, con 3 canciones inéditas): el cantor Cauã difundiendo la fama de la Banda Verde por las ferias, la pregunta de la verdad en el camino con el Barón y Dona Rosa do Prado, la Reina Leonor desconfiando de la mentira del Sheriff, el decreto contra la música, Lady Marian escapando con las pruebas por el Arroyo Hondo y el himno <em>Esperançar</em> resonando desde la prisión por todo el reino (en portugués por ahora).',
            rh5Desc: '<strong>Parte 5: La Fuerza de la Canción</strong> (13 páginas, con <em>El Blues de la Armónica</em> y la Parte 2 de <em>Esperançar</em>): Lady Marian despistando a Gisberto y movilizando las aldeas con Dona Rosa do Prado, los pañuelos verdes extendiéndose por el reino, los testigos reunidos, la verdad corriendo por los pasillos del palacio hasta la Reina Leonor y todo el pueblo marchando con linternas hasta el portón (en portugués por ahora).',
        rh6Desc: '<strong>Parte 6: El Huésped Encapuchado y las Nuevas Leyes</strong> (16 páginas, con el himno <em>Quem Divide, Multiplica</em>): el visitante misterioso en la celda y subiendo la colina entre el pueblo, el portón abriéndose por dentro, las pruebas sobre la mesa, la Reina Leonor asumiendo el mando, el nuevo pacto de justicia restaurativa, impuesto justo, Guardianes de las Pruebas y Casa del Pueblo, y la gran fiesta de puertas abiertas (en portugués por ahora).',
            autorViagem: '· Julio Verne · 6 a 10 años',
            vg1Desc: '<strong>Parte 1: El papel que cayó del libro</strong> (17 páginas, con 3 laboratorios de ciencias): el tío geólogo impaciente, la nota en código de Arne Saknussemm, la duda de si el centro de la Tierra es caliente o frío, el termómetro de Grauben, el guía Hans en Islandia, el volcán Sneffels y el descenso por el pozo (en portugués por ahora, con narración grabada).',
            vg2Desc: '<strong>Parte 2: Por dentro de la piedra</strong> (12 páginas, con 3 laboratorios de ciencias): el túnel de lava que brilla, las paredes con fósiles, el último sorbo de agua, el arroyo que Hans escucha detrás de la piedra, un océano sobre sus cabezas y la voz que viaja en la oscuridad (en portugués por ahora, con narración grabada).',
            vg3Desc: '<strong>Parte 3: Lo que había allá abajo</strong> (17 páginas, con 3 laboratorios de ciencias): el bosque de hongos gigantes, el mar subterráneo, la balsa, el ictiosaurio y el plesiosaurio, el géiser, la tormenta con bola de fuego, el bosque sin sombra con mastodontes, el volcán Estrómboli, el misterio de la brújula y qué es verdad (en portugués por ahora, con narración grabada).',
            comoUsarTitulo: 'Cómo usar en la tableta',
            comoUsarItens: [
                'Funciona <strong>sin internet</strong>: tras la primera visita, el navegador guarda los libros. En Chrome Android, usa <em>«Añadir a pantalla de inicio»</em> para abrir como aplicación a pantalla completa.',
                'Toca en <strong>🗣️ Voz</strong> arriba en el libro para elegir quién lee (narración grabada o voces del dispositivo) y la velocidad.',
                '<strong>Toca una frase</strong> para comenzar la narración desde ella. El botón <strong>Aa</strong> muestra todo el texto en <strong>LETRAS MAYÚSCULAS</strong>.',
                'Las <strong>banderitas</strong> cambian el idioma: portugués (original), inglés, francés y español. El idioma se recuerda en toda la biblioteca.',
                'Botón <strong>🔄 Reiniciar</strong>: cada página tiene un botón para reiniciar las interacciones de esa página.',
                'Mejor experiencia en tableta (vertical u horizontal). También funciona en móvil y ordenador.'
            ],
            licenca1: 'Proyecto abierto y gratuito. Código bajo licencia MIT; textos e ilustraciones bajo CC BY 4.0: completamente libres para usar, reproducir, copiar, compartir y readaptar para cualquier fin (¡libre como en libertad!), manteniendo el crédito a <strong>Clássicos Vivos</strong>.',
            licenca2: 'Sugerencias y contribuciones: <a class="text-indigo-700 underline" href="https://github.com/geraldotfilho/classicos-vivos/issues">github.com/geraldotfilho/classicos-vivos</a>',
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
            vgBadgeDisponivel: '3 Partes · 6 a 10 años',
            vg1TituloCurto: 'El papel que cayó del libro',
            vg2TituloCurto: 'Por dentro de la piedra',
            vg3TituloCurto: 'Lo que había allá abajo',
            vgLerParte1: 'Leer Viaje al centro de la Tierra, parte 1',
            vgLerParte2: 'Leer Viaje al centro de la Tierra, parte 2',
            vgLerParte3: 'Leer Viaje al centro de la Tierra, parte 3',
            vgEmProducaoAria3: 'Viaje al centro de la Tierra, parte 3: pronto',
            boxsetViagemAria: 'Colección Viaje al centro de la Tierra (6 a 10 años): Colección completa con 3 partes. Toca para abrir.',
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
            toastBaixado: (n) => `¡Parte ${n} lista para lectura offline! ✨`,
            toastLimpo: (n) => `Archivos locales de la Parte ${n} eliminados de la tableta.`,
            limparVolumeAria: (n) => `Limpiar archivos locales de la Parte ${n}`,
            baixarVolumeAria: (n) => `Descargar Parte ${n} para leer offline`,
            atualizarVolumeAria: (n) => `Actualizar Parte ${n} a la nueva edición`,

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

            // Abas (sobre.html)
            abaProposta: 'Propuesta y Cómo Funciona',
            abaReceita: 'Nuestra Receta de Adaptación',
            abaAcervo: 'Colección y Producción',
            abaQuemFaz: 'Quién lo Hace y Contacto',

            // Aba 2: Receita de adaptação
            receitaTitulo: 'Nuestra Receta de Adaptación',
            receitaIntro: 'Cómo transformamos las grandes obras maestras de la literatura universal en libros digitales interactivos, acogedores y formativos para niños de 5 a 8 años (lector de referencia de 6 años). Nuestra receta combina objetivos pedagógicos innegociables con un flujo de trabajo transparente entre sensibilidad humana e inteligencia artificial:',
            metasTitulo: 'Metas y Principios Innegociables (Lo Que Buscamos)',
            metasIntro: 'Estos cinco pilares funcionan como los objetivos fundamentales y criterios de calidad que toda adaptación debe cumplir antes de su publicación:',
            fluxoTitulo: 'Nuestro Flujo de Creación Paso a Paso',
            fluxoIntro: 'Crear cada libro es un encuentro continuo entre el esmero artesanal humano y lo más avanzado en inteligencia artificial. Así nace una obra, paso a paso, con los modelos utilizados y la intervención humana en cada etapa:',
            rotuloIa: 'Modelos de IA',
            rotuloHumano: 'Mirada y Decisión Humana',
            fluxoEtapas: [
                {
                    etapa: 'Etapa 1: Mapa de la Obra y Arquitectura',
                    fase: 'Fase 0 · Estructura',
                    desc: 'Estudio detallado del clásico en dominio público, selección esmerada de episodios (condensación sin perder el hilo de la historia), división en partes (7 a 9 páginas por parte, arcos con inicio, nudo y desenlace) y diseño de motivos narrativos.',
                    ia: 'Modelos LLM de alta capacidad de razonamiento (Claude Opus 5.5 o superior) para el cotejo estructural y análisis temático con la obra original.',
                    humano: 'El autor define qué se conserva y qué se recorta (eliminando violencia y arcaísmos nocivos) y aprueba la escaleta previa al texto narrativo.'
                },
                {
                    etapa: 'Etapa 2: Redacción Literaria y Alfabetización Fonética',
                    fase: 'Fase 1 · Texto en Portugués',
                    desc: 'Creación del texto original en lengua portuguesa con frases breves y directas para el lector de 6 años. Selección de 25 a 30 palabras clave silabeadas por libro (con audio pausado y emojis) para apoyar el aprendizaje de la lectura.',
                    ia: 'Modelos de lenguaje para sugerir simplificaciones accesibles manteniendo el humor, el ritmo y el lirismo clásico.',
                    humano: 'Pulido artesanal por Geraldo Travassos. Cada frase se lee en voz alta para asegurar calidez, ritmo y ternura.'
                },
                {
                    etapa: 'Etapa 3: Interacciones, Tarjetas y Borrador Funcional',
                    fase: 'Fases 1b y 2 · Código y Mecánicas',
                    desc: 'Diseño de dinámicas interactivas nacidas del argumento (vestir la armadura, ordenar palabras, contar, merienda con rimas y lentes de realidad/imaginación). El libro funciona en el motor web como borrador antes de generar cualquier imagen final.',
                    ia: 'Los LLM asisten en la programación del código frontend ligero (HTML5 semántico, Tailwind CSS, síntesis sonora con Web Audio API).',
                    humano: 'Validación de ergonomía táctil (áreas de toque ≥ 48px), claridad pedagógica y pruebas en navegador.'
                },
                {
                    etapa: '🛑 Parada Humana 1: Lectura en Solitario del Borrador en Tableta',
                    fase: 'Fase 3 · Parada Crítica',
                    parada: true,
                    desc: 'Antes de destinar recursos a arte final o locución, el autor instala el borrador interactivo en la tableta y lee la historia completa a solas (sin el niño), evaluando el ritmo del texto y la dinámica en pantalla.',
                    ia: 'Ninguna IA interviene aquí: criterio crítico individual del autor.',
                    humano: 'El padre analiza el flujo narrativo, la sintaxis directa y la ergonomía de toque. La estructura de páginas solo se congela tras esta aprobación personal.'
                },
                {
                    etapa: 'Etapa 4: Pintura en Acuarela Digital y Capas Táctiles',
                    fase: 'Fase 4 · Arte Visual',
                    desc: 'Generación de pinturas panorámicas (1376 × 768 px) en formato WebP ligero, con estilo de acuarela suave e iluminación lírica, y recorte de capas transparentes que reaccionan al tacto.',
                    ia: 'Google Imagen 3 / Nano Banana 2 y 3 (vía API Batch o generación asistida) guiados por prompts artesanales detallados; scripts de optimización WebP.',
                    humano: 'Criterio artístico minucioso: cada imagen se inspecciona. Si una mirada parece fría o la escena no transmite ternura, el prompt se reelabora hasta alcanzar la excelencia.'
                },
                {
                    etapa: '🛑 Parada Humana 2: Lectura de la Obra Ilustrada con el Hijo',
                    fase: 'Fase 5 · Congelación del Texto',
                    parada: true,
                    desc: '¡Aquí es donde entra el niño! Con las acuarelas terminadas, el padre lee el libro junto a su hijo de 6 años en la tableta, observando su asombro y la respuesta a cada interacción.',
                    ia: 'Momento 100% humano de escucha atenta y conexión familiar.',
                    humano: 'Comprobación real de las reacciones del pequeño: su risa, curiosidad y emoción. El texto narrativo en portugués se congela al 100% para locución y traducción.'
                },
                {
                    etapa: 'Etapa 5: Narración Expresiva con Voces Neurales',
                    fase: 'Fase 6 · Audio y Accesibilidad',
                    desc: 'Grabación de la lectura guiada frase a frase y de página completa (con resaltado sincronizado), además de la pronunciación silabeada de las palabras clave.',
                    ia: 'API Gemini Voice / TTS neural (gemini-3.8-flash-tts con voces expresivas para el narrador y personajes); modelo Whisper local para verificación automática de transcripciones.',
                    humano: 'Escucha atenta con auriculares para calibrar pausas, aplicar fundidos suaves contra chasquidos de audio y asegurar un tono entrañable de cuento.'
                },
                {
                    etapa: 'Etapa 6: Internacionalização y Adaptación Cultural',
                    fase: 'Fase 7 · Idiomas Globales',
                    desc: 'Adaptación literaria al español, inglés y francés, recreando juegos de palabras, rimas y silabeo infantil propios de cada idioma.',
                    ia: 'Agentes LLM especializados en traducción literaria infantil.',
                    humano: 'Pruebas automatizadas de consistencia (traducoes.mjs) e invitación abierta a familias y docentes nativos para revisar los textos antes de compartirlos.'
                }
            ],
            filosofiaIaTitulo: 'Nuestra Filosofía sobre la Inteligencia Artificial',
            filosofiaIaTexto: '<p class="leading-relaxed">Este proyecto nace de un padre apasionado por los libros y la educación infantil, pero no tenemos en absoluto la pretensión de alcanzar la calidad de una editorial profesional — lejos de ello. Todo está creado de forma independiente, artesanal y con profunda humildad, guiado únicamente por el sincero deseo de acercar a los niños a las grandes historias.</p><p class="leading-relaxed">En este camino, <strong>reconocemos con total honestidad a la inteligencia artificial como nuestra coautora</strong>. El cerebro humano creativo detrás de todo, la sensibilidad pedagógica, el cariño y la protección innegociable de la infancia guían cada línea y decisión. Pero la IA es sin duda nuestra coautora: sin ella, habría sido sencillamente imposible encontrar el tiempo y las fuerzas para producir nada de esto en medio de la ajetreada rutina diaria.</p>',
            pilares: [
                {
                    titulo: '🏛️ Fidelidad al espíritu del clásico',
                    desc: 'Preservamos la fuerza poética, los arcos narrativos principales y los dilemas morales del autor original sin desvirtuar la obra. Resumimos y seleccionamos episodios con cuidado para no perder el hilo.'
                },
                {
                    titulo: '🛡️ Protección de la infancia',
                    desc: 'Eliminamos violencia explícita, crueldad física o moral, humillación y miedo gratuito, manteniendo conflictos constructivos y adecuados a la edad.'
                },
                {
                    titulo: '📏 Ritmo y lenguaje para 6 años',
                    desc: 'Frases en orden directo, ritmo ágil y párrafos breves. Vocabulario acogedor con palabras clave destacadas para apoyar el aprendizaje de la lectura.'
                },
                {
                    titulo: '🎯 Gamificación literaria con sentido',
                    desc: 'Toda interacción nace del argumento y transforma la ilustración, sin puntuaciones, vidas perdidas ni distracciones vacías.'
                },
                {
                    titulo: '🛑 Paradas de aprobación y lectura real',
                    desc: 'El borrador funcional es revisado en tableta por el autor a solas y la obra ilustrada se prueba y aprueba con su hijo antes de publicarse.'
                }
            ],
            transparenciaTitulo: 'Transparencia de Idiomas y Llamada a Lectores Nativos',
            transparenciaTexto: '<p class="leading-relaxed">Todos los textos de la biblioteca se <strong>crean y pulen originalmente en lengua portuguesa</strong> por el autor del proyecto, pasando por una esmerada revisión humana.</p><p class="leading-relaxed">Solo tras consolidarse en portugués, los textos se traducen al español, inglés y francés con apoyo de inteligencia artificial avanzada.</p><p class="leading-relaxed bg-amber-100/90 border border-amber-300 rounded-xl p-3 text-amber-950 font-semibold">¡Invitamos cordialmente a madres, padres y docentes hispanohablantes a <strong>leer las historias antes de compartirlas con los pequeños</strong> y colaborar avisándonos de cualquier detalle o sutileza cultural!</p>',

            // Aba 4: Quem Faz & Contato
            quemFazTitulo: 'Quién Hace Clássicos Vivos',
            geraldoCitacao: '“Geraldo Travassos — pernambucano orgulloso, padre apasionado, hambriento de conocimiento, amante de los libros, seguidor de la ciencia, defensor de una educación respetuosa y entusiasta de la tecnología.”',
            geraldoBio: 'Clássicos Vivos nació del deseo afectuoso de un padre de acercar a su hijo a los grandes tesoros de la literatura universal de un modo vivo, tierno y contemporáneo. Al ver que los clásicos suelen quedar lejos de los niños por un lenguaje arcaico o una violencia innecesaria, Geraldo unió su amor por los libros y la tecnología para crear una biblioteca viva y accesible a cualquier familia.',
            contatoTitulo: 'Canales de Contacto y Colaboración',
            contatoGithubTexto: 'Si usa GitHub, también puede abrir una Incidencia o Discusión en el repositorio del proyecto:',
            contatoGithubBtn: 'Abrir una Incidencia en GitHub',
            contatoEmailTexto: 'Para contacto directo, colaboraciones pedagógicas o diálogo educativo:',
            contatoEmail: 'geraldotfilho@gmail.com',
            contatoFamiliasTexto: '¿Encontró un error, una traducción extraña o algo que no parece adecuado para niños? Cuéntenoslo por correo (si puede, indique el libro, la parte, la página y el idioma):',
            contatoFamiliasBtn: 'Avisar de un problema',
            avisoPaisTitulo: 'Aviso a madres, padres y tutores',
            avisoPaisTexto: '<p class=\"leading-relaxed\">Estos libros están pensados para que el niño lea <strong>junto con un adulto</strong>. Le recomendamos leer cada historia antes (o junto con el niño) y decidir si encaja con los valores de su familia. La primera vez que se abre un libro en el aparato, un aviso pide a un adulto que lo desbloquee resolviendo una cuenta y que elija si desbloquea solo el portugués o todos los idiomas.</p><p class=\"leading-relaxed\">Usamos inteligencia artificial en el texto, las ilustraciones y las voces, con revisión humana en portugués. <strong>Las traducciones se hicieron con IA y todavía no las han revisado hablantes nativos</strong>: pueden tener errores o frases extrañas.</p><p class=\"leading-relaxed\">Clássicos Vivos es un proyecto personal y gratuito, ofrecido tal cual, sin garantías.</p><p class=\"leading-relaxed\"><strong>Qué contamos:</strong> para saber hasta dónde llega el proyecto, sumamos las visitas, las instalaciones y cuántas lecturas de cada parte empiezan, llegan a la mitad y terminan. Son totales anónimos (GoatCounter), sin cookies y sin saber quién leyó; las visitas traen solo datos generales, como el país, el tipo de navegador, el tamaño de la pantalla y el sitio de origen. Lo que se lee sin internet queda anotado en el aparato, hasta 60 días, y se cuenta cuando vuelve la conexión. La página en la que se detuvo el niño no sale del aparato.</p><p class=\"leading-relaxed\"><strong>Qué envía usted:</strong> si un adulto pone estrellas, comenta o manda una sugerencia, recibimos lo que escribió (el nombre y el correo son opcionales). Con las estrellas va un código aleatorio del aparato, para que la misma nota no cuente dos veces.</p><p class=\"leading-relaxed\">Como el proyecto es abierto, otras personas pueden copiar y modificar los libros; la versión oficial es la publicada en <strong>geraldotfilho.github.io/classicos-vivos</strong>.</p>'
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
            window.dispatchEvent(new CustomEvent('cv-idioma-mudou', { detail: { idioma: idiomaAtual, d } }));
        }

        // Atualizações específicas da página sobre (sobre.html)
        if (document.body.dataset.pagina === 'sobre') {
            const listaBen = document.getElementById('lista-beneficios');
            if (listaBen && d.beneficios) {
                listaBen.innerHTML = d.beneficios.map(b => `
                    <li class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
                        <h3 class="font-display font-bold text-amber-900">${b.titulo}</h3>
                        <p class="text-sm font-semibold">${b.desc}</p>
                    </li>
                `).join('');
            }
            const listaPil = document.getElementById('lista-pilares');
            if (listaPil && d.pilares) {
                listaPil.innerHTML = d.pilares.map(p => `
                    <li class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 space-y-1">
                        <h4 class="font-display font-bold text-amber-950 text-base sm:text-lg">${escapar(p.titulo)}</h4>
                        <p class="text-sm font-semibold text-slate-700 leading-relaxed">${escapar(p.desc)}</p>
                    </li>
                `).join('');
            }
            const listaFluxo = document.getElementById('lista-fluxo');
            if (listaFluxo && d.fluxoEtapas) {
                const rotuloIa = d.rotuloIa || 'Modelos de IA';
                const rotuloHumano = d.rotuloHumano || 'Olhar & Decisão Humana';
                listaFluxo.innerHTML = d.fluxoEtapas.map(e => {
                    const isParada = Boolean(e.parada);
                    const cardBg = isParada ? 'bg-amber-100/90 border-amber-500 shadow-sm' : 'bg-amber-50 border-amber-300';
                    const badgeBg = isParada ? 'bg-rose-600 text-white shadow' : 'bg-amber-200 text-amber-950';
                    return `
                        <div class="${cardBg} border-2 rounded-2xl p-4 sm:p-5 space-y-3 shadow-sm transition-all">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h4 class="font-display font-bold text-amber-950 text-base sm:text-lg flex items-center gap-2">
                                    ${escapar(e.etapa)}
                                </h4>
                                <span class="text-xs font-bold px-2.5 py-1 rounded-full ${badgeBg} tracking-wide uppercase">
                                    ${escapar(e.fase)}
                                </span>
                            </div>
                            <p class="text-sm font-semibold text-slate-700 leading-relaxed">
                                ${escapar(e.desc)}
                            </p>
                            <div class="grid sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm">
                                <div class="bg-white/80 border border-indigo-200 rounded-xl p-2.5 space-y-1">
                                    <span class="font-bold text-indigo-900 flex items-center gap-1.5">
                                        <span aria-hidden="true">🤖</span> ${escapar(rotuloIa)}
                                    </span>
                                    <p class="text-slate-600 font-semibold leading-snug">${escapar(e.ia)}</p>
                                </div>
                                <div class="bg-white/80 border border-emerald-300 rounded-xl p-2.5 space-y-1">
                                    <span class="font-bold text-emerald-950 flex items-center gap-1.5">
                                        <span aria-hidden="true">👤</span> ${escapar(rotuloHumano)}
                                    </span>
                                    <p class="text-slate-600 font-semibold leading-snug">${escapar(e.humano)}</p>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
            }
            const listaUso = document.getElementById('lista-como-usar');
            if (listaUso && d.comoUsarItens) {
                listaUso.innerHTML = d.comoUsarItens.map(item => `<li>${item}</li>`).join('');
            }
            renderRascunhos(d);
        }
        traduzirLinks();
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
        const obras = obrasEmProducao();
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
        const nomeObra = salvo.obra === 'Robin Hood' ? d.robinHood : d.domQuixote;
        container.classList.remove('hidden');
        container.innerHTML = `
            <div class="w-full max-w-xl mx-auto bg-amber-400/95 border-3 border-amber-600 rounded-3xl p-3 sm:p-4 shadow-xl flex items-center justify-between gap-3 text-amber-950 backdrop-blur-sm animate-bounce-subtle">
                <div class="flex items-center gap-3">
                    <span class="text-3xl sm:text-4xl" aria-hidden="true">📖</span>
                    <div>
                        <p class="font-display font-bold text-base sm:text-lg text-amber-950 leading-tight">${d.continuarLendo}</p>
                        <p class="text-xs sm:text-sm font-semibold text-amber-900">${d.continuarSubtitulo(salvo.parte, salvo.pagina + 1, nomeObra)}</p>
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
