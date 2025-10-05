const url = require("url");
const todos = require("../data/todoStorage");

const getAll = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  const { limit } = url.parse(req.url, true).query;
  res.end(JSON.stringify(todos.slice(0, limit)));
};

const create = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    const clientData = JSON.parse(data);
    todos.push({
      id: todos[todos.length - 1].id + 1,
      title: clientData.title,
      completed: clientData.completed,
      timestamp: new Date().toISOString(),
    });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("new todo added!");
  });
};

const edit = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    const clientData = JSON.parse(data);
    const todoIndex = todos.indexOf(todos.find((todo) => todo.id == clientData.id));
    if (todoIndex > -1) {
      if (clientData.title.length > 0) {
        todos[todoIndex].title = clientData.title;
      }
      todos[todoIndex].completed = clientData.completed;

      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("todo edited!");
    } else {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Error: todo with this id doesn't exist");
    }
  });
};

const remove = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    const todo = todos.find((todo) => todo.id == data);
    if (todo) {
      todos.splice(todos.indexOf(todo), 1);
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("todo deleted!");
    } else {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Error: todo with this id doesn't exist");
    }
  });
};

module.exports = { getAll, create, edit, remove };
