import { useEffect, useRef, useState } from "react";
import "../styles/portfolio.css";

const KEY_ITEM = "pf-admin-key";

/* ---------- tiny markdown preview ---------- */
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function inline(text) {
  return text
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" />')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}
function renderPreview(md) {
  let html = "";
  let inList = null;
  const closeList = () => {
    if (inList) {
      html += inList === "ul" ? "</ul>" : "</ol>";
      inList = null;
    }
  };
  for (const block of md.split(/(?:\r?\n){2,}/)) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    const fence = /^```(\w*)\n([\s\S]*?)```$/.exec(trimmed);
    if (fence) {
      closeList();
      html += `<pre><code>${escapeHtml(fence[2])}</code></pre>`;
      continue;
    }
    const heading = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      closeList();
      html += `<h${heading[1].length}>${inline(escapeHtml(heading[2]))}</h${heading[1].length}>`;
      continue;
    }
    if (/^>\s?/.test(trimmed)) {
      closeList();
      html += `<blockquote>${inline(escapeHtml(trimmed.replace(/^>\s?/gm, "")))}</blockquote>`;
      continue;
    }
    const lines = trimmed.split("\n");
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      if (inList !== "ul") {
        closeList();
        html += "<ul>";
        inList = "ul";
      }
      lines.forEach((l) => {
        html += `<li>${inline(escapeHtml(l.replace(/^\s*[-*]\s+/, "")))}</li>`;
      });
      continue;
    }
    if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
      if (inList !== "ol") {
        closeList();
        html += "<ol>";
        inList = "ol";
      }
      lines.forEach((l) => {
        html += `<li>${inline(escapeHtml(l.replace(/^\s*\d+[.)]\s+/, "")))}</li>`;
      });
      continue;
    }
    closeList();
    html += `<p>${inline(escapeHtml(trimmed)).replace(/\n/g, "<br />")}</p>`;
  }
  closeList();
  return html;
}

async function api(key, action, options = {}) {
  const res = await fetch(`/api/cms?action=${action}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      "x-admin-key": key,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

function slugifyText(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------- login gate ---------- */
function Login({ onLogin }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="pa-login">
      <h1>Blog CMS</h1>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          setError("");
          try {
            await api(value, "list");
            sessionStorage.setItem(KEY_ITEM, value);
            onLogin(value);
          } catch (err) {
            setError(err.message || "Sign in failed");
          }
        }}
      >
        <input
          type="password"
          placeholder="Admin password"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoFocus
        />
        <button type="submit" className="pa-btn pa-primary">
          Sign in
        </button>
        {error ? <p className="pa-error">{error}</p> : null}
      </form>
    </div>
  );
}

/* ---------- editor ---------- */
function Editor({ apiKey, initial, onBack, onSaved }) {
  const isNew = !initial;
  const savedSlug = initial?.slug || "";
  const [title, setTitle] = useState(initial?.title || "");
  const [date, setDate] = useState(initial?.date || new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState(initial?.description || "");
  const [tags, setTags] = useState(initial?.tags || "");
  const [draft, setDraft] = useState(initial?.draft || false);
  const [body, setBody] = useState(initial?.body || "");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [dirty, setDirty] = useState(false);
  const bodyRef = useRef(null);
  const bodyFileRef = useRef(null);

  useEffect(() => {
    const warn = (event) => {
      if (dirty) event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const flash = (message) => setNotice(message);
  const touch = () => setDirty(true);
  const slug = savedSlug && title === (initial?.title || "") ? savedSlug : slugifyText(title);

  /* --- toolbar helpers --- */
  function surround(before, after = before, placeholder = "text") {
    const field = bodyRef.current;
    const start = field.selectionStart;
    const end = field.selectionEnd;
    const selected = body.slice(start, end) || placeholder;
    setBody(body.slice(0, start) + before + selected + after + body.slice(end));
    touch();
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  function prefixLines(kind) {
    const field = bodyRef.current;
    const start = field.selectionStart;
    const end = field.selectionEnd;
    const lineStart = body.lastIndexOf("\n", start - 1) + 1;
    const rest = body.indexOf("\n", end);
    const lineEnd = rest === -1 ? body.length : rest;
    const block = body.slice(lineStart, lineEnd);
    const updated = block
      .split("\n")
      .map((line, index) => {
        if (kind === "code") return "    " + line;
        const prefix = kind === "ol" ? `${index + 1}. ` : kind === "ul" ? "- " : `${kind} `;
        const bare = kind === "ul" && line.startsWith("- ")
          ? line.slice(2)
          : kind === "ol" && /^\d+[.)]\s/.test(line)
            ? line.replace(/^\d+[.)]\s/, "")
            : line;
        return prefix + bare;
      })
      .join("\n");
    setBody(body.slice(0, lineStart) + updated + body.slice(lineEnd));
    touch();
    requestAnimationFrame(() => {
      field.focus();
      const caret = lineStart + updated.length;
      field.setSelectionRange(caret, caret);
    });
  }

  function insertAtCursor(text) {
    const field = bodyRef.current;
    const cursor = field?.selectionStart ?? body.length;
    setBody(body.slice(0, cursor) + text + body.slice(cursor));
    touch();
    requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(cursor + text.length, cursor + text.length);
    });
  }

  async function upload(file) {
    setBusy(true);
    flash("Uploading...");
    try {
      const data = await fileToBase64(file);
      const result = await api(apiKey, "upload", {
        method: "POST",
        body: JSON.stringify({ name: file.name, data }),
      });
      flash(`Uploaded. Live after deploy: ${result.url}`);
      insertAtCursor(`\n![${file.name.replace(/\.[^.]+$/, "")}](${result.url})\n`);
    } catch (error) {
      flash(`Upload failed: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    if (!title.trim()) return flash("Title is required");
    setBusy(true);
    try {
      const result = await api(apiKey, "save", {
        method: "POST",
        body: JSON.stringify({
          originalSlug: savedSlug || null,
          title,
          date,
          description,
          tags,
          draft,
          body,
        }),
      });
      setDirty(false);
      flash(draft ? `Draft saved. URL: /blog/${result.slug}` : `Published. URL: /blog/${result.slug} (live in ~1 min)`);
      onSaved(result.slug);
    } catch (error) {
      flash(`Save failed: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm(`Delete "${title || savedSlug}"? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await api(apiKey, "delete", {
        method: "POST",
        body: JSON.stringify({ slug: savedSlug }),
      });
      onBack();
    } catch (error) {
      flash(`Delete failed: ${error.message}`);
      setBusy(false);
    }
  }

  const toolbarButtons = [
    { label: "B", title: "Bold", className: "pa-tb-bold", run: () => surround("**", "**", "bold text") },
    { label: "I", title: "Italic", className: "pa-tb-italic", run: () => surround("*", "*", "italic text") },
    { label: "H2", title: "Heading", className: "", run: () => prefixLines("##") },
    { label: "H3", title: "Subheading", className: "", run: () => prefixLines("###") },
    { label: "❝", title: "Quote", className: "", run: () => prefixLines(">") },
    { label: "• List", title: "Bullet list", className: "", run: () => prefixLines("ul") },
    { label: "1. List", title: "Numbered list", className: "", run: () => prefixLines("ol") },
    { label: "</>", title: "Inline code", className: "", run: () => surround("`", "`", "code") },
    { label: "Block", title: "Code block", className: "", run: () => surround("\n```\n", "\n```\n", "code block") },
    { label: "Link", title: "Link", className: "", run: () => surround("[", "](https://)", "link text") },
  ];

  return (
    <div className="pa-editor">
      <div className="pa-top">
        <button className="pa-btn" onClick={() => (dirty && !window.confirm("Discard unsaved changes?") ? null : onBack())}>
          &larr; All posts
        </button>
        <span className="pa-hint">URL will be <code>/blog/{slug || "untitled"}</code></span>
      </div>

      <label className="pa-label" htmlFor="pa-title">Title</label>
      <input id="pa-title" type="text" value={title} placeholder="Post title"
        onChange={(e) => { setTitle(e.target.value); touch(); }} />

      <div className="pa-grid">
        <div>
          <label className="pa-label" htmlFor="pa-date">Date</label>
          <input id="pa-date" type="date" value={date}
            onChange={(e) => { setDate(e.target.value); touch(); }} />
        </div>
        <div>
          <label className="pa-label" htmlFor="pa-tags">Tags (comma separated)</label>
          <input id="pa-tags" type="text" value={tags} placeholder="ai, web"
            onChange={(e) => { setTags(e.target.value); touch(); }} />
        </div>
      </div>

      <label className="pa-label" htmlFor="pa-desc">Description</label>
      <textarea id="pa-desc" rows="2" value={description}
        placeholder="Short summary shown on the blog index"
        onChange={(e) => { setDescription(e.target.value); touch(); }} />

      <div className="pa-check">
        <input id="pa-draft" type="checkbox" checked={draft}
          onChange={(e) => { setDraft(e.target.checked); touch(); }} />
        <label htmlFor="pa-draft">Draft (hidden from the live blog)</label>
      </div>

      <label className="pa-label" htmlFor="pa-body">Body (markdown)</label>
      <div className="pa-toolbar">
        {toolbarButtons.map((btn) => (
          <button key={btn.label} type="button" title={btn.title}
            className={`pa-tb ${btn.className}`} onMouseDown={(e) => e.preventDefault()} onClick={btn.run}>
            {btn.label}
          </button>
        ))}
        <button type="button" title="Insert image" className="pa-tb" disabled={busy}
          onMouseDown={(e) => e.preventDefault()} onClick={() => bodyFileRef.current?.click()}>
          Image
        </button>
        <input ref={bodyFileRef} type="file" accept="image/*" hidden
          onChange={(e) => e.target.files[0] && upload(e.target.files[0])} />
      </div>
      <div className="pa-split">
        <textarea ref={bodyRef} id="pa-body" value={body} placeholder="Write your post in markdown..."
          onChange={(e) => { setBody(e.target.value); touch(); }} />
        <div className="pa-preview" aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: renderPreview(body) }} />
      </div>

      <div className="pa-row pa-actions">
        <button className="pa-btn pa-primary" disabled={busy} onClick={save}>
          {isNew ? "Create post" : draft ? "Save draft" : "Publish"}
        </button>
        {!isNew ? (
          <button className="pa-btn pa-danger" disabled={busy} onClick={remove}>
            Delete
          </button>
        ) : null}
        <span className="pa-hint">{dirty ? "Unsaved changes" : ""} {notice}</span>
      </div>
    </div>
  );
}

/* ---------- admin shell ---------- */
export default function Admin() {
  const [key, setKey] = useState(sessionStorage.getItem(KEY_ITEM) || "");
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null); // null = list, {} = new, post = edit

  useEffect(() => {
    document.title = "Blog CMS";
  }, []);

  async function load() {
    try {
      setPosts(await api(key, "list"));
    } catch (err) {
      if (String(err.message).includes("Unauthorized")) {
        sessionStorage.removeItem(KEY_ITEM);
        setKey("");
      } else {
        setError(err.message);
      }
    }
  }

  useEffect(() => {
    if (key && posts === null) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, posts]);

  if (!key) return <Login onLogin={setKey} />;

  if (editing !== null) {
    return (
      <div className="pa-shell">
        <header className="pa-header">
          <h1>Blog CMS</h1>
        </header>
        <main className="pa-main">
          <Editor
            apiKey={key}
            initial={editing.slug ? editing : null}
            onBack={() => { setEditing(null); setPosts(null); }}
            onSaved={() => { setPosts(null); }}
          />
        </main>
      </div>
    );
  }

  const visible = (posts || []).filter(
    (post) =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      (post.tags || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pa-shell">
      <header className="pa-header">
        <h1>Blog CMS</h1>
        <div className="pa-row">
          <a className="pa-btn" href="/" rel="noreferrer">View site</a>
          <button className="pa-btn pa-primary" onClick={() => setEditing({})}>New post</button>
        </div>
      </header>
      <main className="pa-main">
        <input type="text" className="pa-search" placeholder="Search posts..."
          value={query} onChange={(e) => setQuery(e.target.value)} />
        {error ? <p className="pa-error">{error}</p> : null}
        {posts === null && !error ? <p className="pa-empty">Loading...</p> : null}
        {posts !== null && visible.length === 0 ? (
          <p className="pa-empty">No posts. Click &ldquo;New post&rdquo; to write one.</p>
        ) : null}
        {visible.map((post) => (
          <div key={post.slug} className="pa-item">
            <div className="pa-item-info">
              <div className="pa-item-title">{post.title}</div>
              <div className="pa-item-meta">{post.date} · {post.tags || "no tags"}</div>
            </div>
            <span className={`pa-badge ${post.draft ? "" : "pa-live"}`}>{post.draft ? "Draft" : "Live"}</span>
            <button className="pa-btn" onClick={() => setEditing(post)}>Edit</button>
          </div>
        ))}
      </main>
    </div>
  );
}
