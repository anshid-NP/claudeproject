/** Supported social media platforms */
export type Platform = 'instagram' | 'tiktok' | 'twitter'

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

  /** Switch between card grid and table views */
  onChangeViewMode?: (mode: ViewMode) => void
  /** Update the search query */
  onSearch?: (query: string) => void
  /** Filter by platform */
  onFilterPlatform?: (platform: PlatformFilter) => void
  /** Filter by account status */
  onFilterStatus?: (status: StatusFilter) => void
  /** Open the add account modal */
  onOpenAddModal?: () => void
  /** Close the add account modal */
  onCloseAddModal?: () => void
  /** Submit a new tracked account */
  onAddAccount?: (form: AddAccountForm) => void
  /** Pause tracking on an account */
  onPauseAccount?: (accountId: string) => void
  /** Resume tracking on a paused account */
  onResumeAccount?: (accountId: string) => void
  /** Save edits to an account's notes/tags */
  onEditAccount?: (accountId: string, form: EditAccountForm) => void
  /** Initiate removal — opens confirmation dialog */
  onRequestRemove?: (account: TrackedAccount) => void
  /** Confirm and remove the account */
  onConfirmRemove?: (accountId: string) => void
  /** Cancel the removal dialog */
  onCancelRemove?: () => void
}
