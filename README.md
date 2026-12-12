# EduMind$ — Tela de Microlição e Relatório de Testes (Desafio Técnico TT-2)

Solução desenvolvida para a Etapa 2 do **Edital nº 01/2026 (Projeto EduMind$ — Nível TT-2)**, contemplando a tela responsiva da microlição *"Necessidade ou desejo?"* com quiz interativo, boas práticas de acessibilidade e o relatório de defeitos do arquivo `pagina_teste.html`.

- **Aplicação publicada (GitHub Pages):** https://thiago-arine.github.io/eduminds-tt2/

---

## Instruções para abrir e rodar o projeto

### Pré-requisitos
- **Node.js** (versão 20 ou superior) e **npm** instalados.

### Passo a passo local
1. Clone este repositório e acesse a pasta do projeto:
   ```bash
   git clone [https://github.com/thiago-arine/eduminds-tt2](https://github.com/thiago-arine/eduminds-tt2)
   cd eduminds-tt2
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```
4. Acesse `http://localhost:4200` no navegador.
---

## Decisões técnicas

- **Gerenciamento de estado local enxuto:** Toda a lógica do quiz (índice da pergunta atual, bloqueio das alternativas após a resposta, cálculo de acertos, reinício e avanço na trilha) foi centralizada na classe do componente principal (`src/app/app.ts`) com tipagem explícita (`interface Pergunta`), mantendo o código fácil de ler e manter.
- **Design tokens com variáveis CSS (`:root`):** As cores sugeridas pelo mockup (`#0F766E` e `#FBBF24`), estados semânticos de acerto/erro, raios de borda e transições foram centralizados em variáveis CSS no arquivo global `src/styles.css`, evitando repetição e facilitando ajustes visuais.
- **Layout responsivo mobile-first:** A interface foi construída inicialmente para telas estreitas (celular), empilhando o texto da microlição e o quiz verticalmente, e reorganizando ambos em duas colunas lado a lado via CSS Grid a partir de `820px` (`@media (min-width: 820px)`).
- **Assets locais em SVG:** A ilustração da microlição (`public/ilustracao-licao.svg`) e o ícone de conquista (`public/icone-conquista.svg`) foram criados como arquivos vetoriais referenciados com caminhos relativos para garantir carregamento offline e compatibilidade com subdiretórios no GitHub Pages.

---

## Acessibilidade

Foram aplicadas as seguintes práticas de acessibilidade para atender a usuários de teclado e leitores de tela:

- **Idioma e estrutura semântica:** Configuração de `lang="pt-BR"` no `src/index.html` e uso de elementos semânticos (`<header>`, `<main>`, `<article>`, `<section>`, `<figure>`) para navegação estruturada.
- **Texto alternativo em imagens:** Atributos `alt` descritivos nas tags `<img>` da ilustração da microlição e da medalha de conquista.
- **Contraste adequado:** Combinações de cores com alto contraste entre fundo e texto (cabeçalho `#0F766E` com texto branco `#FFFFFF`; alertas e destaques com `#FBBF24` e texto escuro `#78350F` / `#111827`).
- **Navegação por teclado e foco visível:** Uso exclusivo de elementos nativos `<button>` para todas as ações e alternativas do quiz, com indicador de foco visível de alto contraste (`outline: 3px solid #FBBF24` em `:focus-visible`).
- **Rótulos ARIA e suporte a leitores de tela:**
  - Barra de progresso com `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` e `aria-label`.
  - Agrupamento das alternativas com `role="group"`, `aria-labelledby` e estado dinâmico `aria-pressed`.
  - Região de feedback com `role="status"` e `aria-live="polite"` para anunciar automaticamente as mensagens de acerto ou erro.
  - Textos ocultos visualmente (`.sr-only`) indicando *"Resposta correta"* ou *"Sua escolha, incorreta"*, garantindo que o resultado não dependa apenas da diferenciação por cores ou ícones visuais.

---