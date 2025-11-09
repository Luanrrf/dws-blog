import React, { useState } from "react";
import SearchIcon from "./SearchIcon";
import styles from "./Search.module.scss";
import { useFilterContext } from "../../ListPosts/context";
import { categoriesList } from "../../ListPosts/Filter/categoriesList";

const SearchBar = ({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { pageContext, setPageContext } = useFilterContext();
  const [searchValue, setSearchValue] = useState("");

  const categories = categoriesList(pageContext.request.data.posts ?? []);

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <>
      <div className={styles.searchBarFull}>
        <div className={styles.searchBar}>
          <button
            onClick={() => setIsOpen(false)}
            className={styles.closeButton}
          />
          <input
            type="text"
            placeholder="Search"
            name="search"
            id="search"
            className={styles.inputSearch}
            onChange={(e) => {
              setSearchValue(e.target.value);
            }}
          />
          <button
            className={`body-small ${styles.eraseButton}`}
            onClick={() => {
              const input = document.getElementById(
                "search"
              ) as HTMLInputElement;
              input.value = "";

              setPageContext((prev) => ({
                ...prev,
                filter: {
                  ...prev.filter,
                  categories: [],
                },
              }));
            }}
          >
            X
          </button>
        </div>
      </div>
      <div className={styles.searchBarModal}>
        <div className={`container ${styles.searchBarModalContainer}`}>
          <div className={styles.searchBarModalContent}>
            {filteredCategories.map((category) => {
              const currentValues = pageContext.filter.categories || [];
              const exists = currentValues.includes(category.value);
              const clickedClass = exists ? styles.clicked : "";

              return (
                <button
                  type="button"
                  className={clickedClass}
                  value={category.value}
                  key={category.value}
                  onClick={() => {
                    setPageContext((prev) => ({
                      ...prev,
                      filter: {
                        ...prev.filter,
                        categories: exists
                          ? currentValues.filter((v) => v !== category.value)
                          : [...currentValues, category.value],
                      },
                    }));
                    setIsOpen(false);
                  }}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
          <button onClick={() => setIsOpen(false)} className={styles.overlay} />
        </div>
      </div>
    </>
  );
};

const SearchBarContainer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {isOpen && <SearchBar setIsOpen={setIsOpen} />}
      <button
        type="button"
        aria-label="search-icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        <SearchIcon />
      </button>
    </div>
  );
};

export default SearchBarContainer;
