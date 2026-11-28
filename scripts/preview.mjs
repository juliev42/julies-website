import { createServer } from "node:http";
import worker from "../dist/server/index.js";

const port = Number(process.env.PORT ?? 4173);
const host = "127.0.0.1";
const origin = `http://${host}:${port}`;

createServer(async (incoming, outgoing) => {
  try {
    const request = new Request(new URL(incoming.url ?? "/", origin), {
      method: incoming.method,
      headers: new Headers(incoming.headers),
    });
    const context = {
      waitUntil(promise) {
        promise.catch((error) => console.error(error));
      },
    };
    const response = await worker.fetch(request, {}, context);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(response.body ? Buffer.from(await response.arrayBuffer()) : undefined);
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500, { "Content-Type": "text/plain" });
    outgoing.end("Unable to render this page.");
  }
}).listen(port, host, () => console.log(`Local: ${origin}`));
