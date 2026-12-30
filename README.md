# 📚✨ Clássicos Vivos

> **Grandes histórias da humanidade reimaginadas para pequenos leitores.**

O **Clássicos Vivos** é uma biblioteca aberta de livros digitais interativos que adapta grandes obras da literatura mundial para crianças em fase de alfabetização (5 a 8 anos), com fidelidade ao espírito da obra e cuidado com a proteção da infância.

Cada livro é construído como uma aplicação web leve e autônoma (HTML5, CSS3, Web Audio e Web Speech API), pensada especialmente para leitura em **tablets**, sem depender de servidores externos ou instalações complexas.

---

## 🎯 Pilares do Projeto

- **🎓 Apoio à Alfabetização:** Palavras-chave em `LETRAS MAIÚSCULAS` ao longo do texto que, ao serem tocadas, abrem um cartão pedagógico e pronunciam a palavra **sílaba por sílaba** de forma pausada.
- **🔊 Leitura Guiada em Voz Alta:** Narração frase por frase com destaque visual sincronizado para a criança acompanhar o ritmo da leitura.
- **✨ Ilustrações que Reagem ao Toque:** Cenários interativos e recursos visuais lúdicos — como a *Lente da Realidade vs. Lente da Imaginação* — que convidam a criança a participar da narrativa.
- **🪶 Fidelidade Literária Acessível:** Adaptações que respeitam a essência, o humor e os episódios marcantes das obras originais, traduzidos para uma linguagem acolhedora e envolvente.

---

## 📖 Acervo

<!-- situacao:inicio (gerado por tools/situacao.mjs; não edite aqui) -->
| Obra | Partes publicadas | Idiomas do texto | Narração gravada |
| :--- | :--- | :--- | :--- |
| **Dom Quixote de La Mancha** | [1](./dom-quixote/parte-1.html) · [2](./dom-quixote/parte-2.html) · [3](./dom-quixote/parte-3.html) · [4](./dom-quixote/parte-4.html) · [5](./dom-quixote/parte-5.html) · [6](./dom-quixote/parte-6.html) · [7](./dom-quixote/parte-7.html) · [8](./dom-quixote/parte-8.html) | português, inglês, espanhol, francês | português, inglês, espanhol, francês |
| **Robin Hood** | [1](./robin-hood/parte-1.html) · [2](./robin-hood/parte-2.html) · [3](./robin-hood/parte-3.html) · [4](./robin-hood/parte-4.html) · [5](./robin-hood/parte-5.html) · [6](./robin-hood/parte-6.html) | português, inglês, espanhol | português, inglês |
| **Viagem ao Centro da Terra** | [1](./viagem-ao-centro-da-terra/parte-1.html) · [2](./viagem-ao-centro-da-terra/parte-2.html) · [3](./viagem-ao-centro-da-terra/parte-3.html) · [posfácio](./viagem-ao-centro-da-terra/parte-4.html) | português, inglês, francês | português |
<!-- situacao:fim -->

Próxima adaptação: *Uma Nova Viagem ao Centro da Terra*, inspirada em Júlio Verne.

---

## 🚀 Como Usar

1. **Pelo navegador do tablet** (GitHub Pages): abra um livro uma vez com internet, ou use o botão "Baixar" da estante, e ele **abre mesmo sem conexão**. No Chrome Android, use *"Adicionar à tela inicial"* para instalar como aplicativo em tela cheia.
2. **Sem internet desde o início**: baixe o repositório (*Code → Download ZIP*), descompacte e abra `index.html`. Tudo é local: estilos, fontes, ícones e ilustrações. Nenhum CDN é usado.

## 🛠️ Para Desenvolvedores

O leitor não exige build. Os arquivos gerados ficam versionados em `assets/` e `sw.js`. Depois de editar um livro:

```bash
npm install          # uma vez
npm run build        # regenera CSS (Tailwind), fontes, ícones e o service worker
npm run build:images # converte novas ilustrações JPG/PNG para WebP
npm run conferir     # confere documentação, traduções e desafios
```

Cada livro é só configuração sobre o motor comum [`assets/js/livro.js`](assets/js/livro.js).

- **Agentes de IA e pessoas que vão trabalhar no projeto**: comecem por [`AGENTS.md`](AGENTS.md) (regras e o que ler para cada tarefa) e [`docs/RETOMADA.md`](docs/RETOMADA.md) (onde o trabalho está). O Claude entra por [`CLAUDE.md`](CLAUDE.md), e o Gemini, por [`GEMINI.md`](GEMINI.md).
- **Como se cria um livro**: a receita geral [`docs/RECEITA-CLASSICO-VIVO.md`](docs/RECEITA-CLASSICO-VIVO.md) e as receitas de cada obra em [`docs/receitas/`](docs/receitas/).
- **Mapa da documentação**: [`docs/GOVERNANCA.md`](docs/GOVERNANCA.md). Pendências em [`docs/BACKLOG.md`](docs/BACKLOG.md); entregas em [`docs/HISTORICO.md`](docs/HISTORICO.md).

---

## 🤝 Como Contribuir

Sugestões de melhorias pedagógicas, novas interações visuais, correções de pronúncia ou adaptações de novos clássicos são muito bem-vindas! Sinta-se à vontade para abrir uma *Issue* ou enviar um *Pull Request*.

---

## 📄 Licença

Este projeto é totalmente livre e aberto, distribuído sob licenciamento duplo para cobrir tanto o software quanto o conteúdo criativo:

- **Código-fonte (HTML/CSS/JS):** Licenciado sob a [MIT License](LICENSE).
- **Textos adaptados e ilustrações:** Licenciados sob a [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt_BR) — completamente livres para usar, reproduzir, copiar, compartilhar, distribuir e readaptar para qualquer fim (livre como em liberdade!), bastando manter os créditos ao projeto **Clássicos Vivos**.
