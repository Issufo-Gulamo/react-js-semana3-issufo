# My React App - Semana 3 (Issufo Gulamo)

## Resumo
Aplicativo React criado para a Semana 3: React.js, JSX e Tailwind CSS — demonstra componentes reutilizáveis,
gerenciamento de estado com hooks, integração de API, persistência com LocalStorage e estilização com Tailwind.

## Como rodar localmente

1. Instale as dependências:
```bash
npm install
```

2. Rode em modo de desenvolvimento:
```bash
npm run dev
```

3. Build para produção:
```bash
npm run build
```

## Deploy no Vercel
1. Faça login no Vercel (https://vercel.com) com GitHub.
2. Crie um novo projeto e importe este repositório.
3. Vercel detecta Vite automaticamente. Build command: `npm run build`, Output dir: `dist`.
4. Deploy e copie o link gerado para o README.

## Arquitetura
- `src/components` - Button, Card, Navbar, Footer, TaskManager, Layout
- `src/contexts` - ThemeContext para modo claro/escuro
- `src/hooks` - useLocalStorage
- `src/utils` - fetchTodos para API
- `public` - index.html

## Funcionalidades implementadas
- Adicionar / Concluir / Excluir tarefas
- Filtrar (Todas / Ativas / Concluídas)
- Pesquisa de tarefas
- Persistência em LocalStorage
- Integração com JSONPlaceholder (carrega tarefas iniciais, carregamento extra)
- Alternador de tema claro/escuro
- Responsivo com Tailwind CSS

## Observações
- Se tiver problema com BOM no package.json, este arquivo já está limpo nesta versão.
- Depois de fazer deploy no Vercel, coloque o link aqui:
> Link do deploy: https://<seu-site>.vercel.app

## Autor
Issufo Gulamo
