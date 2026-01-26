import type { ProductType } from '../../types/product';
import { Link } from 'react-router-dom';

interface Props {
    product: ProductType
}

const ProductCard = ({product}: Props ) => {
    const customDescription = (text: string) =>{
        if(!text) return ''

        if(text.length <= 30) return text
        return text.slice(0,30) + '...'
    }
    return (
                   
         <Link key={product.id} to={`/products/${product.id}`} className="group shadow p-5 rounded">
              <img
                alt={product.thumbnail}
                src={product.thumbnail}
                className="aspect-square w-full overflow-hidden rounded-lg object-cover group-hover:opacity-75 sm:aspect-[2/3]"
              />
              <div className="mt-4 flex items-center justify-between text-base font-medium text-gray-900">
                <h3>{product.title}</h3>
                <p>{product.price}</p>
              </div>
              <p className="mt-1 text-sm italic text-gray-500">{customDescription(product.description)}</p>
            </Link>
    );
};

export default ProductCard;