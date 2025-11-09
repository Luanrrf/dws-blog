import React from "react";
import { useFilterContext } from "../context";
import { OptionProps } from "./types";
import FilterSelector from "./FilterSelector";

const FilterSelect = ({
  name,
  label,
  options,
}: {
  name: "categories" | "authors";
  label: string;
  options: OptionProps[];
}) => {
  const { setPageContext } = useFilterContext();

  const handleChange = ({ name, value }: { name: string; value: string }) => {
    const keyName = name.toLowerCase() as "categories" | "authors";

    setPageContext((prev) => {
      const currentValues = prev.filter[keyName] || [];
      const exists = currentValues.includes(value);

      return {
        ...prev,
        filter: {
          ...prev.filter,
          [keyName]: exists
            ? currentValues.filter((v) => v !== value)
            : [...currentValues, value],
        },
      };
    });
  };

  return (
    <FilterSelector initialValue={label} onChange={handleChange} options={options} type={name} />
  );
};

export default FilterSelect;
