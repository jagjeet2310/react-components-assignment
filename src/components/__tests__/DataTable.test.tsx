import { render, screen, fireEvent } from '@testing-library/react'
import { DataTable } from '../../components/DataTable'
import React from 'react'

type Row = { id: number; name: string; age: number }

const data: Row[] = [
  { id: 1, name: 'B', age: 30 },
  { id: 2, name: 'A', age: 20 }
]

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as const, sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age' as const, sortable: true }
]

test('sorts by clicking header', () => {
  render(<DataTable<Row> data={data} columns={columns} />)
  const header = screen.getByText('Name')
  fireEvent.click(header) // asc
  const rows = screen.getAllByRole('row')
  expect(rows[1]).toHaveTextContent('A')
  fireEvent.click(header) // desc
  const rows2 = screen.getAllByRole('row')
  expect(rows2[1]).toHaveTextContent('B')
})

test('selects rows', () => {
  const onRowSelect = vi.fn()
  render(<DataTable<Row> data={data} columns={columns} selectable onRowSelect={onRowSelect} />)
  const checkbox = screen.getByLabelText('Select row 1') as HTMLInputElement
  fireEvent.click(checkbox)
  expect(onRowSelect).toHaveBeenCalled()
})
