const cache = require("../data/cache");
const isNumberArrsEqual = require("../data/numberArrEqual");

const calc = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    const clientData = JSON.parse(data);
    const cacheEl = cache.calc.find(
      (el) => el.A === clientData.A && el.B === clientData.B && el.op === clientData.op
    );

    if (cacheEl) {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(`Ответ из кэша: ${cacheEl.result}`);
      return;
    }
    switch (clientData.op) {
      case "+":
        clientData.result = clientData.A + clientData.B;
        break;

      case "-":
        clientData.result = clientData.A - clientData.B;
        break;

      case "*":
        clientData.result = clientData.A * clientData.B;
        break;

      case "/":
        clientData.result = clientData.A / clientData.B;
        break;

      default:
        res.writeHead(501, { "Content-Type": "text/plain" });
        res.end("операция не поддерживается");
        return;
    }
    clientData.createdAt = new Date();
    cache.calc.push(clientData);
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(clientData.result.toString());
  });
};

const listCalc = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    const clientData = JSON.parse(data);
    const responseData = [];
    for (let i = 0; i < clientData.length; i++) {
      const cacheEl = cache.calc.find(
        (el) => el.A === clientData[i].A && el.B === clientData[i].B && el.op === clientData[i].op
      );
      if (cacheEl) {
        responseData.push(cacheEl);
        continue;
      }
      switch (clientData[i].op) {
        case "+":
          clientData[i].result = clientData[i].A + clientData[i].B;
          break;

        case "-":
          clientData[i].result = clientData[i].A - clientData[i].B;
          break;

        case "*":
          clientData[i].result = clientData[i].A * clientData[i].B;
          break;

        case "/":
          clientData[i].result = clientData[i].A / clientData[i].B;
          break;

        default:
          res.writeHead(501, { "Content-Type": "text/plain" });
          res.end(`операция ${clientData[i].op} не поддерживается`);
          return;
      }
      clientData[i].createdAt = new Date();
      cache.calc.push(clientData[i]);
      responseData.push(clientData[i]);
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(responseData));
  });
};

const complexCalc = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {
    data += chunk;
  });
  req.on("end", () => {
    const clientData = JSON.parse(data);

    const cacheEl = cache.comlexCalc.find(
      (el) => el.op === clientData.op && isNumberArrsEqual(el.numbers, clientData.numbers)
    );

    if (cacheEl) {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(`Ответ из кэша: ${cacheEl.result}`);
      return;
    }

    switch (clientData.op) {
      case "+":
        clientData.result = clientData.numbers.reduce((sum, curr) => sum + curr, 0);
        break;

      case "*":
        clientData.result = clientData.numbers.reduce((pr, curr) => pr * curr, 1);
        break;

      default:
        res.writeHead(501, { "Content-Type": "text/plain" });
        res.end("операция не поддерживается");
        return;
    }
    clientData.createdAt = new Date();
    cache.comlexCalc.push(clientData);
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(clientData.result.toString());
  });
};

const clearCache = (req, res) => {
  cache.calc.length = 0;
  cache.comlexCalc.length = 0;
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("History cleared!");
};

module.exports = { calc, listCalc, complexCalc, clearCache };
