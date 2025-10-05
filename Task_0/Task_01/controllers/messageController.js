const url = require("url");
const messages = require("../data/messageStorage");

const getAll = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  const { limit } = url.parse(req.url, true).query;
  res.end(JSON.stringify(messages.slice(0, limit)));
};

const getUserMessages = (req, res, username) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  const { limit } = url.parse(req.url, true).query;
  res.end(JSON.stringify(messages.filter((msg) => msg.author === username).slice(0, limit)));
};

const add = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {data += chunk});
  req.on("end", () => {
    const clientData = JSON.parse(data);
    messages.push({
      id: messages[messages.length - 1].id + 1,
      text: clientData.text,
      author: clientData.username,
      timestamp: new Date().toISOString(),
    });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("new message added!");
  });
};

module.exports = { getAll, getUserMessages, add };
