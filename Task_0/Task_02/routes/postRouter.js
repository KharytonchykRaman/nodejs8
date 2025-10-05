const todoController = require("../controllers/todoController");

const postRouter = (req, res) => {
  switch (req.url) {
    case "/api/todos":
      todoController.create(req, res);
      break;

    case "/api/todos/edit":
      todoController.edit(req, res);
      break;

    case "/api/todos/delete":
      todoController.remove(req, res);
      break;

    default:
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("Request Error. Check the path");
      break;
  }
};

module.exports = postRouter;
