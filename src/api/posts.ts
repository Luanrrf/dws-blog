import { fetchData } from './fetcher'
import type { Post } from './types'

export const getPosts = () => fetchData<Post[]>('/posts/')
export const getPostById = (id: string) => fetchData<Post>(`/posts/${id}`)
