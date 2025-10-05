/*
Задание 1: Простой чат
Создайте простое чат-приложение с следующими endpoint:
• GET-МЕТОД С МАРШРУТОМ ВИДА /api/messages — получение всехсообщений
• GET-МЕТОД С МАРШРУТОМ ВИДА /api/messages/username —получение всех сообщений от конкретного автора
• POST-МЕТОД С МАРШРУТОМ ВИДА /api/messages — отправка новогосообщения от заданного пользователя
Пример структуры данных (можете изменить на своё усмотрение):
{"id": 1,"text": "Привет, мир!","author": "Пользователь","timestamp": "2024-09-30T12:00:00Z"}
*/

const http = require("http");
const handler = require("./routes/index");
const PORT = 3000;

http
  .createServer(handler)
  .listen(PORT, () => console.log(`http://localhost:${PORT}/`));
