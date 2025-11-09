import React from "react";
import Filter from "./Filter";
import Sort from "./Sort";
import styles from "./Filter.module.scss";

const FilterContainer = () => {
  return (
    <div className={`mb-16 ${styles.filterContainer}`}>
      <Filter />
      <Sort />
    </div>
  );
};

export default FilterContainer;