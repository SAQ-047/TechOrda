# Готовый локальный стенд Mentory

server.mjs, package.json, courses.json и invalid-courses.json скопированы из приложенного условия без изменений кода. Установка зависимостей общая: `npm ci` из корня TechOrda. Node.js 22.12+.

Из NextJS_Server_Rendering: `npm run stand`. Либо из этой папки: `npm start`. HTTP — http://127.0.0.1:3001, WebSocket — ws://127.0.0.1:3001/ws. Остановка — Ctrl+C. Задания 06–07 используют только GET /courses и GET /courses/react; авторизация в UI не добавлялась.
