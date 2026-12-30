# Parte 4 · @leitura-e-ciencia

Cada nota traz o campo, o trecho exato (**De**) e a troca pronta (**A**). `textos` = valor em espanhol. As notas da mesma página não se sobrepõem.

Páginas 04, 09, 14 e 16: o número de frases por parágrafo é obrigatório; as trocas o mantêm (conferido numa cópia, com todas aplicadas).

## Página 00

Sílabas conferidas: CAN • TOR, VER • DAD, CAN • CIÓN. Certas.

Nada a mudar.

## Página 01

Sílabas conferidas: DES • PEN • SA, CA • JÓN, GI • GAN • TE. Certas.

1. `texto` · os dois sujeitos primeiro, o «já não estavam» no fim: a criança espera demais pelo verbo. E o chapeuzinho vem antes do «como uma brincadeira».
   - **De:** El borrador del cartel, con su sello morado, y la carta de la barrera ya no estaban. Al lado, en equilibrio, como una broma, solo había un sombrerito minúsculo de papel.
   - **A:** ¡Ya no estaban ni el borrador del cartel, con su sello morado, ni la carta de la barrera! Al lado solo había un sombrerito minúsculo de papel, en equilibrio, como una broma.

2. `texto` · «de su puño y letra» é expressão de adulto, e «su» parece ser de «alguien»: a letra é do sheriff. **Prioridade**.
   - **De:** ¡Alguien tenía unas pruebas escritas de su puño y letra!
   - **A:** ¡Alguien tenía unas pruebas escritas con la letra del propio sheriff!

## Página 02

Sílabas conferidas: PA • LA • CIO, POR • TÓN, BOL • SA. Certas.

1. `texto` · um castelo que «hervía como una olla» se entende ao pé da letra; «patas arriba» é do glossário e continua as correrias do cap. 43.
   - **De:** Mientras el castillo del sheriff hervía como una olla,
   - **A:** Mientras el castillo del sheriff estaba patas arriba,

2. `texto` · decalque de «deixou com Robin».
   - **De:** y dejó con Robin las tres pruebas:
   - **A:** y le dejó a Robin las tres pruebas:

3. `texto` · o rei, que é o sujeito, só chegava depois de três pedaços, e colado na fala do guarda parecia que ele ainda falava. Duas frases, sujeito na frente. **Prioridade**.
   - **De:** Y allí dentro, detrás de sus cortinas de terciopelo, hundido entre cojines blanditos, el rey Ricardo no tenía ni idea de lo que pasaba fuera.
   - **A:** Dentro, el rey Ricardo estaba detrás de sus cortinas de terciopelo, hundido entre cojines blanditos. ¡No tenía ni idea de lo que pasaba fuera!

## Página 03

Sílabas conferidas: CAN • TOR, LA • ÚD, CAN • CIÓN. Certas.

1. `texto` · «bullía» é palavra de livro; o português diz «cheia de gente» de um jeito que se vê.
   - **De:** Pero, muy lejos de allí, un mercado lleno de colores bullía de gente.
   - **A:** Pero, muy lejos de allí, había un mercado de mil colores, lleno de gente.

2. `texto` · «compás» a criança conhece como o instrumento de desenhar círculos; o português diz «ritmo».
   - **De:** ¡la plaza entera dio palmas al compás y cantó con él!
   - **A:** ¡la plaza entera dio palmas al ritmo y cantó con él!

## Página 04

Sílabas conferidas: PA • JA • RI • TO, VE • LA, SE • MI • LLA. Certas.

A rima dos cartões 2 e 3 (ITO, ÓN) funciona em todos os países.

1. `texto` · mais de quarenta palavras até «esperanzar», que é a ideia do livro. Mesma informação, mais curta, ainda numa frase só (a página exige o mesmo número de frases). **Prioridade**.
   - **De:** Quería hacer un poema con algo que le había oído una vez a un viejo sabio, venido de una tierra lejana de cocoteros muy altos: que la esperanza también puede echar a andar, ¡y que entonces se llama esperanzar!
   - **A:** Quería hacer un poema con una idea de un viejo sabio, que venía de una tierra lejana de cocoteros muy altos: poner en marcha la esperanza, ¡o sea, esperanzar!

2. `cartoes` · rima nova (glossário §12). Trocar **inteiro** o item de `id` `vela` por este; a certa continua em 2º lugar, e nenhuma das outras termina em *-na*. **Prioridade**.

```json
{
  "id": "vela",
  "emoji": "🕯️",
  "rima": "ANA",
  "frase": "¡Una vela en la VENTANA brilla hasta la ___!",
  "opcoes": [
    {
      "texto": "NOCHE",
      "dica": "¿Hasta la noche? ¡Pero si ya es de noche! Además, noche no rima con ventana. Ventana termina con el sonido ana… ¿Qué otra palabra termina en ana?"
    },
    {
      "texto": "MAÑANA",
      "certa": true
    },
    {
      "texto": "PUERTA",
      "dica": "¿Hasta la puerta? Hasta allí llega la luz, es verdad, pero puerta no suena como ventana. ¡Busca una palabra que termine en ana!"
    }
  ],
  "pista": "Escucha el versito de Cauá: Una vela en la ventana brilla hasta la… ¿Qué palabra rima con ventana?",
  "fala": "¡Una vela en la ventana brilla hasta la mañana! Ventana, mañana: ¡riman!"
}
```

3. `textos` · o selo acompanha o cartão novo.
   - **De:** 🕯️ ¡Brilla la vela, sonríe la abuela!
   - **A:** 🕯️ ¡Una vela en la ventana, encendida hasta la mañana!

4. `textos` · «el poema de esperanzar» parece frase inacabada; com aspas, vê-se que é o nome.
   - **De:** 🎶 ¡Nace el poema de esperanzar!
   - **A:** 🎶 ¡Nace el poema «Esperanzar»!

## Página 05

Sílabas conferidas: BA • RÓN, REI • NA, MO • LI • NO. Certas.

1. `titulo` · «es quien cobra» não deixa ver a injustiça; assim fica o contraste que o texto explica no fim.
   - **De:** Cuando quien más tiene es quien cobra
   - **A:** Cuando quien más tiene cobra en vez de pagar

2. `texto` · «todo el peso»: peso de quê? Diga que é o imposto.
   - **De:** A la semana siguiente, todo el peso cayó sobre la gente que trabajaba muy duro.
   - **A:** A la semana siguiente, el nuevo impuesto cayó sobre la gente que trabajaba muy duro.

## Página 06

Sílabas conferidas: CA • MI • NO, VER • DAD, MO • NE • DAS. Certas.

1. `texto` · «se bamboleaba» não é palavra de 6 anos; «balançava» é.
   - **De:** se bamboleaba por el
   - **A:** se balanceaba por el

## Página 07

Sílabas conferidas: CAM • PE • SI • NA, CA • RRO, AL • MUER • ZO. Certas.

1. `texto` · na gravura (e na lógica) quem puxa a carroça é a mula; assim como está, doña Rosa puxa as duas. **Prioridade**.
   - **De:** Tiraba de una mula mansa y de un {{CARRO|CA • RRO|🪵}} vacío, pero lleno de remiendos:
   - **A:** Llevaba una mula mansa, que tiraba de un {{CARRO|CA • RRO|🪵}} vacío y lleno de remiendos:

## Página 08

Sílabas conferidas: CO • SE • CHA, TIE • RRAS, DEU • DA. Certas.

O capítulo novo troca também o título: se a nota 1 for aceita, acertar «terras penhoradas» no glossário §12.

1. `capitulo` · «prenda», para a criança, é roupa ou jogo de prendas. A garantia se explica no texto (nota 3).
   - **De:** Tierras en prenda
   - **A:** Las tierras del río, en peligro

2. `texto` · trinta e tantas palavras com a exclamação aberta no meio. Duas frases.
   - **De:** Doña Rosa dejó la cuchara y se lo contó: el río había crecido tanto que se salió de las orillas ¡y se llevó toda la
   - **A:** Doña Rosa dejó la cuchara y se lo contó. ¡El río había crecido tanto que se salió de las orillas y se llevó toda la

3. `texto` · sem entender «garantía», a criança perde o capítulo inteiro (por que o barão quer que não paguem). Diga o trato com palavras de todo dia. **Prioridade**.
   - **De:** Como garantía, le ofrecieron sus buenas {{TIERRAS|TIE • RRAS|🌿}} de la orilla del río, que valían mucho más.
   - **A:** Y le prometieron que, si no le pagaban, se quedaría con sus buenas {{TIERRAS|TIE • RRAS|🌿}} de la orilla del río. ¡Y esas tierras valían mucho más!

## Página 09

Sílabas conferidas: CUEN • TA, RE • CI • BO, TES • TI • GOS. Certas.

Atividade conferida: CUEN • TA, PA • GA • DA, RE • CI • BO; nenhuma pegadinha é homófona da certa com seseo.

1. `texto` · «muy callado» e «calado» na mesma frase se confundem ao ouvido e ao ler.
   - **De:** con un sombrero sencillo calado hasta los ojos
   - **A:** con un sombrero sencillo que casi le tapaba los ojos

2. `texto` · «su amigo» e «él» se embaralham: quem come e quem resmunga? Continua numa frase só. **Prioridade**.
   - **De:** A la mesa, llena de comida, el barón tenía de invitado al sheriff, y, mientras su amigo comía, él refunfuñaba que le habían robado en el bosque.
   - **A:** El barón tenía al sheriff de invitado en su mesa llena de comida, y, mientras el sheriff comía, el barón refunfuñaba que le habían robado en el bosque.

3. `texto` · «con todos los vecinos» ficava longe do verbo e parecia da dívida. Continua numa frase só, com as palavras-chave na mesma ordem.
   - **De:** el papel que demostraba que la deuda estaba pagada, con todos los vecinos como {{TESTIGOS|TES • TI • GOS|🗣️}}.
   - **A:** el papel que demostraba que la deuda estaba pagada, ¡y todos los vecinos fueron {{TESTIGOS|TES • TI • GOS|🗣️}}!

4. `texto` · sujeito trocado: depois de «¡Corred, guardias!», quem desaparece parecem os guardas.
   - **De:** Demasiado tarde: ¡ya desaparecían entre los árboles!
   - **A:** Demasiado tarde: ¡Juan y doña Rosa ya desaparecían entre los árboles!

## Página 10

Sílabas conferidas: CAR • TEL, CAR • CA • JA • DA, TOR • NE • O. Certas.

1. `texto` · a explicação separava «un pregonero» do verbo. Duas frases curtas.
   - **De:** un pregonero, el mensajero que lee en voz alta los avisos del reino, se subió a una caja.
   - **A:** un pregonero se subió a una caja. Era el mensajero que leía en voz alta los avisos del reino.

## Página 11

Sílabas conferidas: TE • SO • RO, PRE • MIO, DU • DA. Certas.

1. `texto` · «se escabulló» quer dizer que ele foi embora, e ele continua ali, falando.
   - **De:** El sheriff tragó saliva y se escabulló como pudo:
   - **A:** El sheriff tragó saliva y buscó una excusa a toda prisa:

## Página 12

Sílabas conferidas: DE • CRE • TO, PRO • HI • BI • DO, SIL • BI • DO. Certas.

1. `texto` · «la Corona» como «o reino» é ideia de adulto; com «su corona», a criança vê a coroa do rei e entende a ofensa.
   - **De:** convenció al rey de que la canción le faltaba al respeto a la Corona.
   - **A:** convenció al rey de que la canción era una falta de respeto a su corona.

## Página 13

Sílabas conferidas: RAS • TRE • A • DOR, HUE • LLA, RA • MA. Certas.

1. `texto` · «dar con» é expressão difícil; o português diz «achar».
   - **De:** Para dar con gente tan lista en el bosque,
   - **A:** Para encontrar a gente tan lista en el bosque,

2. `texto` · «su escondite»: do cantor ou da banda?
   - **De:** ¡y así descubres su escondite!
   - **A:** ¡y así descubres el escondite de la banda!

## Página 14

Sílabas conferidas: CA • LLE • JÓN, BOS • QUE, BA • RRO. Certas.

Atividade conferida: CALLEJÓN, BOSQUE e BARRO não dependem de ll/y nem de z/s.

1. `texto` · dois «en» na mesma frase (no caminho… no barro). Continua numa frase só.
   - **De:** los dos habían dejado en el sendero húmedo dos pares de huellas, bien hondas, en el {{BARRO|BA • RRO|👣}}.
   - **A:** los dos habían dejado dos pares de huellas bien hondas en el {{BARRO|BA • RRO|👣}} del sendero húmedo.

2. `cartoes` (item lama, campo `frase`) · o cartão aparece sozinho, sem o texto: «sus» não tem dono. (Copiei com o nome do campo, porque a pergunta está em `frase` e em `pista`.)
   - **De:** "frase": "¿Dónde se quedan marcadas sus huellas?"
   - **A:** "frase": "¿Dónde se quedan marcadas las huellas de los dos?"

3. `cartoes` (item lama, campo `pista`) · a mesma troca, na `pista`.
   - **De:** "pista": "¿Dónde se quedan marcadas sus huellas?"
   - **A:** "pista": "¿Dónde se quedan marcadas las huellas de los dos?"

## Página 15

Sílabas conferidas: BAN • DA • DA, COR • NE • TA, CER • CO. Certas.

1. `texto` · «la bolsa de cuero de las pruebas» empilha dois «de».
   - **De:** la bolsa de cuero de las pruebas:
   - **A:** la bolsa de cuero donde llevaba las pruebas:

2. `textos` · «bandada» e «banda» na mesma legenda parecem a mesma palavra; a criança que está aprendendo a ler troca uma pela outra.
   - **De:** 🐦 ¡La bandada despierta a la banda antes del cerco!
   - **A:** 🐦 ¡Los pajaritos despiertan a la banda antes del cerco!

## Página 16

Sílabas conferidas: A • RRO • YO, RAS • TRO, PRI • SIÓN. Certas.

Atividade conferida: MARIAN / HUYE / POR EL / ARROYO; intrusa SENDERO.

1. `texto` · «asintió» não é palavra de 6 anos. Mesma frase, âncoras intactas.
   - **De:** Robin miró a su amiga y asintió con firmeza:
   - **A:** Robin miró a su amiga y le dijo que sí con la cabeza:

2. `textos` · a palavra não deixa pegadas; o lugar, sim. O pedido fica claro e não entrega a resposta.
   - **De:** Atención: una palabra sobra, porque dejaría huellas.
   - **A:** Atención: sobra una palabra, ¡la del lugar donde quedarían las huellas!

3. `cartoes` (item pelo, campo `dica`) · lida em voz alta, «¡Por el va justo antes…!» parece uma frase quebrada.
   - **De:** ¡Por el va justo antes del lugar!
   - **A:** ¡Las palabritas «por el» van justo antes del lugar!

## Página 17

Sílabas conferidas: CEL • DA, CO • RO, ES • PE • RAN • ZAR. Certas.

1. `texto` · o guarda, que é a graça do fim, só aparecia depois de dois pedaços, e o verbo depois de quatro; e «compás» como na pág. 03. **Prioridade**.
   - **De:** Y fuera, sentado con la llave en el cinturón, el guardia de la cárcel, sin darse ni cuenta, empezó a llevar el compás con el pie: ¡tum, tum, tum!
   - **A:** Y fuera estaba sentado el guardia de la cárcel, con la llave en el cinturón. Sin darse ni cuenta, empezó a seguir el ritmo con el pie: ¡tum, tum, tum!

## Geral

`geral.json` lido: nada a mudar.
