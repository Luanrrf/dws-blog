import { renderHook, waitFor } from "@testing-library/react"
import { useFetch } from "../react/hooks/useFetch"

describe("useFetch", () => {
  const key = "test-key"
  const mockData = { name: "John Doe" }
  let fetcher: jest.Mock
  let errorFetcher: jest.Mock

  beforeEach(() => {
    jest.useFakeTimers()
    localStorage.clear()
    fetcher = jest.fn().mockResolvedValue(mockData)
    errorFetcher = jest.fn().mockRejectedValue(new Error("Network Error"))
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it("should fetch and store data when not cached", async () => {
    const { result } = renderHook(() => useFetch(key, fetcher))
    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.data).toEqual(mockData))
    expect(result.current.loading).toBe(false)
    const stored = JSON.parse(localStorage.getItem(key)!)
    expect(stored.value).toEqual(mockData)
  })

  it("should use cached data if not expired", async () => {
    const cached = {
      value: mockData,
      timestamp: Date.now(),
    }
    localStorage.setItem(key, JSON.stringify(cached))
    const { result } = renderHook(() => useFetch(key, fetcher))
    expect(result.current.data).toEqual(mockData)
    expect(result.current.loading).toBe(false)
    expect(fetcher).not.toHaveBeenCalled()
  })

  it("should refetch data if cache expired", async () => {
    const expired = {
      value: mockData,
      timestamp: Date.now() - 1000 * 60 * 60 * 2,
    }
    localStorage.setItem(key, JSON.stringify(expired))
    const { result } = renderHook(() => useFetch(key, fetcher))
    await waitFor(() => expect(result.current.data).toEqual(mockData))
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it("should handle fetch errors", async () => {
    const { result } = renderHook(() => useFetch(key, errorFetcher))
    await waitFor(() => expect(result.current.error).toBe("Network Error"))
    expect(result.current.data).toBeNull()
  })

  it("should remove invalid JSON from localStorage", () => {
    localStorage.setItem(key, "invalid-json")
    const { result } = renderHook(() => useFetch(key, fetcher))
    expect(localStorage.getItem(key)).toBeNull()
    expect(result.current.data).toBeNull()
  })
})
