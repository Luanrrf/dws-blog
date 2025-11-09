import { fetchData } from './fetcher'
import type { Author } from './types'

export const getAuthors = () => fetchData<Author[]>('/authors/')
export const getAuthorById = (id: number) => fetchData<Author>(`/authors/${id}`)
