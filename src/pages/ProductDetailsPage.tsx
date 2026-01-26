import React from 'react';
import ProductDetails from '../components/ProductDetails/ProductDetails';
import { useParams } from 'react-router-dom';

const ProductDetailsPage = () => {
    const { productId } = useParams()
    return (
        <div>
            {productId?<ProductDetails productId={productId}/>: 'Product id is missing'}
        </div>
    );
};

export default ProductDetailsPage;