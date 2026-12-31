# Estudo 1 — A obra: Robin Hood e "Esperançar"

> Estudo de 2026-12-29, base da [receita de videoclipe](../RECEITA-VIDEOCLIPE.md). **Onde diferir, vale a receita**: o humano reprovou a emenda da canção e o trailer de 60 s que este estudo supõe, e o Flow já foi testado.

**Como ler.** `P4/p17-real` = `robin-hood/imagens/parte-4/p17-real.webp`. `html4` = `robin-hood/parte-4.html`; `cad4` = `docs/cadernos/robin-hood-parte-4.md`; `arte4` = `tools/arte/robin-hood-parte-4.mjs` (idem 5 e 6). `PLANO` = `docs/PLANO-ROBIN-HOOD.md`. `DIR` = `docs/DIRETRIZES_ROBIN_HOOD.md`. **[F]** fato (documento ou imagem que olhei). **[S]** sugestão minha.

**Três avisos antes de tudo**
1. **Cauã é adulto** (pouco mais de 20 anos), não criança (`arte4`, ficha CAUA). A criança presa é **Grilo**, 11 a 12 anos (`DIR` §11.2).
2. **As imagens da cela (`P4/p17-*`) têm erros já apontados pelo projeto**: Grilo pequeno e de amarelo, Robin com arco. `cad5` §1.7 manda corrigir antes de reaproveitar. A cela certa é `P5/p7-real`.
3. **Quem toca gaita muda de rosto** da Parte 4 para a 5. É preciso escolher um.

## 1. História e arco
**[F]** (`PLANO` §1 a §3; `html4` a `html6`)
- **P1 a P3**: o imposto igual para todos não pesa ao Barão e tira o pão do moleiro. Mestre Tomé é preso sem prova. Robin, Grilo, Mariana e João Pequeno o soltam e devolvem a farinha: "devolver não é roubar". Robin vence o torneio; o Xerife trapaceia e o acusa de roubar a Flecha de Ouro. O bando reúne três provas.
- **P4**: Cauã canta os feitos; a canção é proibida; o esconderijo é cercado. Mariana foge pelo riacho com as provas e os outros sete são presos.
- **P5**: ela mobiliza as aldeias (panos verdes); a verdade corre dentro do palácio; todos chegam ao portão.
- **P6**: o rei, encapuzado, escuta; o portão se abre **por dentro**; provas, reparação em vez de vingança, novas leis, festa.

**Arco**: injustiça → coragem → perda (cela) → canção → multidão → escuta → festa.

**Próprio desta versão [F]**: nomes aportuguesados (Xervedo, Nortigão); elenco plural, sem rótulo racial no texto; imposto justo; valor da prova; sem mortes (`DIR` §2 e §4). "Esperançar" vem de Paulo Freire (`html4`, Cap. 46).

**A vida da canção [F]**
| Onde | O que acontece |
|---|---|
| P4 p4, Cap. 46 | Nasce no papel, à luz de vela: rio molhando o chão, semente brotando, "não é sentar pra esperar" |
| P4 p17, Cap. 59 | Cauã, sem alaúde, canta só na voz; entra a gaita; os sete cantam; sai pela janela; o reino canta; o guarda bate o pé |
| P5 p1, p3, p4, p10 | Mariana ouve de longe; aldeias cantarolam; o decreto que a proíbe vira piada |
| P5 p11, Cap. 70 | Versos nas faixas; "a canção tinha virado estrada" |
| P5 p12, Cap. 71 | Portão ao amanhecer; Parte 2 inteira; **termina com o portão fechado** |
| P6 p1 e p5, Caps. 72 e 76 | Efeito: guardas não obedecem; depois o portão abre. O hino final da P6 é outro ("Quem Divide") |

**[S]** Decisão do autor: parar no portão fechado com o sol (fiel, vira convite ao livro) ou abri-lo na coda (antecipa o Cap. 76).

## 2. Personagens
Fichas em inglês prontas para prompt: `arte4` e `arte5`, bloco `personagens`. Vozes: `robin-hood/audio/narracao/elenco.json`. Aparência e divergências conferidas nas imagens **[F]**.

**CAUÃ** — indígena, magro, pele bronze (~#b56f46), cabelo preto liso no ombro, sorriso largo. Túnica de linho cru com cordão no peito, calça e botas marrons, alça trançada e bolsa. Alaúde redondo **só fora da prisão**. Gesto: cantar de olhos fechados, rosto para o alto. Tenor jovem. Nunca cocar ou pintura.
- Refs: `P4/p0-real` (corpo inteiro, rosto limpo, a melhor); `P5/p7-real` (cantando sem alaúde, mãos vivas); `P4/p4-real` (luz de vela).
- Diverge: na P6 a alça vira couro e o traço muda (`P6/p14-real`); na cela da P4 parece mais alto e magro.

**GRILO** — pardo, 11 a 12 anos, altura do peito do pai, cachos escuros, túnica verde-folha. Curioso, travesso.
- Refs: `P6/p9-real` (corpo inteiro, idade certa, a melhor); `P4/p14-stage-2` (correndo).
- Diverge **muito**: pequeno, de amarelo e bermuda em `P4/p16-real` e `P4/p17-*`; verde, mas ainda pequeno, em `P5/p7-real`; o tom de pele varia.

**LADY MARIANA** — jovem negra, tranças longas, bolsinha de couro das provas. **Não está na cela.** Dois figurinos:
- marcha: capa e túnica marrons, com pano verde no braço depois da adesão. Refs: `P5/p0-real` (corpo inteiro, sem o pano), `P5/p11-stage-2` (com o pano);
- mata: verde-esmeralda. Ref: `P4/p0-real`.
- Diverge: em `P5/p12-real` está de marrom; em `P5/p12-pano` e `P5/p12-amanhecer`, na mesma página, de verde. Saia ou calça também mudam.

**ROBIN** — jovem claro, cabelo castanho-arruivado, chapéu verde pontudo com pena vermelha (#eb4538), gola recortada, túnica verde. Refs: `P1/p0-real`; `P5/p7-real` (preso, sem arco). Diverge: capa longa ou só gola; arco dentro da cela na P4.

**JOÃO PEQUENO** — gigante gentil, barba castanha, ombros largos, capuz verde-oliva, colete marrom, bastão. Refs: `P6/p12-real`, `P4/p7-real`. Diverge: bastão dentro da cela (`P4/p17-*`); barba às vezes ruiva.

**MESTRE TOMÉ** — negro, forte, barba curta, camisa clara enfarinhada, avental branco. Refs: `P6/p12-real`, `P5/p7-real`. Diverge: sem avental em `P4/p17-*`.

**CLARA** — branca, 20 e poucos, trança presa, lenço vermelho no pescoço, vestido verde. **MESTRA MARTA** — asiática, 55 anos, coque grisalho, avental branco sobre verde. Refs das duas: `P5/p7-real`, `P6/p15-real`. Estáveis.

**SEU JUCA (gaita)** — o texto diz velhinho risonho, "bigode branco feito algodão" (`html5`, Cap. 66). Em `P4/p17-*` ele é **magro, cabelo cinza, barba rala, sem bigode**. Ref: `P5/p7-real`, `P6/p3-real`. **[S]** Usar sempre o da P5.

**BASTIÃO (guarda da cadeia)** — branco, cabelo e barba grisalhos, túnica cinza, chave de latão. Ref: `P6/p3-real` (corpo inteiro), `P5/p11-stage-2` (acenando). Diverge: sobretúnica escura em `P4/p17-stage-4`. Gesto: bater o pé.

**DONA ROSA** — parda/negra, ~50 anos, cabelo cacheado, lenço ocre, corpete terracota, avental remendado, mula. Refs: `P4/p7-real`, `P6/p10-real`. Estável; mais velha em `P5/p6-real`.

**DAVI e guardas** — armadura cinza de papel, elmo pontudo, rosto à vista. Refs: `P5/p5-real` (Davi e a mãe, Dona Nina), `P5/p12-amanhecer` (lanças de pé).

**XERIFE** — magro, roxo, chapéu de pluma, bigode fino e cavanhaque; cômico. Refs: `P1/p1-real`, `P5/p8-real`. Diverge: bigodão em `P4/p13-real`, corpulento em `P1/p10-real`. **[S]** Dispensável no clipe.

**RAINHA LEONOR** — 30 e poucos, coroa, vestido azul e ouro. Refs: `P4/p11-real`, `P5/p12-amanhecer` (janela).

**POVO** — plural em etnia, idade e corpo; bengalas, bebês, pano verde no braço. Refs: `P5/p11-stage-2`, `P4/p17-stage-3`. Riscos:
- `P4/p17-stage-2` e `-3` têm **sósias de Mariana, Tomé e (na 3) Grilo** em primeiro plano, quando ele e o pai estão presos;
- `P5/p0-real` também tem sósias do bando;
- `P5/p12-pano` tem figurante de franjas e faixa na testa, contra a regra de não estereotipar.

## 3. Cenários
| Lugar | Fixo | Hora e luz | Referência |
|---|---|---|---|
| Cela | pedra, janelinha alta gradeada, palha, banco, grade preta | noite azul com lampião âmbar; na P5, manhã | luz: `P4/p17-real`; espaço e gente: `P5/p7-real` |
| Praça da vila | enxaimel, calçada, varal de lanternas de papel | noite estrelada | `P4/p17-stage-3` |
| Feira | toldos listrados, telhado de palha, banquinho | tarde azul | `P4/p3-real` (tem **moldura**: cortar), `P4/p10-real` |
| Moinho | torre de pedra e **roda d'água** na Vila do Moinho; moinho de vento em outras | sol dourado | `P2/p14-real`; de vento: `P5/p4-real` |
| Reino visto do alto | rio, pontes, feira, dois moinhos, palácio na colina | dia | `P5/p4-mapa-verde` e `-antes` |
| Rio | água em tiras de papel com brilho, pedras | mata de dia; noite | `P4/p14-stage-2`; `P5/p1-pano` |
| Estrada | curva em S subindo, cadeia ao lado | noite, lua, lanternas | `P5/p11-stage-2`; ocaso: `P5/p0-real` |
| Portão | arco de pedra, ferro com volutas, ameias, janela da Rainha | madrugada → sol | `P5/p12-real` → `P5/p12-amanhecer`; largo: `P5/p12-pano` |
| Floresta (Grande Carvalho) | tronco oco, mesa de tora, samambaias | raios dourados | `P1/p0-real`; noite: `P1/p11-real` |

Divergências **[F]**: palácio de torres azuis em `P5/p0-real` e bege nas outras; `P4/p17-stage-2` tem moinho de vento e `-3` não; em `P5/p11-stage-2` a cela aparece no chão e há outra janela no alto da torre.

## 4. Estilo
**[F]** Diorama de papel recortado em 3D. Texto-mestre em `arte4`, campo `estilo`; o essencial:
> handcrafted 3D paper cut-out diorama, layered textured matte craft paper, cotton fibers, visible paper thickness on cut edges, soft drop shadows between layers, deep theatrical stage depth, warm storybook lighting, NO black ink outlines, NO comic line art, NO text, full-bleed, no frame

**Na prática [F]**: cenário claramente de papel; rostos redondos, olhos grandes, quase de animação 3D. Papel mais visível em `P1/p9-real` e `P5/p11-stage-2`; mais liso em `P4/p17-real`. **[S]** Ancorar a textura nas duas primeiras e pedir "stop-motion paper puppets", para não virar 3D liso.

**Paleta medida (aproximada)**; no clipe, do azul frio ao ouro **[S]**
| Momento | Cores |
|---|---|
| Cela | pedra #354453, sombra #13181e, céu #20558c, pedra ao lampião #a98255 |
| Vila à noite | céu #243a58, lanterna #faefa6, madeira #5b3929, chão #caa779 |
| Estrada | noite #18232b, céu #334e6c, faixa verde #47884c |
| Amanhecer | sol #fffeee, céu #fee7b4, terra #ca9a68 |
| Mata | folha #2b411b, clareira #ead78b, água #8db5b7 |

**Proibido [F]** (`arte4`, `arte5`, `cad5` §1.7): contorno preto, letras legíveis, moldura, tochas (só lanternas fechadas), cocar ou pintura, armas na cena de festa, lanterna acesa na mão de criança pequena.

## 5. Motivos e rimas visuais
| Motivo | Já ilustrado [F] | Rima [S] |
|---|---|---|
| Janela | vela, `P4/p4-real`; grade, `P4/p17-real`; Rainha, `P5/p12-amanhecer` | mesma moldura: escrever → preso → ser ouvido |
| Rio | `P4/p14-stage-2`, `P5/p1-real` | rio de água → rio de lanternas ("rio de vaga-lumes", `html5`, Cap. 70) → mar de gente |
| Luz | vela, lampião, lanterna, sol | uma chama vira mil e vira sol |
| Mãos dadas | `P4/p17-stage-3`, `P6/p15-real` | uma mão → corrente de mãos |
| Pano verde | `P5/p2-real`, `P5/p4-mapa-verde` | broto verde → pano → faixa |
| Passarinho | `P4/p4-stage-2`; revoada, `P4/p15-real` | leva a canção para fora da grade |
| Pé e tambor | `P4/p17-stage-4`, `P5/p12-pano` | pé do guarda → passos → tambor |
| Lanças | cruzadas, `P5/p12-real`; de pé, `P5/p12-amanhecer` | X que se abre |
| **Gota, semente** | **não há imagem**; só no texto do Cap. 46 | criar: gota na janela, broto entre as pedras |

## 6. Canção × livro
Segundos: `robin-hood/audio/cancoes/esperancar-master.json`. Imagem: `html4` (Cap. 59) e `html5` (Cap. 71). Tudo **[F]**, menos a última coluna **[S]**.

| Tempo | Letra | No livro | Ideia fiel |
|---|---|---|---|
| **E1** 0–5,3 | Quando a noite… vila tão calada | `P4/p17-real` | lua na grade, rosto de Cauã; vila escura |
| 5,5–9,2 | corre o rio… terra bem molhada | ″ | rio à luz da lua; gota no parapeito |
| **E2** 10,4–14,8 | Nessa terra… sementinha lá no escuro | `P4/p17-stage-1` | Seu Juca tira a gaita; semente numa fresta |
| 15,1–19,9 | com a força… chão mais duro | ″ | broto entre as pedras; Grilo vê |
| **R1** 21,6–25,4 | Esperançar… não é sentar pra esperar | ″ | cabeças se erguem uma a uma |
| 25,4–29,5 | levantar, dar a mão, semear, caminhar | ″ | João levanta; mãos dadas; Tomé e a semente |
| 29,5–38,2 | gotinha… mar… Esperançar | ″ | anéis da gota viram roda de vozes; câmera sai pela grade |
| **E3** 38,8–43,2 | na feira… no moinho | `P4/p17-stage-2` | rabequeiro acende a praça; roda d'água, moleiro no ritmo |
| 43,2–48,2 | quem canta junto… nunca sozinho | ″ | flauta, tambor e crianças se juntam |
| **E4** 48,2–52,9 | trancar a janela… fechar o portão | `P4/p17-stage-3` | sombras de grade e portão; luz passa |
| 52,9–57,5 | não há grade nem muro que segure | ″ | voo por cima do muro com passarinhos |
| **R2** 59,7–67,4 | refrão | ″ | grande coro sob lanternas |
| 67,4–75,8 | gotinha… mar… Esperançar | ″ | do alto: lanternas como gotas que se unem |
| **Ponte** 75,8–85 | acorde sustentado, sem verso | `P4/p17-stage-4` | olhos brilhando na cela; pé do guarda |
| **85–89,5** | **silêncio** | (corte entre os livros) | Mariana ergue uma lanterna no escuro |
| 89,5–91 | entrada muito baixa | começo da P5 | outra lanterna, e outra |
| **E5** 91–95,7 | Sai o povo… de cada aldeia | `P5/p12-pano`, parte esquerda | portas se abrem; panos verdes |
| 95,7–100,4 | a verdade vai na frente… estrada cheia | ″ | Mariana com a bolsinha; rio de luzes |
| **E6** 100,4–104,6 | muros do palácio… portão vai abrir | pan até o portão | lanças cruzadas; Davi vê a mãe |
| 104,6–109,3 | povo canta junto… rei vai ouvir | ″ | Rainha à janela; bolinho cai da mão do rei |
| **R3** 109,3–126,5 | refrão | ″ | lanças ficam de pé; da cela, o bando canta |
| **E7** 127,8–132,8 | justiça no peito… em alegria | troca para `P5/p12-amanhecer` | rostos; Dona Rosa e Mariana |
| 132,8–137,5 | o sol brilha… novo dia | ″ | sol na colina, luz igual sobre todos |
| **R4** 137,5–151,7 | refrão | ″ | volta de cada rima: janela, mãos, broto, água |
| 151,7–158,1 | Esperançar (2×) | ″ | colina inteira; portão recebe o sol |
| 158,1–164,3 | acorde final; silêncio desde 161,5 | ″ | broto aberto na pedra; título |

**Medi no áudio [F]**: voz audível só a partir de ~0,8 s; silêncio de ~85 a 89,5 s; a música firma por volta de 91,5 s; som termina em ~161,5 s. As quatro batidas de tambor pedidas na ponte não se destacam na curva de volume: **conferir de ouvido**. Andamento pedido: 102 BPM; não medi. Ignorar os 96 BPM de `cad4` §1.5 (versão anterior).

## 7. Proteção da infância
**Regras [F]**: sem sangue, morte ou medo gratuito (`docs/arquitetura/PEDAGOGIA-E-ARTE.md` §3.6; `DIR` §4). Prisão com humor e esperança, captura sem violência (`PLANO` §2.5).

**Como a obra resolve [F]**: Grilo fica ao lado do pai e dos amigos; sem correntes; lampião aquece a cena; Bastião é amigável; guardas são filhos das aldeias; ninguém encosta no portão; crianças no meio, no colo ou nos ombros (`cad5` §1.7).

**Para o clipe [S]**
- Nunca Grilo sozinho, chorando ou agarrado à grade. Primeiro plano dele só com um adulto no quadro.
- Tristeza curta: na E2 já há um sorriso. Escuro sempre com um ponto quente; sem susto no silêncio de 85 s.
- Lanças só no portão, nunca apontadas; de pé até o fim do R3. Xerife e Gisberto fora, ou cômicos e de longe.

## 8. O que falta e o que vale para as outras obras
**Falta em Robin Hood [F]**
- Não existe `robin-hood/biblioteca/`; Dom Quixote e Viagem têm `biblioteca/referencias/`.
- Nenhuma folha de personagem em fundo neutro, com frente, perfil e costas.
- Sem imagem, entre as que olhei: gota, semente, broto, cela vazia, praça e estrada vazias à noite, vila às escuras.
- Quase tudo é plano aberto e frontal: faltam close, plano baixo e contraplano.

**Produzir primeiro [S]**: folhas de Cauã (sem alaúde), Grilo, Mariana (marcha), Seu Juca, Bastião, Dona Rosa, Davi; folha única dos outros quatro presos com alturas comparadas; cela, praça, estrada e portão vazios; gota, broto, lanterna, pano.

**Dom Quixote e Viagem**
- **[F]** DQ: recortes de personagens por estado, mas um só cenário (`dom-quixote/biblioteca/`). Aquarela; cenas com versão real e imaginada.
- **[F]** Viagem: 6 personagens e 11 cenários em `viagem-ao-centro-da-terra/biblioteca/referencias/`.
- **[F]** Nenhuma das duas tem canção gravada (só Robin Hood tem `audio/cancoes/`).

**Inventário antes de qualquer clipe [S]**
1. Canção: áudio final, minutagem por verso, silêncios medidos.
2. Lugar dela na história e o que o clipe pode revelar.
3. Elenco permitido por cena (evita Mariana na cela).
4. Figurino por momento, não só por personagem.
5. Imagem canônica de cada um, com idade e altura comparadas.
6. Imagens **proibidas** como referência, com o motivo.
7. Cenários vazios, com hora, luz e o que é fixo.
8. Texto-mestre de estilo, paleta medida, proibições.
9. Três a cinco motivos da letra: o que existe e o que falta desenhar.
10. Pontos sensíveis para a criança e como o livro os resolve.
11. Tabela verso × livro × ideia, aprovada pelo autor antes de gerar vídeo.
