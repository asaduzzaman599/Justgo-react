'use client'
import ProductsFilterWrapper from './ProductsFilterWrapper'
import ProductsTable from './ProductTable'


interface Props {
  searchElemet?: ()=>React.ReactNode
}
export default function Products({searchElemet}: Props) {

  return (
    <ProductsFilterWrapper searchElemet={searchElemet}>
      {/* <ProductList /> */}
      <ProductsTable />
    </ProductsFilterWrapper>
  )
}
