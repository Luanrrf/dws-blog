import React, { useEffect, useRef, useState } from "react";
import { OptionProps } from "./types";
import styles from "./Filter.module.scss";
import { useFilterContext } from "../context";

interface FilterSelectorProps {
  initialValue: string;
  type: "categories" | "authors";
  onChange: any;
  options: OptionProps[];
}

const FilterSelector = ({
  initialValue,
  type,
  onChange,
  options,
}: FilterSelectorProps) => {
  const { pageContext } = useFilterContext();
  const [openOptions, setOpenOptions] = useState(false);

  function capitalize(text: string) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function joinFilters(specifiedCategories: string[]) {
    return specifiedCategories
      .map((categoria) => capitalize(categoria))
      .join(", ");
  }

  const specifiedCategories = pageContext.filter[type];

  const filtersSelected =
    specifiedCategories.length > 0
      ? joinFilters(specifiedCategories)
      : initialValue;

      
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpenOptions(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <button
      onClick={() => setOpenOptions(!openOptions)}
      className={styles.filterSelect}
      ref={ref}
    >
      {filtersSelected}
      {openOptions && (
        <ul className={styles.filterOptions}>
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => {
                onChange({
                  name: type,
                  value: option.value,
                });
              }}
              className={option.value}
            >
              {option.name}
            </li>
          ))}
        </ul>
      )}
      <span className={`arrow ${!openOptions ? "down-arrow" : "up-arrow"}`} />
    </button>
  );
};

export default FilterSelector;
