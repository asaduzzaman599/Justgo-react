
import { Navigate, Route, Routes } from 'react-router-dom'
import ProductDetailsPage from './../pages/ProductDetailsPage'
import ProductsPage from './../pages/ProductsPage'
import CategoriesPage from './../pages/CategoriesPage'
import SettingsPage from './../pages/SettingsPage'
import ProductsSearchPage from '../pages/ProductsSearchPage'
import HomePage from '../pages/HomePage'

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:productId" element={<ProductDetailsPage />} />
            <Route path="/products/categories" element={<CategoriesPage />} />
            <Route path="/products/search" element={<ProductsSearchPage />} />
            <Route path="/settings" element={<SettingsPage />} />

            
      {/* Optional: catch all unknown routes */}
      <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
    );
};

export default AppRouter;