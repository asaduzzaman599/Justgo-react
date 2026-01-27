import { useNavigate } from "react-router-dom"


export default function HomePage() {
    const navigate = useNavigate()
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to Our Store!
      </h1>
      <p className="text-lg text-gray-600 text-center max-w-xl">
        Explore a wide range of beauty products, discover the latest trends, 
        and find exactly what you need to look and feel your best. 
        Click on any product to learn more or start browsing our categories.
      </p>
      <button
        className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition"
        onClick={() => navigate('/products')}
      >
        Start Shopping
      </button>
    </div>
  )
}