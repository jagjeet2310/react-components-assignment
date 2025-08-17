import type { Meta, StoryObj } from '@storybook/react'
import { InputField } from './InputField'
import React from 'react'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs']
}
export default meta
type Story = StoryObj<typeof InputField>

export const Basic: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter email',
    helperText: 'We will never share your email',
    variant: 'outlined',
    size: 'md'
  }
}

export const Variants: Story = {
  render: (args) => (
    <div className="space-y-4">
      <InputField {...args} label="Outlined" variant="outlined" />
      <InputField {...args} label="Filled" variant="filled" />
      <InputField {...args} label="Ghost" variant="ghost" />
    </div>
  )
}

export const States: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField label="Disabled" disabled />
      <InputField label="Invalid" invalid errorMessage="Required" />
      <InputField label="Loading" loading />
    </div>
  )
}

export const PasswordAndClear: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField label="Password" password placeholder="••••••••" />
      <InputField label="Clearable" clearable placeholder="Type something" />
    </div>
  )
}
