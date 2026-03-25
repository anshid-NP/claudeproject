import type { ContentItem, ContentAccount } from '../content/types'

/** A user-created group for organizing saved content */
export interface WatchlistGroup {
  id: string
  name: string
  color: string
  createdAt: string
}

/** A saved reference to a content item */
export interface WatchlistItem {
  id: string
  contentId: string
  groupId: string | null
  savedAt: string
  note?: string
}

/** Group filter */
export type WatchlistGroupFilter = string | 'all' | 'ungrouped'

export interface WatchlistProps {
  watchlistItems: WatchlistItem[]
  groups: WatchlistGroup[]
  contentItems: ContentItem[]
  accounts: ContentAccount[]

  activeGroupFilter: WatchlistGroupFilter
  searchQuery: string
  activeItemId: string | null

  isCreateGroupModalOpen: boolean
  isEditGroupModalOpen: boolean
  editingGroup: WatchlistGroup | null
  isDeleteGroupConfirmOpen: boolean
  deletingGroup: WatchlistGroup | null

  onFilterGroup?: (groupId: WatchlistGroupFilter) => void
  onSearch?: (query: string) => void

  onRemoveFromWatchlist?: (watchlistItemId: string) => void
  onMoveToGroup?: (watchlistItemId: string, groupId: string | null) => void

  onOpenCreateGroup?: () => void
  onCloseCreateGroup?: () => void
  onCreateGroup?: (name: string, color: string) => void
  onOpenEditGroup?: (group: WatchlistGroup) => void
  onCloseEditGroup?: () => void
  onUpdateGroup?: (groupId: string, name: string, color: string) => void
  onOpenDeleteGroupConfirm?: (group: WatchlistGroup) => void
  onCloseDeleteGroupConfirm?: () => void
  onDeleteGroup?: (groupId: string) => void

  onOpenItemDetail?: (contentId: string) => void
  onCloseItemDetail?: () => void
}
