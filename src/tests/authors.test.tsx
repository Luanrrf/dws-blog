import { getAuthorById, getAuthors } from "../api/authors"
import { fetchData } from "../api/fetcher"
import { Author } from "../api/types"

jest.mock("../api/fetcher", () => ({
  fetchData: jest.fn(),
}))

describe("getAuthors API functions", () => {
  const mockAuthors: Author[] = [
    { id: "1", name: "Alice", profilePicture: "alice.png", createdAt: "", updatedAt: "" },
    { id: "2", name: "Bob", profilePicture: "bob.png", createdAt: "", updatedAt: "" },
  ]

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should call fetchData with correct endpoint for getAuthors", async () => {
    ;(fetchData as jest.Mock).mockResolvedValue(mockAuthors)
    const result = await getAuthors()
    expect(fetchData).toHaveBeenCalledWith("/authors/")
    expect(result).toEqual(mockAuthors)
  })

  it("should call fetchData with correct endpoint for getAuthorById", async () => {
    const mockAuthor: Author = mockAuthors[0]
    ;(fetchData as jest.Mock).mockResolvedValue(mockAuthor)
    const result = await getAuthorById(1)
    expect(fetchData).toHaveBeenCalledWith("/authors/1")
    expect(result).toEqual(mockAuthor)
  })

  it("should propagate errors from fetchData", async () => {
    const error = new Error("Network Error")
    ;(fetchData as jest.Mock).mockRejectedValue(error)
    await expect(getAuthors()).rejects.toThrow("Network Error")
    await expect(getAuthorById(1)).rejects.toThrow("Network Error")
  })
})
