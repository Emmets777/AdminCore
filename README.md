# AdminCore

Painel administrativo construído com **React, TypeScript e Vite**, pensado como base para gerenciar um negócio: dashboard, produtos, entregas, recebimentos, perfil e configurações.

## Funcionalidades

- Navegação entre páginas com **React Router** (dashboard, produtos, entregas, recebimentos, perfil e configurações), incluindo rota de página não encontrada
- Layout com componentes separados de **Aside**, **Header** e **Main**
- **Tema claro/escuro** com Context API, persistido em `localStorage` e respeitando a preferência de tema do sistema na primeira visita
- Tipagem da navegação com TypeScript (`PageId`, `NavItem`)
- Ícones com React Icons
- **Dashboard consumindo a API REST DummyJSON** com `fetch` em `useEffect`, interfaces TypeScript, `AbortController`, estados de loading, erro e lista vazia, busca por nome e cards de resumo (produtos, estoque total e avaliação média)

## Tecnologias

- React 19
- TypeScript
- Vite
- React Router DOM
- React Icons
- ESLint

## Como rodar

```bash
npm install
npm run dev
```

Depois, abra o endereço que o Vite mostrar no terminal (geralmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
```

## Status

Projeto em desenvolvimento. A estrutura de layout, rotas e tema está pronta; o Dashboard já consome dados reais de API REST; as demais páginas internas estão sendo construídas.

## Autor

Fabio — [@Emmets777](https://github.com/Emmets777)
