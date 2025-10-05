const messageController = require("../controllers/messageController");

const postRouter = (req, res) => {
  switch (req.url) {
    case "/api/messages":
      messageController.add(req, res);
      break;

    default:
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("Request Error. Check the path");
      break;
  }
};

module.exports = postRouter;
