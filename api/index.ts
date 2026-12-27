// Create By https://t.me/TechMethod | @TribhujBhai
import app from "../src/index";

const SKIP_RESPONSE_HEADERS = new Set([
  "transfer-encoding",
  "content-encoding",
  "content-length",
  "connection",
  "keep-alive",
]);

export default async function handler(req: any, res: any): Promise<void> {
  const rawHost = String(req.headers["x-forwarded-host"] || req.headers.host || "localhost").split(",")[0].trim();
  const host = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost) ? rawHost : "localhost";
  const rawProto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim().toLowerCase();
  const proto = rawProto === "http" ? "http" : "https";
  const url = new URL(req.url || "/", `${proto}://${host}`);
  const routedPath = url.searchParams.get("__path");
  if (routedPath !== null) {
    const cleanPath = routedPath.replace(/^\/+/, "");
    url.pathname = cleanPath ? `/${cleanPath}` : "/";
    url.searchParams.delete("__path");
  }

  const method = String(req.method || "GET").toUpperCase();
  let body: BodyInit | undefined;
  if (method !== "GET" && method !== "HEAD") {
    if (req.body !== undefined && req.body !== null && req.body !== "") {
      if (Buffer.isBuffer(req.body)) body = new Uint8Array(req.body);
      else if (typeof req.body === "string") body = req.body;
      else body = JSON.stringify(req.body);
    } else {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      const raw = Buffer.concat(chunks);
      if (raw.length) body = new Uint8Array(raw);
    }
  }

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers || {})) {
    if (value === undefined) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : String(value));
  }
  headers.delete("host");
  headers.delete("content-length");

  const request = new Request(url.toString(), { method, headers, body });
  const response = await app.fetch(request, { SESSIONID: process.env.SESSIONID });

  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    if (!SKIP_RESPONSE_HEADERS.has(key.toLowerCase())) {
      res.setHeader(key, value);
    }
  });
  if (method === "HEAD") {
    res.end();
    return;
  }
  res.end(Buffer.from(await response.arrayBuffer()));
}
