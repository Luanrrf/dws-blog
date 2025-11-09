import { Post } from "../../../../api/types";
import { OptionProps } from "./types";

export function categoriesList(posts: Post[]) {
  const categories: OptionProps[] = [];

  posts.forEach((post) => {
    post.categories.forEach((category) => {
      if (!categories.find((c) => c.name === category.name)) {
        categories.push({
          name: category.name,
          value: category.name
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, ""),
        });
      }
    });
  });

  return categories;
}
