import React from "react";
import FilterDesktop from "../desktop/FilterDesktop";
import styles from "../Filter.module.scss";

const FilterContainerDesktop = () => {
  return (
    <div className={`mb-16 container ${styles.filterContainerDesktop}`}>
      <h3>Filters</h3>
      <FilterDesktop />
    </div>
  );
};

export default FilterContainerDesktop;