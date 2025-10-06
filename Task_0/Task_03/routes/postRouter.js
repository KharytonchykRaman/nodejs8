const postController = require("../controllers/postController");

const postRouter = (req, res) => {
  switch (req.url) {
    case "/api/posts":
      postController.create(req, res);
      break;

    default:
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("Request Error. Check the path");
      break;
  }
};

module.exports = postRouter;
