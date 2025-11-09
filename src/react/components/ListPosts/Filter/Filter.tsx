import React from "react";
import { useFilterContext } from "../context";
import FilterSelect from "./FilterSelect";
import { categoriesList } from "./categoriesList";
import { authorsList } from "./authorsList";
import styles from "./Filter.module.scss";

const Filter = () => {
  const { pageContext } = useFilterContext();
  
  const {
    request: {
      data: { posts },
    },
  } = pageContext;

  const categories = categoriesList(posts ?? []);
  const authors = authorsList(posts ?? []);

  return (
    <div className={`${styles.filters} relative`}>
      <div className="relative">
        <FilterSelect name="categories" label="Category" options={categories} />
      </div>
      <div>
        <FilterSelect name="authors" label="Author" options={authors} />
      </div>
    </div>
  );
};

export default Filter;