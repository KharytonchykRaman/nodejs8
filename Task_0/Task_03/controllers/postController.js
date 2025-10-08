const url = require("url");
const posts = require("../data/postStorage");

const getAll = (req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  const { limit } = url.parse(req.url, true).query;
  res.end(JSON.stringify(posts.slice(0, limit)));
};

const getPostInfo = (req, res, id) => {
  const post = posts.find(post=>post.id == id);
  if (post) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(post));
  }else{
  res.writeHead(500, { "Content-Type": "text/plain" });
  res.end("No post with such id");
  } 
};

const create = (req, res) => {
  let data = "";
  req.on("data", (chunk) => {data += chunk});
  req.on("end", () => {
    const clientData = JSON.parse(data);
    posts.push({
      id: posts[posts.length - 1].id + 1,
      title: clientData.title,
      content: clientData.content,
      author:clientData.author,
      createdAt: new Date().toISOString(),
    });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("new post created!");
  });
};

module.exports = { getAll, getPostInfo, create };
