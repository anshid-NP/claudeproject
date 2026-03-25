/** Supported social media platforms */
export type Platform = 'instagram' | 'tiktok'

/** Tracking status of an account */
export type AccountStatus = 'active' | 'paused'

/** View mode for the account listing */
export type ViewMode = 'cards' | 'table'

/** Platform filter including "all" option */
export type PlatformFilter = Platform | 'all'

/** Status filter including "all" option */
export type StatusFilter = AccountStatus | 'all'

/** A social media account being tracked */
export interface TrackedAccount {
  id: string
  username: string
  displayName: string
  avatar: string
  platform: Platform
  status: AccountStatus
  followers: number
  totalPostsTracked: number
  lastActivityDate: string
  notes: string
  tags: string[]
}

/** Form data for adding a new tracked account */
export interface AddAccountForm {
  username: string
  platform: Platform
}

/** Form data for editing an account */
export interface EditAccountForm {
  notes: string
  tags: string[]
}

export interface TrackedAccountsProps {
  accounts: TrackedAccount[]
  viewMode: ViewMode
  searchQuery: string
  platformFilter: PlatformFilter
  statusFilter: StatusFilter
  isAddModalOpen: boolean
  isRemoveConfirmOpen: boolean
  accountToRemove: TrackedAccount | null
  isLoading: boolean

  onChangeViewMode?: (mode: ViewMode) => void
  onSearch?: (query: string) => void
  onFilterPlatform?: (platform: PlatformFilter) => void
  onFilterStatus?: (status: StatusFilter) => void
  onOpenAddModal?: () => void
  onCloseAddModal?: () => void
  onAddAccount?: (form: AddAccountForm) => void
  onPauseAccount?: (accountId: string) => void
  onResumeAccount?: (accountId: string) => void
  onEditAccount?: (accountId: string, form: EditAccountForm) => void
  onRescrapeAccount?: (accountId: string) => void
  onRequestRemove?: (account: TrackedAccount) => void
  onConfirmRemove?: (accountId: string) => void
  onCancelRemove?: () => void
}
