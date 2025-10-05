const url = require("url");
const mainController = require("../controllers/mainController");
const createController = require("../controllers/createController");
const defaultController = require("../controllers/defaultController");
const messageController = require("../controllers/messageController");

const getRouter = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  switch (parsedUrl.pathname) {
    case "/":
      mainController(req, res);
      break;

    case "/create":
      createController(req, res);
      break;

    case "/api/messages":
      messageController.getAll(req, res);
      break;

    case "/api/messages/username":
      const { username } = parsedUrl.query;
      messageController.getUserMessages(req, res, username);
      break;

    default:
      defaultController(req, res);
      break;
  }
};

module.exports = getRouter;
