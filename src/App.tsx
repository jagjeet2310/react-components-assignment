import React, { useState } from 'react'
import { InputField } from './components/InputField'
import { DataTable } from './components/DataTable'

type User = { id: number; name: string; email: string; age: number }

const demoData: User[] = [
  { id: 1, name: 'Aisha', email: 'aisha@example.com', age: 25 },
  { id: 2, name: 'Rohan', email: 'rohan@example.com', age: 30 },
  { id: 3, name: 'Meera', email: 'meera@example.com', age: 22 }
]

export default function App() {
  const [value, setValue] = useState('')
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Assignment Demo</h1>
      <div className="card space-y-4">
        <h2 className="text-xl font-semibold">InputField</h2>
        <InputField
          label="Your Name"
          placeholder="Enter name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="This is a helper text"
          variant="outlined"
          size="md"
        />
        <InputField
          label="Password"
          placeholder="Enter password"
          variant="filled"
          size="lg"
          helperText="You can toggle visibility"
          password
        />
        <InputField
          label="Loading example"
          placeholder="..."
          loading
          helperText="Loading state disables input"
        />
        <InputField
          label="Invalid example"
          placeholder="..."
          invalid
          errorMessage="Something went wrong"
        />
      </div>

      <div className="card space-y-4">
        <h2 className="text-xl font-semibold">DataTable</h2>
        <DataTable<User>
          data={demoData}
          columns={[
            { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
            { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
            { key: 'age', title: 'Age', dataIndex: 'age', sortable: true }
          ]}
          selectable
          onRowSelect={(rows) => console.log('Selected rows', rows)}
        />
      </div>
    </div>
  )
}
