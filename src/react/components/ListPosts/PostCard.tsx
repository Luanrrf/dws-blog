import React from "react";
import { Link } from "react-router-dom";
import { Post } from "../../../api/types";
import styles from "./PostCard.module.scss";

const PostCard = ({
  id,
  title,
  content,
  createdAt,
  categories,
  author,
}: Post) => {
  const date = new Date(createdAt);
  const createdDate = date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  const authorLastName = author.name.split(" ").slice(-1).join(" ");

  return (
    <Link to={`/${id}`} className={styles.postCard} key={id}>
      <img
        src="https://dws-tech-test-assets.s3.amazonaws.com/images/thumb-1.jpg"
        alt=""
      />
      <div className="container">
        <div className={`mb-16 ${styles.postLegend}`}>
          <span className="caption">{createdDate}</span>
          <span className={styles.separator}>
            <svg
              width="5"
              height="5"
              viewBox="0 0 12 12"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Círculo vermelho"
            >
              <circle cx="6" cy="6" r="6" fill="#ff0000" />
            </svg>
          </span>
          <span className="caption">{authorLastName}</span>
        </div>
        <h3 className={`mb-8 ${styles.postTitle}`}>{title}</h3>
        <p className={`mb-16 ${styles.postContent}`}>
          <span className="body-small">{content}</span>
        </p>
        <div className={styles.categories}>
          {categories.map((category) => (
            <button key={category.name} className="caption" type="button">
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
