import { MoreHorizontal, FolderInput, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { ContentItem, ContentAccount } from '../../content/types'
import type { WatchlistItem, WatchlistGroup } from '../types'
import { ContentCard } from '../../content/components/ContentCard'

interface WatchlistItemCardProps {
  watchlistItem: WatchlistItem
  contentItem: ContentItem
  account: ContentAccount | undefined
  group: WatchlistGroup | undefined
  groups: WatchlistGroup[]
  onOpenDetail?: () => void
  onRemove?: () => void
  onMoveToGroup?: (groupId: string | null) => void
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

export function WatchlistItemCard({
  watchlistItem,
  contentItem,
  account,
  group,
  groups,
  onOpenDetail,
  onRemove,
  onMoveToGroup,
}: WatchlistItemCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moveSubmenuOpen, setMoveSubmenuOpen] = useState(false)

  return (
    <div className="relative group/wl">
      {/* Group color dot */}
      {group && (
        <div className="absolute top-2.5 left-2.5 z-20 pointer-events-none">
          <span className={`block w-2.5 h-2.5 rounded-full ${colorMap[group.color] || 'bg-slate-400'} ring-2 ring-white dark:ring-slate-900`} />
        </div>
      )}

      {/* Context menu trigger */}
      <div className="absolute top-2.5 right-2.5 z-20 opacity-0 group-hover/wl:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); setMoveSubmenuOpen(false) }}
          className="p-1.5 rounded-lg bg-black/40 hover:bg-black/60 text-white transition-colors"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation(); setMenuOpen(false) }} />
            <div className="absolute right-0 top-9 z-20 w-48 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setMoveSubmenuOpen(!moveSubmenuOpen) }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <FolderInput className="w-3.5 h-3.5" /> Move to Group
                </button>
                {moveSubmenuOpen && (
                  <div className="absolute left-full top-0 ml-1 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); onMoveToGroup?.(null); setMenuOpen(false) }}
                      className={`flex items-center w-full px-3 py-2 text-sm transition-colors ${
                        !watchlistItem.groupId ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Ungrouped
                    </button>
                    {groups.map((g) => (
                      <button
                        key={g.id}
                        onClick={(e) => { e.stopPropagation(); onMoveToGroup?.(g.id); setMenuOpen(false) }}
                        className={`flex items-center gap-2 w-full px-3 py-2 text-sm transition-colors ${
                          watchlistItem.groupId === g.id ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                        }`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <span className={`w-2 h-2 rounded-full ${colorMap[g.color] || 'bg-slate-400'}`} />
                        {g.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="border-t border-slate-100 dark:border-slate-700 my-1" />
              <button
                onClick={(e) => { e.stopPropagation(); onRemove?.(); setMenuOpen(false) }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
          </>
        )}
      </div>

      <ContentCard
        item={contentItem}
        account={account}
        isSelectMode={false}
        isSelected={false}
        onOpenDetail={onOpenDetail}
      />
    </div>
  )
}
