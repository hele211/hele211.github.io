import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { Markdown } from "./lib/markdown";
import { collectPosts, parsePost, postsToModule } from "../../scripts/blog-lib";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const render = (route: string) =>
  renderToStaticMarkup(
    <Router ssrPath={route}>
      <App />
    </Router>
  );

describe("blog posts", () => {
  it("parses frontmatter and falls back to sensible defaults", () => {
    const post = parsePost(
      "my-post",
      "---\ntitle: \"A title\"\ndate: 2026-01-02\nsummary: Short.\n---\n\nHello **world**."
    );
    expect(post).toEqual({
      slug: "my-post",
      title: "A title",
      date: "2026-01-02",
      summary: "Short.",
      content: "Hello **world**.",
    });
    const bare = parsePost("no-meta", "First paragraph text.\n\nMore.");
    expect(bare.title).toBe("no meta");
    expect(bare.summary).toBe("First paragraph text.");
  });

  it("collects Markdown files newest first and skips README", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "blog-"));
    writeFileSync(path.join(dir, "old.md"), "---\ntitle: Old\ndate: 2020-01-01\n---\nOld.");
    writeFileSync(path.join(dir, "new.md"), "---\ntitle: New\ndate: 2026-01-01\n---\nNew.");
    writeFileSync(path.join(dir, "README.md"), "docs");
    const posts = collectPosts(dir);
    expect(posts.map(p => p.slug)).toEqual(["new", "old"]);
    expect(postsToModule(posts)).toContain("export const posts: Post[]");
  });

  it("renders the blog as a plain date-and-title list and a post with formatted date", () => {
    const index = render("/blog");
    expect(index).toContain("Notes from <em>the bench.</em>");
    expect(index).toContain('href="/blog/welcome"');
    expect(index).toContain("Welcome");
    expect(index).toContain("29 December 2026");
    // The list shows titles only, not the post summary.
    expect(index).not.toContain("A short note on what this blog is for.");

    const post = render("/blog/welcome");
    expect(post).toContain("29 December 2026");
    expect(post).toContain("CNS autoimmunity and neuroimmunology");
    expect(post).toContain("<ul>");
  });
});

describe("Markdown renderer", () => {
  it("renders headings, bold, italics, links, lists, quotes and code", () => {
    const html = renderToStaticMarkup(
      <Markdown
        source={[
          "# Top heading",
          "",
          "Some **bold**, *italic* and [a link](https://example.com).",
          "",
          "- one",
          "- two",
          "",
          "1. first",
          "2. second",
          "",
          "> a quote",
          "",
          "```",
          "const x = 1;",
          "```",
          "",
          "---",
          "",
          "Line one  ",
          "line two with `code`.",
        ].join("\n")}
      />
    );
    expect(html).toContain("<h2>Top heading</h2>");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain("<em>italic</em>");
    expect(html).toContain(
      '<a href="https://example.com" target="_blank" rel="noreferrer">a link</a>'
    );
    expect(html).toContain("<ul><li>one</li><li>two</li></ul>");
    expect(html).toContain("<ol><li>first</li><li>second</li></ol>");
    expect(html).toContain("<blockquote><p>a quote</p></blockquote>");
    expect(html).toContain("<pre><code>const x = 1;</code></pre>");
    expect(html).toContain("<hr/>");
    expect(html).toContain("Line one<br/>");
    expect(html).toContain("<code>code</code>");
  });

  it("does not treat underscores inside words as italics", () => {
    const html = renderToStaticMarkup(<Markdown source="file_name_here stays." />);
    expect(html).not.toContain("<em>");
    expect(html).toContain("file_name_here stays.");
  });
});
