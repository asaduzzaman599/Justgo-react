import { useNavigate } from "react-router-dom"
import { useCategories } from "../../hooks/products"
import { useProductFilters } from "../../store/product"


export default function Categories() {
  const { data, isLoading } = useCategories()
  const { setCategory } = useProductFilters()
  const navigate = useNavigate()

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-lg font-medium">
        Loading...
      </div>
    )

    const onToggle = (category: string)=>{
      setCategory(category)
      navigate('/products')
    }
  return (
    <div className="p-6 container mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Categories</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.map((category) => (
          <div
            key={category.slug}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer flex items-center justify-center text-gray-700 font-semibold text-lg uppercase tracking-wide"
            onClick={()=>onToggle(category.slug)}
          >
            {category.name}
          </div>
        ))}
      </div>
    </div>
  )
}
