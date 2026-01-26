
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProductFilters, type SortType } from '../../store/product';
interface Props {
    children: React.ReactNode
}
const GlobalFilterProvider = ({children}: Props) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const {search, sort, category, setAll} = useProductFilters()
    useEffect(()=>{
        const sort = searchParams.get('sort') as SortType ?? null
        const category = searchParams.get('category')
        const search = searchParams.get('q')
        setAll({sort, category, search})
    }, [])

    useEffect(()=>{
        if(search) setSearchParams({
            ...(search? {q: search} : null),
        })
         else if(category){
           setSearchParams({ 
            ...(category ? {category}:  null),
            }) 
         }
         else setSearchParams({ 
            ...(sort?{sort}: null),
        }) 
}, [search, sort, category])


    return (
        <>
            {children}
        </>
    );
};

export default GlobalFilterProvider;