# Chronos Pomodoro

Timer Pomodoro feito com React 19, TypeScript e Vite. Ele alterna ciclos de foco e descanso, guarda o histórico de tarefas no navegador e continua contando com precisão mesmo com a aba em segundo plano, graças a um Web Worker.

## Scripts

| Comando             | O que faz                             |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento           |
| `npm run build`     | Checagem de tipos e build de produção |
| `npm run preview`   | Serve o build de produção             |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | Só a checagem de tipos                |
| `npm test`          | Testes unitários (Vitest)             |
| `npm run format`    | Formata o código com Prettier         |

## Estrutura

```
src/
  app/          composição da aplicação: App, rotas, providers
  layouts/      layout persistente (Logo, Menu, Footer + <Outlet />)
  pages/        uma pasta por rota; páginas só compõem componentes e hooks
  components/   componentes de UI reutilizáveis, sem regra de negócio
  features/     regra de negócio agrupada por domínio
    theme/      tema claro/escuro
    tasks/      modelo, reducer, persistência e contexto das tarefas
    timer/      Web Worker, store da contagem regressiva e hooks
  lib/          adaptadores de bibliotecas externas (toasts, datas)
  styles/       tema (variáveis CSS) e estilos globais
```

Imports usam o alias `@/` (por exemplo, `@/features/tasks`).
