import { useNavigate } from 'react-router-dom'
import Table from '../Table'
import type { ProductType } from '../../types/product'
import type { TableHeaderType } from '../../types/table'
import { useProducts } from '../../hooks/products'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'
import TableSkeleton from '../skeleton/TableSkeleton'
import { formatCurrency } from '../../hooks/settings'
import Rating from '../Rating'


export default function ProductsTable() {
  const navigate = useNavigate()
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useProducts()

  const { ref, inView } = useInView({
    threshold: 0,
  })

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView])

  if (isLoading) return <TableSkeleton />

  const productHeaders: TableHeaderType<ProductType> = [
    {label: '', key: 'thumbnail', action(item){
      return  <div className='size-10'>
        <img
        alt=""
        src={item.thumbnail}
        className="inline-block size-8 rounded-full outline outline-1 -outline-offset-1 outline-black/5"
      />
      </div>
    }},
    { label: 'Title', key: 'title' },
    { label: 'Category', key: 'category' },
    { label: 'Brand', key: 'brand' },
    { label: 'Price', key: 'price', action(item) {
      return <span>{formatCurrency(item.price)}</span>
    }, },
    { label: 'Stock', key: 'stock' },
    { label: 'Rating', key: 'rating', action(item) {
      return <Rating rating={item.rating} />
    },},
  ]

  const products = data?.pages.flatMap((page) => page.products) ?? []

  return (
    <div className="p-6">
      <Table<ProductType>
        headers={productHeaders}
        items={products}
        onSelectItem={(item: ProductType) => navigate(`/products/${item.id}`)}
      />

      <div ref={ref} className="h-6" />

      {isFetchingNextPage && <div className="mt-2 text-center text-gray-500">Loading more...</div>}
    </div>
  )
}