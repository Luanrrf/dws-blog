import { Post } from "../../../../api/types";
import { OptionProps } from "./types";

export function authorsList(posts: Post[]) {
  const authors: OptionProps[] = [];

  posts.forEach((post) => {
    const authorLastName = post.author.name.split(" ").slice(-1).join(" ");

    if (!authors.find((c) => c.name === authorLastName)) {
      authors.push({
        name: authorLastName,
        value: authorLastName
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, ""),
      });
    }
  });

  return authors;
}
