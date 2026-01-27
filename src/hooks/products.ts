import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { fetchCategories, fetchProduct, fetchProducts } from '../api/products'
import type { ProductType } from '../types/product'
import type { Category } from '../types/categories'
import { useProductFilters } from '../store/product'

export function useProducts() {
  const { search, category, sort } = useProductFilters()

  return useInfiniteQuery({
    //  keepPreviousData: true,
    queryKey: ['products', { search, category, sort }],
    queryFn: async ({ pageParam = 0 }) => {
      return fetchProducts({ page: pageParam as number, search, category, sort })
    },
    getNextPageParam: (lastPage, allPages) => {
      const loadedItems = allPages.reduce((acc, p) => acc + p.products?.length, 0)
      if (loadedItems < lastPage.total) {
        return allPages.length * 20 
      }
      return undefined
    },
    initialPageParam: 0, 
  })
}

export function useProduct(id: string) {
return useQuery<ProductType>({
queryKey: ['product', id],
queryFn: () => fetchProduct(id),
})
}


export function useCategories() {
return useQuery<Category[]>({
queryKey: ['categories'],
queryFn: fetchCategories,
})
}