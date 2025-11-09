import React from "react";
import { Post } from "../../api/types";
import styles from "./EachPost.module.scss";

const PostSection = ({
  title,
  content,
  createdAt,
  author,
  thumbnail_url,
}: Post) => {
  return (
    <>
    <article className={styles.post}>
      <h2 className="mb-16">{title}</h2>

      <div className={`${styles.postAuthor} mb-16`}>
        <img
          src={author.profilePicture}
          alt={author.name}
          height={48}
        />
        <div className={styles.postAuthorInfo}>
          <div className={`body-small ${styles.postAuthorName}`}>
            Written by: <span>{author.name}</span>
          </div>
          <p className={`body-small ${styles.postDate}`}>
            {new Date(createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <img
        src={thumbnail_url}
        alt={title}
        className={`${styles.postImage} mb-16`}
      />

      <p className="body-small">{content}</p>
    </article>
    <span className={styles.dividerPost}></span>
    </>
  );
};

export default PostSection;
