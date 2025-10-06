/*
Задание 4: Простой блог
Создайте простое блог-приложение с следующими endpoint:
· GET-МЕТОД С МАРШРУТОМ ВИДА /api/posts — получение списка всех постов
· GET-МЕТОД С МАРШРУТОМ ВИДА /api/posts/123 — получение информации об отдельном посте по его id
· POST-МЕТОД С МАРШРУТОМ ВИДА /api/posts — создание нового поста
Пример структуры данных (можете изменить на своё усмотрение):
{ "id": 1, 
"title": "Мой первый пост", 
"content": "Это содержание моего первого поста в блоге.", 
"author": "Пользователь", 
"createdAt": "2024-09-30T12:00:00Z" }
*/

const http = require("http");
const handler = require("./routes/index");
const PORT = 3000;

http
  .createServer(handler)
  .listen(PORT, () => console.log(`http://localhost:${PORT}/`));