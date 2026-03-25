/** Supported social media platforms */
export type Platform = 'instagram' | 'tiktok'

/** Platform filter including "all" option */
export type PlatformFilter = Platform | 'all'

/** Content type discriminator */
export type ContentType = 'photo' | 'video' | 'reel' | 'carousel'

/** Content type filter including "all" option — reels are filtered under 'video' */
export type ContentTypeFilter = 'all' | 'photo' | 'video' | 'carousel'

/** Type of media in a carousel slide */
export type SlideType = 'image' | 'video'

/** A single slide within a carousel */
export interface Slide {
  url: string
  rawUrl: string
  videoUrl?: string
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

/** Base fields shared by all content items */
interface ContentBase {
  id: string
  accountId: string
  platform: Platform
  caption: string
  publishedAt: string
  originalUrl: string
  stats: ContentStats
}

/** A photo post */
export interface PhotoContent extends ContentBase {
  contentType: 'photo'
  imageUrl: string | null
  hasPhoto: boolean
}

/** A video post */
export interface VideoContent extends ContentBase {
  contentType: 'video'
  thumbnailUrl: string
  videoUrl: string
  previewUrl: string
  duration: number
}

/** A reel (short-form video) */
export interface ReelContent extends ContentBase {
  contentType: 'reel'
  thumbnailUrl: string
  videoUrl: string
  previewUrl: string
  duration: number
}

/** A carousel post */
export interface CarouselContent extends ContentBase {
  contentType: 'carousel'
  slides: Slide[]
}

/** Discriminated union of all content types */
export type ContentItem = PhotoContent | VideoContent | ReelContent | CarouselContent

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

export interface ContentScreenProps {
  items: ContentItem[]
  accounts: ContentAccount[]
  contentTypeFilter: ContentTypeFilter
  platformFilter: PlatformFilter
  accountFilter: string | 'all'
  isSelectMode: boolean
  selectedItemIds: string[]
  isCombinedAnalysisOpen: boolean
  combinedAnalysis: CombinedContentAnalysis | null
  savedContentIds?: string[]

  onFilterContentType?: (type: ContentTypeFilter) => void
  onFilterPlatform?: (platform: PlatformFilter) => void
  onFilterAccount?: (accountId: string | 'all') => void
  onToggleSelectMode?: () => void
  onToggleItemSelection?: (itemId: string) => void
  onSelectAll?: () => void
  onClearSelection?: () => void
  onOpenCombinedAnalysis?: () => void
  onCloseCombinedAnalysis?: () => void
  onOpenItemDetail?: (itemId: string) => void
  onSaveToWatchlist?: (contentId: string) => void
}

export interface ContentDetailPageProps {
  item: ContentItem
  account: ContentAccount | undefined
  onBack?: () => void
  isSaved?: boolean
  onSaveToWatchlist?: () => void
}
