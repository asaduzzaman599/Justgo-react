import type { TableHeaderType } from "../types/table"

interface Props<T> {
    headers: TableHeaderType<T>
    items: T[]
    onSelectItem?: (item: T) => void
}

export default function Table<T extends { id: number }>({
  headers,
  items,
  onSelectItem
}: Props<T>) {
  if(!items?.length) return <div className="w-100 flex justify-center">No data!</div>
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
      <table className="relative min-w-full divide-y divide-gray-300">
        <thead className="bg-gray-100">
          <tr>
            {headers.map((h) => (
              <th
                key={h.key.toString()}
                className="py-3.5 pl-4 pr-3 text-sm font-semibold text-gray-900 sm:pl-0"
              >
                {h.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {items.map((item) => (
            <tr
              key={item.id}
              className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0 cursor-pointer hover:shadow-sm hover:bg-gray-50 "
                onClick={()=>onSelectItem && onSelectItem(item)}
            >
              {headers.map(({ key,action }) => (
                <td
                  key={key.toString() + item.id}
                  className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap"
                >
                  {action? action(item) : String(item[key] ?? '--')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
