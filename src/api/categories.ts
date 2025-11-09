import { fetchData } from './fetcher'
import type { Category } from './types'

export const getCategories = () => fetchData<Category[]>('/categories/')
export const getCategoryById = (id: number) => fetchData<Category>(`/categories/${id}`)
