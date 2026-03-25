import { Search, Plus, LayoutGrid, List, UserPlus, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import { useState } from 'react'
import type {
  TrackedAccountsProps,
  TrackedAccount,
  PlatformFilter,
  StatusFilter,
} from '../types'
import { AccountCard } from './AccountCard'
import { AccountTableRow } from './AccountTableRow'
import { AddAccountModal } from './AddAccountModal'
import { RemoveConfirmDialog } from './RemoveConfirmDialog'

type SortField = 'followers' | 'totalPostsTracked' | null
type SortDirection = 'asc' | 'desc'

const platformFilters: { value: PlatformFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'twitter', label: 'Twitter' },
]

const statusFilters: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
]

export function TrackedAccountsScreen({
  accounts,
  viewMode,
  searchQuery,
  platformFilter,
  statusFilter,
  isAddModalOpen,
  isRemoveConfirmOpen,
  accountToRemove,
  onChangeViewMode,
  onSearch,
  onFilterPlatform,
  onFilterStatus,
  onOpenAddModal,
  onCloseAddModal,
  onAddAccount,
  onPauseAccount,
  onResumeAccount,
  onEditAccount,
  onRequestRemove,
  onConfirmRemove,
  onCancelRemove,
}: TrackedAccountsProps) {
  const [sortField, setSortField] = useState<SortField>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      if (sortDirection === 'desc') {
        setSortDirection('asc')
      } else {
        setSortField(null)
      }
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  // Filter accounts
  const filtered = accounts.filter((a) => {
    const matchesSearch =
      !searchQuery ||
      a.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPlatform = platformFilter === 'all' || a.platform === platformFilter
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter
    return matchesSearch && matchesPlatform && matchesStatus
  })

  // Sort accounts for table view
  const sorted = sortField
    ? [...filtered].sort((a, b) => {
        const diff = a[sortField] - b[sortField]
        return sortDirection === 'asc' ? diff : -diff
      })
    : filtered

  const activeCount = accounts.filter((a) => a.status === 'active').length
  const pausedCount = accounts.filter((a) => a.status === 'paused').length

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Tracked Accounts
            </h1>
            <p
              className="mt-1 text-sm text-slate-500 dark:text-slate-400"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {accounts.length} account{accounts.length !== 1 ? 's' : ''} monitored
              <span className="mx-1.5 text-slate-300 dark:text-slate-700">&middot;</span>
              <span className="text-emerald-600 dark:text-emerald-400">{activeCount} active</span>
              {pausedCount > 0 && (
                <>
                  <span className="mx-1.5 text-slate-300 dark:text-slate-700">&middot;</span>
                  <span className="text-amber-600 dark:text-amber-400">{pausedCount} paused</span>
                </>
              )}
            </p>
          </div>
          <button
            onClick={onOpenAddModal}
            className="self-start inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors shadow-sm shadow-indigo-500/20"
            style={{ fontFamily: 'Inter, sans-serif', paddingLeft: 10, paddingRight: 10 }}
          >
            <Plus className="w-4 h-4" />
            Add Account
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearch?.(e.target.value)}
              placeholder="Search accounts..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Platform filter */}
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              {platformFilters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => onFilterPlatform?.(f.value)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    platformFilter === f.value
                      ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              {statusFilters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => onFilterStatus?.(f.value)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    statusFilter === f.value
                      ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* View toggle */}
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <button
                onClick={() => onChangeViewMode?.('cards')}
                className={`p-2 transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
                title="Card view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => onChangeViewMode?.('table')}
                className={`p-2 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
                title="Table view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {filtered.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
              <UserPlus className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3
              className="text-lg font-semibold text-slate-900 dark:text-white mb-1"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              {searchQuery || platformFilter !== 'all' || statusFilter !== 'all'
                ? 'No accounts match your filters'
                : 'No tracked accounts yet'}
            </h3>
            <p
              className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {searchQuery || platformFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your search or filters to find what you\'re looking for.'
                : 'Start monitoring social media accounts by adding your first tracked account.'}
            </p>
            {!searchQuery && platformFilter === 'all' && statusFilter === 'all' && (
              <button
                onClick={onOpenAddModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <Plus className="w-4 h-4" />
                Add Your First Account
              </button>
            )}
          </div>
        ) : viewMode === 'cards' ? (
          /* Card grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                onPause={() => onPauseAccount?.(account.id)}
                onResume={() => onResumeAccount?.(account.id)}
                onEdit={() => onEditAccount?.(account.id, { notes: account.notes, tags: account.tags })}
                onRemove={() => onRequestRemove?.(account)}
              />
            ))}
          </div>
        ) : (
          /* Table view */
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800">
                    {['Account', 'Platform', 'Status'].map((header) => (
                      <th
                        key={header}
                        className="py-3 px-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {header}
                      </th>
                    ))}
                    <SortableHeader
                      label="Followers"
                      active={sortField === 'followers'}
                      direction={sortField === 'followers' ? sortDirection : null}
                      onClick={() => handleSort('followers')}
                    />
                    <SortableHeader
                      label="Posts"
                      active={sortField === 'totalPostsTracked'}
                      direction={sortField === 'totalPostsTracked' ? sortDirection : null}
                      onClick={() => handleSort('totalPostsTracked')}
                    />
                    {['Last Active', ''].map((header) => (
                      <th
                        key={header}
                        className="py-3 px-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((account) => (
                    <AccountTableRow
                      key={account.id}
                      account={account}
                      onPause={() => onPauseAccount?.(account.id)}
                      onResume={() => onResumeAccount?.(account.id)}
                      onEdit={() => onEditAccount?.(account.id, { notes: account.notes, tags: account.tags })}
                      onRemove={() => onRequestRemove?.(account)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddAccountModal
        isOpen={isAddModalOpen}
        onClose={onCloseAddModal}
        onSubmit={onAddAccount}
      />
      <RemoveConfirmDialog
        isOpen={isRemoveConfirmOpen}
        account={accountToRemove}
        onConfirm={() => accountToRemove && onConfirmRemove?.(accountToRemove.id)}
        onCancel={onCancelRemove}
      />
    </div>
  )
}

function SortableHeader({
  label,
  active,
  direction,
  onClick,
}: {
  label: string
  active: boolean
  direction: SortDirection | null
  onClick: () => void
}) {
  return (
    <th
      className="py-3 px-4 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300 transition-colors ${
          active ? 'text-indigo-600 dark:text-indigo-400' : ''
        }`}
      >
        {label}
        {direction === 'desc' ? (
          <ArrowDown className="w-3 h-3" />
        ) : direction === 'asc' ? (
          <ArrowUp className="w-3 h-3" />
        ) : (
          <ArrowUpDown className="w-3 h-3 opacity-40" />
        )}
      </button>
    </th>
  )
}
