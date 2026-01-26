import { create } from 'zustand'


export type SortType = 'price_asc' | 'price_desc'


interface FilterState {
search: string
category: string | null
sort: SortType
setSearch: (v: string) => void
setCategory: (v: string | null) => void
setSort: (v: SortType) => void
}


export const useProductFilters = create<FilterState>((set) => ({
search: '',
category: null,
sort: 'price_asc',
setSearch: (search) => set({ search }),
setCategory: (category) => set({ category }),
setSort: (sort) => set({ sort }),
}))