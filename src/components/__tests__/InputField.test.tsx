import { render, screen, fireEvent } from '@testing-library/react'
import { InputField } from '../../components/InputField'
import React from 'react'

test('renders label and updates value', () => {
  const Wrapper = () => {
    const [v, setV] = React.useState('')
    return <InputField label="Name" value={v} onChange={(e) => setV(e.target.value)} placeholder="Type..." />
  }
  render(<Wrapper />)
  expect(screen.getByLabelText('Name')).toBeInTheDocument()
  const input = screen.getByPlaceholderText('Type...') as HTMLInputElement
  fireEvent.change(input, { target: { value: 'Hi' } })
  expect(input.value).toBe('Hi')
})

test('shows error when invalid', () => {
  render(<InputField label="Email" invalid errorMessage="Invalid" />)
  expect(screen.getByText('Invalid')).toBeInTheDocument()
})
