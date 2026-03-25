import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import type { WatchlistGroup } from '../types'

interface GroupModalProps {
  isOpen: boolean
  group?: WatchlistGroup | null
  onClose?: () => void
  onSubmit?: (name: string, color: string) => void
}

const colorOptions = [
  { value: 'indigo', bg: 'bg-indigo-500' },
  { value: 'rose', bg: 'bg-rose-500' },
  { value: 'emerald', bg: 'bg-emerald-500' },
  { value: 'amber', bg: 'bg-amber-500' },
  { value: 'sky', bg: 'bg-sky-500' },
  { value: 'violet', bg: 'bg-violet-500' },
  { value: 'pink', bg: 'bg-pink-500' },
  { value: 'teal', bg: 'bg-teal-500' },
]

export function GroupModal({ isOpen, group, onClose, onSubmit }: GroupModalProps) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('indigo')

  useEffect(() => {
    if (isOpen) {
      setName(group?.name || '')
      setColor(group?.color || 'indigo')
    }
  }, [isOpen, group])

  if (!isOpen) return null

  const isEdit = !!group

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
            {isEdit ? 'Edit Group' : 'New Group'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
              Group name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Competitor Analysis"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Color
            </label>
            <div className="flex gap-2">
              {colorOptions.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  className={`w-7 h-7 rounded-full ${c.bg} transition-all ${
                    color === c.value ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white dark:ring-offset-slate-900 scale-110' : 'opacity-60 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Cancel
          </button>
          <button
            onClick={() => { if (name.trim()) onSubmit?.(name.trim(), color) }}
            disabled={!name.trim()}
            className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {isEdit ? 'Save' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  )
}
