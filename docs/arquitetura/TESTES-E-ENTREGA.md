# Procedimentos: teste no tablet e entrega

> Parte detalhada das regras do projeto. As seções guardam os números de sempre (`§2.5`, `§3.4`…): "AGENTS.md §2.5" quer dizer a §2.5 desta pasta. O índice de todas está no [`AGENTS.md`](../../AGENTS.md). **Leia quando** for testar no navegador ou entregar pela primeira vez.

## 5. Como testar no tablet (sem tablet)

Antes de entregar, o livro é aberto num **navegador automático** (sem janela), nos dois tamanhos de tablet: **retrato 800 × 1280** e **paisagem 1280 × 800**. Confira que o texto aparece inteiro, as duas lentes, cada atividade até o fim, o botão 🔄 Recomeçar e a virada de página, e tire capturas de tela das páginas mexidas.

- **Agentes**: usam o **Chromium com o Playwright** (nos contêineres na nuvem do Claude Code, já vêm instalados; em outro ambiente, como o do Antigravity, instale o Playwright ou use o navegador que o agente controla). Sirva a pasta do projeto com `python3 -m http.server 8765` e abra `http://localhost:8765/dom-quixote/parte-N.html?page=P&adulto=1` (`adulto=1` pula o aviso do adulto; `&imag=1` abre a Imaginação). Clique nas atividades com `locator.click()`: o motor usa *pointer events*, e um `element.click()` dentro de `evaluate` não aciona os cartões. Pelo `http://` o service worker também funciona; pelo `file://`, não.
- **Na máquina do humano** (Windows, com o Google Chrome): os comandos abaixo tiram as mesmas duas capturas pela linha de comando.

Um `npm test` pronto, que qualquer agente rode igual, está no backlog (M-8).

## 5.1 Teste em Tablet Retrato (Portrait: 800 × 1280)
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --screenshot="C:\Users\geral\Projetos\classicos_infantis_para_tablet\test-portrait.png" --window-size=800,1280 --hide-scrollbars "file:///C:/Users/geral/Projetos/classicos_infantis_para_tablet/classicos-vivos/dom-quixote/parte-1.html?page=1&imag=1"'
```

## 5.2 Teste em Tablet Paisagem (Landscape: 1280 × 800)
```powershell
cmd /c '"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --screenshot="C:\Users\geral\Projetos\classicos_infantis_para_tablet\test-landscape.png" --window-size=1280,800 --hide-scrollbars "file:///C:/Users/geral/Projetos/classicos_infantis_para_tablet/classicos-vivos/dom-quixote/parte-1.html?page=1&imag=1"'
```

## 6. Procedimento Operacional de Entrega (Git & Deploy)

O repositório oficial é hospedado em:
`https://github.com/geraldotfilho/classicos-vivos.git` (Branch: `main`, publicada no GitHub Pages).

O trabalho é feito numa **branch** (a que o ambiente da sessão definir) e, ao fim de cada entrega, **sempre** mesclado na **`main`** (regra do humano, 2026-11-12: ele lê pelo site, inclusive os rascunhos; não é preciso ele pedir). **Outro agente pode estar trabalhando em paralelo**, então a `main` do remoto pode ter andado desde que a sua branch começou. Por isso, a entrega é sempre:
1. `git fetch origin main` e **mesclar a `main` do remoto na sua branch** (merge, sem reescrever o histórico de ninguém);
2. **resolver os conflitos** preservando o trabalho dos dois lados. Arquivos gerados não se resolvem à mão: rode o gerador de novo (`npm run build:sw` para o `sw.js`, `npm run build` para o resto). **Se um conflito não tiver solução que não destrua o trabalho de alguém, pare e pergunte ao humano**;
3. rodar o `npm run build` e os testes (§5) já com tudo mesclado;
4. só então mandar para a `main` (PR com merge, ou push direto, como o humano preferir), já consolidado e sem conflitos.
Se a branch da sessão já foi mesclada antes, recomece-a a partir da `main` atual.

Ao finalizar qualquer ciclo de trabalho:
1. **Regenerar os arquivos gerados**: `npm run build` (obrigatório se mudou HTML, classes, ícones, imagens, texto ou tradução). Sem `node_modules`: `npm run exportar:frases && npm run exportar:traducoes && npm run build:sw`, se não mudou classe Tailwind, fonte ou ícone.
   > A antiga cópia avulsa `dom_quixote_parte_1_livro_interativo_infantil.html` foi descontinuada: o livro depende de `assets/` e `imagens/`, então distribua a pasta do repositório inteira (ou o link do GitHub Pages).
2. **Registrar a entrega** (lista de conferência no `AGENTS.md` §6; o que vai em cada arquivo e os modelos de entrada em [`../GOVERNANCA.md`](../GOVERNANCA.md)). Ao fechar uma parte, a retrospectiva leva as lições novas para o diário da receita geral (`docs/RECEITA-CLASSICO-VIVO.md` §8) ou da receita da obra (`docs/receitas/`). Pedidos de arte ficam no caderno da parte (fase 2 da receita), com arquivo, referências, prompt e critério de aceite, para qualquer agente executar.
   > **Trabalho em paralelo**: a coordenação entre agentes é feita pelo próprio Git (cada um na sua branch, mesclando a `main` antes de entregar) e pelos cadernos das partes. A antiga fila Claude ↔ Gemini foi **encerrada** em 2026-10-25 e está em `docs/arquivo/fila/`, só como registro.
3. **Conferir**: `npm run conferir` (documentação, traduções e desafios).
4. **Commitar, trazer a `main` e entregar**:
   ```bash
   git status
   git add .
   git commit -m "tipo: descrição clara e concisa"
   git fetch origin main && git merge origin/main   # resolva os conflitos (passo 2 lá de cima)
   npm run build && npm run conferir                # e os testes (§5)
   git push -u origin <branch>
   ```
   Depois, a entrega na `main` (PR com merge ou push direto). Mensagens de commit em português, com o tipo na frente (`feat`, `fix`, `docs`, `texto`, `arte`, `narração`, `traducao`, `chore`).
5. **Entrega que não pede registro** (correção de digitação, arquivo gerado): escreva no fim da mensagem de commit uma linha `Sem-historico: <motivo>`. Sem essa linha, a checagem recusa mudança no produto que não atualize o `HISTORICO.md` e a `RETOMADA.md`.
