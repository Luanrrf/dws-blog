import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getPosts } from "../../../../api/posts";
import { useFetch } from "../../../hooks/useFetch";
import {
  FilterContextProps,
  FilterContextType,
  FilterProviderProps,
} from "./types";

const FilterContext = createContext<FilterContextType | null>(null);

export const FilterProvider = ({ children }: FilterProviderProps) => {
  const [pageContext, setPageContext] = useState<FilterContextProps>({
    request: {
      data: {
        posts: null,
      },
      loading: false,
      error: null,
    },
    filter: {
      categories: [],
      authors: [],
    },
    sort: "newest",
  });

  const { data: allPosts, loading, error } = useFetch("posts", getPosts);

  useEffect(() => {
    setPageContext((prev) => ({
      ...prev,
      request: {
        data: {
          posts: allPosts ?? null,
        },
        loading,
        error,
      },
    }));
  }, [allPosts, loading, error]);

  const contextValue = useMemo(
    () => ({ pageContext, setPageContext }),
    [pageContext]
  );

  return (
    <FilterContext.Provider value={contextValue}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => {
  const context = useContext(FilterContext);
  if (!context)
    throw new Error(
      "useFilterContext must be used within a FilterProvider"
    );
  return context;
};
