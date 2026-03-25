import { X } from 'lucide-react'
import { useState } from 'react'
import type { Platform, AddAccountForm } from '../types'

interface AddAccountModalProps {
  isOpen: boolean
  onClose?: () => void
  onSubmit?: (form: AddAccountForm) => void
}

const platforms: { value: Platform; label: string; bgClass: string; icon: string }[] = [
  { value: 'instagram', label: 'Instagram', bgClass: 'bg-gradient-to-br from-purple-500 to-pink-500', icon: 'IG' },
  { value: 'tiktok', label: 'TikTok', bgClass: 'bg-slate-900 dark:bg-white', icon: 'TK' },
  { value: 'twitter', label: 'Twitter', bgClass: 'bg-sky-500', icon: 'X' },
]

export function AddAccountModal({ isOpen, onClose, onSubmit }: AddAccountModalProps) {
  const [username, setUsername] = useState('')
  const [platform, setPlatform] = useState<Platform>('instagram')

  if (!isOpen) return null

  const handleSubmit = () => {
    if (username.trim()) {
      onSubmit?.({ username: username.trim(), platform })
      setUsername('')
      setPlatform('instagram')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2
            className="text-lg font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Add Tracked Account
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Platform selection */}
          <div>
            <label
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Platform
            </label>
            <div className="grid grid-cols-3 gap-2">
              {platforms.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPlatform(p.value)}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                    platform === p.value
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <span className={`w-5 h-5 rounded flex items-center justify-center text-[8px] font-bold text-white ${p.bgClass}`}>
                    <span className={p.value === 'tiktok' ? 'dark:text-slate-900' : ''}>{p.icon}</span>
                  </span>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Username input */}
          <div>
            <label
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Username
            </label>
            <div className="relative">
              <span
                className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 text-sm"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                @
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!username.trim()}
            className="py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
            style={{ fontFamily: 'Inter, sans-serif', paddingLeft: 10, paddingRight: 10 }}
          >
            Add Account
          </button>
        </div>
      </div>
    </div>
  )
}
