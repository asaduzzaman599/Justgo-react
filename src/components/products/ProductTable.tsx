
import { useNavigate } from 'react-router-dom'
import Table from '../Table'
import type { ProductType } from '../../types/product'
import type { TableHeaderType } from '../../types/table'
import { useProducts } from '../../hooks/products'


export default function ProductsTable() {
    
      const {data, isLoading} = useProducts()
    const navigate = useNavigate()

if (isLoading) return <div className="p-6">Loading...</div>

const productHeaders: TableHeaderType<ProductType> = [
  { label: "Title", key: "title" },
  { label: "Category", key: "category" },
  { label: "Brand", key: "brand" },
  { label: "Price", key: "price" },
  { label: "Stock", key: "stock" },
  { label: "Rating", key: "rating" },
]
return (
<div className="p-6">

<Table<ProductType> headers={productHeaders} items={data?.products} onSelectItem={(item: ProductType)=>navigate(`/products/${item.id}`)}  />

</div>
)
}