// A conta da voz que viaja, sem tela: testada no Node (testar.mjs).
// O caminho se mede em pedrinhas: uma pedrinha = um segundo de som no ar (na história; no jogo o tempo corre mais depressa).
export const AR = 340, PEDRA = 5000;            // metros por segundo: no ar do túnel e na rocha
export const POR_KM = 3, TOTAL = 24, META = TOTAL / 2;   // pedrinhas por quilômetro; ida e volta até meu tio; só a ida
export const quilometros = (pedrinhas) => pedrinhas * AR / 1000;

/* Onde está a voz `t` pedrinhas depois do grito, se quem responde está a `n` pedrinhas de caminho */
export function voz(n, t) { return t < n ? { p: Math.max(0, t), volta: false, chegou: false } : { p: Math.max(0, 2 * n - t), volta: true, chegou: t >= 2 * n }; }

/* O cordão de `total` pedrinhas, preso em Axel, com a ponta puxada de volta até `ponta`: onde fica a dobra e cada pedrinha */
export function cordao(total, ponta) {
    const dobra = (total + Math.min(total, Math.max(0, ponta))) / 2;
    return { dobra, em: (i) => i <= dobra ? i : 2 * dobra - i, volta: (i) => i > dobra };
}

/* O palpite se testa: a resposta volta antes de o cordão acabar, depois ou na última pedrinha? */
export function prova(n, total = TOTAL, folga = 2) { const d = 2 * n - total; return Math.abs(d) <= folga ? 'bem' : d > 0 ? 'tarde' : 'cedo'; }

/* Uma batida a `n` pedrinhas daqui chega duas vezes: pela pedra e pelo ar */
export function duasBatidas(n) { const pedra = n * AR / PEDRA; return { pedra, ar: n, espera: n - pedra }; }

/* Rodadas dos degraus. Toda rodada tem a toca de quem errou a ideia: contar sem dobrar (chamar) ou dobrar sem precisar (bater) */
export const CHAMAR = [{ certa: 4, tocas: [2, 4, 8] }, { certa: 6, tocas: [3, 6, 12] }, { certa: 5, tocas: [4, 5, 10] }, { certa: 7, tocas: [5, 7, 14] }, { certa: 8, tocas: [4, 8, 16] }];
export const BATER = [{ certa: 6, tocas: [3, 6, 10] }, { certa: 4, tocas: [2, 4, 7] }, { certa: 8, tocas: [4, 8, 10] }, { certa: 10, tocas: [5, 8, 10] }];
