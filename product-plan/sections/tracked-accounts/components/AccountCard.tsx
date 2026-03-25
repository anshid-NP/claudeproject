import { MoreHorizontal, Pause, Play, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { TrackedAccount } from '../types'
import { PlatformIcon } from './PlatformBadge'

interface AccountCardProps {
  account: TrackedAccount
  onPause?: () => void
  onResume?: () => void
  onEdit?: () => void
  onRemove?: () => void
}

export function AccountCard({ account, onPause, onResume, onEdit, onRemove }: AccountCardProps) {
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
    year: 'numeric',
  })

  return (
    <div
      className={`
        group relative rounded-2xl border transition-all duration-200
        bg-white dark:bg-slate-900
        ${isPaused
          ? 'border-slate-200/70 dark:border-slate-800/70 opacity-75'
          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900 hover:shadow-lg hover:shadow-indigo-500/5'
        }
      `}
    >
      <div className="p-5">
        {/* Platform icon + Status + Context menu — top right */}
        <div className="flex items-center justify-end gap-1.5 mb-4">
          <PlatformIcon platform={account.platform} />
          <span
            className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${
              isPaused
                ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-500'
                : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500'
            }`}
            title={isPaused ? 'Paused' : 'Active'}
          >
            {isPaused ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </span>

          {/* Context menu */}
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
        </div>

        {/* Avatar + Name */}
        <div className="flex items-center gap-3 mb-4">
          <img
            src={account.avatar}
            alt={account.displayName}
            className={`w-11 h-11 rounded-full object-cover ring-2 ${
              isPaused
                ? 'ring-slate-200 dark:ring-slate-700 grayscale'
                : 'ring-slate-100 dark:ring-slate-800'
            }`}
          />
          <div className="min-w-0">
            <h3
              className="font-semibold text-slate-900 dark:text-white truncate text-sm"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              {account.displayName}
            </h3>
            <p
              className="text-xs text-slate-500 dark:text-slate-400 truncate"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              @{account.username}
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div>
            <p
              className="text-lg font-bold text-slate-900 dark:text-white tabular-nums"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              {formattedFollowers}
            </p>
            <p
              className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Followers
            </p>
          </div>
          <div>
            <p
              className="text-lg font-bold text-slate-900 dark:text-white tabular-nums"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              {account.totalPostsTracked}
            </p>
            <p
              className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Posts
            </p>
          </div>
          <div>
            <p
              className="text-sm font-semibold text-slate-900 dark:text-white"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              {lastActive}
            </p>
            <p
              className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Last Active
            </p>
          </div>
        </div>

        {/* Tags */}
        {account.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {account.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
