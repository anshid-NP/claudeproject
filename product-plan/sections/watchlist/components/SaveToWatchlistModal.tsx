import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import type { WatchlistGroup } from '../types'

interface SaveToWatchlistModalProps {
  isOpen: boolean
  groups: WatchlistGroup[]
  onClose?: () => void
  onSave?: (groupId: string | null, note: string) => void
  onCreateGroup?: (name: string, color: string) => void
}

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-500',
  rose: 'bg-rose-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  sky: 'bg-sky-500',
  violet: 'bg-violet-500',
  pink: 'bg-pink-500',
  teal: 'bg-teal-500',
}

export function SaveToWatchlistModal({ isOpen, groups, onClose, onSave, onCreateGroup }: SaveToWatchlistModalProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [showNewGroup, setShowNewGroup] = useState(false)
  const [newGroupName, setNewGroupName] = useState('')
  const [newGroupColor, setNewGroupColor] = useState('indigo')

  if (!isOpen) return null

  const handleSave = () => {
    onSave?.(selectedGroupId, note.trim())
    setSelectedGroupId(null)
    setNote('')
  }

  const handleCreateGroup = () => {
    if (newGroupName.trim()) {
      onCreateGroup?.(newGroupName.trim(), newGroupColor)
      setNewGroupName('')
      setShowNewGroup(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Save to Watchlist
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Group selection */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            Group (optional)
          </label>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedGroupId(null)}
              className={`flex items-center w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedGroupId === null
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              No group
            </button>
            {groups.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGroupId(g.id)}
                className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedGroupId === g.id
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${colorMap[g.color] || 'bg-slate-400'}`} />
                {g.name}
              </button>
            ))}
          </div>

          {/* Inline new group */}
          {!showNewGroup ? (
            <button
              onClick={() => setShowNewGroup(true)}
              className="flex items-center gap-1.5 mt-2 px-3 py-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <Plus className="w-3.5 h-3.5" /> New Group
            </button>
          ) : (
            <div className="mt-2 flex items-center gap-2">
              <input
                type="text"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="Group name"
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <button
                onClick={handleCreateGroup}
                disabled={!newGroupName.trim()}
                className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Add
              </button>
            </div>
          )}
        </div>

        {/* Note */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
            Note (optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note..."
            rows={2}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif', resize: 'none' }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
