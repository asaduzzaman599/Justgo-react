import React, { useEffect } from 'react';
import Products from '../components/products/Products';
// import ProductSearch from '../components/products/ProductSearch';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useProductFilters } from '../store/product';

const ProductsSearchPage = () => {
       const {search, setSearch, clearAll} = useProductFilters()
        useEffect(()=>{
            clearAll()
            return ()=>clearAll()
        },[])
    const ProductSearch = () => ( <form action="#" method="GET" className="grid flex-1 grid-cols-1 border border-gray-200 rounded py-2 px-4">
                      <input
                      onChange={(e) => setSearch(e.target.value)}
                      value={search as string}
                        name="search"
                        placeholder="Search"
                        aria-label="Search"
                        className="col-start-1 row-start-1 block size-full bg-white pl-8 text-base text-gray-900 outline-none placeholder:text-gray-400 sm:text-sm/6 "
                      />
                      <MagnifyingGlassIcon
                        aria-hidden="true"
                        className="pointer-events-none col-start-1 row-start-1 size-5 self-center text-gray-400"
                      />
                    </form>)

    return (
        <>
            <Products searchElemet={ProductSearch} />
        </>
            
    );
};

export default ProductsSearchPage;