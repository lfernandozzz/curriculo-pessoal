# Guia de apresentação: portfólio em React

## O que foi alterado

O portfólio deixou de ser uma página estática com HTML e JavaScript separados e passou a ser uma aplicação React simples, criada com Vite. As funcionalidades foram mantidas: menu responsivo, modo escuro, impressão do currículo, stacks, projetos, links de contato e layout responsivo.

A ideia foi usar React sem complicar. Não há Redux, roteamento, banco de dados ou componentes de terceiros para controlar o estado. O projeto usa somente `react`, `react-dom` e `vite`.

## Estrutura dos arquivos

```text
index.html          Ponto de entrada da página e metadados
package.json        Dependências e comandos do projeto
vercel.json         Configuração do build publicado
src/main.jsx        Entrada da aplicação React
src/App.jsx         Componente principal, estado e efeitos
src/components.jsx  Componentes visuais reutilizáveis
src/data.js         Projetos, contatos, stacks e habilidades
src/styles.css      Estilos visuais e impressão do currículo
```

## Como o React funciona neste projeto

O arquivo `src/main.jsx` chama `createRoot` para montar o componente principal dentro do elemento `<div id="root"></div>` do `index.html`:

```jsx
createRoot(document.getElementById('root')).render(<App />)
```

`App` é o componente principal, localizado em `src/App.jsx`. Ele organiza os componentes `Header`, `Hero`, `About`, `Education`, `Projects`, `Skills` e `Contact`, que ficam em `src/components.jsx`. Os dados usados pelas listas ficam em `src/data.js`, separados da estrutura visual.

### Componentes

Um componente React é uma função que retorna JSX. JSX parece HTML, mas permite misturar estrutura e JavaScript:

```jsx
function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {children}
    </div>
  )
}
```

`SectionHeading` recebe `eyebrow`, `title` e `children` como props. Assim, o mesmo cabeçalho é reutilizado em várias seções sem copiar a estrutura.

### Arrays e `.map()`

Os projetos, contatos, competências e stacks ficam em arrays no arquivo `src/data.js`. O método `.map()` transforma cada item em JSX dentro dos componentes:

```jsx
{projects.map((project) => (
  <article className="project-card" key={project.title}>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
  </article>
))}
```

A propriedade `key` ajuda o React a identificar cada item da lista quando a interface é atualizada.

### Estado com `useState`

O modo escuro e o menu mobile são estados do componente `App`:

```jsx
const [darkMode, setDarkMode] = useState(false)
const [menuOpen, setMenuOpen] = useState(false)
```

O primeiro valor é o estado atual. A segunda variável é a função que atualiza esse estado. Quando `setDarkMode` ou `setMenuOpen` é chamado, o React renderiza novamente as partes necessárias da interface.

### Efeitos com `useEffect`

O primeiro `useEffect` aplica a classe CSS `dark-mode` no `<body>` e salva a preferência no `localStorage`:

```jsx
useEffect(() => {
  document.body.classList.toggle('dark-mode', darkMode)
  localStorage.setItem('tema', darkMode ? 'dark' : 'light')
}, [darkMode, menuOpen])
```

A lista entre colchetes é a dependência do efeito. Quando um valor dessa lista muda, o efeito é executado novamente.

O segundo `useEffect` fecha o menu quando o usuário clica em um link de navegação. Ele também remove os eventos quando o componente é desmontado. Isso evita acumular listeners desnecessários.

### Eventos

Os botões usam eventos React, como `onClick`:

```jsx
<button onClick={() => setDarkMode((value) => !value)}>
  Mudar tema
</button>
```

Para gerar o PDF, o projeto usa a impressão nativa do navegador:

```jsx
<button onClick={() => window.print()}>
  Currículo PDF
</button>
```

O CSS dentro de `@media print` esconde o menu e reorganiza o currículo para uma página A4.

## O que é JSX

JSX é uma sintaxe que permite escrever uma estrutura parecida com HTML dentro do JavaScript. No JSX:

- `class` vira `className`;
- eventos usam `onClick`, `onChange` e outros nomes em camelCase;
- JavaScript dentro da marcação fica entre `{}`;
- componentes precisam começar com letra maiúscula;
- elementos vazios precisam ser fechados, como `<Icon />`.

## Perguntas que podem aparecer na apresentação

### Por que usar React?

React facilita dividir a interface em componentes reutilizáveis e atualizar somente o que mudou. Neste projeto, isso aparece principalmente nas listas de projetos, stacks, competências e contatos.

### Qual é a diferença entre estado e props?

Estado é uma informação controlada pelo próprio componente e que pode mudar, como `darkMode`. Props são informações recebidas por um componente, como `title` e `eyebrow` recebidos por `SectionHeading`.

### Por que os projetos ficam em um array?

Para evitar repetir a mesma estrutura HTML. Se um projeto novo for adicionado ao array, o `.map()` cria o cartão automaticamente.

### O que faz o `key` do `.map()`?

Ele fornece uma identificação estável para cada item da lista. O React usa essa identificação para comparar a lista antiga com a nova.

### O que faz o `useEffect`?

Ele executa efeitos colaterais depois da renderização, como alterar o `body`, salvar no `localStorage`, criar os ícones e registrar eventos.

### O que acontece quando o modo escuro é clicado?

O estado `darkMode` muda. O React renderiza novamente o botão, o `useEffect` adiciona ou remove `dark-mode` do `body`, e o CSS troca as cores usando as regras `body.dark-mode`.

### React substitui o JavaScript?

Não. React é uma biblioteca JavaScript. Ele fornece uma forma organizada de construir interfaces, mas a lógica continua sendo JavaScript.

### O que é o Vite?

Vite é a ferramenta de desenvolvimento e build. Durante o desenvolvimento, ele serve a aplicação rapidamente. No build, transforma os arquivos React em arquivos otimizados dentro de `dist`.

### O que acontece no deploy?

O Vercel executa `npm run build`, gera a pasta `dist` e publica o conteúdo dela. A configuração está em `vercel.json`.

### O que ainda é JavaScript comum neste projeto?

`localStorage`, `window.print()`, arrays, funções, eventos e manipulação de links continuam sendo JavaScript. React organiza esses recursos dentro de componentes e estado.

## Como executar localmente

```bash
npm install
npm run dev
```

Para testar o build de produção:

```bash
npm run build
npm run preview
```

## Resumo de 30 segundos para apresentar

> “Transformei o portfólio em uma aplicação React simples usando Vite. Separei a interface em componentes como Header, Hero, Projects e Contact. Os dados repetidos ficam em arrays e são renderizados com map, evitando duplicação de HTML. Usei useState para controlar o modo escuro e o menu mobile, e useEffect para persistir o tema no localStorage e atualizar os ícones. O currículo continua usando a impressão do navegador, com regras CSS específicas para gerar uma página A4.”
