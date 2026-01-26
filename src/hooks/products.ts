import { useQuery } from '@tanstack/react-query'
import { fetchCategories, fetchProduct, fetchProducts } from '../api/products'


export function useProducts() {
return useQuery({
queryKey: ['products'],
queryFn: () => fetchProducts(),
})
}


export function useProduct(id: string) {
return useQuery({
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