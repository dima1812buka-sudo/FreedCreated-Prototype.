# FreedCreated Mini App — Violet Fusion

Отдельный frontend-модуль на React + TypeScript + Vite для управления сервером FreedCreated в Telegram WebApp.

## Режим работы
- Сейчас активен **Demo Mode** с изолированными данными из `src/core/mocks/serverData.ts`.
- Реальный Minecraft backend, WebSocket-стриминг и серверная проверка `initData` не подключены.
- Основной FreedCreated Core, бот и серверные файлы не изменяются.

## Запуск
```bash
npm install
npm run dev
npm run build
```
