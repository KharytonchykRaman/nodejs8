const calcController = require("../controllers/calcController");

const deleteRouter = (req, res) => {
  switch (req.url) {
    case "/deleteAll":
      calcController.clearCache(req, res);
      break;

    default:
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("Request Error. Check the path");
      break;
  }
};

module.exports = deleteRouter;
