# Relatório de Migração de Portfólio Pessoal para React com Vite

**Aluno:** Luis Fernando Santos Sampaio  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** Universidade CEUMA  
**Tecnologias principais:** React, JavaScript, Vite, HTML e CSS  
**Data:** dezembro de 2026

---

## 1. Resumo

Este relatório apresenta a migração de um portfólio pessoal desenvolvido originalmente com HTML, CSS e JavaScript estático para uma aplicação construída com React e Vite. O objetivo principal foi modernizar a organização do projeto, facilitar a manutenção do código e criar uma estrutura adequada para apresentação acadêmica, sem perder as funcionalidades existentes.

Durante a migração, o site foi dividido em componentes reutilizáveis, os dados repetidos foram organizados em arrays e as interações passaram a ser controladas pelo estado do React. Foram preservados o modo escuro, o menu responsivo, a navegação por seções, a impressão do currículo em uma página A4, a exibição das stacks tecnológicas, os projetos, os contatos e a responsividade.

O resultado é uma aplicação React simples, escrita em JavaScript e sem o uso de TypeScript, Redux, banco de dados ou roteamento. A solução utiliza React 18, ReactDOM 18 e Vite 5.

## 2. Introdução

Um portfólio pessoal é uma aplicação importante para apresentar formação, habilidades, projetos e formas de contato. A primeira versão do portfólio utilizava uma estrutura estática, com arquivos separados de HTML, CSS e JavaScript.

Embora essa abordagem funcione bem para páginas pequenas, a repetição de estruturas pode dificultar alterações futuras. Por exemplo, adicionar um projeto, uma stack ou um contato pode exigir a duplicação de vários blocos HTML.

A migração para React foi realizada para organizar melhor a interface e demonstrar conceitos importantes do desenvolvimento moderno de aplicações web, como componentes, propriedades, estado, efeitos e renderização de listas.

## 3. Objetivos

### 3.1 Objetivo geral

Migrar o portfólio pessoal de uma estrutura estática para uma aplicação React com Vite, mantendo suas funcionalidades e melhorando a organização do código.

### 3.2 Objetivos específicos

- Dividir a interface em componentes React;
- Separar os dados da estrutura visual;
- Utilizar JavaScript básico e didático;
- Controlar o modo escuro com `useState`;
- Controlar o menu mobile com estado;
- Persistir a preferência de tema com `localStorage`;
- Renderizar listas com arrays e `.map()`;
- Preservar o currículo para impressão em PDF;
- Manter a responsividade para diferentes tamanhos de tela;
- Criar uma estrutura simples para facilitar a explicação acadêmica;
- Validar o build e o funcionamento da aplicação.

## 4. Tecnologias utilizadas

### 4.1 React

React é uma biblioteca JavaScript utilizada para construir interfaces. No projeto, a página foi dividida em componentes, permitindo organizar cada parte do portfólio separadamente.

### 4.2 ReactDOM

O ReactDOM conecta a aplicação React ao HTML. O método `createRoot` monta o componente principal dentro do elemento `root` do arquivo `index.html`.

```jsx
createRoot(document.getElementById('root')).render(<App />);
```

### 4.3 Vite

Vite é a ferramenta utilizada para executar o projeto durante o desenvolvimento e gerar os arquivos otimizados para produção. Ele oferece os comandos `npm run dev`, `npm run build` e `npm run preview`.

### 4.4 JavaScript e JSX

O projeto foi desenvolvido em JavaScript, utilizando JSX para escrever estruturas parecidas com HTML dentro dos componentes React. Não foi utilizado TypeScript, para manter o código mais simples e adequado ao nível da apresentação.

### 4.5 HTML e CSS

O HTML fornece o elemento inicial `root` e os metadados da página. O CSS é responsável pelo layout, cores, responsividade, modo escuro e regras específicas de impressão.

### 4.6 Lucide e Simple Icons

Os ícones de interface utilizam Lucide carregado por CDN. Os ícones das tecnologias utilizam imagens da biblioteca Simple Icons, também carregadas por CDN.

## 5. Estrutura atual do projeto

```text
curriculo-pessoal/
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── EXPLICACAO-REACT.md
├── RELATORIO-MIGRACAO-REACT.md
└── src/
    ├── App.jsx
    ├── components.jsx
    ├── data.js
    ├── main.jsx
    └── styles.css
```

### 5.1 `index.html`

É o documento HTML inicial. Ele contém os metadados, o título, o carregamento do Lucide e o elemento onde o React será montado:

```html
<div id="root"></div>
```

### 5.2 `src/main.jsx`

É o ponto de entrada da aplicação. Importa o React, o ReactDOM, o componente `App` e os estilos globais.

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')).render(<App />);
```

### 5.3 `src/App.jsx`

Contém o componente principal `App`. Ele organiza as seções do site e concentra os estados do modo escuro e do menu mobile.

O arquivo utiliza:

- `useState` para controlar valores que mudam;
- `useEffect` para executar efeitos depois da renderização;
- `window.print()` para abrir a impressão do currículo;
- importação dos componentes visuais.

### 5.4 `src/components.jsx`

Contém os componentes da interface:

- `Icon`;
- `SectionHeading`;
- `Header`;
- `Hero`;
- `About`;
- `Education`;
- `Projects`;
- `Skills`;
- `Contact`.

A separação dos componentes evita que todo o código fique concentrado em um único arquivo e facilita a leitura durante a apresentação.

### 5.5 `src/data.js`

Armazena os dados que aparecem na interface:

- `stacks`;
- `projects`;
- `skills`;
- `contacts`.

Essa separação permite alterar o conteúdo sem precisar modificar a estrutura dos componentes.

Exemplo:

```jsx
export const projects = [
  {
    title: 'Casas Angra',
    description: 'Desenvolvimento de uma solução digital para uma loja de casa e decoração.'
  }
];
```

### 5.6 `src/styles.css`

Contém os estilos da aplicação, incluindo:

- layout principal;
- cores e tipografia;
- cartões de projetos e contatos;
- organização das stacks;
- modo escuro;
- menu responsivo;
- regras para telas menores;
- regras para impressão em formato A4.

## 6. Funcionamento do React no projeto

### 6.1 Componentes

Cada componente é uma função que retorna JSX. Por exemplo, o componente `Projects` representa a seção de projetos. O componente `Header` representa o cabeçalho e os controles de navegação.

A composição acontece no componente `App`:

```jsx
<Header />
<main>
  <Hero />
  <About />
  <Education />
  <Projects />
  <Skills />
  <Contact />
</main>
```

### 6.2 Props

Props são informações passadas de um componente para outro. O componente `SectionHeading` recebe propriedades para reutilizar o mesmo padrão de título em diferentes seções:

```jsx
function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
```

### 6.3 Arrays e `.map()`

Os arrays evitam a repetição de código. Os projetos são armazenados em uma lista e depois renderizados com `.map()`:

```jsx
{projects.map((project) => (
  <article key={project.title}>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
  </article>
))}
```

A propriedade `key` identifica cada item da lista para o React.

### 6.4 Estado com `useState`

O modo escuro é controlado por estado:

```jsx
const [darkMode, setDarkMode] = useState(false);
```

O menu mobile utiliza outro estado:

```jsx
const [menuOpen, setMenuOpen] = useState(false);
```

Quando uma função de atualização é chamada, o React renderiza novamente a interface com o novo valor.

### 6.5 Efeitos com `useEffect`

O projeto utiliza `useEffect` para aplicar o tema e salvar a preferência do usuário:

```jsx
useEffect(() => {
  document.body.classList.toggle('dark-mode', darkMode);
  localStorage.setItem('tema', darkMode ? 'dark' : 'light');
}, [darkMode, menuOpen]);
```

Outro efeito adiciona e remove o evento de fechamento do menu quando o usuário clica em um link de navegação.

### 6.6 Eventos

Os botões utilizam eventos React, principalmente `onClick`:

```jsx
<button onClick={() => setDarkMode((value) => !value)}>
  Mudar tema
</button>
```

O botão de currículo chama a função nativa do navegador:

```jsx
<button onClick={() => window.print()}>
  Baixar currículo em PDF
</button>
```

## 7. Funcionalidades mantidas

### 7.1 Modo escuro

O usuário pode alternar entre o modo claro e o modo escuro. A preferência é salva no `localStorage`, permitindo que o tema seja mantido após recarregar a página.

### 7.2 Menu responsivo

Em telas menores, a navegação é controlada por um botão. O estado `menuOpen` adiciona ou remove a classe visual do menu.

### 7.3 Navegação por seções

O menu utiliza links com âncoras, como `#sobre`, `#projetos` e `#contato`, permitindo navegar diretamente para cada parte da página.

### 7.4 Currículo em PDF

O currículo utiliza a impressão do navegador. As regras `@media print` escondem elementos desnecessários e ajustam o conteúdo para uma página A4.

### 7.5 Stacks tecnológicas

As tecnologias são organizadas em grupos:

- Frontend;
- Backend e dados;
- Ferramentas e deploy.

Entre as tecnologias apresentadas estão React, TypeScript, JavaScript, Tailwind CSS, Vite, Figma, Node.js, Python, SQLite, Supabase, Vercel, Render, n8n e Git.

### 7.6 Projetos

A seção de projetos apresenta experiências acadêmicas, independentes e projetos em desenvolvimento. O projeto Casas Angra possui destaque e links para o site e o GitHub.

### 7.7 Contatos

A seção de contatos apresenta e-mail, WhatsApp, LinkedIn, Instagram e GitHub, utilizando cards com ícones e links.

### 7.8 Responsividade

O CSS possui regras para diferentes larguras de tela. O layout se adapta a computadores, tablets e celulares, reorganizando os cartões, as stacks, os botões e o menu.

## 8. Processo de migração

A migração foi realizada em etapas:

1. Análise do site estático e das funcionalidades existentes;
2. Criação do projeto React com Vite;
3. Instalação de React, ReactDOM e Vite;
4. Transferência e adaptação dos estilos para `src/styles.css`;
5. Criação dos componentes React;
6. Transformação dos dados repetidos em arrays;
7. Implementação do estado do modo escuro e do menu;
8. Configuração do `localStorage` e da impressão em PDF;
9. Separação da aplicação em `App.jsx`, `components.jsx`, `data.js` e `main.jsx`;
10. Execução do build e testes de renderização;
11. Registro das alterações no Git e envio para o GitHub.

## 9. Testes e validação

Foram realizados os seguintes testes:

### 9.1 Instalação das dependências

```bash
npm install
```

As dependências foram instaladas e o arquivo `package-lock.json` foi gerado.

### 9.2 Build de produção

```bash
npm run build
```

O build foi concluído com sucesso. O Vite gerou a pasta `dist` com os arquivos otimizados da aplicação.

### 9.3 Renderização no navegador

A aplicação foi executada com o preview do Vite e validada em um navegador headless. Foram confirmados os textos e seções principais:

- Luis Fernando;
- Casas Angra;
- Desenvolvedor Full-Stack;
- GitHub.

### 9.4 Verificação de erros

O console do navegador foi verificado após a correção do import explícito do React. Não foram encontrados erros de `ReferenceError`, `TypeError` ou exceções de runtime.

### 9.5 Validação do PDF

O currículo foi gerado pela impressão da aplicação React. O arquivo resultante foi validado com:

- uma página;
- tamanho A4;
- presença do projeto Casas Angra;
- preservação das informações principais.

### 9.6 Validação do Git

Foi executado `git diff --check`, sem problemas de espaços ou erros de formatação. As alterações foram enviadas para o repositório remoto.

## 10. Controle de versão

A migração foi registrada em dois commits principais:

```text
4e6c041 Migra portfólio para React com Vite
47f5f23 Organiza React em arquivos separados
```

O segundo commit separou a aplicação em arquivos mais didáticos e atualmente está alinhado com a branch `main` do repositório remoto.

## 11. Como executar o projeto

Após clonar o repositório, execute:

```bash
npm install
npm run dev
```

O Vite exibirá um endereço local, normalmente:

```text
http://localhost:5173
```

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

## 12. Possíveis perguntas para a apresentação

### Por que React foi utilizado?

React facilita a divisão da interface em componentes reutilizáveis e permite atualizar a tela de acordo com mudanças no estado.

### Qual é a diferença entre props e estado?

Props são informações recebidas por um componente. Estado é uma informação controlada pelo componente e que pode mudar durante o uso da aplicação.

### Por que utilizar arrays?

Os arrays organizam dados repetidos, como projetos e contatos. Com `.map()`, a interface é gerada automaticamente sem duplicar HTML.

### Para que serve o `key`?

O `key` identifica cada item de uma lista para que o React consiga acompanhar alterações entre uma renderização e outra.

### Para que serve o `useState`?

Ele permite criar e atualizar estados, como o modo escuro e a abertura do menu mobile.

### Para que serve o `useEffect`?

Ele executa efeitos colaterais após a renderização, como alterar classes do `body`, usar `localStorage` e registrar eventos.

### O React substitui JavaScript?

Não. React é uma biblioteca JavaScript. Ele organiza a construção da interface, mas continua utilizando recursos comuns da linguagem.

### Qual é a função do Vite?

O Vite executa o servidor de desenvolvimento e transforma os arquivos React em uma versão otimizada para produção.

### Como o PDF é criado?

O projeto chama `window.print()`. O navegador abre a impressão e o CSS usa `@media print` para ajustar o conteúdo ao formato A4.

## 13. Conclusão

A migração cumpriu o objetivo de transformar o portfólio estático em uma aplicação React organizada, simples e funcional. As principais funcionalidades foram preservadas, enquanto a estrutura interna ficou mais clara e adequada para manutenção.

A divisão entre `App.jsx`, `components.jsx`, `data.js`, `main.jsx` e `styles.css` facilita a compreensão do projeto e permite explicar os conceitos fundamentais do React de forma prática. O projeto demonstra o uso de JSX, componentes, props, arrays, `.map()`, estado, efeitos, eventos, persistência local e build com Vite.

Além da organização do código, a aplicação foi validada com build de produção, execução no navegador, verificação de erros e geração de currículo em uma página A4. Dessa forma, o portfólio está pronto para ser apresentado academicamente e continuar recebendo novas melhorias.

## 14. Resumo para apresentação oral

> “Meu projeto é um portfólio pessoal migrado de HTML, CSS e JavaScript estático para React com Vite. Separei a aplicação em componentes e coloquei os dados de projetos, contatos, habilidades e stacks em um arquivo próprio. Usei `useState` para controlar o modo escuro e o menu mobile, e `useEffect` para salvar o tema no `localStorage` e executar ações após a renderização. O método `.map()` gera os cartões a partir dos arrays, evitando repetição de código. O currículo continua sendo gerado pela impressão do navegador, com CSS específico para uma página A4. O build foi testado com Vite e a aplicação foi enviada para o GitHub.”
