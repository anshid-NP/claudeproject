import { useState } from 'react'
import { Search, Plus, Bookmark, Pencil, Trash2 } from 'lucide-react'
import type { WatchlistProps, WatchlistGroup, WatchlistGroupFilter } from '../types'
import type { ContentItem, ContentAccount } from '../../content/types'
import { ContentDetailPage } from '../../content/components/ContentDetailPage'
import { WatchlistItemCard } from './WatchlistItemCard'
import { GroupModal } from './GroupModal'
import { DeleteGroupConfirm } from './DeleteGroupConfirm'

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

export function WatchlistScreen({
  watchlistItems,
  groups,
  contentItems,
  accounts,
  activeGroupFilter,
  searchQuery,
  activeItemId,
  isCreateGroupModalOpen,
  isEditGroupModalOpen,
  editingGroup,
  isDeleteGroupConfirmOpen,
  deletingGroup,
  onFilterGroup,
  onSearch,
  onRemoveFromWatchlist,
  onMoveToGroup,
  onOpenCreateGroup,
  onCloseCreateGroup,
  onCreateGroup,
  onOpenEditGroup,
  onCloseEditGroup,
  onUpdateGroup,
  onOpenDeleteGroupConfirm,
  onCloseDeleteGroupConfirm,
  onDeleteGroup,
  onOpenItemDetail,
  onCloseItemDetail,
}: WatchlistProps) {
  const findContent = (contentId: string): ContentItem | undefined =>
    contentItems.find((c) => c.id === contentId)
  const findAccount = (item: ContentItem): ContentAccount | undefined =>
    accounts.find((a) => a.id === item.accountId)
  const findGroup = (groupId: string | null): WatchlistGroup | undefined =>
    groupId ? groups.find((g) => g.id === groupId) : undefined

  // Detail page
  if (activeItemId) {
    const content = findContent(activeItemId)
    if (content) {
      return (
        <div>
          <ContentDetailPage
            item={content}
            account={findAccount(content)}
            onBack={onCloseItemDetail}
          />
        </div>
      )
    }
  }

  // Filter items
  const filtered = watchlistItems.filter((wi) => {
    const matchesGroup =
      activeGroupFilter === 'all' ||
      (activeGroupFilter === 'ungrouped' && !wi.groupId) ||
      wi.groupId === activeGroupFilter
    if (!matchesGroup) return false
    if (!searchQuery) return true
    const content = findContent(wi.contentId)
    return content?.caption.toLowerCase().includes(searchQuery.toLowerCase())
  })

  // Sort by savedAt descending
  const sorted = [...filtered].sort((a, b) => b.savedAt.localeCompare(a.savedAt))

  // Group counts
  const allCount = watchlistItems.length
  const ungroupedCount = watchlistItems.filter((wi) => !wi.groupId).length
  const groupCounts = groups.map((g) => ({
    ...g,
    count: watchlistItems.filter((wi) => wi.groupId === g.id).length,
  }))

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Watchlist
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>
              {allCount} saved item{allCount !== 1 ? 's' : ''} in {groups.length} group{groups.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="relative max-w-xs w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch?.(e.target.value)}
              placeholder="Search saved content..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
        </div>

        {/* Group tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
          <GroupTab
            label="All Saved"
            count={allCount}
            isActive={activeGroupFilter === 'all'}
            onClick={() => onFilterGroup?.('all')}
          />
          {groupCounts.map((g) => (
            <GroupTab
              key={g.id}
              label={g.name}
              count={g.count}
              color={g.color}
              isActive={activeGroupFilter === g.id}
              onClick={() => onFilterGroup?.(g.id)}
              onEdit={() => onOpenEditGroup?.(g)}
              onDelete={() => onOpenDeleteGroupConfirm?.(g)}
            />
          ))}
          {ungroupedCount > 0 && (
            <GroupTab
              label="Ungrouped"
              count={ungroupedCount}
              isActive={activeGroupFilter === 'ungrouped'}
              onClick={() => onFilterGroup?.('ungrouped')}
            />
          )}
          <button
            onClick={onOpenCreateGroup}
            className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <Plus className="w-3.5 h-3.5" /> New Group
          </button>
        </div>

        {/* Content */}
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
              <Bookmark className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
              {allCount === 0 ? 'No saved content yet' : 'No items in this view'}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              {allCount === 0
                ? 'Save content from the Content page to start building your watchlist.'
                : 'Try selecting a different group or adjusting your search.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {sorted.map((wi) => {
              const content = findContent(wi.contentId)
              if (!content) return null
              return (
                <WatchlistItemCard
                  key={wi.id}
                  watchlistItem={wi}
                  contentItem={content}
                  account={findAccount(content)}
                  group={findGroup(wi.groupId)}
                  groups={groups}
                  onOpenDetail={() => onOpenItemDetail?.(wi.contentId)}
                  onRemove={() => onRemoveFromWatchlist?.(wi.id)}
                  onMoveToGroup={(groupId) => onMoveToGroup?.(wi.id, groupId)}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      <GroupModal
        isOpen={isCreateGroupModalOpen}
        onClose={onCloseCreateGroup}
        onSubmit={(name, color) => onCreateGroup?.(name, color)}
      />
      <GroupModal
        isOpen={isEditGroupModalOpen}
        group={editingGroup}
        onClose={onCloseEditGroup}
        onSubmit={(name, color) => editingGroup && onUpdateGroup?.(editingGroup.id, name, color)}
      />
      <DeleteGroupConfirm
        isOpen={isDeleteGroupConfirmOpen}
        group={deletingGroup}
        onConfirm={() => deletingGroup && onDeleteGroup?.(deletingGroup.id)}
        onCancel={onCloseDeleteGroupConfirm}
      />
    </div>
  )
}

function GroupTab({
  label,
  count,
  color,
  isActive,
  onClick,
  onEdit,
  onDelete,
}: {
  label: string
  count: number
  color?: string
  isActive: boolean
  onClick: () => void
  onEdit?: () => void
  onDelete?: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative flex-shrink-0">
      <button
        onClick={onClick}
        onContextMenu={(e) => {
          if (onEdit) { e.preventDefault(); setMenuOpen(true) }
        }}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
          isActive
            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
        }`}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {color && <span className={`w-2 h-2 rounded-full ${colorMap[color] || 'bg-slate-400'}`} />}
        {label}
        <span className={`text-[10px] ${isActive ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-400'}`}>
          {count}
        </span>
        {onEdit && (
          <button
            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen) }}
            className="ml-0.5 p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <MoreIcon />
          </button>
        )}
      </button>
      {menuOpen && onEdit && onDelete && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
          <div className="absolute left-0 top-9 z-20 w-32 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
            <button
              onClick={() => { onEdit(); setMenuOpen(false) }}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <Pencil className="w-3.5 h-3.5" /> Edit
            </button>
            <button
              onClick={() => { onDelete(); setMenuOpen(false) }}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function MoreIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor">
      <circle cx="2" cy="6" r="1" />
      <circle cx="6" cy="6" r="1" />
      <circle cx="10" cy="6" r="1" />
    </svg>
  )
}
