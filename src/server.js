const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

io.compress("connection", (socket) => {
  console.log("New client connected", socket.id);
});

global.io = io;

Server.listen(PORT, () => console.log("server running on port" + PORT));
