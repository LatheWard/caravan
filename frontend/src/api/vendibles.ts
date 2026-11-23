import { api } from './client'

export type Vendible = {
  id: number
  title: string
  description: string
  price: string // DRF serializes DecimalField as a string
  category: string
  lister: any
}

export type VendibleInput = Omit<Vendible, 'id'>

// Only if you enabled DRF pagination; otherwise list() returns Vendible[]
export type Paginated<T> = {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export const vendiblesApi = {
  list: (page = 1) => api<Paginated<Vendible>>(`/vendibles/?page=${page}`),
  get: (id: string | number) => api<Vendible>(`/vendibles/${id}/`),
  create: (input: VendibleInput) =>
    api<Vendible>('/vendibles/', { method: 'POST', body: JSON.stringify(input) }),
}
