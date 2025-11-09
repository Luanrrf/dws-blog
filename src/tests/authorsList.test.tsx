import { Post } from "../api/types"
import { authorsList } from "../react/components/ListPosts/Filter/authorsList"

describe("authorsList", () => {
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
        name: "João Silva",
        profilePicture: "author1.jpg",
        createdAt: "2025-11-09",
        updatedAt: "2025-11-09"
      },
      categories: []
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
        name: "Maria Souza",
        profilePicture: "author2.jpg",
        createdAt: "2025-11-09",
        updatedAt: "2025-11-09"
      },
      categories: []
    },
    {
      id: "3",
      title: "Post 3",
      content: "Content 3",
      thumbnail_url: "thumb3.jpg",
      authorId: "a3",
      createdAt: "2025-11-09",
      updatedAt: "2025-11-09",
      author: {
        id: "a3",
        name: "Carlos Silva",
        profilePicture: "author3.jpg",
        createdAt: "2025-11-09",
        updatedAt: "2025-11-09"
      },
      categories: []
    }
  ]

  it("should return unique authors by last name", () => {
    const result = authorsList(mockPosts)
    expect(result).toEqual([
      { name: "Silva", value: "silva" },
      { name: "Souza", value: "souza" }
    ])
  })

  it("should normalize and lowercase accented last names", () => {
    const postsWithAccent: Post[] = [
      {
        ...mockPosts[0],
        author: {
          ...mockPosts[0].author,
          name: "José Ávila"
        }
      }
    ]
    const result = authorsList(postsWithAccent)
    expect(result[0]).toEqual({ name: "Ávila", value: "avila" })
  })

  it("should handle authors with a single name", () => {
    const singleNamePosts: Post[] = [
      {
        ...mockPosts[0],
        author: {
          ...mockPosts[0].author,
          name: "Plínio"
        }
      }
    ]
    const result = authorsList(singleNamePosts)
    expect(result).toEqual([{ name: "Plínio", value: "plinio" }])
  })

  it("should return empty array when no posts are provided", () => {
    const result = authorsList([])
    expect(result).toEqual([])
  })
})
