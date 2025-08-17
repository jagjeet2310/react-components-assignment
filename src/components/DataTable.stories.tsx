import type { Meta, StoryObj } from '@storybook/react'
import { DataTable } from './DataTable'
import React from 'react'

type User = { id: number; name: string; email: string; age: number }

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
  tags: ['autodocs']
}
export default meta

const data: User[] = [
  { id: 1, name: 'Aisha', email: 'aisha@example.com', age: 25 },
  { id: 2, name: 'Rohan', email: 'rohan@example.com', age: 30 },
  { id: 3, name: 'Meera', email: 'meera@example.com', age: 22 }
]

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as const, sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' as const },
  { key: 'age', title: 'Age', dataIndex: 'age' as const, sortable: true }
]

type Story = StoryObj<typeof DataTable<User>>

export const Basic: Story = {
  args: {
    data,
    columns
  }
}

export const SelectableAndLoading: Story = {
  args: {
    data,
    columns,
    selectable: true,
    loading: false
  }
}

export const Empty: Story = {
  args: {
    data: [],
    columns
  }
}
