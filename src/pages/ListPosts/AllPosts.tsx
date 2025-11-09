import React from "react";
import { useFilterContext } from "../../react/components/ListPosts/context";
import PostCard from "../../react/components/ListPosts/PostCard";
import styles from "./ListPosts.module.scss";
import { usePosts } from "../../react/hooks/usePosts";

const AllPosts = () => {
  const { pageContext } = useFilterContext();

  const {
    request: { loading, error },
  } = pageContext;

  const posts = usePosts();

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <div className={styles.listPosts}>
      {posts?.map((post) => (
        <div key={post.id}>
          <PostCard {...post} />
        </div>
      ))}
    </div>
  );
};

export default AllPosts;
