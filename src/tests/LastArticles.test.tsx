import React from 'react'
import { render, screen } from '@testing-library/react'
import { getLastArticles } from '../pages/EachPost/getLastArticles'
import LastArticles from '../pages/EachPost/LastArticles'
import { useFilterContext } from '../react/components/ListPosts/context'
import { usePosts } from '../react/hooks/usePosts'

jest.mock('../react/components/ListPosts/context')
jest.mock('../react/hooks/usePosts')
jest.mock('../pages/EachPost/getLastArticles')
jest.mock('../react/components/ListPosts/PostCard', () => (props: any) => (
  <div data-testid="post-card">{props.title}</div>
))

describe('LastArticles', () => {
  const mockUseFilterContext = useFilterContext as jest.Mock
  const mockUsePosts = usePosts as jest.Mock
  const mockGetLastArticles = getLastArticles as jest.Mock

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders loading state', () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: true, error: null } },
    })
    mockUsePosts.mockReturnValue([])
    mockGetLastArticles.mockReturnValue([])

    render(<LastArticles />)
    expect(screen.getByText('Carregando...')).toBeInTheDocument()
  })

  it('renders error state', () => {
    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: false, error: 'Erro de rede' } },
    })
    mockUsePosts.mockReturnValue([])
    mockGetLastArticles.mockReturnValue([])

    render(<LastArticles />)
    expect(screen.getByText('Erro: Erro de rede')).toBeInTheDocument()
  })

  it('renders recent posts when loaded successfully', () => {
    const posts = [
      { id: '1', title: 'Post 1', createdAt: '2024-10-01' },
      { id: '2', title: 'Post 2', createdAt: '2024-09-01' },
    ]

    mockUseFilterContext.mockReturnValue({
      pageContext: { request: { loading: false, error: null } },
    })
    mockUsePosts.mockReturnValue(posts)
    mockGetLastArticles.mockReturnValue(posts)

    render(<LastArticles />)

    expect(screen.getByText('Last articles')).toBeInTheDocument()
    expect(screen.getAllByTestId('post-card')).toHaveLength(2)
    expect(screen.getByText('Post 1')).toBeInTheDocument()
  })
})
