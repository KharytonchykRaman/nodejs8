const url = require("url");
const cache = require("../data/cache");

const calc = (req, res) => {
  let data = "";
  req.on("data", chunk=> data += chunk);
  req.on("end",()=>{
    const clientData = JSON.parse(data);
    switch (clientData.op) {
      case "+":
        clientData.result = clientData.A + clientData.B;
        break;

      case "-":
        clientData.result = clientData.A - clientData.B;
        break;

      case "*":
        clientData.result = clientData.A * clientData.B;
        break;

      case "/":
        clientData.result = clientData.A / clientData.B;
        break;
    
      default:
        res.writeHead(501,{"Content-Type":"text/plain"});
        res.end("операция не поддерживается")
        break;
    }
    cache.push(clientData);
    res.writeHead(200,{"Content-Type":"text/plain"});
    res.end(clientData.result);
  })
};

const listCalc = (req, res) => {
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
      createdAt: new Date().toISOString(),
    });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("new todo added!");
  });
};

const complexCalc = (req, res) => {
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

const clearCache = (req, res) => {
  cache.length = 0;
};

module.exports = { calc, listCalc, complexCalc, clearCache };
