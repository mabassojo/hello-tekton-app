// A tiny web server: GET / returns a greeting plus the Git commit it was built from.
const http = require("node:http");
const { greet } = require("./index.js");

const port = process.env.PORT || 8080;
const commit = process.env.COMMIT || "unknown";

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`${greet("Tekton")} (commit ${commit})\n`);
  })
  .listen(port, () => console.log(`hello-tekton-app listening on ${port}`));
