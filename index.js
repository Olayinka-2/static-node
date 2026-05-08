const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const server = http.createServer((req, res) => {
  let filePath = path.join(__dirname, req.url === "/" ? "index.html" : (req.url += '.html'));

  fs.readFile(filePath, (err, data) => {
    if (err) {
      return fs.readFile(path.join(__dirname, "404.html"), (err404, data404) => {
         res.writeHead(404);
         return res.end(data404 || "Page not found");
      });
    }
    res.writeHead(200);
    res.end(data);
  });
});

server.listen(8080, () => {
  console.log("Server is running");
});
