'use client'

import ProductList from './ProductList'
import ProductsFilterWrapper from './ProductsFilterWrapper'
import ProductsTable from './ProductTable'



export default function Products() {

  return (
    <ProductsFilterWrapper>
      {/* <ProductList /> */}
      <ProductsTable />
    </ProductsFilterWrapper>
  )
}
