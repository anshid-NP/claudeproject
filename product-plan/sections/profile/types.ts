/** Supported social media platforms */
export type Platform = 'instagram' | 'tiktok' | 'twitter'

/** Activity event types */
export type ActivityEventType = 'new_post' | 'account_added' | 'account_paused' | 'account_resumed'

/** The logged-in user's profile */
export interface UserProfile {
  fullName: string
  email: string
  avatar: string
  bio: string
  location: string
  memberSince: string
}

/** A compact tracked account summary */
export interface TrackedAccountSummary {
  id: string
  username: string
  displayName: string
  avatar: string
  platform: Platform
}

/** A recent activity event */
export interface ActivityEvent {
  id: string
  type: ActivityEventType
  message: string
  timestamp: string
}

/** Editable profile fields */
export interface EditableProfileFields {
  fullName: string
  email: string
  bio: string
  location: string
}

export interface ProfileProps {
  user: UserProfile
  trackedAccounts: TrackedAccountSummary[]
  recentActivity: ActivityEvent[]
  isEditing?: boolean
  editForm?: EditableProfileFields
  isSaving?: boolean
  errors?: Record<string, string>

  /** Navigate to Tracked Accounts section */
  onViewAllAccounts?: () => void
  /** Navigate to Dashboard (which has the full activity feed) */
  onNavigateToDashboard?: () => void
  /** Enter edit mode */
  onEditProfile?: () => void
  /** Update a field in edit mode */
  onUpdateField?: (field: keyof EditableProfileFields, value: string) => void
  /** Upload a new avatar */
  onUploadAvatar?: () => void
  /** Save profile changes */
  onSaveProfile?: () => void
  /** Cancel editing */
  onCancelEdit?: () => void
}
