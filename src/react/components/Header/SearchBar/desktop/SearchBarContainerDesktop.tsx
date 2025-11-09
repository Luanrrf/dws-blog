import React from "react";
import SearchIcon from "../SearchIcon";
import styles from "../Search.module.scss";
import { useFilterContext } from "../../../ListPosts/context";

const SearchBarContainerDesktop = () => {
  const { setPageContext } = useFilterContext();
  return (
    <div className={styles.searchBarFullDesktop}>
      <div className={styles.searchBarDesktop}>
        <input
          type="text"
          placeholder="Search"
          name="search"
          id="search"
          className={styles.inputSearchDesktop}
          onChange={(e) => {
            setPageContext((prev) => ({
              ...prev,
              filter: {
                ...prev.filter,
                categories: [e.target.value],
              },
            }));
          }}
        />
        <SearchIcon />
      </div>
    </div>
  );
};

export default SearchBarContainerDesktop;
