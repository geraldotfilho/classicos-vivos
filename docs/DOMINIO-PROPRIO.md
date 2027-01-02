# 🌐 Domínio próprio: classicosvivos.com

Plano, estado e passo a passo. Criado em 2027-01-02. **Quem abre uma sessão para configurar o domínio começa aqui.** Atualize o §2 a cada passo concluído.

## 1. Decisões do humano (2027-01-02)
- O domínio `classicosvivos.com` foi comprado por ele na **Cloudflare** (vence em 2028-01-02).
- Quer um e-mail `@classicosvivos.com` para criar as contas do projeto (Instagram, YouTube), pelo menor custo.
- O endereço antigo (`geraldotfilho.github.io/classicos-vivos`) **continua funcionando por um período longo** e só depois é desativado.
- O site antigo deve **perceber sozinho** quando o novo estiver no ar e ajudar a **migrar o progresso** da criança.
- Hospedagem do endereço novo: gratuita no começo.
- A configuração na Cloudflare será feita por um agente, pelo navegador, numa sessão no computador dele.

## 2. Estado

| Passo | Situação |
| :--- | :--- |
| A. E-mail `contato@classicosvivos.com` | a fazer (§3) |
| B. Site no endereço provisório da Cloudflare | configuração pronta no repositório; falta criar o projeto (§4) |
| C. Código da migração e ajustes do endereço | a fazer (§5) |
| D. Ligar `classicosvivos.com` ao site | 🛑 só depois de B e C testados e com o sim do humano |
| E. Aviso "mudamos" no endereço antigo | 🛑 só depois de D |
| F. Desativar o endereço antigo | 🛑 decisão dele, sugerido 1 ano ou mais depois de E |

## 3. Passo A: e-mail (Cloudflare Email Routing, grátis)
O navegador abre `dash.cloudflare.com`. **Quem entra na conta é o humano**: o agente nunca digita, pede ou anota senha ou código. Os nomes dos menus podem variar.
1. Domínio `classicosvivos.com` → **Email** → **Email Routing** → ativar.
2. Endereço `contato`, encaminhando para o e-mail que **ele disser na sessão**. Não escreva esse e-mail no repositório, que é público.
3. Ele clica no link de confirmação que chega nesse e-mail.
4. Aceitar os registros DNS que a Cloudflare oferece. Em 2027-01-02 o domínio não tinha MX, TXT nem A. Se agora houver algum, pare e mostre a ele antes de trocar.
5. Conferir: `nslookup -type=mx classicosvivos.com` e uma mensagem mandada de **outra** conta.
6. Conferir com ele: renovação automática do domínio e verificação em duas etapas da conta.

O encaminhamento só **recebe**. Para responder como `contato@`, é preciso outro serviço; não foi pedido.

## 4. Passo B: site no endereço provisório (Cloudflare Workers, arquivos estáticos)
**Por que Workers e não Pages**: até onde se sabe, o Cloudflare Pages tira o `.html` dos endereços, com redirecionamento, o que ameaça o modo offline. No Workers isso se desliga (`html_handling: "none"`).

Arquivos: `wrangler.jsonc` (configuração), `.assetsignore` (o que não vai ao ar: `docs/`, `tools/`, `backend/`, `*.md`) e `tools/cloudflare/pastas.mjs` (abre o `index.html` das pastas).

1. No painel: **Workers & Pages** → criar → importar do GitHub. Autorize **só** o repositório `classicos-vivos`; quem aprova no GitHub é o humano.
2. Nome `classicos-vivos`, ramo `main`, **comando de build vazio**, comando de publicação `npx wrangler deploy`, pasta raiz `/`. Plano grátis; se aparecer cobrança ou pedido de cartão, pare.
3. **Não ligue o domínio.** O endereço provisório termina em `.workers.dev`. Ele fica público, mas o `canonical` das páginas continua apontando para o endereço antigo.
4. Testar no endereço provisório:
   - [ ] `/`, `/sobre.html`, `/robin-hood/` e `/robin-hood/parte-1.html` abrem, sem perder o `.html`;
   - [ ] `/docs/BACKLOG.md` e `/AGENTS.md` dão 404;
   - [ ] **áudio no iPad**: o Safari pede o arquivo em pedaços. `curl -s -D - -o /dev/null -H "Range: bytes=0-99" <endereço>/robin-hood/audio/cancoes/quem-divide-p14.mp3` deve responder **206**. No servidor de teste local respondeu 200. Se também for 200 no ar, a narração pode falhar no iPad: resolver antes de D;
   - [ ] abrir um livro, esperar guardar, desligar a internet e abrir de novo;
   - [ ] instalar como aplicativo num tablet.

**Já conferido** em 2027-01-02, com o `wrangler dev` na nuvem: endereços, pastas, arquivos que não vão ao ar e leitura sem internet de seis páginas, com resultado igual ao de um servidor comum. São 7.417 arquivos; o plano grátis aceita 20.000, de até 25 MiB ([limites](https://developers.cloudflare.com/workers/platform/limits/)).

## 5. Passo C: código (ainda não escrito)
Mudança em `assets/js/` pede o sim do humano.
- **Endereço novo só onde for a vez dele**: `SITE` em `tools/enderecos-textos.mjs` (canonical, prévias e `sitemap.xml`), o endereço oficial em `sobre.html` e `assets/js/sobre.js`. Trocar só no passo D, porque os dois endereços saem do mesmo repositório.
- **Contador** (`assets/js/contador.js`): só conta em `geraldotfilho.github.io`; incluir o domínio novo.
- **Estrelas e sugestões** (`backend/lib/http.js`): o domínio novo precisa ser aceito, pela variável `ALLOWED_ORIGINS` na Vercel ou no código.
- **`/` sem internet**: o endereço terminado em `/` não abre offline; `/index.html` abre. Já é assim hoje e pesa mais num domínio próprio, que as pessoas digitam sem `index.html` (`BACKLOG.md` B-10).
- **Migração do progresso**:
  1. O site antigo consulta de vez em quando um arquivo pequeno que diz se o novo está pronto. Sem resposta, nada muda.
  2. Pronto, mostra ao adulto: "Mudamos de endereço. Levar o progresso?".
  3. O progresso (`localStorage`) vai no link, depois do `#`, que não é enviado a servidor nenhum. O site novo aceita só as chaves conhecidas, confere o formato e não apaga progresso que já exista lá.
  4. O site novo ensina a instalar e a apagar o aplicativo antigo.
- **Limites**: reinstalar e baixar os livros de novo é com a pessoa. No iPad, o aplicativo instalado e o Safari podem guardar dados separados, então talvez seja preciso um código para colar. Testar num aparelho.

## 6. Cuidados
- Durante a transição, o endereço antigo fica **publicado de verdade, sem redirecionar**. Com redirecionamento, o aplicativo instalado continuaria abrindo a cópia guardada e pararia de se atualizar (`redeComReservaCache` em `sw.js`).
- Por isso **não** preencha *Custom domain* nas configurações do GitHub Pages: isso liga o redirecionamento.
- O GitHub Pages depende de o repositório continuar como está (nome e visibilidade). Mudar qualquer um dos dois derruba o endereço antigo.
