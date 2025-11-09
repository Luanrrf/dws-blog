import React from "react"
import { renderHook, act } from "@testing-library/react"
import { FilterProvider, useFilterContext } from "../react/components/ListPosts/context"

jest.mock("../api/posts", () => ({
  getPosts: jest.fn(),
}))

jest.mock("../react/hooks/useFetch", () => ({
  useFetch: jest.fn(),
}))

const mockUseFetch = require("../react/hooks/useFetch").useFetch

describe("FilterContext", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("throws an error if useFilterContext is used outside of the provider", () => {
    const { result } = renderHook(() => {
      try {
        return useFilterContext()
      } catch (e) {
        return e
      }
    })
    expect(result.current).toEqual(
      new Error("useFilterContext must be used within a FilterProvider")
    )
  })

  it("returns initial values correctly", () => {
    mockUseFetch.mockReturnValue({
      data: null,
      loading: false,
      error: null,
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <FilterProvider>{children}</FilterProvider>
    )

    const { result } = renderHook(() => useFilterContext(), { wrapper })
    const { pageContext } = result.current

    expect(pageContext.request.data.posts).toBeNull()
    expect(pageContext.filter.categories).toEqual([])
    expect(pageContext.filter.authors).toEqual([])
    expect(pageContext.sort).toBe("newest")
  })

  it("updates the state when useFetch returns data", () => {
    const mockPosts = [{ id: 1, title: "Post" }]
    const mockLoading = false
    const mockError = null

    mockUseFetch.mockReturnValue({
      data: mockPosts,
      loading: mockLoading,
      error: mockError,
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <FilterProvider>{children}</FilterProvider>
    )

    const { result, rerender } = renderHook(() => useFilterContext(), { wrapper })
    rerender()

    expect(result.current.pageContext.request.data.posts).toEqual(mockPosts)
    expect(result.current.pageContext.request.loading).toBe(mockLoading)
    expect(result.current.pageContext.request.error).toBe(mockError)
  })

  it("allows updating the state via setPageContext", () => {
    mockUseFetch.mockReturnValue({
      data: [],
      loading: false,
      error: null,
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <FilterProvider>{children}</FilterProvider>
    )

    const { result } = renderHook(() => useFilterContext(), { wrapper })

    act(() => {
      result.current.setPageContext((prev) => ({
        ...prev,
        sort: "oldest",
      }))
    })

    expect(result.current.pageContext.sort).toBe("oldest")
  })
})
