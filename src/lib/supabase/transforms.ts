import type { ContentItemWithStats, ContentStatsRow, TrackedAccountRow, ActivityEventRow, WatchlistGroupRow, WatchlistItemRow, ProfileRow } from './types'
import type { ContentItem, ContentAccount, ContentStats } from '@/components/content/types'
import type { TrackedAccount } from '@/components/tracked-accounts/types'
import type { ContentItem as DashboardContentItem } from '@/components/dashboard/types'
import type { DashboardStats } from '@/components/dashboard/types'
import type { ActivityEvent } from '@/components/dashboard/types'
import type { WatchlistGroup, WatchlistItem } from '@/components/watchlist/types'
import type { UserProfile, TrackedAccountSummary, ActivityEvent as ProfileActivityEvent } from '@/components/profile/types'
import { proxyImageUrl } from '@/lib/utils'

// ── Tracked Accounts ──

export function toTrackedAccount(row: TrackedAccountRow): TrackedAccount {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    avatar: proxyImageUrl(row.avatar_url) || `https://i.pravatar.cc/150?u=${row.username}`,
    platform: row.platform,
    status: row.status,
    followers: row.followers,
    totalPostsTracked: row.total_posts_tracked,
    lastActivityDate: row.last_activity_date || row.created_at,
    notes: row.notes || '',
    tags: row.tags || [],
  }
}

// ── Content Items ──

function toContentStats(raw: unknown): ContentStats {
  // Supabase may return content_stats as array (one-to-many) or object (one-to-one)
  const row = Array.isArray(raw) ? raw[0] : raw
  if (!row || typeof row !== 'object') {
    return { likes: 0, comments: 0, shares: 0, engagementRate: 0, reach: 0, impressions: 0, postTime: '', bestPerformingTime: '', daysSincePosted: 0 }
  }
  const r = row as ContentStatsRow
  return {
    likes: r.likes,
    comments: r.comments,
    shares: r.shares,
    views: r.views ?? undefined,
    engagementRate: Number(r.engagement_rate),
    reach: r.reach,
    impressions: r.impressions,
    postTime: r.post_time || '',
    bestPerformingTime: r.best_performing_time || '',
    daysSincePosted: r.days_since_posted,
  }
}

export function toContentItem(row: ContentItemWithStats): ContentItem {
  const base = {
    id: row.id,
    accountId: row.tracked_account_id,
    platform: row.platform,
    caption: row.caption || '',
    publishedAt: row.published_at,
    originalUrl: row.original_url || '',
    stats: toContentStats(row.content_stats as unknown),
  }

  if (row.content_type === 'photo') {
    return { ...base, contentType: 'photo', imageUrl: proxyImageUrl(row.image_url), hasPhoto: row.has_photo || false }
  }
  if (row.content_type === 'video' || row.content_type === 'reel') {
    return {
      ...base, contentType: row.content_type,
      thumbnailUrl: proxyImageUrl(row.thumbnail_url) || '',
      videoUrl: row.video_url || '',
      previewUrl: row.preview_url || '',
      duration: row.duration || 0,
    }
  }
  // carousel
  const rawSlides = Array.isArray(row.carousel_slides) ? row.carousel_slides : []
  return {
    ...base, contentType: 'carousel',
    slides: rawSlides
      .sort((a, b) => a.slide_index - b.slide_index)
      .map((s) => ({
        url: proxyImageUrl(s.url),
        rawUrl: s.url,
        videoUrl: s.video_url || undefined,
        type: s.type,
      })),
  }
}

export function toContentAccount(row: TrackedAccountRow): ContentAccount {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    avatar: proxyImageUrl(row.avatar_url) || `https://i.pravatar.cc/150?u=${row.username}`,
    platform: row.platform,
  }
}

// ── Dashboard ──

export function toDashboardContentItem(row: ContentItemWithStats): DashboardContentItem {
  const account = row.tracked_accounts
  return {
    id: row.id,
    type: row.content_type === 'photo' ? 'post' : row.content_type === 'reel' ? 'video' : row.content_type,
    accountId: row.tracked_account_id,
    accountUsername: account?.username || '',
    accountAvatar: proxyImageUrl(account?.avatar_url) || '',
    platform: row.platform,
    thumbnailUrl: proxyImageUrl(
      row.content_type === 'photo'
        ? (row.image_url || '')
        : (row.thumbnail_url || (row.content_type === 'carousel' && Array.isArray(row.carousel_slides) && row.carousel_slides[0]?.url) || '')
    ),
    caption: row.caption || '',
    engagementRate: Number((Array.isArray(row.content_stats) ? row.content_stats[0] : row.content_stats)?.engagement_rate || 0),
    publishedAt: row.published_at,
  }
}

export function computeDashboardStats(accounts: TrackedAccountRow[], contentItems: ContentItemWithStats[]): DashboardStats {
  const activeAccounts = accounts.filter((a) => a.status === 'active').length
  const pausedAccounts = accounts.filter((a) => a.status === 'paused').length
  const photos = contentItems.filter((c) => c.content_type === 'photo').length
  const videos = contentItems.filter((c) => c.content_type === 'video' || c.content_type === 'reel').length
  const carousels = contentItems.filter((c) => c.content_type === 'carousel').length

  let totalLikes = 0, totalComments = 0, totalShares = 0
  for (const item of contentItems) {
    const stats = Array.isArray(item.content_stats) ? item.content_stats[0] : item.content_stats
    if (stats) {
      totalLikes += stats.likes
      totalComments += stats.comments
      totalShares += stats.shares
    }
  }

  // Calculate average engagement per account (not per post)
  // For each account: avg engagement = mean of all its posts' engagement rates
  // Then overall = mean of all account averages
  let avgEngagement = 0
  if (accounts.length > 0) {
    let accountEngagementSum = 0
    let accountsWithContent = 0
    for (const account of accounts) {
      const accountItems = contentItems.filter((c) => c.tracked_account_id === account.id)
      if (accountItems.length > 0) {
        let accountTotal = 0
        for (const item of accountItems) {
          const stats = Array.isArray(item.content_stats) ? item.content_stats[0] : item.content_stats
          if (stats) accountTotal += Number(stats.engagement_rate)
        }
        accountEngagementSum += accountTotal / accountItems.length
        accountsWithContent++
      }
    }
    avgEngagement = accountsWithContent > 0 ? parseFloat((accountEngagementSum / accountsWithContent).toFixed(2)) : 0
  }

  return {
    totalAccounts: accounts.length,
    activeAccounts,
    pausedAccounts,
    totalPosts: photos,
    totalVideos: videos,
    totalCarousels: carousels,
    totalLikes,
    totalComments,
    totalShares,
    averageEngagementRate: avgEngagement,
  }
}

// ── Activity Events ──

export function toActivityEvent(row: ActivityEventRow): ActivityEvent {
  return { id: row.id, type: row.type, message: row.message, timestamp: row.timestamp }
}

export function toProfileActivityEvent(row: ActivityEventRow): ProfileActivityEvent {
  return { id: row.id, type: row.type, message: row.message, timestamp: row.timestamp }
}

// ── Watchlist ──

export function toWatchlistGroup(row: WatchlistGroupRow): WatchlistGroup {
  return { id: row.id, name: row.name, color: row.color, createdAt: row.created_at }
}

export function toWatchlistItem(row: WatchlistItemRow): WatchlistItem {
  return {
    id: row.id,
    contentId: row.content_item_id,
    groupId: row.group_id,
    savedAt: row.saved_at,
    note: row.note || undefined,
  }
}

// ── Profile ──

export function toUserProfile(row: ProfileRow): UserProfile {
  return {
    fullName: row.full_name,
    email: row.email,
    avatar: proxyImageUrl(row.avatar_url) || 'https://i.pravatar.cc/300?u=default',
    bio: row.bio || '',
    location: row.location || '',
    memberSince: row.created_at,
  }
}

export function toTrackedAccountSummary(row: TrackedAccountRow): TrackedAccountSummary {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    avatar: proxyImageUrl(row.avatar_url) || `https://i.pravatar.cc/150?u=${row.username}`,
    platform: row.platform,
  }
}
