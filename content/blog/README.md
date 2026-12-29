# Blog posts

Each `.md` file in this folder becomes one post. The file name is the URL:
`my-first-post.md` → `/blog/my-first-post`.

Start every post with this block at the very top:

```
---
title: My post title
date: 2026-12-29
summary: One sentence shown in the blog list.
---

Your text in Markdown…
```

Supported Markdown: headings (`##`, `###`), **bold**, *italic*, `code`, links,
lists, quotes (`>`), code blocks (triple backticks), horizontal rules (`---`),
and images (`![alt text](https://…)`).

Posts are sorted newest first by `date`. The generated file
`client/src/generated/posts.ts` is rebuilt automatically in Preview, and on
every build — don't edit it by hand.
