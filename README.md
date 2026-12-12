# EduMind$ - Tela de Microlição e Relatório de Testes (Desafio Técnico TT-2)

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
## Relatório de Testes

Os testes abaixo foram realizados no arquivo `pagina_teste.html`.

### Defeito 1: Quebra de layout e rolagem horizontal em telas de celular
- **a. Título do problema:** Container com largura fixa impede a adaptação da interface em dispositivos móveis.
- **b. Passos para reproduzir:**
  1. Abrir o arquivo `pagina_teste.html` no navegador.
  2. Pressionar `F12` e ativar a barra de ferramentas de dispositivo (`Ctrl+Shift+M`), selecionando uma largura de celular (ex.: 375 × 667 px).
- **c. Resultado esperado:** O formulário e os botões devem se ajustar à largura da tela do celular sem gerar barra de rolagem horizontal ou cortar conteúdos.
- **d. Resultado obtido:** O container mantém largura fixa de `760px`, ultrapassando os limites da tela do celular, exigindo rolagem horizontal e cortando parte dos campos e botões.
- **e. Gravidade:** Alta
- **f. Dispositivo ou navegador usado:** Computador - Google Chrome (Modo Responsivo / DevTools em 375×667 px).

### Defeito 2: Cálculo subestima o número de semanas por arredondamento incorreto (`Math.floor`)
- **a. Título do problema:** Arredondamento para baixo (`Math.floor`) informa menos semanas do que o necessário para atingir a meta.
- **b. Passos para reproduzir:**
  1. Abrir o arquivo `pagina_teste.html`.
  2. No campo "Valor da meta (R$)", digitar `200`.
  3. No campo "Quanto você guarda por semana (R$)", digitar `30`.
  4. Clicar no botão **Calcular**.
- **c. Resultado esperado:** Como $200 \div 30 = 6,66\dots$, o sistema deve arredondar para cima (`Math.ceil`) e informar **7 semanas**, garantindo que o valor total acumulado atinja ou supere R$ 200,00.
- **d. Resultado obtido:** O sistema exibe *"Guardando R$ 30,00 por semana, você atinge a sua meta em 6 semanas"*, valor insuficiente (em 6 semanas seriam acumulados R$ 180,00).
- **e. Gravidade:** Alta
- **f. Dispositivo ou navegador usado:** Computador - Google Chrome.

### Defeito 3: Aceitação de valores iguais a zero ou negativos (divisão por zero / `Infinity`)
- **a. Título do problema:** Falta de validação para valores menores ou iguais a zero nos campos numéricos.
- **b. Passos para reproduzir:**
  1. Abrir o arquivo `pagina_teste.html`.
  2. Preencher "Valor da meta (R$)" com `200` e "Quanto você guarda por semana (R$)" com `0` (ou um valor negativo como `-20`).
  3. Clicar no botão **Calcular**.
- **c. Resultado esperado:** O sistema deve exibir uma mensagem de validação informando que o valor da meta e o depósito semanal devem ser maiores que zero.
- **d. Resultado obtido:** Ao informar `0` no depósito semanal, o sistema realiza uma divisão por zero e exibe *"em Infinity semanas"*. Ao informar valores negativos, exibe uma quantidade negativa de semanas.
- **e. Gravidade:** Alta
- **f. Dispositivo ou navegador usado:** Computador - Google Chrome.

### Defeito 4: Botão "Limpar" não oculta nem apaga o resultado anterior
- **a. Título do problema:** Ação de limpar formulário mantém a caixa de resultado visível na tela.
- **b. Passos para reproduzir:**
  1. Preencher os campos "Nome da meta", "Valor da meta (R$)" e "Quanto você guarda por semana (R$)" com valores válidos (ex.: `Fone`, `200`, `50`).
  2. Clicar em **Calcular** para exibir a caixa de resultado.
  3. Clicar no botão **Limpar**.
- **c. Resultado esperado:** Todos os campos do formulário devem ser esvaziados e a caixa de resultado (`#resultado`) deve ser limpa e ocultada novamente.
- **d. Resultado obtido:** Os três campos de entrada são esvaziados, mas a caixa com o resultado do cálculo anterior permanece exibida na tela.
- **e. Gravidade:** Média
- **f. Dispositivo ou navegador usado:** Computador - Google Chrome.

### Defeito 5: Link "Ver dicas de economia" direciona para página inexistente
- **a. Título do problema:** Link quebrado para arquivo HTML inexistente (`dicas-de-economia.html`).
- **b. Passos para reproduzir:**
  1. Abrir o arquivo `pagina_teste.html`.
  2. Clicar no link **Ver dicas de economia**, localizado abaixo dos botões do simulador.
- **c. Resultado esperado:** O usuário deve ser direcionado para uma página válida com dicas de economia ou conteúdo informativo correspondente.
- **d. Resultado obtido:** O navegador tenta abrir `dicas-de-economia.html` e exibe erro de arquivo/página não encontrada (`404`).
- **e. Gravidade:** Média
- **f. Dispositivo ou navegador usado:** Computador - Google Chrome.

---

## Declaração de uso de inteligência artificial

Usei IA neste desafio? ( X ) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Para que usei | O que mudei ou conferi depois |
|---|---|---|---|
| estrutura da tela | Google Gemini (Gemini 4 Hydrogen) | gerar código inicial do projeto Angular (`app.html` e `app.ts`) | adaptei placeholders para imagens SVG locais, conferi todo o texto da microlição e testei a estrutura no navegador |
| estilo e responsividade | Google Gemini (Gemini 4 Hydrogen) | revisar e melhorar o código CSS responsivo | solicitei refatoração para variáveis CSS globais no `:root` (`styles.css`) e validei o layout no modo celular e desktop |
| quiz | Google Gemini (Gemini 4 Hydrogen) | refatorar código da lógica de seleção, bloqueio e pontuação | conferi as 3 perguntas, alternativas e mensagens de feedback conforme o enunciado do edital |
| acessibilidade | Google Gemini (Gemini 4 Hydrogen) | revisar o código com atributos ARIA e semântica | utilizei apenas (`lang="pt-BR"`, `alt`, `.sr-only` e `aria-live`) e testei a navegação por teclado (`Tab` / `Enter`) |
| relatório de testes | Google Gemini (Gemini 4 Hydrogen) | revisar o relatório | reproduzi manualmente os 5 cenários no `pagina_teste.html` pelo Chrome e validei cada resultado |
| README | Google Gemini (Gemini 4 Hydrogen) | reescrever documentação | revisei todas as seções, links do repositório e esta declaração antes do envio |