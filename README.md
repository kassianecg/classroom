# Classroom — Aula 1

Projeto de estudo desenvolvido durante o curso Full Stack com React. Demonstra conceitos fundamentais de React como **componentes**, **hooks** (`useState`, `useEffect`) e **custom hooks**.

## Tecnologias

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- CSS Modules

## Estrutura do projeto

```
src/
├── App.tsx                  # Componente raiz com contador
├── global.css               # Estilos globais
├── app.module.css           # Estilos do App
├── components/
│   └── button/
│       ├── index.tsx        # Componente Button reutilizável
│       └── styles.module.css
└── hooks/
    └── useMessage.ts        # Custom hook de mensagens
```

## Conceitos abordados

- `useState` — gerenciamento de estado local (contador)
- `useEffect` — efeitos colaterais e ciclo de vida dos componentes
- Custom hooks — criação e uso do `useMessage`
- CSS Modules — estilização com escopo por componente
- Props com spread (`...rest`) no componente `Button`

## Como rodar

```bash
npm install
npm run dev
```

## Scripts disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Visualiza o build de produção |
| `npm run lint` | Executa o linter |
