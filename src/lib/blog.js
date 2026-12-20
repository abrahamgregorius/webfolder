import { marked } from "marked";

const files = import.meta.glob("../../content/blog/*.md", {
  query: "?raw",
  eager: true,
});

function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { meta: {}, body: raw.trim() };
  const meta = {};
  for (const line of match[1].split("\n")) {
    const m = /^([a-zA-Z_-]+):\s*(.*)$/.exec(line);
    if (m) meta[m[1].trim()] = m[2].trim();
  }
  return { meta, body: match[2].trim() };
}

function readingTime(text) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const posts = Object.entries(files)
  .map(([path, module]) => {
    const { meta, body } = parseFrontmatter(module.default || "");
    const slug = path.split("/").pop().replace(/\.md$/, "");
    return {
      slug,
      title: meta.title || slug,
      date: meta.date || "",
      description: meta.description || "",
      tags: meta.tags ? meta.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      draft: meta.draft === "true",
      cover: meta.cover || "",
      body,
      readingTime: readingTime(body),
    };
  })
  .filter((post) => !post.draft || import.meta.env.DEV)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug) {
  return posts.find((post) => post.slug === slug) || null;
}

export function renderMarkdown(body) {
  return marked.parse(body, { gfm: true, breaks: false });
}
