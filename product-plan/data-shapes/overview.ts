/**
 * ContentRadar — Combined UI Data Contracts
 *
 * This file provides a single reference for all data interfaces used by
 * ContentRadar components. Props interfaces are excluded — see each
 * section's types.ts for the full definitions including Props.
 */

// ─── Shared Types ───────────────────────────────────────────────────────────

/** Supported social media platforms */
export type Platform = 'instagram' | 'tiktok' | 'twitter'

// ─── Authentication ─────────────────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string | null
  createdAt: string
}

export interface LoginFormData {
  email: string
  password: string
  rememberMe: boolean
}

export interface SignupFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  acceptedTerms: boolean
}

export interface ForgotPasswordFormData {
  email: string
  otpCode: string
  newPassword: string
  confirmNewPassword: string
}

export type ForgotPasswordStep = 'email' | 'otp' | 'new-password'

export interface ValidationErrors {
  [field: string]: string | undefined
}

// ─── Dashboard ──────────────────────────────────────────────────────────────

/** Content type for unified content items */
export type ContentType = 'post' | 'video' | 'carousel'

/** Activity event types */
export type ActivityEventType = 'new_post' | 'account_added' | 'account_paused' | 'account_resumed'

/** Aggregated dashboard statistics */
export interface DashboardStats {
  totalAccounts: number
  activeAccounts: number
  pausedAccounts: number
  totalPosts: number
  totalVideos: number
  totalCarousels: number
  totalLikes: number
  totalComments: number
  totalShares: number
  averageEngagementRate: number
}

/** A unified content item for dashboard scroll rows */
export interface DashboardContentItem {
  id: string
  type: ContentType
  accountId: string
  accountUsername: string
  accountAvatar: string
  platform: Platform
  thumbnailUrl: string
  caption: string
  engagementRate: number
  publishedAt: string
}

/** A recent activity event */
export interface ActivityEvent {
  id: string
  type: ActivityEventType
  message: string
  timestamp: string
}

// ─── Tracked Accounts ───────────────────────────────────────────────────────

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

// ─── Content ────────────────────────────────────────────────────────────────

/** Content type discriminator */
export type ContentTypeDiscriminator = 'photo' | 'video' | 'carousel'

/** Content type filter including "all" option */
export type ContentTypeFilter = ContentTypeDiscriminator | 'all'

/** Type of media in a carousel slide */
export type SlideType = 'image' | 'video'

/** A single slide within a carousel */
export interface Slide {
  url: string
  type: SlideType
}

/** Engagement and analytics stats shared across all content types */
export interface ContentStats {
  likes: number
  comments: number
  shares: number
  views?: number
  engagementRate: number
  reach: number
  impressions: number
  postTime: string
  bestPerformingTime: string
  daysSincePosted: number
}

/** A tracked account reference */
export interface ContentAccount {
  id: string
  username: string
  displayName: string
  avatar: string
  platform: Platform
}

/** A photo post */
export interface PhotoContent {
  id: string
  contentType: 'photo'
  accountId: string
  platform: Platform
  caption: string
  publishedAt: string
  originalUrl: string
  stats: ContentStats
  imageUrl: string | null
  hasPhoto: boolean
}

/** A video post */
export interface VideoContent {
  id: string
  contentType: 'video'
  accountId: string
  platform: Platform
  caption: string
  publishedAt: string
  originalUrl: string
  stats: ContentStats
  thumbnailUrl: string
  videoUrl: string
  previewUrl: string
  duration: number
}

/** A carousel post */
export interface CarouselContent {
  id: string
  contentType: 'carousel'
  accountId: string
  platform: Platform
  caption: string
  publishedAt: string
  originalUrl: string
  stats: ContentStats
  slides: Slide[]
}

/** Discriminated union of all content types */
export type ContentItem = PhotoContent | VideoContent | CarouselContent

/** Date range for filtering */
export interface DateRange {
  from: string | null
  to: string | null
}

/** Combined analysis of selected content items */
export interface CombinedContentAnalysis {
  selectedCount: number
  averageStats: ContentStats
  mostEngaged: ContentItem
  leastEngaged: ContentItem
}

// ─── Watchlist ──────────────────────────────────────────────────────────────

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

// ─── Profile ────────────────────────────────────────────────────────────────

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

/** Editable profile fields */
export interface EditableProfileFields {
  fullName: string
  email: string
  bio: string
  location: string
}

// ─── Settings ───────────────────────────────────────────────────────────────

/** Settings tab identifiers */
export type SettingsTab = 'appearance' | 'account'

/** Theme options */
export type Theme = 'light' | 'dark' | 'system'

/** Appearance preferences */
export interface AppearanceSettings {
  theme: Theme
}

/** Password change form data */
export interface PasswordChangeForm {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}
