/* Serve o site como o GitHub Pages: pasta abre o index.html, endereço sem arquivo cai no 404.html.
   Uso: node scripts/qa/servir.mjs [porta]   (padrão 5213). Só para olhar no computador. */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PORTA = Number(process.argv[2]) || 5213;
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json", ".pdf": "application/pdf", ".mp4": "video/mp4"
};

createServer(async (req, res) => {
  let arquivo = null;
  try {
    const caminho = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let alvo = path.join(RAIZ, caminho);
    if (alvo !== RAIZ && !alvo.startsWith(RAIZ + path.sep)) throw new Error("fora da raiz");
    const info = await stat(alvo);
    if (info.isDirectory()) {
      if (!caminho.endsWith("/")) { res.writeHead(301, { Location: caminho + "/" }); return res.end(); }
      alvo = path.join(alvo, "index.html");
      await stat(alvo);
    }
    arquivo = alvo;
  } catch { /* não existe: segue para o 404 */ }
  const alvo = arquivo || path.join(RAIZ, "404.html");
  try {
    const corpo = await readFile(alvo);
    res.writeHead(arquivo ? 200 : 404, { "Content-Type": TIPOS[path.extname(alvo).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(corpo);
  } catch {
    res.writeHead(404); res.end("Não encontrado");
  }
}).listen(PORTA, "127.0.0.1", () => console.log(`Site em http://127.0.0.1:${PORTA}/`));
