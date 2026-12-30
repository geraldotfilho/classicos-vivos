# Caderno — Robin Hood, Parte 6: O Hóspede Encapuzado e as Novas Leis

Arquivo: `robin-hood/parte-6.html` (**publicada** em 2026-12-15) · Trecho de referência: Pyle 21 (*King Richard cometh to Sherwood*) · *Gest* fyttes 7–8 (o rei disfarçado como hóspede) · adaptação (pilar 3, justiça restaurativa e final institucional) · Nossos capítulos: **72 a 86** (Capa + 15 capítulos = 16 páginas)
Plano: [`../PLANO-ROBIN-HOOD.md`](../PLANO-ROBIN-HOOD.md) (§2.3 e §5.1, itens 16 e 17) · Receita: [`../receitas/ROBIN-HOOD.md`](../receitas/ROBIN-HOOD.md) · Diretrizes: [`../DIRETRIZES_ROBIN_HOOD.md`](../DIRETRIZES_ROBIN_HOOD.md) · Pesquisa: [`../pesquisa/ROBIN-HOOD.md`](../pesquisa/ROBIN-HOOD.md) · Parte anterior: [`robin-hood-parte-5.md`](robin-hood-parte-5.md)

> ✅ **Parte publicada.** O que ela tem hoje (texto, narração, idiomas) está na tabela da [`RETOMADA.md`](../RETOMADA.md) §1. As fases e situações abaixo registram cada momento da produção.

| Fase | Situação | Data | Commit/PR | Gasto |
| :--- | :--- | :--- | :--- | :--- |
| 0/1a Escaleta **só de enredo** (receita geral §5) | ✅ **aprovada pelo humano** (15 capítulos, 72–86 = 16 páginas) | 2026-12-13 | — | US$ 0,00 |
| 2 Atividades (`@alfabetizacao`, sobre a escaleta aprovada) | ✅ **4 atividades aprovadas** (`escolha` rima, `silabas`, `completar` dígrafos, `ordem` + distratora) | 2026-12-13 | `feat/robin-hood-parte-6` | US$ 0,00 |
| 1b Redação dos capítulos (Caps. 72–86) | ✅ **16 páginas redigidas, lapidadas, auditadas e montadas em `robin-hood/parte-6.html` (`rascunho: true`)** | 2026-12-13 | `feat/robin-hood-parte-6` | US$ 0,00 |
| 2c Canção nova da P6 (hino em 2 partes em ritmo de frevo, Caps. 85–86; reservada para o humano pensar e refinar **após** a escrita dos textos) | ⬜ (reservada ao autor humano) | — | — | — |
| 3–4b Ilustrações (Nano Banana 3), animações (capricho especial nos Caps. 85–86) e QA | ✅ **31/31 WebPs Estilo C (100% aprovadas na 1ª tentativa), 48/48 hotspots, animações + `<canvas>` P14–P15 e QA Playwright 0 erros** | 2026-12-14 | `feat/robin-hood-parte-6` → `main` | US$ 0,76 (`0,7575`) |
| 5 Leitura em família + 6 Narração PT-BR e publicação | ⬜ | — | — | — |

---

## 1.0 Ponte com a Parte 5

Texto final da P5 lido (receita geral, fase 1.0), com atenção aos Caps. 67–71:

- **Cap. 71** termina ao amanhecer: o **portão ainda fechado**, Mariana e Dona Rosa do Prado diante de **Davi** e do outro guarda, a **multidão** cantando na colina, as **lanças ficando de pé** uma a uma (os guardas reconhecem as famílias), a **Rainha Leonor** escutando da janela alta, o **rei acordando** com o canto (o bolinho de mel cai: *pof!*) e o juiz puxando o tambor.
- **O bando continua na cela** (Cap. 70: viu as lanternas passando ao pé da cadeia; Bastião acenou para a família na multidão). Cauã está **sem o alaúde** desde a captura (P4).
- **A capa roxa do Xerife** voltou da lavanderia no **Cap. 67** com **cheirinho de cavalo molhado** — gancho direto para a descoberta dele escondido no Cap. 78.
- **A Rainha** já está convencida (Cap. 68) de que o Xerife enganou o rei; tentou contar e ouviu *"Depois da festa, querida"*. O **mordomo** do Xerife já contou a confissão (Caps. 67–68) e é testemunha na P6. O recibo de Tainá (Cap. 68) fica fora da P6 (a P5 não muda).
- **O decreto sem carimbo** (Cap. 69): o rei rabiscou a assinatura de olhos fechados nas almofadas e o Xerife bateu o carimbo roxo sem tinta. Serve tanto de contraste com a carta da barreira (que tem o carimbo roxo **com** tinta) quanto de prova da omissão do rei (*"tudo tinha a assinatura dele!"*, Cap. 79).
- **As provas** seguem na bolsinha de Mariana: rascunho do cartaz, carta da barreira e o documento assinado por **Mestra Helena** (P3), que guarda a Flecha de Ouro no cofre.
- **Gisberto** fechou seu arco no brejo do sapo (Cap. 60) e **fica fora da P6**.
- **O Grande Carvalho** continua sagrado e preservado (Issue #91): a festa final acontece no palácio aberto ao povo, não no esconderijo.

---

## 1. Escaleta de enredo (✅ aprovada pelo humano em 2026-12-13)

Só enredo (receita geral §5); as atividades vêm na fase 2, com o `@alfabetizacao`. **A Rainha Leonor, Grilo, Lady Mariana e Dona Rosa do Prado conduzem a virada moral e institucional da obra**: devido processo até para o Xerife, responsabilidade e renúncia do Rei em favor da Rainha (aclamada pelo povo), justiça restaurativa no lugar de vingança (*reparação + novo combinado*), reforma tributária e agrária das terras improdutivas, peritos independentes, estado social, parlamento e dois capítulos finais de festa popular com reparação prática e hino em duas partes em ritmo animado tipo frevo.

| Pág. | Cap. | Título provisório | O que acontece | Marco (plano §2.3) | Canção |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 0 | — | **Capa** | *"Nesta parte…"*, sem estragar surpresas. | — | |
| 1 | 72 | **Lanças de Pé** | Continua a manhã do Cap. 71. O Xerife manda os guardas dispersarem o povo, e ninguém se mexe. Corre ao rei: *"É uma revolta!"* A Rainha Leonor o corta: *"Não é revolta. É gente querendo ser ouvida."* | 1 | |
| 2 | 73 | **O Plano da Rainha** | **A ideia é dela.** Conta ao rei o que ouviu da cozinha, da lavanderia e do mordomo, que repetiu a confissão do Xerife. Propõe que ele veja tudo com os próprios olhos, *"sem coroa e sem Xerife"*, e pede a Tonho uma capa com capuz. Enquanto o rei sai, ela segura o Xerife: *"O rei está descansando. Não incomode."* | 2 | |
| 3 | 74 | **O Hóspede da Cela** | O rei sai pela porta da cozinha (Dona Celeste abre) e **vai primeiro à cadeia**. Bastião deixa entrar *"um visitante"*. Mesmo presos, os amigos o recebem como hóspede (o banquete de Pyle 21 em versão de cela): dividem o pão, Seu Juca toca a gaita e Robin conta a verdade sobre a flecha. Robin: *"Quem tem as provas é Mariana."* | 2 | |
| 4 | 75 | **Subindo com o Povo** | **Depois da cela**, o rei sobe a colina por trás da multidão. Dona Nina lhe dá pão quentinho e um pano verde; ele ouve sobre o imposto dobrado e os presos sem prova. Primeira caminhada sem almofadas (os pés doem, humor). Chega ao portão **do lado do povo**. | 2 | |
| 5 | 76 | **O Capuz Cai** | Do alto do muro, o Xerife grita *"Prendam todos!"*. O homem de capuz sobe no caixote do pregoeiro e tira o capuz: é o rei! A Rainha manda abrir o portão por dentro; o rei manda soltar o bando (a chave de Bastião: *tlim, tlim*) e **Mariana reencontra os amigos**. | 3 | |
| 6 | 77 | **As Provas na Mesa** | O rei pede que a Rainha conduza o julgamento, *"porque ela sabe ouvir"*. A regra dela: *"Canção não é prova. O que vocês têm para mostrar?"* Mariana abre a bolsinha com a carta da barreira (o carimbo roxo **com** tinta, ao contrário do decreto do Cap. 69) e o rascunho do cartaz; Mestra Helena traz a Flecha de Ouro do cofre (com a comprovação assinada na P3), confirmada pelo juiz do torneio, pelos guardas da fita e pelo mordomo. A farsa desmorona — e, quando olham para o lado, a cadeira do Xerife está vazia! | 4 | |
| 7 | 78 | **Cheiro de Cavalo Molhado** | O Xerife tenta se esconder no palácio, mas é descoberto atrás das cortinas pelo cheiro da sua capa roxa (o cheiro de cavalo molhado do Cap. 67!). Descoberto, começa a chorar feito uma criança pedindo para não ser preso. A maioria clama por sua prisão, mas a **Rainha**, com voz forte e imponente, garante que **todos têm direito à defesa**, até mesmo o Xerife diante de tantas provas. Ele tenta, reticente: *"Foi sem querer?"* — revolta no salão, e **Clara Escarlate**, firme, desconstrói na hora a tese com argumentação simples para as crianças (ninguém pega a flecha escondido, manda erguer barreira, mente ao rei e tranca inocente na torre "sem querer"). Na réplica, ele tenta se safar: *"Foi sem pensar?!"* — novo burburinho, e a **Rainha** explica com firmeza que, num cargo de tanta responsabilidade sobre a vida de todos, ele não tinha o direito de fazer tudo aquilo sem pensar. | 5a | |
| 8 | 79 | **A Assinatura do Rei** | Encurralado, o Xerife ergue a voz achando que vai melar o julgamento: *"Mas e o rei?! Tudo o que eu fiz foi com a assinatura dele!"*. Em vez de acobertar, **Rei Ricardo** — transformado pelo que viu na cela e na colina — tira a coroa e faz o grande anúncio: reconhece que governou de olhos fechados e não tem cabeça para ser rei, **renunciando em favor da Rainha Leonor**, que mostrou muito mais aptidão ao cargo (proposta diante de todos e **aclamada pelo povo**). Depois, Ricardo volta-se sério para o Xerife: *"Nós erramos, Xerife, e precisamos aceitar o que vem pela frente"*, colocando os dois à disposição da justiça e mostrando-se pronto até para ir à prisão. O queixo do Xerife cai! | 5b | |
| 9 | 80 | **A Farinha Derramada** | *(ver detalhamento expandido no §1.1)* O **Barão** entra na fila querendo justiça também para si e acusa Robin Hood de roubar seu saco de moedas, exigindo uma cela para o bando! Na hora, **Dona Rosa do Prado** lembra que o ouro já voltou com recibo e o acusa de tentar tomar as terras do rio se aproveitando da dificuldade das famílias após a grande cheia. A confusão toma proporções sem tamanho no salão. Então **Grilo**, sempre tão discreto, levanta a voz e ganha a atenção de todos com uma fala antipunitivista: usa a metáfora do saco de farinha do pai derramado na lama (*trancar quem derrubou num quarto escuro não junta a farinha do chão nem mata a fome; sofrer punição por vingança não resolve a dor do outro — **mais importante do que punição é a reparação***), e explica que ninguém queria viver escondido na mata, mas *é muito difícil não quebrar regras quando o sistema é muito injusto e se precisa lutar pela própria vida e pela própria liberdade*. **Lady Mariana** completa: além da reparação, o reino precisa de um **novo combinado** — regras justas que todos sigam! | 5c | |
| 10 | 81 | **Imposto Justo e Terra para Plantar** | Abre o bloco do **novo combinado**: quem tem muito contribui mais (e acabam as "suaves prestações" do Barão). Além disso, **Dona Rosa do Prado** exige terras para aqueles que não têm — e essa entra como **reparação estrutural feita pelo ex-Rei (Coroa) e pelo Barão**, obrigados a doar as terras paradas onde não produzem nada para quem quer plantar e colher alimentos para todos! O Barão ameaça ir embora como na P4; desta vez a Rainha Leonor responde *"Boa viagem — mas a terra fica!"*, e ele fica (humor). | 6 | |
| 11 | 82 | **Os Guardiões das Provas** | Segunda regra do novo combinado: um corpo independente de peritos das provas que ninguém comanda — nem Xerife, nem Rainha. **Lady Mariana chefia o grupo; Grilo entra como aprendiz** (é novo demais para chefiar). *Você sabia?*: a Polícia Científica (licença educativa já conferida em `pesquisa/ROBIN-HOOD.md`). | 6 | |
| 12 | 83 | **O Reino que Cuida** | O imposto justo e a produção nova voltam para o povo em serviços (o começo de um estado social): escola para todas as crianças, casa de cura, poço de água limpa em cada aldeia, celeiro comum para os tempos de cheia (eco da P4), estradas e pontes consertadas. Mostrar à criança que o imposto justo vira cuidado que serve a todos. | 6b | |
| 13 | 84 | **A Casa do Povo** | Criação de um **parlamento**: em cada aldeia, o povo escolhe seus representantes **levantando a mão** na praça (como Dona Rosa pela Vila do Rio); eles se reúnem num salão do palácio para fazer as leis. A própria **Rainha Leonor** declara que não basta o reino dar sorte de ter uma rainha que escuta (*"e depois de mim?"*) e coloca a coroa **abaixo das leis da Casa do Povo**: **até a Rainha tem de cumprir**! *Você sabia?*: a Magna Carta (1215) e o parlamento inglês de 1265 (a conferir na web na redação). | 6b | |
| 14 | 85 | **Para a Festa Acontecer, Alguém Tem que Trabalhar!** | Primeiro dos dois capítulos finais da festa no palácio aberto ao povo, juntando **festa e reparação pessoal**! Robin dá os três toques de corneta, Cauã recebe o alaúde de volta e todos comem, bebem e se divertem — inclusive Mestre Tomé, Seu Juca e quem sempre trabalhou no palácio (Dona Celeste, Tonho, Seu Dito, Dona Filó, Lu), hoje sentados como convidados! Quer dizer… **quase todos**: como parte do combinado para reparar o mal que tinham feito, **o ex-Xerife e os guardas** (que cumpriram as ordens injustas) cuidam da limpeza de tudo — **o Xerife responsável por limpar os banheiros da festa** (de balde, água e escovão, sem sujeira gráfica) enquanto todos se divertem —, e **o ex-Rei Ricardo e o Barão**, sempre tão acostumados a serem servidos, correm de um lado para o outro de bandeja na mão, **servindo todos sem parar**. *Afinal de contas, para a festa acontecer alguém tem que trabalhar!* **Animação caprichada nos efeitos da gravura.** | 7a | 🎵 **Hino novo — Parte 1 (instrumental, ritmo animado tipo frevo)** |
| 15 | 86 | **A Grande Festa do Povo** | Capítulo final **totalmente dedicado à música, com uma grande animação bem feita e rica em detalhes**! A voz entra no hino em ritmo alegre tipo frevo, cantada por Cauã e pelo coro do povo inteiro no palácio aberto, celebrando o novo combinado e fechando os arcos de Robin, Mariana, Grilo, Mestre Tomé e toda a comunidade. | 7b | 🎵 **Hino novo — Parte 2 (com voz, ritmo animado tipo frevo)** |

---

### 1.1 Detalhamento expandido do Cap. 80 (*A Farinha Derramada*)

Referência direta para o briefing de redação (4 parágrafos, ~185–195 palavras):

1. **Parágrafo 1 (O Barão acusa, Dona Rosa rebate e o caos se instala)**: Vendo até o ex-Rei disposto a ir para a prisão, o **Barão** estufa o peito e quer entrar na fila da justiça: acusa o bando de roubar seu saco de moedas na estrada e exige que reservem uma cela também para Robin Hood! Na mesma hora, **Dona Rosa do Prado** dá um passo à frente, lembra rapidinho que o ouro dele já voltou com recibo assinado e vira o jogo: *e o senhor, que tentou tomar todas as terras da nossa vila na beira do rio se aproveitando de um momento de dificuldade, quando a grande cheia levou nossa colheita?!* O Barão bate o pé dizendo que estava na lei, o povo protesta que uma lei daquelas só protegia rico, e a confusão no salão fica sem tamanho.
2. **Parágrafo 2 (Grilo silencia o salão — reparação em vez de vingança)**: No auge do tumulto, **Grilo**, normalmente sempre tão discreto, sobe num banco e levanta a voz. Todos calam para ouvir o filho do moleiro: *se alguém derruba o saco de farinha do meu pai na lama e deixa a vila com fome, trancar essa pessoa num quarto escuro junta a farinha do chão? Enche a barriga vazia de quem ficou sem pão?* Ele explica, na linguagem da criança, que o que importa não é vingança: quando alguém erra contra o outro, fazer quem errou sofrer uma punição não cura a dor de quem sofreu — só deixa as celas cheias e as panelas vazias. **Mais importante do que punição é a reparação!**
3. **Parágrafo 3 (Grilo explica a luta por vida e liberdade num sistema injusto)**: Olhando firme para o Barão, Grilo completa: *ninguém do bando queria morar escondido na mata parando carruagem! Mas é muito difícil não fazer nada fora das regras quando o sistema inteiro é injusto — quando até a lei serve para tomar a terra de quem perdeu tudo na enchente, o portão vive trancado e as pessoas precisam lutar pela própria vida e pela própria liberdade.*
4. **Parágrafo 4 (Lady Mariana abre o caminho do Novo Combinado)**: O salão respira fundo, tocado pela sabedoria do menino. **Lady Mariana** se coloca ao lado de Grilo e aponta o caminho: *quem causou o estrago vai precisar consertar o que fez — e, para ninguém mais precisar fugir para a floresta nem ficar desamparado na dificuldade, o que o reino precisa agora é de um **novo combinado**: regras justas que todos precisem seguir!* (Abre diretamente a sequência dos Caps. 81–84, deixando o trabalho prático de reparação pessoal para a festa no Cap. 85.)

---

### 1.2 Música e animação dos dois capítulos finais (Caps. 85 e 86)

- **Letra aprovada em 2026-12-15**: *Quem Divide, Multiplica*, com arranjo em mistura nordestina (estrofes em coco/baião, refrão em frevo). Letra, arranjo e o que falta em §1.4.
- **Reserva explícita do humano (decisão de 2026-12-13)**: **não gerar nem fechar a letra da canção antes da redação dos capítulos**. Primeiro escrever e refinar todo o texto da Parte 6; **só ao final** o humano vai pensar com calma e refinar a canção junto com a equipe, para que seja mais um hino bem pensado e emocionante.
- **Estrutura musical já definida para a arquitetura da parte**:
  - Ritmo **mais animado, vibrante e festivo, como um frevo**;
  - Assim como *Esperançar*, o hino terá **duas partes** (gravadas numa mesma faixa master no Lyria para manter unidade melódica):
    1. **Parte 1 — Instrumental (Cap. 85)**: acompanha a cena cômica e calorosa da festa + reparação (todos comendo e dançando enquanto o ex-Rei e o Barão correm servindo as mesas e o ex-Xerife e os guardas cuidam da limpeza / banheiros);
    2. **Parte 2 — Com voz e coro (Cap. 86)**: capítulo final inteiramente dedicado à música, com entrada da voz e animação cinematográfica rica em detalhes.
- **Diretriz visual para `@ilustrador-hydrogen` e `@diretor-animacao` (Nano Banana 3)**: **capricho máximo nos efeitos de animação das gravuras dos Caps. 85 e 86** (múltiplos detalhes vivos no pátio do palácio aberto, sprites alinhados multi-quadro no Nano Banana 3, movimento festivo sincronizado à minutagem musical, controles de sing-along 100% fora da gravura via `extraAbaixo`). No Cap. 85, mostrar o Xerife limpando os banheiros da festa com humor limpo e infantil (balde, espuma de sabão, escovão, avental e careta na porta das casinhas/banheiros do pátio, sem sujeira gráfica).

---

### 1.3 Consolidado das decisões do humano (2026-12-08 e 2026-12-13)

1. **O hóspede encapuzado visita a cela primeiro (Cap. 74)** e **só depois** sobe com o povo até o portão (Cap. 75).
2. **Protagonismo e ascensão da Rainha Leonor**: tem a ideia do disfarce (Cap. 73), preside o julgamento garantindo direito de defesa até ao Xerife (Caps. 77–78), **assume a coroa** com a renúncia de Ricardo e aclamação popular (Cap. 79) e **submete a própria coroa às leis da Casa do Povo** (Cap. 84).
3. **Julgamento, devido processo e desculpas desmontadas (Cap. 78)**: o Xerife se esconde e é achado pelo cheiro de cavalo molhado da capa roxa; chora feito criança para não ser preso; a Rainha garante o direito de defesa; *"Foi sem querer?"* é desmontado por **Clara Escarlate** e *"Foi sem pensar?!"* pela **Rainha**.
4. **Crescimento real e renúncia do Rei Ricardo (Cap. 79)**: diante da cartada do Xerife (*"tudo tinha a assinatura do rei!"*), Ricardo não chora nem acoberta — reconhece que não tem cabeça para reinar, renuncia propondo Leonor (aclamada pelo povo) e se coloca sério ao lado do Xerife à disposição da justiça, pronto até para a prisão (mas depois trabalha duro na reparação, sem "férias nas almofadas").
5. **Acusação do Barão, resposta de Dona Rosa e fala antipunitivista de Grilo (Cap. 80)**: o Barão exige cela para Robin por roubo; Dona Rosa do Prado o confronta por tentar tomar as terras do rio na dificuldade pós-cheia; no caos, **Grilo** silencia o salão com a metáfora da farinha derramada (reparação > vingança/punição, e como é difícil não quebrar regras quando o sistema é injusto e se luta pela vida e liberdade); **Mariana** propõe o **novo combinado**. Sem falsa simetria: o povo permanece na condição de vítima.
6. **Ordem narrativa**: logo após *A Farinha Derramada* (Cap. 80), vêm os capítulos do **Novo Combinado** (Caps. 81–84), deixando o trabalho pessoal de reparação para a festa no final (Cap. 85).
7. **Reforma agrária das terras improdutivas como reparação estrutural (Cap. 81)**: por exigência de Dona Rosa, o ex-Rei (Coroa) e o Barão são obrigados a doar as terras onde não produzem nada para quem quer plantar e colher alimentos para todos.
8. **Corpo independente de peritos (Cap. 82)**: **Mariana** chefia e **Grilo** entra como aprendiz.
9. **Estado social (Cap. 83) e Parlamento / Casa do Povo (Cap. 84)**: a votação nas aldeias é mostrada de forma simples e visual, **só com o povo levantando a mão**.
10. **Dois capítulos finais para a festa + reparação + hino em ritmo de frevo (Caps. 85 e 86)**:
    - **Cap. 85**: festa + reparação prática (*"para a festa acontecer alguém tem que trabalhar!"* — Xerife limpando os banheiros da festa, guardas cuidando da limpeza geral, ex-Rei e Barão correndo para servir a todos, enquanto trabalhadores do palácio e aldeões festejam) + **Parte 1 instrumental** do novo hino;
    - **Cap. 86**: totalmente dedicado à música (**Parte 2 com voz** do novo hino em ritmo tipo frevo) e grande animação rica em detalhes.
11. **Gisberto fica fora da P6** (arco encerrado no brejo do sapo do Cap. 60).
12. **O recibo de Tainá (P5, Cap. 68) fica fora da P6** (a P5 não muda); no Cap. 77, cuidar da redação ao mencionar o papel assinado por Mestra Helena (P3) para não confundir.

### 1.4 O hino final: *Quem Divide, Multiplica* (letra aprovada pelo humano em 2026-12-15)

> Fase 2c, passo 1 do fluxo das canções ([`../EQUIPE-SWARM.md`](../EQUIPE-SWARM.md) §5): **letra aprovada pelo humano**, escrita com ele no chat e copiada aqui sem mudar palavras (as tônicas estão em MAIÚSCULAS, como ele aprovou). Substitui os rascunhos que repetiam *Esperançar*: ele quis uma letra inédita, que resuma a saga e as lições, com métrica para musicar. **A letra ainda não entrou no texto dos capítulos** e nada de imagem ou animação mudou por causa dela.
>
> O pedido que deu forma à letra (humano, 2026-12-15): dividir em duas partes, mais ou menos metade (ou um pouco mais) contando a história e o resto para as mudanças e as lições, porque a versão anterior contava tudo muito corrido e ficava difícil para a criança acompanhar tanta referência rápida.

**Métrica**: redondilha maior (7 sílabas) em todos os versos, com tônica fixa na 3ª e na 7ª sílaba, marcadas em MAIÚSCULAS. Estrofes em sextilha de cordel (rima nos versos pares) e refrão em quadra, tudo no mesmo compasso.

**Forma**: abertura falada e refrão. Na primeira parte, quatro estrofes contam a história devagar, um momento em cada estrofe. Na segunda, três estrofes falam do que mudou e do que a gente aprendeu. O refrão volta a cada duas estrofes e fecha a canção.

**Arranjo aprovado (humano, 2026-12-15): mistura nordestina.** As estrofes da história vão num **coco ou baião mais calmo**, para a criança acompanhar cada momento, e o **refrão explode em frevo**. Motivo: com tônicas fixas na 3ª e na 7ª, cada verso tem duas batidas fortes e encaixa em qualquer compasso binário. A marchinha e o frevo-canção são o encaixe mais natural do refrão (o povo canta junto), mas frevo rápido demais nas estrofes atropela a história; por isso a história fica no coco/baião e o frevo entra no refrão. Samba de roda e ijexá foram considerados e ficaram de fora (estrofes de seis versos longas demais para pergunta e resposta; ijexá lento e samba-reggae pede frases mais curtas). Andamento, tonalidade e mapa de tempos ficam para a ficha musical.

#### Abertura (falada)

> Corneta: tuuu, tuuu, tuuu!
> Cauã: Cheguem mais perto, que hoje a festa é nossa!

#### Refrão

> Quem diVIde, multiPLIca!
> Quem esCUta, faz a PAZ!
> Bate o PÉ, que a mesa é GRANde,
> e ninGUÉM fica pra TRÁS!

#### Primeira parte: a história

**1. O rei distante**

> Lá no ALto, o rei coMIa
> sem dar NAda à multiDÃO;
> o XeRIfe foi coBRAR,
> e ToMÉ foi pra priSÃO.
> Robin CORre pra floRESta
> com o GRIlo pela MÃO.

**2. O Grande Carvalho**

> Sob a SOMbra do CarVAlho
> cada GAlho é um aBRIgo;
> quem cheGAva sem riQUEza
> ganha a FORça de um aMIgo.
> DevolVER não é rouBAR,
> e ToMÉ volta pro TRIgo.

*Refrão*

**3. A canção**

> Um canTOR chegou na FEIra,
> pôs o REIno pra canTAR;
> proiBIram a canÇÃO,
> mas quem POde prender o AR?
> Mil lanTERnas na suBIda:
> vila inTEIra a camiNHAR.

**4. O visitante**

> Sem coROa e sem XeRIfe,
> foi alGUÉM ver gente PREsa;
> diviDIram pão quenTInho,
> e enconTROU ali noBREza.
> Cai o PAno do caPUZ:
> era o REI! Quanta surPREsa!

*Refrão*

#### Segunda parte: o que a gente aprendeu

**5. O portão aberto**

> O porTÃO se abriu por DENtro,
> e o mais FORte diz: erREI!
> Todo MUNdo tem deFEsa,
> e a raInha segue a LEI.
> DerruBOU? Junta a faRInha!
> Grilo DISse, e eu guarDEI.

**6. O novo combinado**

> Quem tem MUIto paga MAIS:
> vira esCOla de verDAde;
> vai o OUro, fica a TERra
> pra planTAR com liberDAde;
> cada VOZ tem seu luGAR,
> sem deGRAU de majesTAde.

*Refrão*

**7. A festa**

> Quem serVIa hoje SENta;
> quem manDAva, de banDEja!
> O XeRIfe, de escoVÃO,
> faz caREta: ninguém VEja!
> E a raInha, lá no MEIo
> dessa RODa que fesTEja.

*Refrão duas vezes, a última mais rápida, com o povo inteiro cantando.*

#### O que falta fazer com o hino (frente paralela às panorâmicas)

1. **Ficha musical** (`@compositor-arranjador`, passo 2 do fluxo): tonalidade, andamento das estrofes em coco/baião e do refrão em frevo, a virada entre os dois, extensão vocal (Cauã + coro com crianças) e o **mapa de tempos**, já pensando nas duas partes da faixa master (§1.2): **Parte 1 instrumental no Cap. 85** (festa e reparação) e **Parte 2 com voz no Cap. 86**. Cuidado do arranjo: o frevo não pode atropelar as estrofes da história. → o humano aprova.
2. **Lyria** (`@prompt-lyria`, passo 3): prompt com a letra literal (sem as MAIÚSCULAS de tônica, que são só guia de métrica), `--seco` com o custo, **autorização do humano para o gasto**, 3 ou 4 tomadas e página de audição para ele escolher.
3. **Recortes, minutagem e integração** (passo 4): recortar as duas partes, gerar a minutagem dos versos e sincronizar com os `<canvas>` das págs. 14 e 15 (`rh6-canvas-14`, `rh6-canvas-15`), com o botão e o sing-along fora da gravura (`extraAbaixo`), como foi feito com *Esperançar* nos Caps. 59 e 71.
4. **Colocar a letra no texto dos Caps. 85–86**, do jeito que o humano decidir na integração.

Isto corre **em paralelo** com as panorâmicas animadas (§5, item 0): as duas frentes se encontram nas págs. 14 e 15, então quem chegar primeiro deixa espaço para a outra (a animação da festa deve aceitar a minutagem do hino depois).

---

## 2. Atividades de alfabetização aprovadas (Fase 2 ✅)

Desenhadas por `@alfabetizacao`, auditadas por `@diversidade-compliance` e aprovadas por `@autor-opus` em 2026-12-13 — 100% com tipos já existentes no motor (zero código novo em `livro.js`):

| # | Pág. (Cap.) | Habilidade (BNCC) | Tipo no motor | Conteúdo / Alvos |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Pág. 3 (Cap. 74)** *O Hóspede da Cela* | Rima (EF01LP09, EF12LP19) | `escolha` (`rima`) | `CANTINHO → SOZINHO` (`INHO`), `VERDADE → AMIZADE` (`ADE`), `VISITANTE → IMPORTANTE` (`ANTE`) — Cauã canta só na voz enquanto Seu Juca acompanha na gaita |
| **2** | **Pág. 6 (Cap. 77)** *As Provas na Mesa* | Síntese silábica (EF01LP06, EF01LP08) | `silabas` | `CARIMBO` (`CA•RIM•BO`, distr. `PO`), `RASCUNHO` (`RAS•CU•NHO`, distr. `GU`), `RECIBO` (`RE•CI•BO`, distr. `LE` — mantido por continuidade com P3/P5) |
| **3** | **Pág. 10 (Cap. 81)** *Imposto Justo e Terra para Plantar* | Dígrafos `CH`, `LH`, `NH` (EF01LP07, EF01LP08) | `completar` | `CHUVA` (`CH`), `MILHO` (`LH`, licença declarada em `pesquisa/ROBIN-HOOD.md`), `GALINHA` (`NH`) — dicas ancoradas em *chave*, *filho* e *moinho* |
| **4** | **Pág. 13 (Cap. 84)** *A Casa do Povo* | Ordem de frase + compreensão (EF01LP12, EF12LP01, EF15LP03) | `ordem` + distratora | `A LEI VALE PARA TODOS` · distratora `POUCOS` · ação `celebrarCasaDoPovo` |

- **Decisão consciente de rotação**: 4/4 habilidades trocadas frente à P5 (`rima → síntese silábica → dígrafos → ordem de frase + compreensão`), mantendo `escolha`, `completar` e `ordem` junto com `silabas` (ausente na P5) pela progressão ideal de encerramento sem exigir código novo no motor.

---

## 3. Fluxo de produção, revisão e registro técnico (Fase 1b ✅)

- **Pipeline**: pesquisa factual na web (`@diversidade-compliance`, 5 notas registradas em `docs/pesquisa/ROBIN-HOOD.md`) → design e aprovação das 4 atividades (`@alfabetizacao`) → redação em 5 blocos (Capa + Caps. 72–86) → lapidação literária (`@revisor-literario`) → auditoria de diversidade, continuidade e proteção da infância (`@diversidade-compliance`) → aprovação final bloco a bloco por `@autor-opus` → montagem em `robin-hood/parte-6.html` (`rascunho: true`), build e QA Playwright (`@engenheiro-qa`).
- **Nota operacional de modelos**: logo após a aprovação das atividades, `claude-opus-5-5-medium` e `claude-sonnet-5-5-medium` retornaram erro `429` (limite de capacidade); `@autor-opus` foi migrado para `gemini-4-neon-medium` com memória completa preservada e concluiu a revisão e aprovação rigorosa dos 5 blocos (aplicando os ajustes cirúrgicos de Bloco 1 e os ajustes finos dos Caps. 76, 80, 81 e 85).
- **Canção em ritmo de frevo (Caps. 85–86)**: rigorosamente reservada ao autor humano (nenhum verso inventado e nenhuma menção anacrônica a "frevo" na narrativa).

---

## 4. Acervo visual, animações e hotspots concluídos (Fases 4–4b ✅)

- **31/31 ilustrações WebP em Estilo C (`robin-hood/imagens/parte-6/`, Nano Banana 3)**:
  - **5 gravuras base no limite gratuito incluído do Antigravity** (`p0-real`..`p4-real.webp`, US$ 0,00);
  - **26 gravuras pela API Batch `gemini-nano-banana-3`** em 4 rodadas (`docs/arte/gastos.csv`: US$ 0,3730 + US$ 0,2370 + US$ 0,0791 + US$ 0,0684 = **US$ 0,7575 ≈ US$ 0,76**);
  - **100% aprovadas na 1ª tentativa** por `@diversidade-compliance` (zero retrabalho; 16 bases `p0-real`..`p15-real`, 12 etapas `stage-1..3` nas págs. 3, 6, 10 e 13, e 3 figuras recortadas transparentes `p10-fig-chuva/milho/galinha.webp`).
- **48/48 hotspots calibrados** sobre os `.webp` reais (3 palavras-chave por página em todas as 16 páginas) e **animações locais** em `robin-hood/parte-6.html` (`RH6`, zero `mix-blend-mode`, zero edição em `livro.js`/`livro.css`):
  - Véus atmosféricos e reativos (`c-amanhecer-p0`, `c-sol-p1`, `c-cela-p3`, `c-musica-p3`, `c-sol-p5`, `c-flecha-p6`, `c-cortina-p7`, `c-coroa-p8`, `c-chuva-p10`, `c-milho-p10`, `c-quintal-p10`, `c-lupa-p11`, `c-vila-p12`, `c-livro-p13`) + `narracaoAcoes` tocáveis em Web Audio (`tum, tum, tum`, `tlim, tlim`, `rreeec`, `tremeu sozinha`, `pum`, `tuuu, tuuu, tuuu`);
  - **`<canvas>` únicos nos Caps. 85 e 86** (`rh6-canvas-14` com bolhinhas de sabão do balde do ex-Xerife, confetes e notas musicais; `rh6-canvas-15` com raios dourados, confetes, 3 passarinhos festivos de papel recortado e notas, prontos para sincronizar com o hino em frevo na Fase 2c).

Detalhamento dos 31 itens produzidos:

- **Pág. 0 (Capa)** `p0-real.webp`: amanhecer na colina de Nortigão, multidão plural com lanternas e panos verdes diante do portão fechado, figura encapuzada descendo pelos fundos.
- **Pág. 1 (Cap. 72)** `p1-real.webp`: salão do palácio com janela para a colina cantando; Rainha Leonor firme corta o Xerife agitado; Rei Ricardo pensativo ao lado do bolinho de mel no tapete.
- **Pág. 2 (Cap. 73)** `p2-real.webp`: Rei Ricardo vestindo a capa simples de capuz trazida por Tonho; Rainha Leonor segura a porta entreaberta barrando o Xerife.
- **Pág. 3 (Cap. 74)** `p3-real.webp` + `p3-stage-1..3.webp`:
  - `real`: cela clara (sem correntes, Cauã sem alaúde, Grilo 11–12 anos de verde), Bastião abrindo a grade para o visitante encapuzado;
  - `stage-1`: bando abre roda e João Pequeno (alto e forte) oferece um banquinho ao hóspede;
  - `stage-2`: Cauã cantando (sem alaúde) e Seu Juca tocando a gaita enquanto dividem pão e água com o visitante;
  - `stage-3`: Robin contando a verdade sobre a Flecha de Ouro (gesto de arco no ar); sob o capuz, o rei arregala os olhos.
- **Pág. 4 (Cap. 75)** `p4-real.webp`: estrada de pedra subindo a colina no meio das famílias; Dona Nina (trança grisalha, xale) entrega pão quentinho e pano verde ao encapuzado de passo cansado.
- **Pág. 5 (Cap. 76)** `p5-real.webp`: portão de ferro abrindo por dentro; Rei Ricardo (pano verde no braço) abaixa o capuz no caixote do pregoeiro; Xerife assustado no muro; Mariana abraça os 7 amigos (Cauã sem alaúde) e Seu Juca.
- **Pág. 6 (Cap. 77)** `p6-real.webp` + `p6-stage-1..3.webp`:
  - `real`: salão do julgamento, Rainha Leonor à mesa vazia, Mariana abrindo a bolsinha, Xerife na cadeira, multidão plural;
  - `stage-1`: carta da barreira com carimbo roxo cheio de tinta na mesa (sem texto legível), Xerife suando;
  - `stage-2`: rascunho do cartaz ao lado da carta; guardas da fita e mordomo confirmando;
  - `stage-3`: Mestra Helena pousa a Flecha de Ouro e o recibo lacrado na mesa com o juiz confirmando; **cadeira do Xerife vazia**.
- **Pág. 7 (Cap. 78)** `p7-real.webp`: Xerife descoberto atrás da cortina de veludo com a capa roxa; Rainha Leonor ergue a mão garantindo direito à defesa; Clara Escarlate firme rebatendo.
- **Pág. 8 (Cap. 79)** `p8-real.webp`: Ricardo sem coroa entrega o trono à Rainha Leonor aclamada pelo salão e fica sério ao lado do Xerife boquiaberto.
- **Pág. 9 (Cap. 80)** `p9-real.webp`: Grilo em pé num banco falando firme diante do Barão e da multidão silenciosa, com Dona Rosa do Prado e Lady Mariana ao lado.
- **Pág. 10 (Cap. 81)** `p10-real.webp` + `p10-stage-1..3.webp` + `p10-fig-{chuva,milho,galinha}.webp`:
  - `real`: pátio aberto com vista para terras paradas ao fundo; Rainha firme, Dona Rosa apontando as terras, Barão emburrado com a mala;
  - `stage-1`: chuva mansa regando a terra fértil com famílias plurais chegando com sementes (Dona Rosa à frente);
  - `stage-2`: pés de milho altos com espigas douradas brotando em mutirão;
  - `stage-3`: quintal alegre com cestos de milho e galinhas ciscando (crianças acompanhando alegres, sem trabalho pesado) e o Barão de braços cruzados ao cantinho.
- **Pág. 11 (Cap. 82)** `p11-real.webp`: Mestra Helena entrega lupas a Lady Mariana e Grilo, que ri apontando a lupa para o grãozinho de farinha na bota.
- **Pág. 12 (Cap. 83)** `p12-real.webp`: vista das aldeias em mutirão com escola, casa de cura, poço de água limpa, grande celeiro no alto do morro e pontes novas.
- **Pág. 13 (Cap. 84)** `p13-real.webp` + `p13-stage-1..3.webp`:
  - `real`: praça ensolarada da Vila do Rio, famílias plurais em roda conversando;
  - `stage-1`: dezenas de mãos levantadas escolhendo Dona Rosa do Prado;
  - `stage-2`: salão da Casa do Povo com representantes plurais à mesa e o Livro das Leis aberto (sem texto legível);
  - `stage-3`: coroa dourada pousada numa almofada **abaixo** do Livro das Leis, com Rainha Leonor **de pé ao lado** de Dona Rosa e dos representantes enquanto todos aplaudem.
- **Pág. 14 (Cap. 85)** `p14-real.webp` (+ animação caprichada na Fase 4b): festa no pátio aberto, Dona Celeste, Seu Dito, Tonho, Lu, Dona Filó, Mestre Tomé, Seu Juca, Davi, Dona Nina e Bastião sentados como convidados de honra; ex-Rei Ricardo e Barão servindo bandejas; ex-Xerife de balde, escovão e espuma de sabão até o nariz (zero sujeira gráfica).
- **Pág. 15 (Cap. 86)** `p15-real.webp` (+ grande animação musical na Fase 4b): grande festa final no pátio dourado, Cauã cantando com o alaúde recuperado, roda com Robin, Mariana, Grilo (lupa no bolso), Mestre Tomé, João Pequeno, Clara Escarlate, Mestra Marta, Dona Rosa, Mestra Helena, Seu Juca na gaita e Rainha Leonor misturada ao povo no chão do pátio.

---

## 5. Próximos passos (✅ todos feitos)

0. **Panorâmicas animadas (✅ 100% concluídas em 2026-12-15)**: [`../PLANO-PANORAMICAS-ROBIN-HOOD-PARTE-6.md`](../arquivo/PLANO-PANORAMICAS-ROBIN-HOOD-PARTE-6.md) — **Passos 1 (Cap. 72), 2–3 (Caps. 85–86), 4 (Caps. 75–76) e 5 (Cap. 83) ✅ concluídos, calibrados, validados no Playwright (0 erros) e entregues** (gasto total de arte das panorâmicas: **US$ 1,6992**).
1. **Fase 2c — O hino final *Quem Divide, Multiplica* (Caps. 85–86) (✅ integrado em rascunho em 2026-12-15)**: `quem-divide-p14.mp3` (Tomada 2 instrumental nordestina) na pág. 14 e `quem-divide-p15.mp3` (Aberto 3 — Baião festivo) na pág. 15 com sing-along sincronizado + **9 slides reais das Partes 1–5** alternando com a Grande Festa animada nos refrões (gasto Lyria: **US$ 0,80**).
2. **Fase 3 / 5 — Leitura do rascunho em família** (✅) (`sobre.html` → Rascunhos → *Robin Hood — Parte 6*) para aprovação final (ou ajustes finos na música/arte).
3. **Fase 6 — Narração PT-BR e publicação final** (✅ concluída em 2026-12-15).

---

## Revisão do autor (`#107`–`#120`), revisão págs. 10–15 e reconstrução das animações (2026-12-14)

- **Remoção total das animações antigas**: eliminados todos os 14 overlays SVG estáticos (`c-*`), classes `.rh6-fx-*` e toda síntese sonora robótica (`createOscillator`) de [`robin-hood/parte-6.html`](../../robin-hood/parte-6.html). Regra permanente registrada em `AGENTS.md` (§2.1), `docs/RECEITA-CLASSICO-VIVO.md` (§6.2 e §8), `docs/DIRETRIZES_ROBIN_HOOD.md` (§11.1) e `docs/EQUIPE-SWARM.md` (§3): **proibido usar sons robóticos/sintetizados em animações** — todo efeito sonoro animado deve usar áudio real CC0/domínio público em `<livro>/audio/efeitos/*.mp3`.
- **Issues `#107`–`#120` resolvidas**:
  - `#107` (P3): Rei Ricardo passa a ter barba visível sob o capuz e troca olhar cúmplice com Bastião, sem fumaça/vapor nos copos de água fria (`p3-real.webp`, `p3-stage-1..3.webp`).
  - `#108`, `#111`, `#113`, `#114`, `#116`, `#117`, `#119`: ajustes de texto, falas, coerência narrativa e continuidade nas págs. 0–9.
  - `#109` (P4): Rei Ricardo encapuzado com barba e manto limpo (`p4-real.webp`).
  - `#110` (P5): sequência em 3 atos com portão fechado (`p5-antes.webp`) → queda do capuz (`p5-capuz.webp`) → portão aberto (`p5-real.webp`).
  - `#115` (P8): Rei Ricardo coroado com o Xerife apontando antes da queda do queixo (`p8-antes.webp`).
  - `#118` (P8): queixo do Xerife caindo com chapéu voando e faixa elástica calibrada (`p8-queixo.webp`, `RH6.P8`).
  - `#120` (P9): banco vazio diante do confronto entre Barão e Dona Rosa antes do discurso do Grilo (`p9-antes.webp`).
- **Revisão das páginas 10–15**: texto, diálogos e cenas revisados na mesma linha das págs. 0–9, com correções visuais em `p0-real.webp` (barba visível na sombra do capuz), `p10-mala.webp` (mala no chão, Barão de braços cruzados), `p11-antes.webp` (Grilo em pé recebendo a lupa), `p12-antes.webp` e `p12-real.webp` (escolinha com livro aberto sem cruz/igreja/texto; celeiro seco no morro longe do rio), `p14-acao-2.webp` / `p14-acao-3.webp` e `p15-real.webp` / `p15-danca-2.webp` (bandeirinhas vivas, criança distinta de Robin, Rainha batendo palmas).
- **Animações `RH6` (`P3`..`P15`) + 19 efeitos reais CC0 (Freesound)**:
  - Quadros alinhados Nano Banana 3, lupas ópticas em `<canvas>` (`P11`), transição do mutirão em `<canvas>` (`P12`), `narracaoEtapas` com 5 slots e hotspot dinâmico `LIVRO` (`P13`), festa e faxina em 3 quadros em `<canvas>` com bolhas de sabão e ondas de corneta (`P14`), e ciranda em 2 quadros em `<canvas>` com passarinhos de papel (`P15`).
  - 19 MP3s reais em `robin-hood/audio/efeitos/` (Freesound IDs: `51163`, `574101`, `846424`, `763876`, `456816`, `752709`, `448474`, `188204`, `538697`, `517633`, `453906`, `434781`, `501243`, `424076`, `616088`, `204946`, `413201`, `481860`, `242719`).
- **Gasto de arte nesta revisão**: 9 imagens no limite gratuito do Antigravity (US$ 0,00) + 11 imagens na API Batch autorizada (**US$ 0,3067**: Rodada 1 US$ 0,2304 + Rodada 2 US$ 0,0763, registradas em `docs/arte/gastos.csv`). Partes publicadas/rascunho: `parte-6.html` mantida como `rascunho: true`.

## Refino literário autônomo do texto (2026-12-15, `@revisor-literario` no Claude)

Pedido do humano: refinar o texto sem mudar enredo nem arcos, escolhendo sozinho o que cabe entre as 49 sugestões da revisão literária (S1–S49), e entregar direto no rascunho. Só o texto mudou; imagens, animações, atividades e o hino *Esperançar* ficaram intactos (`rascunho: true` mantido).

- **Entraram (no todo ou adaptadas)**: S1–S18, S20–S27, S28–S29, S31, S33–S48 e a parte de S49 que tira "vibrante". As de maior efeito: o rei engole em seco sob o capuz (74); Dona Nina desce com o cesto de pão (75) e tapa a boca ao ver quem ajudou (76); o rei põe de volta a coroa e mantém o pano verde no braço (77); Clara lembra que foi trancada na torre (78); o Barão das dez moedinhas e a ameaça do Livro 4 com as mesmas palavras (80–81); Mestre Tomé chora orgulhoso de Grilo (80) e aplaude os Guardiões das Provas (82); João Pequeno, que perdeu as ferramentas para o imposto, constrói as pontes (83); os três toques da corneta, que pediam socorro, agora chamam para a festa (85) e a corneta fica pendurada no portão aberto (86); a última página termina numa imagem e não numa lição de moral.
- **Ficaram de fora, conferidas no texto das Partes 1–5**: S19 ("choramingando feito criança" é decisão registrada do autor, §1.3); S30 e S32 (a frase de Mestre Tomé sobre "a conta que não fechava" e a de Mariana "procurar as pistas com calma" não existem nos livros anteriores, então o eco seria falso); o "Bastião trouxe o alaúde" de S41 e o "bigode" de S45 (nenhum livro diz como o alaúde voltou nem dá bigode ao Xerife: o texto agora diz só que os guardas devolveram o alaúde, e a bolha estoura na testa); S25 foi reescrita mantendo a ideia do caderno (§1.1) com palavras de criança, sem "sistema".
- **Âncoras de narração** ajustadas em `narracaoAcoes` dos Caps. 78 e 80 (os capítulos voltaram a 4 parágrafos). Todos os capítulos com 4 parágrafos; o Cap. 80 caiu de 305 para 295 palavras e os demais ficam entre 189 e 230.
- `exportar:frases`, `exportar:traducoes` e `build:sw` regenerados; `conferir:traducoes` e `conferir:desafios` com 0 erros. **Gasto: US$ 0,00.**

---

## Traduções

### Espanhol (es-ES) — 2026-12-30, publicado, só texto

- **Arquivo:** [`robin-hood/traducoes/parte-6.es.js`](../../robin-hood/traducoes/parte-6.es.js), montado de [`docs/traducao/robin-hood-es/parte-6/es/`](../traducao/robin-hood-es/parte-6/es/) por `node tools/traducao-capitulos.mjs montar robin-hood 6 es`. Equipe: [`EQUIPE-TRADUCAO.md`](../EQUIPE-TRADUCAO.md); nomes e termos: [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-ES.md); decisões: `parte-6/mural/`.
- O hino toca em português, com a letra em espanhol na tela. Mutirão = *entre todos, ¡manos a la obra!*
- **Consertado para todos os idiomas**: as sete cenas panorâmicas se ligavam em `DOMContentLoaded`, antes de o livro traduzido existir; a tela ficava escura, também em inglês. Agora tentam de novo até o palco aparecer (`ligar`).
- **O que a tradução achou no português** (`BACKLOG.md` M-25; nada foi mudado no original):
  - cap. 73: "tinha pego";
  - caps. 73 e 76: o Xerife fica vigiando a porta e reaparece no muro;
  - cap. 77: "no pé da folha" para dois papéis; a dica diz que Mestra Helena trouxe o recibo, mas quem o tira da bolsa é Mariana;
  - cap. 82: "nem a barões" (só há um);
  - cap. 84: "abaixo do Livro das Leis" repetido;
  - cap. 86: Seu Juca conversa e toca gaita ao mesmo tempo.

### Inglês (en-GB) — 2026-12-22, publicado (texto); hino inglês pendente

- **Arquivo:** [`robin-hood/traducoes/parte-6.en.js`](../../robin-hood/traducoes/parte-6.en.js) (16 páginas, 198 textos), montado de [`docs/traducao/robin-hood-en/parte-6/en/`](../traducao/robin-hood-en/parte-6/en/) por `node tools/traducao-capitulos.mjs montar robin-hood 6 en`. Não edite o `.js`: edite as páginas e monte de novo. `npm run conferir:traducoes`: 0 erro, 0 aviso.
- **Como foi feito:** a equipe de [`EQUIPE-TRADUCAO-INGLES.md`](../EQUIPE-TRADUCAO-INGLES.md), uma página por vez, da capa ao Cap. 86 (tradutor literário → alfabetização e adaptação cultural em paralelo → revisor literário → revisor final), com o `@letrista-en` **antes** da primeira página, para as págs. 14 e 15 já nascerem com os ecos da letra. Decisões em `docs/traducao/robin-hood-en/parte-6/mural/pagina-NN.md`; termos novos no [glossário](../traducao/GLOSSARIO-ROBIN-HOOD-EN.md) com prefixo "P6".
- **Escolhas principais:** *novo combinado* = **the new agreement** (nunca *deal*; ACORDO também é AGREEMENT); *provas na mesa* = **evidence**; REPARAÇÃO = **REPAIR** (*Repair Instead of Revenge*); ex-Rei = **the former king**; *Casa do Povo* = **the People’s House**; *Guardiões das Provas* = **the Guardians of the Evidence**; *mutirão* = **pitching in**; *Lady Mariana* = sempre **Maid Marian**; banheiros da festa = **loos**; bordão do Cap. 85 = **A Feast Needs Someone to Do the Work!**; *Boa viagem* irônico = **Safe journey**; o Xerife choraminga **like a child** (decisão do autor, §1.3); a fala de Cauã no Cap. 86 é **“Gather round — today, the party is ours!”**, igual à abertura da letra.
- **Atividades em inglês:** p03 (`escolha` de rima) com os dísticos STONE/ALONE, END/FRIEND, EAR/HEAR; p06 (`silabas`) com LETTER, NOTICE e RECEIPT (pegadinhas LOT, MO, WE; *seal* e *draft* têm uma sílaba só); p10 (`completar`) com RAIN (falta AI), CORN (falta OR) e CHICKEN (falta CH), mesmas figuras; p13 (`ordem`) THE LAW IS FOR EVERYONE com a distratora FEW.
- **Textos fora do lugar na fonte:** 25 selos "calculados pelo estado" caíram em `pt/geral.json` e foram traduzidos nas páginas donas (p01, p04, p05, p10, p12, p14, p15); a fala de comemoração da `ordem` da p13 cai na p15 e repete a frase da atividade.
- **Código mexido:** o controlador `RH6` de `robin-hood/parte-6.html` escrevia selos (`definirLegenda`) e rótulos de botão (`textContent`, barras `extraAbaixo`) direto na tela, sem passar pelo dicionário. Agora passam por `tr()` (lê `window.TRADUCOES[idioma].textos`) e `rotular()`, e um observador traduz os botões quando a barra é desenhada ou o idioma muda. `tools/traducoes.mjs` passou a exportar esses textos (só os que começam por emoji), por isso a fonte e `pt/` ganharam 25 entradas. `assets/js/i18n-site.js`: `rh6Desc` inglês refeito, sem "in Portuguese for now".
- **Hino:** letra inglesa nova *When We Share, It Multiplies* e ficha musical em [`docs/traducao/robin-hood-en/parte-6/cancoes-en.md`](../traducao/robin-hood-en/parte-6/cancoes-en.md) e no Claude Doc "Robin Hood em inglês: canções do Livro 6" (https://claude.ai/artifact/AEQfY3SJF3eDm3EoCe59Rc), à espera da aprovação. **Nada foi gerado.** Os botões ingleses dizem *(in Portuguese)* e tocam `quem-divide-p14.mp3` e `quem-divide-p15.mp3`; o sing-along da pág. 15 continua com os versos em português. Quando a faixa inglesa existir, os controladores `P14`/`P15` precisam escolher o arquivo, os `VERSOS` e o mapa de tempos pelo idioma (hoje o caminho do mp3 é fixo; o molde `IDIOMAS_CANCAO` das Partes 4 e 5 serve de modelo).
- **Português:** nenhuma mudança no texto em português.
- **Não conferido no navegador:** sem navegador do site nesta sessão. Vale abrir em English: pág. 3 (`escolha`), pág. 6 (`silabas`), pág. 10 (`completar` com figuras), pág. 13 (`ordem`) e os botões e selos das págs. 4, 5, 7, 8, 9, 11, 12, 14 e 15 (texto em inglês e troca ao mudar de idioma).

**Canções inglesas:** gravadas em 2026-12-22 (ver [`CANCOES.md`](../traducao/robin-hood-en/CANCOES.md)).

**Narração inglesa (2026-12-22, autorizada pelo humano):** 16/16 páginas inteiras (`robin-hood/audio/narracao-en/parte-6/`), 47/47 palavras-chave e 44/44 falas das atividades, em lote (Batch), pelo repasse do Supabase. Gasto: US$ 0,26. Vozes novas em [`narracao-en/elenco.json`](../../robin-hood/audio/narracao-en/elenco.json): nenhuma (todos já vinham dos livros anteriores). Conferência com `tools/alinhar.py` e pontos de escuta em [`qa-robin-hood-en.md`](../narracao/qa-robin-hood-en.md).

**Hino inglês gravado (2026-12-22).** *When We Share, It Multiplies* toca na p15 em inglês (`GRAVACOES.en` em `parte-6.html`: arquivo, versos, slides com gravuras da Parte 6 nas estrofes 4 a 6, câmera e tempos do 1º refrão). Pedido com 4 refrões em vez de 6, a reserva prevista na ficha, para as 7 estrofes caberem; vieram 3. **Atenção:** a estrofe 7 parece encurtada (cerca de 4 versos de 6, entre 2:07 e 2:17); o acompanhamento mostra só os dois primeiros versos dela. A p14 usa a mesma faixa portuguesa, que é só instrumental. Outra tomada só se o humano pedir.

**Revisão de 2026-12-23**: `p7-real.webp` com as luvas do guarda menores (#123).
