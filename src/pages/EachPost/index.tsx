import React from "react";
import { Link, useParams } from "react-router-dom";
import { getPostById } from "../../api/posts";
import { useFetch } from "../../react/hooks/useFetch";
import PostSection from "./PostSection";
import styles from "./EachPost.module.scss";
import LastArticles from "./LastArticles";
import { useDeviceType } from "../../react/hooks/useDeviceType";

const EachPost = () => {
  const device = useDeviceType();
  const isDesktop = device === "desktop";

  const { id } = useParams();
  const { data, loading, error } = useFetch(`post-${id ?? ""}`, () =>
    getPostById(id ?? "")
  );

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <main className={`${isDesktop ? `desktopContainer ${styles.eachPostDesktop}` : "container"}`}>
      <Link to="/" className={`${styles.returnButton} mb-16`}>
        Back
      </Link>

      <div>
        {data && <PostSection {...data} />}

        <LastArticles />
      </div>
    </main>
  );
};

export default EachPost;
