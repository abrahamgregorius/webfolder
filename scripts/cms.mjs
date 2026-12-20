import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content", "blog");
const IMAGES_DIR = path.join(ROOT, "public", "blog");
const PORT = process.env.CMS_PORT || 4321;
const HOST = "127.0.0.1";

fs.mkdirSync(CONTENT_DIR, { recursive: true });
fs.mkdirSync(IMAGES_DIR, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function safeSlug(value) {
  const slug = slugify(value);
  if (!slug) throw new Error("Invalid slug");
  return slug;
}

function serializePost(post) {
  const lines = [
    "---",
    `title: ${post.title}`,
    `date: ${post.date}`,
    `description: ${post.description.replace(/\s*\n\s*/g, " ")}`,
    `tags: ${post.tags}`,
    `draft: ${post.draft ? "true" : "false"}`,
  ];
  if (post.cover) lines.push(`cover: ${post.cover}`);
  lines.push("---", "");
  return `${lines.join("\n")}${post.body.trim()}\n`;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function parseMultipart(buffer, contentType) {
  const boundary = /boundary=(?:"([^"]+)"|([^;]+))/.exec(contentType);
  if (!boundary) throw new Error("Missing boundary");
  const delim = Buffer.from(`--${boundary[1] || boundary[2]}`);
  let start = buffer.indexOf(delim);
  const parts = [];
  while (start !== -1) {
    const next = buffer.indexOf(delim, start + delim.length);
    if (next === -1) break;
    parts.push(buffer.subarray(start + delim.length + 2, next - 2));
    start = next;
  }
  for (const part of parts) {
    const headerEnd = part.indexOf("\r\n\r\n");
    if (headerEnd === -1) continue;
    const headers = part.subarray(0, headerEnd).toString();
    const data = part.subarray(headerEnd + 4);
    const name = /name="([^"]*)"/.exec(headers)?.[1];
    const filename = /filename="([^"]*)"/.exec(headers)?.[1];
    if (name === "file" && filename) {
      return { filename, data };
    }
  }
  return null;
}

function postFilePath(slug) {
  return path.join(CONTENT_DIR, `${slug}.md`);
}

function listPosts() {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, name), "utf8");
      const meta = {};
      const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
      if (match) {
        for (const line of match[1].split("\n")) {
          const m = /^([a-zA-Z_-]+):\s*(.*)$/.exec(line);
          if (m) meta[m[1].trim()] = m[2].trim();
        }
      }
      const slug = name.replace(/\.md$/, "");
      return {
        slug,
        title: meta.title || slug,
        date: meta.date || "",
        tags: meta.tags || "",
        draft: meta.draft === "true",
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function send(res, status, body, type = "application/json") {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function sendJson(res, status, data) {
  send(res, status, JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${HOST}:${PORT}`);

    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/admin")) {
      const html = fs.readFileSync(path.join(ROOT, "scripts", "cms-admin.html"));
      return send(res, 200, html, MIME[".html"]);
    }

    if (req.method === "GET" && url.pathname.startsWith("/img/")) {
      const file = path.basename(url.pathname);
      const data = fs.readFileSync(path.join(IMAGES_DIR, file));
      return send(res, 200, data, MIME[path.extname(file)] || "application/octet-stream");
    }

    if (req.method === "GET" && url.pathname === "/api/posts") {
      return sendJson(res, 200, listPosts());
    }

    if (req.method === "GET" && url.pathname === "/api/post") {
      const slug = safeSlug(url.searchParams.get("slug") || "");
      const raw = fs.readFileSync(postFilePath(slug), "utf8");
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
      const meta = {};
      if (match) {
        for (const line of match[1].split("\n")) {
          const m = /^([a-zA-Z_-]+):\s*(.*)$/.exec(line);
          if (m) meta[m[1].trim()] = m[2].trim();
        }
      }
      return sendJson(res, 200, {
        slug,
        title: meta.title || "",
        date: meta.date || "",
        description: meta.description || "",
        tags: meta.tags || "",
        draft: meta.draft === "true",
        cover: meta.cover || "",
        body: match ? match[2].replace(/^\r?\n/, "").trim() : raw.trim(),
      });
    }

    if (req.method === "POST" && url.pathname === "/api/save") {
      const post = JSON.parse((await readBody(req)).toString() || "{}");
      const slug = safeSlug(post.originalSlug || post.title);
      const file = serializePost({
        title: post.title || "Untitled",
        date: post.date || new Date().toISOString().slice(0, 10),
        description: post.description || "",
        tags: post.tags || "",
        draft: Boolean(post.draft),
        cover: post.cover || "",
        body: post.body || "",
      });
      fs.writeFileSync(postFilePath(slug), file);
      const oldSlug = post.originalSlug ? safeSlug(post.originalSlug) : slug;
      if (oldSlug !== slug && fs.existsSync(postFilePath(oldSlug))) {
        fs.rmSync(postFilePath(oldSlug));
      }
      return sendJson(res, 200, { ok: true, slug });
    }

    if (req.method === "POST" && url.pathname === "/api/delete") {
      const { slug } = JSON.parse((await readBody(req)).toString() || "{}");
      const file = postFilePath(safeSlug(slug));
      if (fs.existsSync(file)) fs.rmSync(file);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "POST" && url.pathname === "/api/upload") {
      const buffer = await readBody(req);
      const part = parseMultipart(buffer, req.headers["content-type"] || "");
      if (!part) return sendJson(res, 400, { error: "No file" });
      const ext = path.extname(part.filename).toLowerCase() || ".png";
      if (!MIME[ext] || !MIME[ext].startsWith("image/")) {
        return sendJson(res, 400, { error: "Images only" });
      }
      const base = slugify(path.basename(part.filename, path.extname(part.filename))) || "image";
      let name = `${base}${ext}`;
      let n = 1;
      while (fs.existsSync(path.join(IMAGES_DIR, name))) name = `${base}-${n++}${ext}`;
      fs.writeFileSync(path.join(IMAGES_DIR, name), part.data);
      return sendJson(res, 200, { ok: true, url: `/blog/${name}` });
    }

    sendJson(res, 404, { error: "Not found" });
  } catch (error) {
    sendJson(res, 400, { error: error.message });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Blog CMS running at http://${HOST}:${PORT}`);
  console.log(`Posts: ${CONTENT_DIR}`);
  console.log(`Images: ${IMAGES_DIR}`);
});
