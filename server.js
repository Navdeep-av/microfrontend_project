const http = require("http");
const httpProxy = require("http-proxy");

// Create proxy instances
const todoProxy = httpProxy.createProxyServer({
  target: "http://localhost:5181",
  changeOrigin: true,
});
const wishlistProxy = httpProxy.createProxyServer({
  target: "http://localhost:5180",
  changeOrigin: true,
});
const shellProxy = httpProxy.createProxyServer({
  target: "http://localhost:5179",
  changeOrigin: true,
});

// Create server
const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // Route based on path
  if (req.url.startsWith("/todo")) {
    req.url = req.url.replace("/todo", "");
    todoProxy.web(req, res);
  } else if (req.url.startsWith("/wishlist")) {
    req.url = req.url.replace("/wishlist", "");
    wishlistProxy.web(req, res);
  } else {
    shellProxy.web(req, res);
  }
});

server.listen(3000, () => {
  console.log("Proxy server running on http://localhost:3000");
});
