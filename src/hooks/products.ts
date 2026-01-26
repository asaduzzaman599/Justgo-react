import { useQuery } from '@tanstack/react-query'
import { fetchCategories, fetchProduct, fetchProducts } from '../api/products'
import type { ProductType } from '../types/product'


export function useProducts() {
return useQuery({
queryKey: ['products'],
queryFn: () => fetchProducts(),
})
}


export function useProduct(id: string) {
return useQuery<ProductType>({
queryKey: ['product', id],
queryFn: () => fetchProduct(id),
})
}


export function useCategories() {
return useQuery({
queryKey: ['categories'],
queryFn: fetchCategories,
})
}