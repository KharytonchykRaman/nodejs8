const url = require("url");
const mainController = require("../controllers/mainController");
const controlController = require("../controllers/controlController");
const defaultController = require("../controllers/defaultController");
const todoController = require("../controllers/todoController");

const getRouter = (req, res) => {
  const parsedUrl = url.parse(req.url, false);
  switch (parsedUrl.pathname) {
    case "/":
      mainController(req, res);
      break;

    case "/control":
      controlController(req, res);
      break;

    case "/api/todos":
      todoController.getAll(req, res);
      break;

    default:
      defaultController(req, res);
      break;
  }
};

module.exports = getRouter;
