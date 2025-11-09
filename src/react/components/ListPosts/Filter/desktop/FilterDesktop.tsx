import React, { useState } from "react";
import { useFilterContext } from "../../context";
import { categoriesList } from "../categoriesList";
import { authorsList } from "../authorsList";
import styles from "../Filter.module.scss";
import EachFilterDesktop from "./EachFilterDesktop";
import { FilterProps } from "../../context/types";

const FilterDesktop = () => {
  const { pageContext, setPageContext } = useFilterContext();
  const [filter, setFilter] = useState<FilterProps>({
    authors: [],
    categories: [],
  });

  const {
    request: {
      data: { posts },
    },
  } = pageContext;

  const categories = categoriesList(posts ?? []);
  const authors = authorsList(posts ?? []);

  const handleChange = () => {
    setPageContext((prev) => ({
      ...prev,
      filter,
    }));
  };

  return (
    <div className={styles.filtersDesktop}>
      <EachFilterDesktop
        name="categories"
        label="Category"
        options={categories}
        filter={filter}
        setFilter={setFilter}
      />
      <EachFilterDesktop
        name="authors"
        label="Author"
        options={authors}
        filter={filter}
        setFilter={setFilter}
      />
      <button className={styles.filtersApplyButton} onClick={handleChange}>
        Apply filters
      </button>
    </div>
  );
};

export default FilterDesktop;
