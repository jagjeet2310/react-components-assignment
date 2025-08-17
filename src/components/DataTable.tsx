import React from 'react'
import { clsx } from 'clsx'

export interface Column<T> {
  key: string
  title: string
  dataIndex: keyof T
  sortable?: boolean
  render?: (value: any, row: T) => React.ReactNode
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
  emptyText?: string
}

type Order = 'asc' | 'desc' | null

export function DataTable<T extends { [k: string]: any; id?: string | number }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
  emptyText = 'No data'
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [order, setOrder] = React.useState<Order>(null)
  const [selected, setSelected] = React.useState<Set<number>>(new Set())

  const headerClick = (col: Column<T>) => {
    if (!col.sortable) return
    if (sortKey !== col.key) {
      setSortKey(col.key)
      setOrder('asc')
    } else {
      setOrder(order === 'asc' ? 'desc' : order === 'desc' ? null : 'asc')
      if (order === 'desc') setSortKey(null)
    }
  }

  const sorted = React.useMemo(() => {
    if (!sortKey || !order) return data
    const col = columns.find((c) => c.key === sortKey)!
    const arr = [...data]
    arr.sort((a, b) => {
      const va = a[col.dataIndex]
      const vb = b[col.dataIndex]
      if (va < vb) return order === 'asc' ? -1 : 1
      if (va > vb) return order === 'asc' ? 1 : -1
      return 0
    })
    return arr
  }, [data, columns, sortKey, order])

  const toggleRow = (idx: number) => {
    if (!selectable) return
    const next = new Set(selected)
    if (next.has(idx)) next.delete(idx)
    else next.add(idx)
    setSelected(next)
    onRowSelect?.(Array.from(next).map((i) => sorted[i]))
  }

  const allChecked = selectable && sorted.length > 0 && selected.size === sorted.length
  const toggleAll = () => {
    if (!selectable) return
    if (allChecked) {
      setSelected(new Set())
      onRowSelect?.([])
    } else {
      const s = new Set<number>(sorted.map((_, i) => i))
      setSelected(s)
      onRowSelect?.(sorted)
    }
  }

  return (
    <div className="overflow-x-auto border rounded-2xl">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            {selectable && (
              <th className="px-4 py-3">
                <input
                  aria-label="Select all"
                  type="checkbox"
                  checked={!!allChecked}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => headerClick(col)}
                className={clsx(
                  'px-4 py-3 text-left text-sm font-semibold cursor-default select-none',
                  col.sortable && 'cursor-pointer hover:underline'
                )}
                scope="col"
                aria-sort={
                  sortKey === col.key ? (order === 'asc' ? 'ascending' : order === 'desc' ? 'descending' : 'none') : 'none'
                }
              >
                <div className="flex items-center gap-1">
                  {col.title}
                  {sortKey === col.key && order && (
                    <span aria-hidden>{order === 'asc' ? '▲' : '▼'}</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-8 text-center">
                <div className="inline-flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
                  <span>Loading...</span>
                </div>
              </td>
            </tr>
          ) : sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-8 text-center text-gray-500">
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row, i) => (
              <tr key={(row as any).id ?? i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      aria-label={`Select row ${i + 1}`}
                      type="checkbox"
                      checked={selected.has(i)}
                      onChange={() => toggleRow(i)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-2 text-sm">
                    {col.render ? col.render(row[col.dataIndex], row) : String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
