// Database row types matching the Supabase schema

export type Platform = 'instagram' | 'tiktok'
export type AccountStatus = 'active' | 'paused'
export type ContentType = 'photo' | 'video' | 'reel' | 'carousel'
export type SlideType = 'image' | 'video'
export type ActivityEventType = 'new_post' | 'account_added' | 'account_paused' | 'account_resumed'

export interface ProfileRow {
  id: string
  full_name: string
  email: string
  avatar_url: string | null
  bio: string
  location: string
  created_at: string
  updated_at: string
}

export interface TrackedAccountRow {
  id: string
  user_id: string
  username: string
  display_name: string
  avatar_url: string | null
  platform: Platform
  status: AccountStatus
  followers: number
  total_posts_tracked: number
  last_activity_date: string | null
  notes: string
  tags: string[]
  created_at: string
  updated_at: string
}

export interface ContentItemRow {
  id: string
  tracked_account_id: string
  user_id: string
  content_type: ContentType
  platform: Platform
  caption: string
  published_at: string
  original_url: string
  image_url: string | null
  has_photo: boolean
  thumbnail_url: string | null
  video_url: string | null
  preview_url: string | null
  duration: number | null
  created_at: string
  updated_at: string
}

export interface CarouselSlideRow {
  id: string
  content_item_id: string
  slide_index: number
  video_url: string | null
  url: string
  type: SlideType
}

export interface ContentStatsRow {
  id: string
  content_item_id: string
  likes: number
  comments: number
  shares: number
  views: number | null
  engagement_rate: number
  reach: number
  impressions: number
  post_time: string
  best_performing_time: string
  days_since_posted: number
  updated_at: string
}

export interface WatchlistGroupRow {
  id: string
  user_id: string
  name: string
  color: string
  created_at: string
}

export interface WatchlistItemRow {
  id: string
  user_id: string
  content_item_id: string
  group_id: string | null
  note: string
  saved_at: string
}

export interface ActivityEventRow {
  id: string
  user_id: string
  type: ActivityEventType
  message: string
  timestamp: string
}

// Joined types for queries
export interface ContentItemWithStats extends ContentItemRow {
  content_stats: ContentStatsRow | null
  carousel_slides: CarouselSlideRow[]
  tracked_accounts: Pick<TrackedAccountRow, 'username' | 'display_name' | 'avatar_url' | 'platform'> | null
}
