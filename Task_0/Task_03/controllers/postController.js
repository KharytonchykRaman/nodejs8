const url = require("url");
const posts = require("../data/postStorage");

const getAll = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  const { limit } = url.parse(req.url, true).query;
  res.end(JSON.stringify(posts.slice(0, limit)));
};

const getPostInfo = (req, res, id) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(posts.find(post=>post.id == id)));
};

const add = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {data += chunk});
  req.on("end", () => {
    const clientData = JSON.parse(data);
    posts.push({
      id: posts[posts.length - 1].id + 1,
      text: clientData.text,
      author: clientData.username,
      timestamp: new Date().toISOString(),
    });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("new message added!");
  });
};

module.exports = { getAll, getPostInfo, create };
