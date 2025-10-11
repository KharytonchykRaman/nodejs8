const fs = require("fs");
const path = require("path");
const defaultController = require("../controllers/defaultController");
const historyController = require("../controllers/historyController");

const getRouter = (req, res) => {
  switch (req.url) {
    case "/":
      fs.createReadStream(path.join(__dirname, "..", "public", "html", "index.html")).pipe(res);
      break;

    case "/calc":
      fs.createReadStream(path.join(__dirname, "..", "public", "html", "calc.html")).pipe(res);
      break;

    case "/list-calc":
      fs.createReadStream(path.join(__dirname, "..", "public", "html", "listCalc.html")).pipe(res);
      break;

    case "/complex-calc":
      fs.createReadStream(path.join(__dirname, "..", "public", "html", "complexCalc.html")).pipe(
        res
      );
      break;

    case "/history":
      historyController.getHistory(req,res);
      break;

    default:
      defaultController(req, res);
      break;
  }
};

module.exports = getRouter;
