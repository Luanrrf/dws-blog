import React from "react";
import { OptionProps } from "../types";
import styles from "../Filter.module.scss";
import { FilterProps } from "../../context/types";
import { useFilterContext } from "../../context";

const EachFilterDesktop = ({
  name,
  label,
  options,
  filter,
  setFilter,
}: {
  name: "categories" | "authors";
  label: string;
  options: OptionProps[];
  filter: FilterProps;
  setFilter: React.Dispatch<React.SetStateAction<FilterProps>>;
}) => {
  const { pageContext } = useFilterContext();

  return (
    <div className={styles.filterOptionsDesktop}>
      <p className={`body-large semibold ${styles.filterLabel}`}>{label}</p>
      <ul>
        {options.map((option) => {
          const clickedClass = filter[name].includes(option.value) ? styles.clicked : ""
          const hasThisFilter = pageContext.filter[name].includes(option.value) ? styles.hasThisFilter : "";

          return (
            <li
              key={option.value}
              onClick={() => {
                if (filter[name].includes(option.value)) {
                  setFilter((old) => {
                    return {
                      ...old,
                      [name]: old[name].filter((v) => v !== option.value),
                    };
                  });
                } else {
                  setFilter((old) => {
                    return {
                      ...old,
                      [name]: [...old[name], option.value],
                    };
                  });
                }
              }}
              className={`${option.value} body-small ${clickedClass} ${hasThisFilter}`}
            >
              {option.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default EachFilterDesktop;
