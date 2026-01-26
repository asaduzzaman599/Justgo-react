import axios from "axios"

const BASE = import.meta.env.VITE_API_BASE_URL


export async function fetchProducts() {
    

const url = `${BASE}/products?limit=20&skip=0`



const res = await axios.get(url)
return res.data
}


export async function fetchProduct(id: string) {
const res = await axios.get(`${BASE}/products/${id}`)
return res.data
}



export async function fetchCategories() {
const res = await axios.get(`${BASE}/products/categories`)
return res.data
}