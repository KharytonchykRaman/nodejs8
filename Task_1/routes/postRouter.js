const calcController = require("../controllers/calcController");

const postRouter = (req, res) => {
  switch (req.url) {
    case "/calc":
      calcController.calc(req, res);
      break;

    case "/list-calc":
      calcController.listCalc(req, res);
      break;

    case "/complex-calc":
      calcController.complexCalc(req, res);
      break;

    default:
      response.writeHead(404, { "Content-Type": "text/plain" });
      response.end("Request Error. Check the path");
      break;
  }
};

module.exports = postRouter;
