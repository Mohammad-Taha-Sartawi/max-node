const http = require("node:http");

const express = require("express");

const app = express();

const server = http.createServer(app);

server.listen(3000);

