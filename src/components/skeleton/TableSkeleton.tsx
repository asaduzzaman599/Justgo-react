import Skeleton from './Skeleton'

export default function TableSkeleton({ rows = 20, cols = 6 }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          {Array.from({ length: cols }).map((_, idx) => (
            <th key={idx} className="text-left p-2">
              <Skeleton className="h-4 w-24" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <tr key={rowIdx} className="border-t border-gray-300">
            {Array.from({ length: cols }).map((_, colIdx) => (
              <td key={colIdx} className="p-2">
                <Skeleton className="h-4 w-full" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}