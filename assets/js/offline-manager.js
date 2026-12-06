/* =====================================================================
   Clássicos Vivos — Gerenciador de Armazenamento e Leitura Offline por Volume
   Permite baixar, atualizar e excluir volumes individuais do tablet/dispositivo.
   ===================================================================== */
(function() {
    'use strict';

    const VERSAO_ATUAL = 'c461ab2ef827';
    const PREFIXO_CACHE = 'cv-volume-quixote-';
    const PREFIXO_STORAGE = 'cv-offline-quixote-';

    const ARQUIVOS_PARTE = {
    "1": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./dom-quixote/imagens/camadas/p4-estalajadeiro-acenando.webp",
        "./dom-quixote/imagens/camadas/p4-estalajadeiro-sopa.webp",
        "./dom-quixote/imagens/camadas/p4-notas-musicais.webp",
        "./dom-quixote/imagens/camadas/p4-pastor-parado.webp",
        "./dom-quixote/imagens/camadas/p4-pastor-tocando.webp",
        "./dom-quixote/imagens/camadas/p4-porquinhos.webp",
        "./dom-quixote/imagens/camadas/p6-nuvem-ilha.webp",
        "./dom-quixote/imagens/camadas/p7-pas-moinho.webp",
        "./dom-quixote/imagens/objetos/armadura-peitoral.svg",
        "./dom-quixote/imagens/objetos/bacia-elmo.svg",
        "./dom-quixote/imagens/objetos/cenoura.svg",
        "./dom-quixote/imagens/objetos/escova.svg",
        "./dom-quixote/imagens/objetos/escudo-panelao.svg",
        "./dom-quixote/imagens/objetos/lanca-bandeirola.svg",
        "./dom-quixote/imagens/objetos/livro-castelos.svg",
        "./dom-quixote/imagens/objetos/livro-cavaleiros.svg",
        "./dom-quixote/imagens/objetos/livro-dragoes.svg",
        "./dom-quixote/imagens/objetos/maca.svg",
        "./dom-quixote/imagens/objetos/sopa-banquete.svg",
        "./dom-quixote/imagens/objetos/trombeta-flauta.svg",
        "./dom-quixote/imagens/objetos/vento-sopro.svg",
        "./dom-quixote/imagens/p0-imag.webp",
        "./dom-quixote/imagens/p0-real.webp",
        "./dom-quixote/imagens/p1-imag.webp",
        "./dom-quixote/imagens/p1-real-livro-castelos.webp",
        "./dom-quixote/imagens/p1-real-livro-cavaleiros.webp",
        "./dom-quixote/imagens/p1-real-livro-dragoes.webp",
        "./dom-quixote/imagens/p1-real.webp",
        "./dom-quixote/imagens/p2-imag.webp",
        "./dom-quixote/imagens/p2-real-stage-0.webp",
        "./dom-quixote/imagens/p2-real-stage-1.webp",
        "./dom-quixote/imagens/p2-real-stage-2.webp",
        "./dom-quixote/imagens/p2-real-stage-3.webp",
        "./dom-quixote/imagens/p2-real-stage-4.webp",
        "./dom-quixote/imagens/p3-imag.webp",
        "./dom-quixote/imagens/p3-real-stage-1.webp",
        "./dom-quixote/imagens/p3-real-stage-2.webp",
        "./dom-quixote/imagens/p3-real-stage-3.webp",
        "./dom-quixote/imagens/p3-real.webp",
        "./dom-quixote/imagens/p4-imag.webp",
        "./dom-quixote/imagens/p4-real-fundo.webp",
        "./dom-quixote/imagens/p5-imag.webp",
        "./dom-quixote/imagens/p5-real.webp",
        "./dom-quixote/imagens/p6-imag.webp",
        "./dom-quixote/imagens/p6-real.webp",
        "./dom-quixote/imagens/p7-imag.webp",
        "./dom-quixote/imagens/p7-real-sem-pas.webp",
        "./dom-quixote/parte-1.html",
        "./dom-quixote/traducoes/parte-1.en.js",
        "./dom-quixote/traducoes/parte-1.es.js",
        "./dom-quixote/traducoes/parte-1.fr.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/desafios/parte-1.js"
    ],
    "2": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-2/camadas/p3-bolotas.webp",
        "./dom-quixote/imagens/parte-2/camadas/p3-leite.webp",
        "./dom-quixote/imagens/parte-2/camadas/p3-queijo.webp",
        "./dom-quixote/imagens/parte-2/camadas/p4-poeira-direita.webp",
        "./dom-quixote/imagens/parte-2/camadas/p4-poeira-esquerda.webp",
        "./dom-quixote/imagens/parte-2/camadas/p6-balao-historia.webp",
        "./dom-quixote/imagens/parte-2/camadas/p6-cabra.webp",
        "./dom-quixote/imagens/parte-2/camadas/p7-martelos.webp",
        "./dom-quixote/imagens/parte-2/p0-imag.webp",
        "./dom-quixote/imagens/parte-2/p0-real.webp",
        "./dom-quixote/imagens/parte-2/p1-imag.webp",
        "./dom-quixote/imagens/parte-2/p1-real.webp",
        "./dom-quixote/imagens/parte-2/p2-imag.webp",
        "./dom-quixote/imagens/parte-2/p2-real.webp",
        "./dom-quixote/imagens/parte-2/p3-imag.webp",
        "./dom-quixote/imagens/parte-2/p3-real.webp",
        "./dom-quixote/imagens/parte-2/p4-imag.webp",
        "./dom-quixote/imagens/parte-2/p4-real.webp",
        "./dom-quixote/imagens/parte-2/p5-imag.webp",
        "./dom-quixote/imagens/parte-2/p5-real.webp",
        "./dom-quixote/imagens/parte-2/p6-imag.webp",
        "./dom-quixote/imagens/parte-2/p6-real.webp",
        "./dom-quixote/imagens/parte-2/p7-imag.webp",
        "./dom-quixote/imagens/parte-2/p7-real.webp",
        "./dom-quixote/imagens/parte-2/p8-imag.webp",
        "./dom-quixote/imagens/parte-2/p8-real.webp",
        "./dom-quixote/parte-2.html",
        "./dom-quixote/traducoes/parte-2.en.js",
        "./dom-quixote/traducoes/parte-2.es.js",
        "./dom-quixote/traducoes/parte-2.fr.js",
        "./dom-quixote/desafios/parte-2.js"
    ],
    "3": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-3/camadas/p1-caderno.webp",
        "./dom-quixote/imagens/parte-3/camadas/p1-moedas.webp",
        "./dom-quixote/imagens/parte-3/camadas/p2-quixote-camisolao.webp",
        "./dom-quixote/imagens/parte-3/camadas/p6-odre.webp",
        "./dom-quixote/imagens/parte-3/camadas/p6-respingo.webp",
        "./dom-quixote/imagens/parte-3/p0-imag.webp",
        "./dom-quixote/imagens/parte-3/p0-real.webp",
        "./dom-quixote/imagens/parte-3/p1-imag.webp",
        "./dom-quixote/imagens/parte-3/p1-real.webp",
        "./dom-quixote/imagens/parte-3/p2-imag.webp",
        "./dom-quixote/imagens/parte-3/p2-real.webp",
        "./dom-quixote/imagens/parte-3/p3-imag.webp",
        "./dom-quixote/imagens/parte-3/p3-real-lembrou.webp",
        "./dom-quixote/imagens/parte-3/p3-real.webp",
        "./dom-quixote/imagens/parte-3/p4-imag.webp",
        "./dom-quixote/imagens/parte-3/p4-real.webp",
        "./dom-quixote/imagens/parte-3/p5-imag.webp",
        "./dom-quixote/imagens/parte-3/p5-real.webp",
        "./dom-quixote/imagens/parte-3/p6-imag.webp",
        "./dom-quixote/imagens/parte-3/p6-real.webp",
        "./dom-quixote/imagens/parte-3/p7-imag.webp",
        "./dom-quixote/imagens/parte-3/p7-real.webp",
        "./dom-quixote/parte-3.html",
        "./dom-quixote/traducoes/parte-3.en.js",
        "./dom-quixote/traducoes/parte-3.es.js",
        "./dom-quixote/traducoes/parte-3.fr.js",
        "./dom-quixote/desafios/parte-3.js"
    ],
    "4": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-4/camadas/p5-agua.webp",
        "./dom-quixote/imagens/parte-4/camadas/p5-pao.webp",
        "./dom-quixote/imagens/parte-4/camadas/p5-queijo.webp",
        "./dom-quixote/imagens/parte-4/p0-imag.webp",
        "./dom-quixote/imagens/parte-4/p0-real.webp",
        "./dom-quixote/imagens/parte-4/p1-imag.webp",
        "./dom-quixote/imagens/parte-4/p1-real.webp",
        "./dom-quixote/imagens/parte-4/p10-imag.webp",
        "./dom-quixote/imagens/parte-4/p10-real.webp",
        "./dom-quixote/imagens/parte-4/p11-imag.webp",
        "./dom-quixote/imagens/parte-4/p11-real.webp",
        "./dom-quixote/imagens/parte-4/p2-imag.webp",
        "./dom-quixote/imagens/parte-4/p2-real.webp",
        "./dom-quixote/imagens/parte-4/p3-imag.webp",
        "./dom-quixote/imagens/parte-4/p3-real.webp",
        "./dom-quixote/imagens/parte-4/p4-imag.webp",
        "./dom-quixote/imagens/parte-4/p4-real.webp",
        "./dom-quixote/imagens/parte-4/p5-imag.webp",
        "./dom-quixote/imagens/parte-4/p5-real.webp",
        "./dom-quixote/imagens/parte-4/p6-real.webp",
        "./dom-quixote/imagens/parte-4/p7-real.webp",
        "./dom-quixote/imagens/parte-4/p8-imag.webp",
        "./dom-quixote/imagens/parte-4/p8-real.webp",
        "./dom-quixote/imagens/parte-4/p9-real.webp",
        "./dom-quixote/parte-4.html",
        "./dom-quixote/traducoes/parte-4.en.js",
        "./dom-quixote/traducoes/parte-4.es.js",
        "./dom-quixote/traducoes/parte-4.fr.js",
        "./dom-quixote/desafios/parte-4.js"
    ],
    "5": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-5/camadas/p6-elmo.webp",
        "./dom-quixote/imagens/parte-5/camadas/p6-narigao.webp",
        "./dom-quixote/imagens/parte-5/p0-imag.webp",
        "./dom-quixote/imagens/parte-5/p0-real.webp",
        "./dom-quixote/imagens/parte-5/p1-real.webp",
        "./dom-quixote/imagens/parte-5/p2-imag.webp",
        "./dom-quixote/imagens/parte-5/p2-real.webp",
        "./dom-quixote/imagens/parte-5/p3-real.webp",
        "./dom-quixote/imagens/parte-5/p4-real.webp",
        "./dom-quixote/imagens/parte-5/p5-imag.webp",
        "./dom-quixote/imagens/parte-5/p5-real.webp",
        "./dom-quixote/imagens/parte-5/p6-imag.webp",
        "./dom-quixote/imagens/parte-5/p6-real.webp",
        "./dom-quixote/imagens/parte-5/p7-real.webp",
        "./dom-quixote/imagens/parte-5/p8-imag.webp",
        "./dom-quixote/imagens/parte-5/p8-real.webp",
        "./dom-quixote/imagens/parte-5/p9-imag.webp",
        "./dom-quixote/imagens/parte-5/p9-real-stage-1.webp",
        "./dom-quixote/imagens/parte-5/p9-real-stage-2.webp",
        "./dom-quixote/imagens/parte-5/p9-real-stage-3.webp",
        "./dom-quixote/imagens/parte-5/p9-real-stage-4.webp",
        "./dom-quixote/imagens/parte-5/p9-real.webp",
        "./dom-quixote/parte-5.html",
        "./dom-quixote/traducoes/parte-5.en.js",
        "./dom-quixote/traducoes/parte-5.es.js",
        "./dom-quixote/traducoes/parte-5.fr.js",
        "./dom-quixote/desafios/parte-5.js"
    ],
    "6": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-6/camadas/p5-cavalo.webp",
        "./dom-quixote/imagens/parte-6/camadas/p5-rei.webp",
        "./dom-quixote/imagens/parte-6/camadas/p5-torre.webp",
        "./dom-quixote/imagens/parte-6/camadas/p9-calor-tocha.webp",
        "./dom-quixote/imagens/parte-6/camadas/p9-clavilenho.webp",
        "./dom-quixote/imagens/parte-6/camadas/p9-vento-fole.webp",
        "./dom-quixote/imagens/parte-6/p0-imag.webp",
        "./dom-quixote/imagens/parte-6/p0-real.webp",
        "./dom-quixote/imagens/parte-6/p1-real.webp",
        "./dom-quixote/imagens/parte-6/p2-real.webp",
        "./dom-quixote/imagens/parte-6/p3-imag.webp",
        "./dom-quixote/imagens/parte-6/p3-real.webp",
        "./dom-quixote/imagens/parte-6/p4-real.webp",
        "./dom-quixote/imagens/parte-6/p5-imag.webp",
        "./dom-quixote/imagens/parte-6/p5-real.webp",
        "./dom-quixote/imagens/parte-6/p6-imag.webp",
        "./dom-quixote/imagens/parte-6/p6-real.webp",
        "./dom-quixote/imagens/parte-6/p7-imag.webp",
        "./dom-quixote/imagens/parte-6/p7-real.webp",
        "./dom-quixote/imagens/parte-6/p8-imag.webp",
        "./dom-quixote/imagens/parte-6/p8-real.webp",
        "./dom-quixote/imagens/parte-6/p9-imag.webp",
        "./dom-quixote/imagens/parte-6/p9-real.webp",
        "./dom-quixote/parte-6.html",
        "./dom-quixote/traducoes/parte-6.en.js",
        "./dom-quixote/traducoes/parte-6.es.js",
        "./dom-quixote/traducoes/parte-6.fr.js",
        "./dom-quixote/desafios/parte-6.js"
    ],
    "7": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-7/camadas/p2-chapeuzinho.webp",
        "./dom-quixote/imagens/parte-7/camadas/p4-bengala-quebrada.webp",
        "./dom-quixote/imagens/parte-7/p0-imag.webp",
        "./dom-quixote/imagens/parte-7/p0-real.webp",
        "./dom-quixote/imagens/parte-7/p1-imag.webp",
        "./dom-quixote/imagens/parte-7/p1-real.webp",
        "./dom-quixote/imagens/parte-7/p10-imag.webp",
        "./dom-quixote/imagens/parte-7/p10-real-chaves.webp",
        "./dom-quixote/imagens/parte-7/p10-real-palacio.webp",
        "./dom-quixote/imagens/parte-7/p10-real-portao.webp",
        "./dom-quixote/imagens/parte-7/p10-real.webp",
        "./dom-quixote/imagens/parte-7/p2-imag.webp",
        "./dom-quixote/imagens/parte-7/p2-real.webp",
        "./dom-quixote/imagens/parte-7/p3-real.webp",
        "./dom-quixote/imagens/parte-7/p4-imag.webp",
        "./dom-quixote/imagens/parte-7/p4-real-fim.webp",
        "./dom-quixote/imagens/parte-7/p4-real.webp",
        "./dom-quixote/imagens/parte-7/p5-real.webp",
        "./dom-quixote/imagens/parte-7/p6-real.webp",
        "./dom-quixote/imagens/parte-7/p7-imag.webp",
        "./dom-quixote/imagens/parte-7/p7-real.webp",
        "./dom-quixote/imagens/parte-7/p8-real.webp",
        "./dom-quixote/imagens/parte-7/p9-real.webp",
        "./dom-quixote/parte-7.html",
        "./dom-quixote/traducoes/parte-7.en.js",
        "./dom-quixote/traducoes/parte-7.es.js",
        "./dom-quixote/traducoes/parte-7.fr.js",
        "./dom-quixote/desafios/parte-7.js"
    ],
    "8": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./dom-quixote/imagens/parte-8/p0-imag.webp",
        "./dom-quixote/imagens/parte-8/p0-real.webp",
        "./dom-quixote/imagens/parte-8/p1-imag.webp",
        "./dom-quixote/imagens/parte-8/p1-real.webp",
        "./dom-quixote/imagens/parte-8/p10-imag.webp",
        "./dom-quixote/imagens/parte-8/p10-real.webp",
        "./dom-quixote/imagens/parte-8/p2-imag.webp",
        "./dom-quixote/imagens/parte-8/p2-real.webp",
        "./dom-quixote/imagens/parte-8/p3-real.webp",
        "./dom-quixote/imagens/parte-8/p4-imag.webp",
        "./dom-quixote/imagens/parte-8/p4-real.webp",
        "./dom-quixote/imagens/parte-8/p5-imag.webp",
        "./dom-quixote/imagens/parte-8/p5-real.webp",
        "./dom-quixote/imagens/parte-8/p6-imag.webp",
        "./dom-quixote/imagens/parte-8/p6-real.webp",
        "./dom-quixote/imagens/parte-8/p7-imag.webp",
        "./dom-quixote/imagens/parte-8/p7-real.webp",
        "./dom-quixote/imagens/parte-8/p8-imag.webp",
        "./dom-quixote/imagens/parte-8/p8-real.webp",
        "./dom-quixote/imagens/parte-8/p9-real.webp",
        "./dom-quixote/parte-8.html",
        "./dom-quixote/traducoes/parte-8.en.js",
        "./dom-quixote/traducoes/parte-8.es.js",
        "./dom-quixote/traducoes/parte-8.fr.js",
        "./dom-quixote/desafios/parte-8.js"
    ],
    "rh-1": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./robin-hood/imagens/parte-1/camadas/p0-passarinhos.webp",
        "./robin-hood/imagens/parte-1/camadas/p1-pergaminho.webp",
        "./robin-hood/imagens/parte-1/camadas/p11-fumaca-pao.webp",
        "./robin-hood/imagens/parte-1/camadas/p11-lanterna.webp",
        "./robin-hood/imagens/parte-1/camadas/p2-roda.webp",
        "./robin-hood/imagens/parte-1/camadas/p5-libelula.webp",
        "./robin-hood/imagens/parte-1/camadas/p5-samambaia.webp",
        "./robin-hood/imagens/parte-1/camadas/p8-borboleta.webp",
        "./robin-hood/imagens/parte-1/p0-real.webp",
        "./robin-hood/imagens/parte-1/p1-real.webp",
        "./robin-hood/imagens/parte-1/p10-real.webp",
        "./robin-hood/imagens/parte-1/p11-real.webp",
        "./robin-hood/imagens/parte-1/p2-real.webp",
        "./robin-hood/imagens/parte-1/p3-real.webp",
        "./robin-hood/imagens/parte-1/p4-real.webp",
        "./robin-hood/imagens/parte-1/p4-stage-1.webp",
        "./robin-hood/imagens/parte-1/p4-stage-2.webp",
        "./robin-hood/imagens/parte-1/p4-stage-3.webp",
        "./robin-hood/imagens/parte-1/p5-real.webp",
        "./robin-hood/imagens/parte-1/p6-real.webp",
        "./robin-hood/imagens/parte-1/p6-stage-1.webp",
        "./robin-hood/imagens/parte-1/p6-stage-2.webp",
        "./robin-hood/imagens/parte-1/p6-stage-3.webp",
        "./robin-hood/imagens/parte-1/p6-stage-4.webp",
        "./robin-hood/imagens/parte-1/p7-real.webp",
        "./robin-hood/imagens/parte-1/p8-real.webp",
        "./robin-hood/imagens/parte-1/p9-real.webp",
        "./robin-hood/imagens/parte-1/p9-stage-1.webp",
        "./robin-hood/imagens/parte-1/p9-stage-2.webp",
        "./robin-hood/imagens/parte-1/p9-stage-3.webp",
        "./robin-hood/parte-1.html"
    ],
    "rh-2": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./robin-hood/imagens/parte-2/camadas/p12-lenco.webp",
        "./robin-hood/imagens/parte-2/camadas/p4-flamula.webp",
        "./robin-hood/imagens/parte-2/camadas/p6-barreira.webp",
        "./robin-hood/imagens/parte-2/camadas/p6-guarda.webp",
        "./robin-hood/imagens/parte-2/p0-real.webp",
        "./robin-hood/imagens/parte-2/p1-real.webp",
        "./robin-hood/imagens/parte-2/p10-real.webp",
        "./robin-hood/imagens/parte-2/p11-real.webp",
        "./robin-hood/imagens/parte-2/p11-stage-1.webp",
        "./robin-hood/imagens/parte-2/p11-stage-2.webp",
        "./robin-hood/imagens/parte-2/p11-stage-3.webp",
        "./robin-hood/imagens/parte-2/p12-real.webp",
        "./robin-hood/imagens/parte-2/p13-real.webp",
        "./robin-hood/imagens/parte-2/p13-stage-1.webp",
        "./robin-hood/imagens/parte-2/p13-stage-2.webp",
        "./robin-hood/imagens/parte-2/p13-stage-3.webp",
        "./robin-hood/imagens/parte-2/p14-real.webp",
        "./robin-hood/imagens/parte-2/p15-real.webp",
        "./robin-hood/imagens/parte-2/p2-real.webp",
        "./robin-hood/imagens/parte-2/p3-real.webp",
        "./robin-hood/imagens/parte-2/p3-stage-1.webp",
        "./robin-hood/imagens/parte-2/p3-stage-2.webp",
        "./robin-hood/imagens/parte-2/p3-stage-3.webp",
        "./robin-hood/imagens/parte-2/p4-real.webp",
        "./robin-hood/imagens/parte-2/p5-panoramico.webp",
        "./robin-hood/imagens/parte-2/p5-real.webp",
        "./robin-hood/imagens/parte-2/p6-panorama.webp",
        "./robin-hood/imagens/parte-2/p7-ceu.webp",
        "./robin-hood/imagens/parte-2/p7-robin-ceu.webp",
        "./robin-hood/imagens/parte-2/p8-festa.webp",
        "./robin-hood/imagens/parte-2/p8-fuga.webp",
        "./robin-hood/imagens/parte-2/p9-real.webp",
        "./robin-hood/parte-2.html"
    ],
    "rh-3": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./robin-hood/imagens/parte-3/p0-real.webp",
        "./robin-hood/imagens/parte-3/p1-real.webp",
        "./robin-hood/imagens/parte-3/p10-real.webp",
        "./robin-hood/imagens/parte-3/p11-real.webp",
        "./robin-hood/imagens/parte-3/p12-real.webp",
        "./robin-hood/imagens/parte-3/p13-real.webp",
        "./robin-hood/imagens/parte-3/p14-real.webp",
        "./robin-hood/imagens/parte-3/p14-stage-1.webp",
        "./robin-hood/imagens/parte-3/p14-stage-2.webp",
        "./robin-hood/imagens/parte-3/p14-stage-3.webp",
        "./robin-hood/imagens/parte-3/p15-real.webp",
        "./robin-hood/imagens/parte-3/p16-real.webp",
        "./robin-hood/imagens/parte-3/p2-real.webp",
        "./robin-hood/imagens/parte-3/p3-real.webp",
        "./robin-hood/imagens/parte-3/p4-real.webp",
        "./robin-hood/imagens/parte-3/p4-stage-1.webp",
        "./robin-hood/imagens/parte-3/p4-stage-2.webp",
        "./robin-hood/imagens/parte-3/p4-stage-3.webp",
        "./robin-hood/imagens/parte-3/p5-real.webp",
        "./robin-hood/imagens/parte-3/p6-antes.webp",
        "./robin-hood/imagens/parte-3/p6-bando.webp",
        "./robin-hood/imagens/parte-3/p6-queixo.webp",
        "./robin-hood/imagens/parte-3/p7-real.webp",
        "./robin-hood/imagens/parte-3/p8-real.webp",
        "./robin-hood/imagens/parte-3/p8-stage-1.webp",
        "./robin-hood/imagens/parte-3/p8-stage-2.webp",
        "./robin-hood/imagens/parte-3/p8-stage-3.webp",
        "./robin-hood/imagens/parte-3/p8-stage-4.webp",
        "./robin-hood/imagens/parte-3/p9-real.webp",
        "./robin-hood/imagens/parte-3/p9-stage-1.webp",
        "./robin-hood/imagens/parte-3/p9-stage-2.webp",
        "./robin-hood/imagens/parte-3/p9-stage-3.webp",
        "./robin-hood/parte-3.html"
    ],
    "rh-4": [
        "./assets/icones/icone-192.png",
        "./assets/css/fonts.css",
        "./assets/css/icons.css",
        "./assets/css/livro.css",
        "./assets/css/tailwind.css",
        "./assets/fonts/fredoka-latin-400-normal.woff2",
        "./assets/fonts/fredoka-latin-500-normal.woff2",
        "./assets/fonts/fredoka-latin-600-normal.woff2",
        "./assets/fonts/fredoka-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-400-normal.woff2",
        "./assets/fonts/nunito-latin-600-normal.woff2",
        "./assets/fonts/nunito-latin-700-normal.woff2",
        "./assets/fonts/nunito-latin-800-normal.woff2",
        "./assets/fonts/nunito-latin-900-normal.woff2",
        "./assets/icones/bandeiras/br.svg",
        "./assets/icones/bandeiras/es.svg",
        "./assets/icones/bandeiras/fr.svg",
        "./assets/icones/bandeiras/gb.svg",
        "./assets/js/acervo.js",
        "./assets/js/colaboracao.js",
        "./assets/js/i18n-site.js",
        "./assets/js/livro.js",
        "./assets/js/texto.js",
        "./assets/js/desafios.js",
        "./assets/css/desafios.css",
        "./robin-hood/imagens/parte-4/p0-real.webp",
        "./robin-hood/imagens/parte-4/p1-real.webp",
        "./robin-hood/imagens/parte-4/p10-real.webp",
        "./robin-hood/imagens/parte-4/p11-real.webp",
        "./robin-hood/imagens/parte-4/p12-real.webp",
        "./robin-hood/imagens/parte-4/p13-real.webp",
        "./robin-hood/imagens/parte-4/p14-real.webp",
        "./robin-hood/imagens/parte-4/p14-stage-1.webp",
        "./robin-hood/imagens/parte-4/p14-stage-2.webp",
        "./robin-hood/imagens/parte-4/p14-stage-3.webp",
        "./robin-hood/imagens/parte-4/p15-real.webp",
        "./robin-hood/imagens/parte-4/p16-real.webp",
        "./robin-hood/imagens/parte-4/p16-stage-1.webp",
        "./robin-hood/imagens/parte-4/p16-stage-2.webp",
        "./robin-hood/imagens/parte-4/p16-stage-3.webp",
        "./robin-hood/imagens/parte-4/p16-stage-4.webp",
        "./robin-hood/imagens/parte-4/p17-real.webp",
        "./robin-hood/imagens/parte-4/p17-stage-1.webp",
        "./robin-hood/imagens/parte-4/p17-stage-2.webp",
        "./robin-hood/imagens/parte-4/p17-stage-3.webp",
        "./robin-hood/imagens/parte-4/p17-stage-4.webp",
        "./robin-hood/imagens/parte-4/p2-real.webp",
        "./robin-hood/imagens/parte-4/p3-real.webp",
        "./robin-hood/imagens/parte-4/p4-real.webp",
        "./robin-hood/imagens/parte-4/p4-stage-1.webp",
        "./robin-hood/imagens/parte-4/p4-stage-2.webp",
        "./robin-hood/imagens/parte-4/p4-stage-3.webp",
        "./robin-hood/imagens/parte-4/p5-real.webp",
        "./robin-hood/imagens/parte-4/p6-real.webp",
        "./robin-hood/imagens/parte-4/p7-real.webp",
        "./robin-hood/imagens/parte-4/p8-real.webp",
        "./robin-hood/imagens/parte-4/p9-real.webp",
        "./robin-hood/imagens/parte-4/p9-stage-1.webp",
        "./robin-hood/imagens/parte-4/p9-stage-2.webp",
        "./robin-hood/imagens/parte-4/p9-stage-3.webp",
        "./robin-hood/audio/cancoes/bonus-1-bando-verde.mp3",
        "./robin-hood/audio/cancoes/bonus-2-censura.mp3",
        "./robin-hood/audio/cancoes/bonus-2-flecha-ouro.mp3",
        "./robin-hood/audio/cancoes/bonus-2-rainha.mp3",
        "./robin-hood/audio/cancoes/esperancar-p4.mp3",
        "./robin-hood/parte-4.html"
    ]
};

    const listeners = new Set();
    const estadoDownload = {}; // { [parte]: { baixando: boolean, atual: 0, total: 0 } }

    function notificar(parte) {
        listeners.forEach(cb => {
            try { cb(parte); } catch (e) {}
        });
    }

    const OfflineManager = {
        versaoAtual: VERSAO_ATUAL,

        obterInfo(parte) {
            try {
                const raw = localStorage.getItem(PREFIXO_STORAGE + parte);
                if (raw) return JSON.parse(raw);
            } catch (e) {}
            return null;
        },

        obterStatus(parte) {
            if (estadoDownload[parte]?.baixando) {
                return {
                    status: 'baixando',
                    atual: estadoDownload[parte].atual,
                    total: estadoDownload[parte].total,
                    porcentagem: Math.round((estadoDownload[parte].atual / (estadoDownload[parte].total || 1)) * 100)
                };
            }
            const info = this.obterInfo(parte);
            if (info) {
                if (info.versao === VERSAO_ATUAL) {
                    return { status: 'baixado', info };
                } else {
                    return { status: 'atualizacao', info, versaoAtual: VERSAO_ATUAL };
                }
            }
            return { status: 'disponivel' };
        },

        async verificarCachesExistentes() {
            if (!('caches' in window)) return;
            for (const key of Object.keys(ARQUIVOS_PARTE)) {
                if (localStorage.getItem(PREFIXO_STORAGE + key)) continue;
                try {
                    const cacheName = PREFIXO_CACHE + key;
                    const existe = await caches.has(cacheName);
                    if (existe) {
                        localStorage.setItem(PREFIXO_STORAGE + key, JSON.stringify({
                            versao: VERSAO_ATUAL,
                            baixadoEm: Date.now(),
                            total: ARQUIVOS_PARTE[key]?.length || 0
                        }));
                        notificar(key);
                    } else {
                        // Verifica se o Service Worker já cacheou a página
                        const alvo = key.startsWith('rh-')
                            ? './robin-hood/parte-' + key.slice(3) + '.html'
                            : './dom-quixote/parte-' + key + '.html';
                        const hit = await caches.match(alvo, { ignoreSearch: true });
                        if (hit) {
                            localStorage.setItem(PREFIXO_STORAGE + key, JSON.stringify({
                                versao: VERSAO_ATUAL,
                                baixadoEm: Date.now(),
                                total: ARQUIVOS_PARTE[key]?.length || 0
                            }));
                            notificar(key);
                        }
                    }
                } catch (e) {}
            }
        },

        async baixarVolume(parte, onProgresso) {
            if (!('caches' in window)) {
                alert('Seu navegador não suporta armazenamento offline.');
                return false;
            }

            const arquivos = ARQUIVOS_PARTE[parte] || [];
            if (!arquivos.length) return false;

            estadoDownload[parte] = { baixando: true, atual: 0, total: arquivos.length };
            notificar(parte);

            try {
                const cacheName = PREFIXO_CACHE + parte;
                const cache = await caches.open(cacheName);

                for (let i = 0; i < arquivos.length; i++) {
                    const url = arquivos[i];
                    try {
                        const res = await fetch(url, { cache: 'no-cache' });
                        if (res.ok && (res.status === 200 || res.status === 0)) {
                            await cache.put(url, res);
                        }
                    } catch (err) {
                        // Se falhar algum arquivo opcional, prossegue
                    }
                    estadoDownload[parte].atual = i + 1;
                    if (typeof onProgresso === 'function') {
                        onProgresso(estadoDownload[parte]);
                    }
                    notificar(parte);
                }

                localStorage.setItem(PREFIXO_STORAGE + parte, JSON.stringify({
                    versao: VERSAO_ATUAL,
                    baixadoEm: Date.now(),
                    total: arquivos.length
                }));

                delete estadoDownload[parte];
                notificar(parte);
                return true;
            } catch (err) {
                delete estadoDownload[parte];
                notificar(parte);
                throw err;
            }
        },

        async excluirVolume(parte) {
            try {
                const cacheName = PREFIXO_CACHE + parte;
                if ('caches' in window) {
                    await caches.delete(cacheName);
                }
                localStorage.removeItem(PREFIXO_STORAGE + parte);
                delete estadoDownload[parte];
                notificar(parte);
                return true;
            } catch (err) {
                return false;
            }
        },

        async atualizarVolume(parte, onProgresso) {
            return this.baixarVolume(parte, onProgresso);
        },

        adicionarListener(callback) {
            if (typeof callback === 'function') listeners.add(callback);
        },

        removerListener(callback) {
            listeners.delete(callback);
        }
    };

    window.CV_OFFLINE = OfflineManager;

    // Inicializa verificação ao carregar a página
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => OfflineManager.verificarCachesExistentes());
    } else {
        OfflineManager.verificarCachesExistentes();
    }
})();
