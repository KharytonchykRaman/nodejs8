/*
https://itstepby-my.sharepoint.com/:w:/r/personal/skorbilin_a_teacher_itstep_by/_layouts/15/Doc.aspx?sourcedoc=%7B73B7811A-5F0D-49C5-A480-DFCE5AC35001%7D&file=Task%201%20-%20endgame.docx&action=default&mobileredirect=true
*/
  
const http = require("http");
const handler = require("./routes/index");
const PORT = 3000;

http
  .createServer(handler)
  .listen(PORT, () => console.log(`http://localhost:${PORT}/`));
