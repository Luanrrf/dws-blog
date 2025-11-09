import { useMemo } from "react";
import { Post } from "../../api/types";
import { useFilterContext } from "../components/ListPosts/context";

export const usePosts = (): Post[] => {
  const { pageContext } = useFilterContext();
  const {
    request: { data: { posts } = { posts: [] } },
    filter: { categories, authors },
    sort,
  } = pageContext;

  const filteredPosts = useMemo(() => {
    if (!posts) return [];

    let result = [...posts];

    if (categories.length > 0) {
      const categoriesLower = categories.map((c) => c.toLowerCase());
      result = result.filter((post) =>
        post.categories.some((cat) =>
          {
            if(categoriesLower.length === 1) {
              return cat.name.toLowerCase().includes(categoriesLower[0])
            }
            
            return categoriesLower.includes(cat.name.toLowerCase())
          }
        )
      );
    }

    if (authors.length > 0) {
      const authorsLower = authors.map((a) => a.toLowerCase());
      result = result.filter((post) => {
        const lastName = post.author.name.split(" ").pop()?.toLowerCase() || "";
        return authorsLower.includes(lastName);
      });
    }

    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sort === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [posts, categories, authors, sort]);

  return filteredPosts;
};
