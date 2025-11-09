import { Post } from "../../api/types";

export function getLastArticles(posts: Post[]): Post[] {
  return posts
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);
}
