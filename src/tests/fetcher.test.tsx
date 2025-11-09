import { fetchData } from "../api/fetcher"

const BASE_URL = 'https://tech-test-backend.dwsbrazil.io'

describe('fetchData', () => {
  beforeEach(() => {
    global.fetch = jest.fn()
    jest.clearAllMocks()
  })

  it('should return data when the request succeeds', async () => {
    const mockData = { id: 1, name: 'John' }

    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockData),
    })

    const result = await fetchData<{ id: number; name: string }>('/authors/')
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/authors/`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    expect(result).toEqual(mockData)
  })

  it('should throw an error when response.ok is false', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: jest.fn().mockResolvedValueOnce('Internal Server Error'),
    })

    await expect(fetchData('/error')).rejects.toThrow('Falha na requisição: 500')
  })

  it('should throw an error when fetch completely fails', async () => {
    ;(global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'))

    await expect(fetchData('/fail')).rejects.toThrow('Network error')
  })

  it('should throw a generic error when the error is not an instance of Error', async () => {
    ;(global.fetch as jest.Mock).mockRejectedValueOnce('string error')

    await expect(fetchData('/unknown')).rejects.toThrow('Erro desconhecido')
  })
})
