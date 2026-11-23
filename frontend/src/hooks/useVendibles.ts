// src/hooks/useVendibles.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query'
import { vendiblesApi } from '../api/vendibles'

export const vendibleKeys = {
  all: ['vendibles'] as const,
  list: (page: number) => ['vendibles', 'list', page] as const,
  detail: (id: string) => ['vendibles', 'detail', id] as const,
}

export function useVendibles(page = 1) {
  return useQuery({
    queryKey: vendibleKeys.list(page),
    queryFn: () => vendiblesApi.list(page),
    placeholderData: keepPreviousData, // no flicker when changing pages
  })
}

export function useVendibleDetail(id: string | undefined) {
  return useQuery({
    queryKey: vendibleKeys.detail(id ?? ''),
    queryFn: () => vendiblesApi.get(id!),
    enabled: !!id, // don't fetch until the route param exists
  })
}

export function useCreateVendible() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: vendiblesApi.create,
    // refresh every cached list after a successful create
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vendibleKeys.all }),
  })
}
