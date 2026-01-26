import { create } from 'zustand'


export type SortType = 'price_asc' | 'price_desc'


interface FilterState {
search: string | null
category: string | null
sort: SortType | null
setSearch: (v: string) => void
setCategory: (v: string | null) => void
setSort: (v: SortType) => void
setAll: (v: Pick<FilterState, 'category' | 'search' | 'sort'>) => void
clearAll: () => void
}


export const useProductFilters = create<FilterState>((set) => ({
search: '',
category: null,
sort: 'price_asc',
setSearch: (search) => set({ search, category: undefined }),
setCategory: (category) => set({ category, search: '' }),
setSort: (sort) => set({ sort }),
setAll: (data) => set({...data}),
clearAll: () => set({search: null, sort: null, category: null})
}))