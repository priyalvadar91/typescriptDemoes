"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const http = require("http");
const port = 3000;
const server = http.createServer((req, res) => {
    res.end("hello from typescript");
});
server.listen(port, () => { });
