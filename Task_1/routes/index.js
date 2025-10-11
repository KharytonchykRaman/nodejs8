const deleteRouter = require("./deleteRouter");
const postRouter = require("./postRouter");
const getRouter = require("./getRouter");

const handler = (req, res) => {
  switch (req.method) {
    case "GET":
      getRouter(req,res);
      break;

    case "DELETE":
      deleteRouter(req,res);
      break;

    case "POST":
      postRouter(req, res);
      break;

    default:
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Error: incorrect method");
      break;
  }
};

module.exports = handler;
