# cicd-hello-pages

CI/CD для React + Vite (TypeScript) с деплоем на GitHub Pages (задание из `rurewa/imfua`, DevOps/CI_CD).

## Навигация
- Сводный репозиторий решений: https://github.com/antafre/imfua-solutions
- Сводка DevOps/CI_CD: https://github.com/antafre/imfua-solutions/tree/main/DevOps/CI_CD
- Условие задания: https://github.com/rurewa/imfua/blob/main/content/DevOps/CI_CD/Pipelines/CI_Deploy_GitHub_Pages.md

## Что реализовано
- CI: `eslint`, `tsc --noEmit`, `vitest`, `vite build`
- CD: деплой `dist/` на GitHub Pages после успешного CI (`needs: ci`)
- Настроен `base: '/cicd-hello-pages/'` для GitHub Pages

## Важные файлы
- Workflow: [`.github/workflows/ci-cd.yml`](./.github/workflows/ci-cd.yml)
- Конфиг Vite: [`vite.config.ts`](./vite.config.ts)
- Приложение: [`src/App.tsx`](./src/App.tsx)

## Реальный результат
- GitHub Pages (сайт): https://antafre.github.io/cicd-hello-pages/
- Успешный Actions run: https://github.com/antafre/cicd-hello-pages/actions/runs/50589348013
- Actions: https://github.com/antafre/cicd-hello-pages/actions
