import axios from "axios"

const BASE = import.meta.env.VITE_API_BASE_URL ??  'https://dummyjson.com'
export type SortType = 'price_asc' | 'price_desc'

export interface FetchProductsParams {
  page: number  | null
  search: string | null      
  category: string | null  
  sort: SortType | null  
}

export async function fetchProducts({
  page,
  search,
  category,
  sort,
}: FetchProductsParams) {
    

 const limit = 20
  let url = `${BASE}/products`
  const queies = []

  if (category) url += `/category/${encodeURIComponent(category)}`
  if (search){
     url += `/search`
      queies.push(`q=${encodeURIComponent(search)}`)
    }
  if (sort === 'price_asc' || !sort) queies.push('sortBy=price')
  if (sort === 'price_desc') queies.push('sortBy=price&order=desc')

  queies.push(`limit=${limit}&skip=${page}`)
  if(queies.length)url = url+ '?' + queies.join('&')
  const res = await fetch(url)
  const data = await res.json()
  return data

}


export async function fetchProduct(id: string) {
const res = await axios.get(`${BASE}/products/${id}`)
return res.data
}



export async function fetchCategories() {
const res = await axios.get(`${BASE}/products/categories`)
return res.data
}