# Portfólio profissional — Luis Fernando

Portfólio pessoal desenvolvido para apresentar minha formação em Análise e Desenvolvimento de Sistemas, meus projetos, minhas habilidades e meus canais de contato.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=111827)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-174B83)](https://github.com/lfernandozzz/curriculo-pessoal)

## Sobre o projeto

O site funciona como um cartão de visitas profissional online. Ele reúne minha apresentação, trajetória acadêmica, formação, projetos, stacks tecnológicas e formas de contato em uma página responsiva.

O projeto foi construído com React e Vite, usando JavaScript básico. A interface foi dividida em componentes, os conteúdos repetidos são mantidos em arrays e as funcionalidades interativas utilizam `useState`, `useEffect` e APIs nativas do navegador.

## Acesse o projeto

- **Repositório:** [github.com/lfernandozzz/curriculo-pessoal](https://github.com/lfernandozzz/curriculo-pessoal)
- **Deploy:** [ver deployment na Vercel](https://vercel.com/luis-fernando2/curriculo-pessoal/TnFq76ns9cfTpeMDeLdWxgUdAahT)

## Capturas de tela

### Desktop — captura real do portfólio

![Portfólio em tela desktop](docs/screenshots/portfolio-desktop.png)

### Mobile — captura real do portfólio

![Portfólio em tela mobile](docs/screenshots/portfolio-mobile.png)

## Funcionalidades

- Apresentação profissional e localização;
- Seção sobre minha trajetória;
- Formação acadêmica na Universidade CEUMA;
- Cards de projetos acadêmicos e independentes;
- Destaque para o projeto Casas Angra;
- Stacks agrupadas em Frontend, Backend & Dados e Ferramentas & Deploy;
- Ícones das tecnologias;
- Modo escuro com preferência salva no navegador;
- Menu responsivo para celulares;
- Navegação por âncoras entre as seções;
- Currículo preparado para impressão em uma página A4;
- Links clicáveis para e-mail, WhatsApp, LinkedIn, Instagram e GitHub.

## Tecnologias utilizadas

### Frontend

- React 18;
- ReactDOM 18;
- JavaScript;
- JSX;
- HTML5;
- CSS3;
- Vite 5.

### Bibliotecas e recursos

- Lucide para ícones de interface;
- Simple Icons para ícones das tecnologias;
- `localStorage` para salvar o tema escolhido;
- `window.print()` e `@media print` para o currículo em PDF.

### Publicação

- Vercel;
- `vercel.json` com comando de build, diretório `dist` e fallback para SPA.

## Estrutura do projeto

```text
curriculo-pessoal/
├── docs/
│   └── screenshots/
│       ├── portfolio-desktop.png
│       └── portfolio-mobile.png
├── src/
│   ├── App.jsx
│   ├── components.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

### Responsabilidade dos arquivos principais

- `src/main.jsx`: inicia o React e monta o `App` no elemento `root`;
- `src/App.jsx`: organiza as seções e controla o modo escuro e o menu mobile;
- `src/components.jsx`: contém os componentes visuais do portfólio;
- `src/data.js`: armazena projetos, contatos, habilidades e stacks;
- `src/styles.css`: define layout, cores, responsividade, tema escuro e impressão;
- `vercel.json`: configura o build e o redirecionamento de rotas da SPA.

## Como executar localmente

### Pré-requisitos

- Node.js instalado;
- npm instalado;
- Git instalado, caso o repositório seja clonado.

### Instalação

```bash
git clone https://github.com/lfernandozzz/curriculo-pessoal.git
cd curriculo-pessoal
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Depois, abra o endereço indicado pelo Vite, normalmente `http://localhost:5173`.

### Build de produção

```bash
npm run build
```

O comando gera a pasta `dist` com os arquivos otimizados.

### Testar o build localmente

```bash
npm run preview
```

## Deploy na Vercel

O projeto está preparado para publicação na Vercel:

- **Build command:** `npm run build`;
- **Output directory:** `dist`;
- **SPA fallback:** rotas não encontradas são encaminhadas para `/` por meio do `vercel.json`.

Para publicar pela própria conta:

1. Acesse [vercel.com](https://vercel.com/);
2. Escolha **Add New Project**;
3. Importe o repositório `lfernandozzz/curriculo-pessoal`;
4. Confirme o comando `npm run build`;
5. Confirme o diretório `dist`;
6. Clique em **Deploy**;
7. Copie o domínio gerado para compartilhar a aplicação publicada.

O fallback SPA é importante quando uma aplicação possui rotas internas. Ele evita que um acesso direto a uma rota publicada seja interpretado apenas pelo servidor e retorne erro 404.

## Testes realizados

- `npm run build`: concluído com sucesso;
- Renderização validada em viewport desktop;
- Renderização validada em viewport mobile;
- Menu e layout responsivo conferidos;
- Links de navegação por seção mantidos;
- PDF configurado para uma página A4;
- Fallback de SPA configurado no `vercel.json`;
- `git diff --check`: sem problemas de formatação.

Este projeto não utiliza uma API externa ou backend. Por isso, a etapa de API não se aplica à versão atual: os dados do portfólio são estáticos e ficam no arquivo `src/data.js`.

## Reflexão

### Qual é o impacto de ter um projeto documentado e publicado no portfólio?

Ter um projeto documentado e publicado mostra que o desenvolvedor consegue ir além de escrever código. Também demonstra organização, capacidade de explicar decisões, atenção aos detalhes e domínio do processo de entrega. Um projeto online permite que outra pessoa veja o resultado funcionando, conheça as tecnologias usadas e entenda como executar o código.

A publicação também transforma o repositório em uma evidência prática. Em vez de apenas afirmar que conheço React, posso apresentar uma aplicação real com componentes, estado, responsividade, impressão em PDF e organização de dados.

### Por que o README é a primeira coisa que um recrutador lê?

O README normalmente é a porta de entrada do repositório. Antes de abrir todos os arquivos, o recrutador precisa entender rapidamente o que foi construído, qual problema o projeto resolve, quais tecnologias foram usadas e onde pode visualizar o resultado.

Um README bem escrito reduz o tempo necessário para avaliar o projeto. As capturas mostram o resultado visual, as instruções permitem executar a aplicação e os links de deploy e repositório facilitam a verificação. Isso transmite clareza e cuidado com a entrega.

## Autor

**Luis Fernando Santos Sampaio**

- GitHub: [@lfernandozzz](https://github.com/lfernandozzz)
- LinkedIn: [/in/lfernandozzz](https://www.linkedin.com/in/lfernandozzz)
- E-mail: [luis252fernando@gmail.com](mailto:luis252fernando@gmail.com)
