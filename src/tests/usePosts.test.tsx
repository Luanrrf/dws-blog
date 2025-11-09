import { renderHook } from "@testing-library/react"
import { usePosts } from "../react/hooks/usePosts"

jest.mock("../react/components/ListPosts/context", () => ({
  useFilterContext: jest.fn(),
}))

const mockUseFilterContext = require("../react/components/ListPosts/context").useFilterContext

const mockPosts = [
  {
    id: 1,
    createdAt: "2024-01-01",
    categories: [{ name: "Tech" }, { name: "News" }],
    author: { name: "John Doe" },
  },
  {
    id: 2,
    createdAt: "2024-02-01",
    categories: [{ name: "Games" }],
    author: { name: "Jane Smith" },
  },
  {
    id: 3,
    createdAt: "2024-03-01",
    categories: [{ name: "Tech" }],
    author: { name: "Mike Doe" },
  },
]

describe("usePosts", () => {
  it("returns all posts when there are no filters", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: mockPosts } },
        filter: { categories: [], authors: [] },
        sort: "newest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current).toHaveLength(3)
  })

  it("filters by a partial category", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: mockPosts } },
        filter: { categories: ["tec"], authors: [] },
        sort: "newest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current).toHaveLength(2)
  })

  it("filters by multiple categories", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: mockPosts } },
        filter: { categories: ["tech", "games"], authors: [] },
        sort: "newest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current).toHaveLength(3)
  })

  it("filters by author", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: mockPosts } },
        filter: { categories: [], authors: ["doe"] },
        sort: "newest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current).toHaveLength(2)
  })

  it("sorts by newest first", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: mockPosts } },
        filter: { categories: [], authors: [] },
        sort: "newest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current[0].id).toBe(3)
  })

  it("sorts by oldest first", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: mockPosts } },
        filter: { categories: [], authors: [] },
        sort: "oldest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current[0].id).toBe(1)
  })

  it("returns an empty array if there are no posts", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: {
        request: { data: { posts: null } },
        filter: { categories: [], authors: [] },
        sort: "newest",
      },
    })

    const { result } = renderHook(() => usePosts())
    expect(result.current).toEqual([])
  })
})
