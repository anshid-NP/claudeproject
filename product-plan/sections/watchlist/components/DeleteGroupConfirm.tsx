import { AlertTriangle } from 'lucide-react'
import type { WatchlistGroup } from '../types'

interface DeleteGroupConfirmProps {
  isOpen: boolean
  group: WatchlistGroup | null
  onConfirm?: () => void
  onCancel?: () => void
}

export function DeleteGroupConfirm({ isOpen, group, onConfirm, onCancel }: DeleteGroupConfirmProps) {
  if (!isOpen || !group) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
          Delete "{group.name}"?
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
          Items in this group will become ungrouped. They won't be removed from your watchlist.
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
