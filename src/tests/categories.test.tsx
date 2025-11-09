import { getCategories, getCategoryById } from "../api/categories"
import { fetchData } from "../api/fetcher"
import type { Category } from "../api/types"

jest.mock("../api/fetcher", () => ({
  fetchData: jest.fn(),
}))

describe("getCategories API functions", () => {
  const mockCategories: Category[] = [
    { id: "1", name: "Tech", createdAt: "", updatedAt: "", postId: "10" },
    { id: "2", name: "Science", createdAt: "", updatedAt: "", postId: "20" },
  ]

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should call fetchData with correct endpoint for getCategories", async () => {
    ;(fetchData as jest.Mock).mockResolvedValue(mockCategories)
    const result = await getCategories()
    expect(fetchData).toHaveBeenCalledWith("/categories/")
    expect(result).toEqual(mockCategories)
  })

  it("should call fetchData with correct endpoint for getCategoryById", async () => {
    const mockCategory: Category = mockCategories[0]
    ;(fetchData as jest.Mock).mockResolvedValue(mockCategory)
    const result = await getCategoryById(1)
    expect(fetchData).toHaveBeenCalledWith("/categories/1")
    expect(result).toEqual(mockCategory)
  })

  it("should propagate errors from fetchData", async () => {
    const error = new Error("Network Error")
    ;(fetchData as jest.Mock).mockRejectedValue(error)
    await expect(getCategories()).rejects.toThrow("Network Error")
    await expect(getCategoryById(1)).rejects.toThrow("Network Error")
  })
})
