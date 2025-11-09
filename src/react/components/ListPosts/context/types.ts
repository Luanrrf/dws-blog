import { Post } from "../../../../api/types"

export interface FilterContextProps {
  request: {
    data: FilterDataProps
    loading: boolean
    error: string | null
  }
  filter: FilterProps
  sort: "newest" | "oldest"
}

export interface FilterProps {
  categories: string[];
  authors: string[];
}

export interface FilterDataProps {
  posts: Post[] | null
}

export interface FilterProviderProps {
  children: React.ReactNode
}

export interface FilterContextType {
  pageContext: FilterContextProps
  setPageContext: React.Dispatch<React.SetStateAction<FilterContextProps>>
}
