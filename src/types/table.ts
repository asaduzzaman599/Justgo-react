export type TableHeaderType<T> = {
    label: string
    key: keyof T
    action?: (item: T) =>  React.ReactNode
}[]