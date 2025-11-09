import React from "react";
import { useDeviceType } from "../../../hooks/useDeviceType";
import { useFilterContext } from "../context";
import styles from "./Filter.module.scss";

const Sort = () => {
  const device = useDeviceType();
  const isDesktop = device === "desktop";

  const { setPageContext } = useFilterContext();

  const name = "Sort";
  const options = [
    { name: "Newest", label: "Newest first", value: "newest" },
    { name: "Oldest", label: "Oldest first", value: "oldest" },
  ];

  return (
    <div className={styles.filterSortContainer}>
      {isDesktop && <span className={`caption ${styles.filterSortLabel}`}>Sort By:</span>}
      <div className={styles.filterSort}>
        <select
          name={name}
          id={name}
          aria-label="Sort By"
          onChange={(e) => {
            const value = (e.target as HTMLSelectElement).value as
              | "newest"
              | "oldest";

            setPageContext((prev) => ({
              ...prev,
              sort: value,
            }));
          }}
        >
          {options.map((option) => (
            <option key={option.name} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Sort;
