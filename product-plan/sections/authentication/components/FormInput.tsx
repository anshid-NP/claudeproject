import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

interface FormInputProps {
  label: string
  type: 'text' | 'email' | 'password'
  value: string
  placeholder?: string
  error?: string
  onChange?: (value: string) => void
}

export function FormInput({
  label,
  type,
  value,
  placeholder,
  error,
  onChange,
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className="space-y-1.5">
      <label
        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={inputType}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          className={`
            w-full px-4 py-2.5 rounded-xl border text-sm transition-colors
            bg-white dark:bg-slate-800/50
            text-slate-900 dark:text-white
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
            ${
              error
                ? 'border-red-400 dark:border-red-500'
                : 'border-slate-200 dark:border-slate-700'
            }
            ${isPassword ? 'pr-10' : ''}
          `}
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p
          className="text-xs text-red-500 dark:text-red-400"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {error}
        </p>
      )}
    </div>
  )
}
