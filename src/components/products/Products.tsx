'use client'
import { useEffect } from 'react'
import ProductsFilterWrapper from './ProductsFilterWrapper'
import ProductsTable from './ProductTable'
import { useSearchParams } from 'react-router-dom'
import { useProductFilters } from '../../store/product'


interface Props {
  searchElemet?: ()=>React.ReactNode
}
export default function Products({searchElemet}: Props) {
  
  const [searchParams] = useSearchParams() 
  const {setCategory} = useProductFilters()
 
  useEffect(()=>{
    if(searchParams.get('category')) setCategory(searchParams.get('category'))
  },[])

  return (
    <ProductsFilterWrapper searchElemet={searchElemet}>
      {/* <ProductList /> */}
          <ProductsTable />
    </ProductsFilterWrapper>
  )
}
