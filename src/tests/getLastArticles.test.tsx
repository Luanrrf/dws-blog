import { getLastArticles } from "../pages/EachPost/getLastArticles"
import { Post } from "../api/types"

describe("getLastArticles", () => {
  const mockPosts: Post[] = [
    { id: 1, title: "Post 1", createdAt: "2024-01-01" },
    { id: 2, title: "Post 2", createdAt: "2024-03-01" },
    { id: 3, title: "Post 3", createdAt: "2024-02-01" },
    { id: 4, title: "Post 4", createdAt: "2024-04-01" },
  ] as any

  it("returns the 3 most recent posts", () => {
    const result = getLastArticles(mockPosts)
    expect(result).toHaveLength(3)
    expect(result[0].title).toBe("Post 4")
    expect(result[1].title).toBe("Post 2")
    expect(result[2].title).toBe("Post 3")
  })

  it("returns all posts if there are less than 3", () => {
    const shortList = mockPosts.slice(0, 2)
    const result = getLastArticles(shortList)
    expect(result).toHaveLength(2)
  })

  it("does not mutate the original array", () => {
    const original = [...mockPosts]
    getLastArticles(mockPosts)
    expect(mockPosts).toEqual(original)
  })

  it("handles empty post list correctly", () => {
    const result = getLastArticles([])
    expect(result).toEqual([])
  })
})
