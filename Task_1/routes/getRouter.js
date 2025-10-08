const defaultController = require("../controllers/defaultController");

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
      fs.createReadStream(path.join(__dirname, "..", "public", "html", "coplexCalc.html")).pipe(res);
      break;

    default:
      defaultController(req, res);
      break;
  }
};

module.exports = getRouter;
