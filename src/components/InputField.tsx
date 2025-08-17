import React from 'react'
import { clsx } from 'clsx'

export interface InputFieldProps {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: 'filled' | 'outlined' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  clearable?: boolean
  password?: boolean
  dark?: boolean
  id?: string
}

const sizeStyles = {
  sm: 'h-9 text-sm px-3',
  md: 'h-10 text-base px-3.5',
  lg: 'h-12 text-base px-4'
} as const

const variantStyles = {
  outlined: 'border border-gray-300 dark:border-gray-700 bg-transparent',
  filled: 'bg-gray-100 dark:bg-gray-800 border border-transparent',
  ghost: 'bg-transparent border border-transparent'
} as const

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = 'outlined',
  size = 'md',
  loading,
  clearable,
  password,
  dark,
  id
}) => {
  const [internal, setInternal] = React.useState('')
  const [show, setShow] = React.useState(false)
  const controlled = value !== undefined
  const v = controlled ? value : internal

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!controlled) setInternal(e.target.value)
    onChange?.(e)
  }

  const type = password && !show ? 'password' : 'text'
  const inputId = id || React.useId()
  const isDisabled = disabled || loading

  return (
    <div className={clsx('w-full', dark && 'dark')}>
      {label && (
        <label htmlFor={inputId} className="label block mb-1">
          {label}
        </label>
      )}
      <div
        className={clsx(
          'relative flex items-center rounded-xl transition focus-within:ring-2 focus-within:ring-primary-500',
          sizeStyles[size],
          variantStyles[variant],
          isDisabled && 'opacity-60 cursor-not-allowed',
          invalid && 'ring-2 ring-red-500'
        )}
      >
        <input
          id={inputId}
          value={v}
          onChange={handleChange}
          placeholder={placeholder}
          type={type}
          disabled={isDisabled}
          aria-invalid={invalid || undefined}
          aria-describedby={helperText ? inputId + '-help' : undefined}
          className={clsx(
            'bg-transparent outline-none w-full',
            password && 'pr-20',
            clearable && 'pr-10'
          )}
        />
        {loading && (
          <span
            role="status"
            aria-label="loading"
            className="absolute right-2 inset-y-0 my-auto animate-spin w-5 h-5 border-2 border-gray-300 border-t-transparent rounded-full"
          />
        )}
        {password && !loading && (
          <button
            type="button"
            aria-label={show ? 'Hide password' : 'Show password'}
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 mr-8 text-sm underline"
            disabled={isDisabled}
          >
            {show ? 'Hide' : 'Show'}
          </button>
        )}
        {clearable && !loading && v && (
          <button
            type="button"
            aria-label="Clear input"
            onClick={() => {
              if (!controlled) setInternal('')
              onChange?.({ target: { value: '' } } as any)
            }}
            className="absolute right-2 text-sm underline"
            disabled={isDisabled}
          >
            Clear
          </button>
        )}
      </div>
      {helperText && !invalid && (
        <p id={inputId + '-help'} className="helper mt-1">
          {helperText}
        </p>
      )}
      {invalid && errorMessage && <p className="error mt-1">{errorMessage}</p>}
    </div>
  )
}
