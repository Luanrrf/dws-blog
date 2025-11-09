import { Post } from "../api/types"
import { categoriesList } from "../react/components/ListPosts/Filter/categoriesList"

describe("categoriesList", () => {
  const mockPosts: Post[] = [
    {
      id: "1",
      title: "Post 1",
      content: "Content 1",
      thumbnail_url: "thumb1.jpg",
      authorId: "a1",
      createdAt: "2025-11-09",
      updatedAt: "2025-11-09",
      author: {
        id: "a1",
        name: "Author 1",
        profilePicture: "author1.jpg",
        createdAt: "2025-11-09",
        updatedAt: "2025-11-09"
      },
      categories: [
        { id: "c1", name: "Tech", createdAt: "", updatedAt: "", postId: "1" },
        { id: "c2", name: "News", createdAt: "", updatedAt: "", postId: "1" }
      ]
    },
    {
      id: "2",
      title: "Post 2",
      content: "Content 2",
      thumbnail_url: "thumb2.jpg",
      authorId: "a2",
      createdAt: "2025-11-09",
      updatedAt: "2025-11-09",
      author: {
        id: "a2",
        name: "Author 2",
        profilePicture: "author2.jpg",
        createdAt: "2025-11-09",
        updatedAt: "2025-11-09"
      },
      categories: [
        { id: "c3", name: "Tech", createdAt: "", updatedAt: "", postId: "2" },
        { id: "c4", name: "Design", createdAt: "", updatedAt: "", postId: "2" }
      ]
    }
  ]

  it("should return a list of unique categories", () => {
    const result = categoriesList(mockPosts)

    expect(result).toEqual([
      { name: "Tech", value: "tech" },
      { name: "News", value: "news" },
      { name: "Design", value: "design" }
    ])
  })

  it("should return an empty array when posts have no categories", () => {
    const result = categoriesList([{ ...mockPosts[0], categories: [] }])
    expect(result).toEqual([])
  })

  it("should normalize and lowercase category names", () => {
    const postsWithAccent: Post[] = [
      {
        ...mockPosts[0],
        categories: [{ id: "c5", name: "Ciênciá", createdAt: "", updatedAt: "", postId: "1" }]
      }
    ]
    const result = categoriesList(postsWithAccent)
    expect(result[0].value).toBe("ciencia")
  })
})