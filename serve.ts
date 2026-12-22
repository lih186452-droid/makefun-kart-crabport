import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";

const root = resolve("game");
createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", "http://localhost");
    const path = decodeURIComponent(url.pathname);
    const file = resolve(root, path === "/" ? "index.html" : "." + path);
    if (!file.startsWith(root + sep)) throw new Error("Invalid path");
    const data = await readFile(file);
    const mime = file.endsWith(".js") ? "text/javascript" : "text/html";
    response.writeHead(200, { "Content-Type": mime + "; charset=utf-8" });
    response.end(data);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}).listen(8080, () => console.log("http://localhost:8080"));
