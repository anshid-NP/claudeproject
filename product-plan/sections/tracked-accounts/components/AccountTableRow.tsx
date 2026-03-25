import { MoreHorizontal, Pause, Play, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { TrackedAccount } from '../types'
import { PlatformIcon } from './PlatformBadge'

interface AccountTableRowProps {
  account: TrackedAccount
  onPause?: () => void
  onResume?: () => void
  onEdit?: () => void
  onRemove?: () => void
}

export function AccountTableRow({ account, onPause, onResume, onEdit, onRemove }: AccountTableRowProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isPaused = account.status === 'paused'

  const formattedFollowers =
    account.followers >= 1_000_000
      ? `${(account.followers / 1_000_000).toFixed(1)}M`
      : account.followers >= 1_000
        ? `${(account.followers / 1_000).toFixed(1)}K`
        : String(account.followers)

  const lastActive = new Date(account.lastActivityDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <tr className={`group border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors ${isPaused ? 'opacity-60' : ''}`}>
      {/* Account */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <img
            src={account.avatar}
            alt={account.displayName}
            className={`w-9 h-9 rounded-full object-cover ${isPaused ? 'grayscale' : ''}`}
          />
          <div className="min-w-0">
            <p
              className="font-semibold text-sm text-slate-900 dark:text-white truncate"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              {account.displayName}
            </p>
            <p
              className="text-xs text-slate-500 dark:text-slate-400 truncate"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              @{account.username}
            </p>
          </div>
        </div>
      </td>

      {/* Platform */}
      <td className="py-3 px-4">
        <PlatformIcon platform={account.platform} />
      </td>

      {/* Status */}
      <td className="py-3 px-4">
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
            isPaused
              ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400'
              : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
          }`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isPaused ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          {isPaused ? 'Paused' : 'Active'}
        </span>
      </td>

      {/* Followers */}
      <td className="py-3 px-4">
        <span
          className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          {formattedFollowers}
        </span>
      </td>

      {/* Posts Tracked */}
      <td className="py-3 px-4">
        <span
          className="text-sm text-slate-600 dark:text-slate-400 tabular-nums"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {account.totalPostsTracked}
        </span>
      </td>

      {/* Last Active */}
      <td className="py-3 px-4">
        <span
          className="text-sm text-slate-500 dark:text-slate-400"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {lastActive}
        </span>
      </td>

      {/* Actions */}
      <td className="py-3 px-4">
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-8 z-20 w-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
                {isPaused ? (
                  <button
                    onClick={() => { onResume?.(); setMenuOpen(false) }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <Play className="w-3.5 h-3.5" /> Resume
                  </button>
                ) : (
                  <button
                    onClick={() => { onPause?.(); setMenuOpen(false) }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <Pause className="w-3.5 h-3.5" /> Pause
                  </button>
                )}
                <button
                  onClick={() => { onEdit?.(); setMenuOpen(false) }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <div className="border-t border-slate-100 dark:border-slate-700 my-1" />
                <button
                  onClick={() => { onRemove?.(); setMenuOpen(false) }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </>
          )}
        </div>
      </td>
    </tr>
  )
}
