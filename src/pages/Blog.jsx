import Header from "../components/portfolio/Header.jsx";
import Footer from "../components/portfolio/Footer.jsx";
import useReveal from "../hooks/useReveal.js";
import { posts, getPost, renderMarkdown } from "../lib/blog.js";
import "../styles/portfolio.css";

function formatDate(date) {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function Tags({ tags }) {
  if (!tags.length) return null;
  return (
    <div className="pf-post-tags">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function PostCard({ post }) {
  return (
    <article className="pf-blog-card" data-reveal>
      <a href={`/blog/${post.slug}`} className="pf-blog-card-link">
        <div className="pf-blog-card-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime} min read</span>
        </div>
        <h2>{post.title}</h2>
        {post.description ? <p>{post.description}</p> : null}
      </a>
      <Tags tags={post.tags} />
    </article>
  );
}

function BlogIndex() {
  return (
    <>
      <section className="pf-hero pf-page-hero" style={{ borderTop: "none" }}>
        <div>
          <h1>Blog.</h1>
          <p className="pf-hero-description">
            Notes on building software, products, and things I am learning.
          </p>
        </div>
      </section>
      <section className="pf-blog-list">
        {posts.length === 0 ? (
          <p className="pf-blog-empty">No posts yet.</p>
        ) : (
          posts.map((post) => <PostCard key={post.slug} post={post} />)
        )}
      </section>
    </>
  );
}

function BlogPost({ slug }) {
  const post = getPost(slug);
  if (!post) {
    return (
      <section className="pf-hero pf-page-hero" style={{ borderTop: "none" }}>
        <div>
          <h1>Not found.</h1>
          <p className="pf-hero-description">
            This post does not exist. <a href="/blog">Back to the blog.</a>
          </p>
        </div>
      </section>
    );
  }

  const index = posts.indexOf(post);
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <article className="pf-post">
      <header className="pf-post-header">
        <Tags tags={post.tags} />
        <h1>{post.title}</h1>
        <div className="pf-blog-card-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime} min read</span>
        </div>
      </header>
      {post.cover ? (
        <img className="pf-post-cover" src={post.cover} alt="" loading="eager" />
      ) : null}
      <div
        className="pf-post-body"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
      />
      <nav className="pf-post-nav">
        {older ? (
          <a href={`/blog/${older.slug}`} className="pf-post-nav-link">
            <span>Older</span>
            {older.title}
          </a>
        ) : (
          <span />
        )}
        {newer ? (
          <a href={`/blog/${newer.slug}`} className="pf-post-nav-link pf-post-nav-newer">
            <span>Newer</span>
            {newer.title}
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

export default function Blog() {
  useReveal();
  const slug = window.location.pathname.replace(/^\/blog\/?/, "").replace(/\/$/, "");
  return (
    <div className="portfolio" id="top">
      <div className="pf-container">
        <Header />
        <main>{slug ? <BlogPost slug={slug} /> : <BlogIndex />}</main>
      </div>
      <Footer />
    </div>
  );
}
