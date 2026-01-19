// json-server
const jsonServer = require("json-server");

// Returns an Express server. to perform CRUD operations
const server = jsonServer.create();

// Returns middlewares used by JSON Server.
const middlewares = jsonServer.defaults();
// middlewares - json parsing, cors

const route = jsonServer.router("db.json");

server.use(middlewares);
server.use(route);

// port

const PORT = 3000 || process.env.PORT;

// server listens port

server.listen(PORT, () => {
  console.log(`Server is listening to ${PORT}`);
});
