import React from "react";
import styles from './Search.module.scss';

const SearchIcon = () => {
  return (
    <div className={styles.searchIcon} aria-hidden="true">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <circle cx="11" cy="11" r="6" stroke="#F0F0F2" strokeWidth="2" />
        <line
          x1="16.5"
          y1="16.5"
          x2="21"
          y2="21"
          stroke="#F0F0F2"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default SearchIcon;
