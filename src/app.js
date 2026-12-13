const http = require("node:http");

//Test Function

function add(a, b) {
  return a - b;
}

function createApp() {
  return http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/health") {
      res.end(JSON.stringify({ status: "ok 👌" }));
    } else if (req.url === "/") {
      res.end(
        JSON.stringify({
          message: "Hello from my CI/CD pipeline!",
          version: process.env.APP_VERSION || "dev",
        }),
      );
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Page not found 🙅‍♂️" }));
    }
  });
}

module.exports = { add, createApp };
