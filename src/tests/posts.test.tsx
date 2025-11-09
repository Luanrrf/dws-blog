import { getPostById, getPosts } from "../api/posts"
import { fetchData } from "../api/fetcher"

jest.mock('../api/fetcher', () => ({
  fetchData: jest.fn(),
}))

describe('getPosts', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should call fetchData with the correct endpoint for getPosts', async () => {
    const mockPosts = [{ id: '1', title: 'Post 1' }]
    ;(fetchData as jest.Mock).mockResolvedValueOnce(mockPosts)

    const result = await getPosts()

    expect(fetchData).toHaveBeenCalledWith('/posts/')
    expect(result).toEqual(mockPosts)
  })

  it('should call fetchData with the correct endpoint for getPostById', async () => {
    const mockPost = { id: '1', title: 'Post 1' }
    ;(fetchData as jest.Mock).mockResolvedValueOnce(mockPost)

    const result = await getPostById('1')

    expect(fetchData).toHaveBeenCalledWith('/posts/1')
    expect(result).toEqual(mockPost)
  })
})
