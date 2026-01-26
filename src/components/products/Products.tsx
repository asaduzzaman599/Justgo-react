'use client'

import ProductList from './ProductList'
import ProductsFilterWrapper from './ProductsFilterWrapper'



export default function Products() {

  return (
    <ProductsFilterWrapper>
      <ProductList />
    </ProductsFilterWrapper>
  )
}
