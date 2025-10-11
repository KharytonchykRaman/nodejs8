const cache = require("../data/cache");

const getHistory = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify([...cache.calc, ...cache.comlexCalc]));
};

module.exports = { getHistory };
