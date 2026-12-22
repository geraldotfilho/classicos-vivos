# Parte 5 — canções em inglês (`@letrista-en`, 2026-12-22)

**Letras aprovadas pelo humano e gravadas em 2026-12-22**, uma tomada de cada pela API (situação e arquivos em [`../CANCOES.md`](../CANCOES.md)). O texto abaixo é a proposta original; onde diz "nada gerado" ou "pendente", já foi feito.

Princípios (os mesmos do Livro 4, [`../parte-4/cancoes-en.md`](../parte-4/cancoes-en.md)): letra **nova** em inglês britânico, com o mesmo sentido, imagens e lições da portuguesa, não tradução palavra por palavra; versos curtos de 7–8 sílabas, ritmo trocaico regular (o par inglês da redondilha maior), rimas emparelhadas como no português (AABB), refrão que uma criança de 6–8 anos repete depois de ouvir uma vez. Glossário: *Mr Juca*, *Bastian*, *Marian*, *the band*, *cell*, *harmonica* (gaita, P4 p17), *green cloth* (incontável quando genérico, P5 p00), *fairness* (justiça no hino). Cada canção tem a mesma estrutura e o mesmo número de versos da portuguesa, porque o controlador da página mostra os versos um a um (`versos`).

---

## 1. *The Harmonica Blues* (pág. 7, Cap. 66) — *O Blues da Gaita*

Título igual ao já publicado em `assets/js/i18n-site.js` (`rh5Desc`). 16 versos, como o português.

**(Verse 1)**
Sun came in the window, bright,
filled our little cell with light!
Mr Juca, basket man,
play harmonica with our band!

**(Chorus)**
Play, harmonica, high and low,
so the fear will never grow!
Clap your hands and don’t you stop:
justice will come out on top!

**(Verse 2)**
Green cloth tied on every stall,
even the cow’s tail — best of all!
And the band smiled, everyone:
Marian did it — job well done!

**(Final chorus)**
Play, harmonica, high and low,
so the fear will never grow!
Clap your hands and don’t you stop:
justice will come out on top!

*Notas.*
- **Estrofe 1.** *Sol entrou pela janela, clareando nossa cela* → *Sun came in the window, bright, / filled our little cell with light!* (mesma imagem, rima *bright / light*). *Mestre cesteiro* → *basket man*: cabe no verso e a criança entende na hora; a prosa pode dizer *basket-maker* sem conflito. *Toca gaita, companheiro!* → *play harmonica with our band!*: o *companheiro* vira “um dos nossos”, e *band* é ao mesmo tempo o bando e a banda que se forma na cela (Cauã, a gaita, as palmas, o violãozinho de Bastian). *Play harmonica* sem artigo, como o britânico diz *play guitar*.
- **Refrão.** *Pro medo nunca crescer* → *so the fear will never grow!*, o mesmo verbo da fala de Mr Juca na prosa (*I play so the fear won’t grow*). *Pra valer* → *high and low* (toca com tudo, do grave ao agudo da gaita). *A justiça vai ganhar* → *justice will come out on top!* (*come out on top* = vencer, expressão do dia a dia britânico, rima com *don’t you stop*). Aqui fica *justice*, a palavra que a criança conhece para *justiça* como coisa que vence; no hino ficou *fairness* porque lá é sentimento (*no peito*).
- **Estrofe 2.** *Pano verde na barraca, até no rabo da vaca!* → *Green cloth tied on every stall, / even the cow’s tail — best of all!*: *tied* e *even* ecoam a fala de Bastian na prosa; *best of all* guarda a graça de o rabo da vaca ser o ponto alto. *Green cloth* incontável, como manda o glossário quando o português é genérico. *Nosso bando já sorriu: Mariana conseguiu!* → *And the band smiled, everyone: / Marian did it — job well done!* (*job well done* é o elogio que toda criança britânica ouve na escola).
- **Métrica.** Todos os versos com 7 sílabas, menos três de 8 (*play harmonica with our band*, *play, harmonica, high and low*, *even the cow’s tail — best of all*), que no shuffle do blues cabem com uma sílaba a mais no tempo fraco. *Harmonica* (har-MON-i-ca) cai com o acento em *MON*.

**Ficha musical (música nova, mesmo espírito)**
- Estilo: blues acústico infantil, improvisado e alegre na cela de pedra; clima de roda, de quem toca para espantar o medo, nunca triste nem arrastado.
- Tom e andamento: Mi maior (E major, blues com gaita diatônica em Lá na segunda posição), 4/4 em *shuffle* (swing de colcheias em tercina), ~100 BPM; um verso por compasso, como na gravação portuguesa.
- Instrumentos: gaita diatônica (Mr Juca) com *bends* simples na introdução, respondendo à voz entre os versos e num pequeno solo no meio; palmas do bando no 2 e no 4 (entram no Chorus e não param mais); violãozinho acústico pequeno (*small parlour guitar*, Bastian) fazendo o *shuffle*; estalar de dedos de Cauã no começo; nada de bateria, baixo elétrico ou guitarra elétrica.
- Voz: Cauã, tenor jovem-adulto caloroso, com sorriso na voz, dicção britânica clara, leve sabor de blues sem sotaque americano forçado; o bando responde no refrão (pequeno coro de ~6 vozes, adultos e crianças).
- Duração: ~1 min 05 s.
- Estrutura (a minutagem nova refaz `versos`): Intro (~10 s: estalos de dedo, violãozinho e gaita) → Verse 1 → Chorus → **solo de gaita (~8–10 s)** → Verse 2 → Final chorus → Outro (~3 s, frase final da gaita e uma última palma).
- Bloco para o Lyria: `Cheerful acoustic children's blues, improvised in a sunny stone prison cell, E major, 4/4 shuffle with swung eighths, 100 BPM, about 65 seconds. Warm young adult male tenor with a smile, clear British English diction, light bluesy phrasing, no forced American accent. Sing the English lyrics exactly as written, one line per bar. Finger snaps, small parlour acoustic guitar playing a gentle shuffle and a diatonic harmonica with simple bends in the 10-second intro; harmonica answers the voice between lines; small group of adults and children clapping on 2 and 4 and singing along in the choruses; 8-second harmonica solo between the first chorus and Verse 2. No drum kit, no electric instruments. Happy, brave, never sad.`

### Versos que a prosa da pág. 7 ecoa

Conferido com a página fechada (`en/pagina-07.json`, `@revisor-final-en`); o título da página, *In the Cell, the Fear Won’t Grow*, repete *fear* e *grow* da s9.

| Frase (pt) | Português | Proposta em inglês (eco da letra) |
| :--- | :--- | :--- |
| s1 | *De manhã, o sol entrou pela janelinha da cela de pedra.* | *In the morning, the sun came in through the little window of the stone cell.* (a letra: *Sun came in the window, bright, / filled our little cell with light!*) |
| s5 | *Sou cesteiro da feira, menino.* | *“I make baskets for the market, lad.”* (página fechada); a letra diz *basket man*, sem conflito |
| s9 | *— Eu toco para o medo não crescer.* | *“I play so the fear won’t grow.”* (a letra intensifica para *so the fear will never grow!*, como o português passa de *não* para *nunca*; manter **fear** e **grow** na prosa) |
| s13–s14 | *Lá fora, andam amarrando pano verde em tudo! Até no rabo da vaca da vizinha!* | *“Out there, they’re tying green cloth on everything! Even on the tail of next door’s cow!”* (página fechada; *next door’s* em vez de *the neighbour’s*) (glossário P5 p00: *tying green cloth on everything*; a letra: *Green cloth tied on every stall, / even the cow’s tail*) |
| s15 | *só podia ser Mariana!* | *it had to be Marian!* (a letra fecha com *Marian did it*; não precisa citar) |
| s16 | *o violãozinho que guardava no corredor* | *the little guitar he kept in the corridor and joined the two of them in a song* (página fechada; *guitar*, nunca *lute*, que é só o alaúde de Cauã; a ficha pede *small parlour guitar*) |

Rótulo do botão: *Ouvir o Blues da Gaita* → **Listen to the Harmonica Blues**.

---

## 2. *Hope Is a Doing Word*, Parte 2 (pág. 12, Cap. 71) — *Esperançar*, Parte 2

**Pendente de aprovação: é a mesma letra proposta com o Livro 4** ([`../parte-4/cancoes-en.md`](../parte-4/cancoes-en.md) §3, Claude Doc das canções do Livro 4). Se o humano mudar o refrão lá, muda aqui também (e nas citações das págs. 1, 3 e 5 desta Parte, ver `../CANCOES.md`). Mesma faixa única do Livro 4; este é o recorte que começa nas 4 batidas de tambor.

**(Verse 5 — the people’s march)**
Out come people, not afraid,
every village, every door;
truth goes marching at the front,
and our road fills more and more!

**(Verse 6 — the palace walls)**
Up beside the palace walls,
that big gate will have to swing:
when the people sing together,
even the king will hear us sing!

**(Chorus 3)**
Hope, hope, it’s a doing word,
it isn’t sit-and-wait:
it’s standing up, it’s holding hands,
it’s planting seeds and marching straight!
Alone, I’m just a drop of rain,
together, we’re the sea!
Hope, hope — come and hope with me!

**(Verse 7 — sunrise)**
All with fairness in their hearts
march together, full of cheer;
and the sun shines on us all —
soon a brand-new day is here!

**(Chorus 4 + coda)**
Hope, hope, it’s a doing word,
it isn’t sit-and-wait:
it’s standing up, it’s holding hands,
it’s planting seeds and marching straight!
Alone, I’m just a drop of rain,
together, we’re the sea!
Hope, hope — come and hope with me!
Hope, hope — come and hope with me!

### Conferência contra os versos portugueses da pág. 12 (`CANCOES[12]` em `robin-hood/parte-5.html`)

- **Contagem**: 27 versos em português e 27 em inglês, na mesma ordem: Estrofe 5 (4) + Estrofe 6 (4) + Refrão 3 (6 + o *Esperançar, esperançar!* solto aos 36,2 s = 7) + Estrofe 7 (4) + Refrão 4 (6) + coda (2 *Esperançar, esperançar!*) = 27; no inglês, o verso solto e a coda são *Hope, hope — come and hope with me!* (o 7º verso do refrão, cantado duas vezes no fim). O `versos` inglês do controlador fica com uma linha por verso, como o português.
- **Imagens, na mesma ordem**: povo sem medo vindo de cada aldeia (*every village*; *every door* é o único acréscimo, para a rima com *more and more*, e cabe na cena de vizinhos saindo de casa); a verdade na frente; a estrada cheia; os muros do palácio e o portão que vai ter de abrir (*that big gate will have to swing*); o rei que vai ouvir (*even the king will hear us sing*, que a prosa confirma na s12: o rei acorda com o canto); justiça no peito (*fairness in their hearts*), marcha alegre, o sol para todos (casa com a s14, o povo *esperando o SOL*) e o dia novo.
- **Precisa mudar?** Não. A letra serve à pág. 12 como está. Duas observações para quem aprovar, sem proposta de troca: (1) *that big gate will have to swing* promete o que a pág. 13 cumpre; na pág. 12 o portão ainda está fechado (*por enquanto*), o que é coerente com o futuro *will have to*; (2) *Out come people, not afraid* poderia ser *Out come people, unafraid*, mas *not afraid* é mais fácil de ler e cantar aos 6–8 anos, então fica.

**Ficha do recorte (mesma faixa, sem geração nova)**
- Origem: a faixa única de *Hope Is a Doing Word* gerada para o Livro 4 (ficha em `../parte-4/cancoes-en.md` §3). Não se gera nada para a Parte 5: corta-se a Parte 2 da mesma gravação, como `esperancar-p5.mp3` sai de `esperancar-master.mp3` a partir de 89,5 s.
- Ponto de corte: **na primeira das 4 batidas firmes de tambor grave** que ligam a Parte 1 à Parte 2 (Ré maior, 96 BPM: as 4 batidas duram ~2,5 s, e o Verse 5 entra logo depois, como em português, onde o primeiro verso entra a 1,46 s). Começar na primeira batida faz o som casar com a s16 da prosa (o juiz ergue o tambor: quatro batidas) e com a palavra *tambor* da animação.
- Fim: a faixa inteira até a batida final de tambor e o toque de sino da coda (~1 min 20 s + 2,5 s de batidas), com *fade-out* curto só se sobrar ruído.
- Arquivo e minutagem: `esperancar-p5.en.mp3` (nome a confirmar pelo coordenador); a minutagem nova (Whisper) refaz `versos` e as etapas do palco da pág. 12 (`desenharP12`) que dependem do tempo.
- Rótulo do botão: *Ouvir o Hino Esperançar* → **Listen to the Hope Song** (igual à P4 p17).

### Versos que a prosa da pág. 12 pode citar

A prosa portuguesa da pág. 12 **não cita versos**: o refrão é cantarolado de boca fechada (s9) e a colina *começou a cantar* (s17). Para não inventar, a prosa inglesa também não cita; ficam só os ecos abaixo.

| Frase (pt) | Português | Proposta em inglês |
| :--- | :--- | :--- |
| s9 | *alguém começou a cantarolar o refrão, de boca fechada* | *someone began to hum the chorus, with their mouth closed* (sem palavras, como no português) |
| s14 | *o povo ficou firme, de mãos dadas, esperando o SOL* | *holding hands* ecoa o refrão (*it’s holding hands*); *waiting for the SUN* ecoa o Verse 7 (*the sun shines on us all*) |
| s16 | *o juiz ergueu o tambor: tum, tum, tum, tum!* | *the judge raised his drum: rum, tum, tum, tum!* (quatro batidas, como as 4 da faixa; família do *rum-tum-tum* do glossário, P2 p04–p05; decisão final do tradutor/revisores) |
| s17 | *E a colina inteira começou a cantar.* | *And the whole hill began to sing.* (sem citação; se os revisores quiserem uma, só o 1º verso do refrão, *“Hope, hope, it’s a doing word!”*, como nas págs. 1, 3 e 5) |
| capítulo | *Esperançar: o Portão* | **Hope Is a Doing Word: The Gate** (o capítulo da P4 p17 é *Hope Is a Doing Word*) |

---

## 3. Para o coordenador

- `../CANCOES.md`: linha de *O Blues da Gaita* passa a 📝 proposta (letra e ficha); a da Parte 2 de *Hope Is a Doing Word* continua 📝 (feita com a P4, conferida aqui) e ganha a ficha do recorte.
- Controlador da Parte 5: copiar o molde `IDIOMAS_CANCAO` da Parte 4 quando as gravações inglesas existirem (`src`, `versos`; na pág. 12, também as etapas do palco). Até lá, a página inglesa toca as gravações portuguesas com o rótulo *(in Portuguese)*.
- As duas canções vão no mesmo Claude Doc para aprovação, ou num Doc da Parte 5 que aponte para o do Livro 4 no caso do hino, para o humano não aprovar a mesma letra duas vezes com textos diferentes.
