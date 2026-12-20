import path from "node:path";

const REPO = process.env.GITHUB_REPO || "abrahamgregorius/webfolder";
const BRANCH = process.env.GITHUB_BRANCH || "main";

export default async function handler(req, res) {
  const key = req.headers["x-admin-key"];
  if (!process.env.ADMIN_PASSWORD || key !== process.env.ADMIN_PASSWORD) {
    return json(res, 401, { error: "Unauthorized" });
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return json(res, 500, { error: "GITHUB_TOKEN is not set on the server" });
  }

  const url = new URL(req.url, "http://localhost");
  const action = url.searchParams.get("action");

  try {
    if (req.method === "GET") {
      if (action === "list") {
        let files;
        try {
          files = await ghList(token, "content/blog");
        } catch (error) {
          // Missing folder = no posts yet (e.g. fresh repo before first post)
          if (/not found/i.test(error.message)) files = [];
          else throw error;
        }
        const posts = [];
        for (const file of files) {
          if (file.type !== "file" || !file.name.endsWith(".md")) continue;
          const raw = await ghFile(token, file.path);
          posts.push(metaFromRaw(file.name.replace(/\.md$/, ""), raw));
        }
        posts.sort((a, b) => (a.date < b.date ? 1 : -1));
        return json(res, 200, posts);
      }

      if (action === "read") {
        const slug = slugify(url.searchParams.get("slug") || "");
        if (!slug) return json(res, 400, { error: "Bad slug" });
        const raw = await ghFile(token, `content/blog/${slug}.md`);
        return json(res, 200, { slug, ...parsePost(raw) });
      }

      if (action === "image") {
        const name = (url.searchParams.get("name") || "").replace(/[^a-zA-Z0-9._-]/g, "");
        if (!name) return json(res, 400, { error: "Bad name" });
        const buffer = await ghBinary(token, `public/blog/${name}`);
        res.writeHead(200, { "Content-Type": imageMime(name), "Cache-Control": "no-store" });
        return res.end(buffer);
      }
    }

    if (req.method === "POST") {
      let body;
      try {
        body = JSON.parse(await readBody(req) || "{}");
      } catch {
        return json(res, 400, { error: "Invalid JSON" });
      }

      if (action === "save") {
        const title = (body.title || "").trim() || "Untitled";
        const slug = slugify(body.originalSlug || title);
        if (!slug) return json(res, 400, { error: "Invalid slug" });
        const front = [
          "---",
          `title: ${title}`,
          `date: ${body.date || new Date().toISOString().slice(0, 10)}`,
          `description: ${(body.description || "").replace(/\s*\n\s*/g, " ")}`,
          `tags: ${body.tags || ""}`,
          `draft: ${body.draft ? "true" : "false"}`,
          ...(body.cover ? [`cover: ${body.cover}`] : []),
          "---",
          "",
        ].join("\n");
        const content = `${front}${(body.body || "").trim()}\n`;

        const oldSlug = body.originalSlug ? slugify(body.originalSlug) : slug;
        if (oldSlug !== slug) {
          await ghDelete(token, `content/blog/${oldSlug}.md`).catch(() => {});
        }
        await ghPut(token, `content/blog/${slug}.md`, content, `blog: ${body.draft ? "update draft" : "publish"} "${title}"`);
        return json(res, 200, { ok: true, slug });
      }

      if (action === "delete") {
        const slug = slugify(body.slug || "");
        if (!slug) return json(res, 400, { error: "Bad slug" });
        await ghDelete(token, `content/blog/${slug}.md`);
        return json(res, 200, { ok: true });
      }

      if (action === "upload") {
        const ext = path.extname(body.name || "").toLowerCase();
        if (![".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif"].includes(ext)) {
          return json(res, 400, { error: "Images only" });
        }
        const base = slugify(path.basename(body.name, ext)) || "image";
        let name = `${base}${ext}`;
        for (let n = 1; await ghExists(token, `public/blog/${name}`); n++) {
          name = `${base}-${n}${ext}`;
        }
        await ghPut(token, `public/blog/${name}`, Buffer.from(body.data, "base64"), `blog: upload image ${name}`);
        return json(res, 200, { ok: true, url: `/blog/${name}` });
      }
    }

    json(res, 404, { error: "Not found" });
  } catch (error) {
    json(res, 500, { error: error.message });
  }
}

/* ---------- GitHub contents API ---------- */

function ghHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "blog-cms",
  };
}

function contentsUrl(filePath, query = "") {
  return `https://api.github.com/repos/${REPO}/contents/${filePath}?ref=${BRANCH}${query}`;
}

async function ghList(token, dirPath) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${dirPath}?ref=${BRANCH}`, {
    headers: ghHeaders(token),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `GitHub API ${res.status}`);
  }
  return res.json();
}

async function ghFile(token, filePath) {
  const data = await ghJson(token, contentsUrl(filePath));
  return Buffer.from(data.content, "base64").toString("utf8");
}

async function ghBinary(token, filePath) {
  const data = await ghJson(token, contentsUrl(filePath));
  return Buffer.from(data.content, "base64");
}

async function ghJson(token, url) {
  const res = await fetch(url, { headers: ghHeaders(token) });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `GitHub API ${res.status}`);
  }
  return res.json();
}

async function ghPut(token, filePath, content, message) {
  let sha;
  try {
    const existing = await ghJson(token, contentsUrl(filePath));
    sha = existing.sha;
  } catch {}
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${filePath}`, {
    method: "PUT",
    headers: ghHeaders(token),
    body: JSON.stringify({
      message,
      content: Buffer.from(content).toString("base64"),
      branch: BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `GitHub API ${res.status}`);
  }
}

async function ghDelete(token, filePath) {
  const existing = await ghJson(token, contentsUrl(filePath));
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${filePath}`, {
    method: "DELETE",
    headers: ghHeaders(token),
    body: JSON.stringify({ message: `blog: delete ${filePath}`, sha: existing.sha, branch: BRANCH }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `GitHub API ${res.status}`);
  }
}

async function ghExists(token, filePath) {
  try {
    await ghJson(token, contentsUrl(filePath));
    return true;
  } catch {
    return false;
  }
}

/* ---------- post helpers ---------- */

function metaFromRaw(slug, raw) {
  const meta = parsePost(raw);
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || "",
    tags: meta.tags || "",
    draft: meta.draft,
  };
}

function parsePost(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  const meta = {};
  if (match) {
    for (const line of match[1].split("\n")) {
      const m = /^([a-zA-Z_-]+):\s*(.*)$/.exec(line);
      if (m) meta[m[1].trim()] = m[2].trim();
    }
  }
  return {
    title: meta.title || "",
    date: meta.date || "",
    description: meta.description || "",
    tags: meta.tags || "",
    draft: meta.draft === "true",
    cover: meta.cover || "",
    body: match ? match[2].replace(/^\r?\n/, "").trim() : raw.trim(),
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks).toString()));
    req.on("error", reject);
  });
}

function json(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(data));
}

function imageMime(name) {
  return (
    {
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".webp": "image/webp",
      ".gif": "image/gif",
      ".svg": "image/svg+xml",
      ".avif": "image/avif",
    }[path.extname(name).toLowerCase()] || "application/octet-stream"
  );
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
