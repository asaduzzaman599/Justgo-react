export type TableHeaderType<T> = {
    label: string
    key: keyof T
}[]