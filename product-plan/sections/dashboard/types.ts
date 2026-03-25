/** Supported social media platforms */
export type Platform = 'instagram' | 'tiktok' | 'twitter'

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

/** A unified content item for scroll rows (post, video, or carousel) */
export interface ContentItem {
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

export interface DashboardProps {
  stats: DashboardStats
  topPerforming: ContentItem[]
  mostRecent: ContentItem[]
  recentActivity: ActivityEvent[]

  /** Navigate to a specific content item */
  onNavigateToContent?: (item: ContentItem) => void
  /** Navigate to tracked accounts section */
  onNavigateToAccounts?: () => void
  /** Navigate to a specific content section (posts, videos, carousels) */
  onNavigateToSection?: (section: ContentType) => void
}
