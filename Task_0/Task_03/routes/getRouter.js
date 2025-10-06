const url = require("url");
const mainController = require("../controllers/mainController");
const createController = require("../controllers/createController");
const defaultController = require("../controllers/defaultController");
const postController = require("../controllers/postController");

const getRouter = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  switch (parsedUrl.pathname) {
    case "/":
      mainController(req, res);
      break;

    case "/create":
      createController(req, res);
      break;

    case "/api/posts":
      postController.getAll(req, res);
      break;

    case "/api/posts/123  ":
      const { id } = parsedUrl.query;
      postController.getPostInfo(req, res, id);
      break;

    default:
      defaultController(req, res);
      break;
  }
};

module.exports = getRouter;
