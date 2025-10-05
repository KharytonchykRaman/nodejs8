const path = require("path");
const fs = require("fs");

const control = (req, res) => {
  fs.createReadStream(path.join(__dirname, "..", "public", "html", "control.html")).pipe(res);
};

module.exports = control;