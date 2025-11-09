import React from "react";
import { useFilterContext } from "../../react/components/ListPosts/context";
import PostCard from "../../react/components/ListPosts/PostCard";
import { usePosts } from "../../react/hooks/usePosts";
import { getLastArticles } from "./getLastArticles";
import styles from "./EachPost.module.scss";

const LastArticles = () => {
  const { pageContext } = useFilterContext();

  const {
    request: { loading, error },
  } = pageContext;

  const posts = usePosts();

  const recentPosts = getLastArticles(posts);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <div className={styles.lastArticles}>
      <h3>Last articles</h3>

      <div className={styles.lastArticlesGrid}>
        {recentPosts?.map((post) => (
          <div key={post.id}>
            <PostCard {...post} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LastArticles;
