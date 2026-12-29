import { posts } from "@/generated/posts";

export type { Post } from "@/generated/posts";
export { posts };

export function getPost(slug: string) {
  return posts.find(post => post.slug === slug);
}
