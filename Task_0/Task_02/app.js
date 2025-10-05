/*
Задание 2: Список задач
Разработайте приложение для управления списком задач с endpoint:
• GET-МЕТОД С МАРШРУТОМ ВИДА /api/todos — получение всехзадач
• POST-МЕТОД С МАРШРУТОМ ВИДА /api/todos — создание новойзадачи
• POST-МЕТОД С МАРШРУТОМ ВИДА /api/todos/edit — обновлениезадачи по ID
• POST-МЕТОД С МАРШРУТОМ ВИДА /api/todos/delete — удалениезадачи по ID
Пример структуры данных (можете изменить на своё усмотрение):
{"id": 1,"title": "Купить молоко","completed": false,"createdAt": "2024-09-30T10:00:00Z"}
*/

const http = require("http");
const handler = require("./routes/index");
const PORT = 3000;

http
  .createServer(handler)
  .listen(PORT, () => console.log(`http://localhost:${PORT}/`));
