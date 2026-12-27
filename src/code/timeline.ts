import type { MarkdownInstance } from "astro";

type Post = MarkdownInstance<{ title: string; pubDate: string }>;

const modules = import.meta.glob<Post>("../posts/*.md", { eager: true });

export const posts = Object.entries(modules)
    .map(([path, post]) => ({
        slug: path.slice(path.lastIndexOf("/") + 1, -3),
        post,
    }))
    .sort((a, b) =>
        b.post.frontmatter.pubDate.localeCompare(a.post.frontmatter.pubDate)
    );
