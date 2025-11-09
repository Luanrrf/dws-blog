import React from "react"
import { render, screen } from "@testing-library/react"
import { useFilterContext } from "../react/components/ListPosts/context"
import { usePosts } from "../react/hooks/usePosts"
import AllPosts from "../pages/ListPosts/AllPosts"

jest.mock("../react/components/ListPosts/context", () => ({
  useFilterContext: jest.fn(),
}))
jest.mock("../react/hooks/usePosts", () => ({
  usePosts: jest.fn(),
}))
jest.mock("../react/components/ListPosts/PostCard", () => () => (
  <div data-testid="post-card">PostCard</div>
))

const mockUseFilterContext = useFilterContext as jest.Mock
const mockUsePosts = usePosts as jest.Mock

describe("AllPosts Component", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders loading state correctly", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: true, error: null } },
    })
    mockUsePosts.mockReturnValue([])

    render(<AllPosts />)
    expect(screen.getByText("Carregando...")).toBeInTheDocument()
  })

  it("renders error state correctly", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: false, error: "Failed to load" } },
    })
    mockUsePosts.mockReturnValue([])

    render(<AllPosts />)
    expect(screen.getByText("Erro: Failed to load")).toBeInTheDocument()
  })

  it("renders list of posts when available", () => {
    const mockPosts = [
      { id: 1, title: "Post 1" },
      { id: 2, title: "Post 2" },
    ]

    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: false, error: null } },
    })
    mockUsePosts.mockReturnValue(mockPosts)

    render(<AllPosts />)
    const postCards = screen.getAllByTestId("post-card")
    expect(postCards).toHaveLength(2)
  })

  it("renders empty list when there are no posts", () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: false, error: null } },
    })
    mockUsePosts.mockReturnValue([])

    render(<AllPosts />)
    expect(screen.queryByTestId("post-card")).not.toBeInTheDocument()
  })
})
