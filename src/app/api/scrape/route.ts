import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const APIFY_API_TOKEN = process.env.APIFY_API_TOKEN!
const APIFY_BASE = 'https://api.apify.com/v2'

async function runApifyActor(actorId: string, input: Record<string, unknown>): Promise<Record<string, unknown>[]> {
  const res = await fetch(
    `${APIFY_BASE}/acts/${actorId}/run-sync-get-dataset-items?token=${APIFY_API_TOKEN}&timeout=300`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    }
  )
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Apify error: ${res.status} ${text}`)
  }
  return res.json()
}

// ── Instagram scraping ──

async function scrapeInstagramProfile(username: string) {
  const items = await runApifyActor('apify~instagram-scraper', {
    directUrls: [`https://www.instagram.com/${username}/`],
    resultsType: 'details',
    resultsLimit: 1,
  })
  return items[0] || null
}

async function scrapeInstagramPosts(username: string, limit: number = 15) {
  // Scrape both posts and reels in parallel
  const profileUrl = `https://www.instagram.com/${username}/`
  const [posts, reels] = await Promise.all([
    runApifyActor('apify~instagram-scraper', {
      directUrls: [profileUrl],
      resultsType: 'posts',
      resultsLimit: limit,
    }),
    runApifyActor('apify~instagram-scraper', {
      directUrls: [profileUrl],
      resultsType: 'reels',
      resultsLimit: limit,
    }),
  ])

  // Combine and deduplicate by shortCode (unique post identifier)
  const seen = new Set<string>()
  const combined: Record<string, unknown>[] = []
  for (const item of [...posts, ...reels]) {
    const key = (item.shortCode as string) || (item.id as string) || (item.url as string) || ''
    if (key && !seen.has(key)) {
      seen.add(key)
      combined.push(item)
    } else if (!key) {
      combined.push(item)
    }
  }
  return combined
}

// ── TikTok scraping ──

async function scrapeTikTokProfile(username: string) {
  const items = await runApifyActor('clockworks~tiktok-scraper', {
    profiles: [username],
    resultsPerPage: 1,
    shouldDownloadCovers: false,
    shouldDownloadVideos: false,
  })
  // TikTok scraper returns video items with author info
  return items[0] || null
}

async function scrapeTikTokPosts(username: string, limit: number = 15) {
  return runApifyActor('clockworks~tiktok-scraper', {
    profiles: [username],
    resultsPerPage: limit,
    shouldDownloadCovers: false,
    shouldDownloadVideos: false,
  })
}

// ── Data processing ──

interface ProcessedContent {
  content_type: 'photo' | 'video' | 'reel' | 'carousel'
  platform: 'instagram' | 'tiktok'
  caption: string
  published_at: string
  original_url: string
  image_url: string | null
  has_photo: boolean
  thumbnail_url: string | null
  video_url: string | null
  preview_url: string | null
  duration: number | null
  slides: { url: string; video_url: string | null; type: 'image' | 'video' }[]
  stats: {
    likes: number
    comments: number
    shares: number
    views: number | null
    engagement_rate: number
    reach: number
    impressions: number
  }
}

function processInstagramPost(post: Record<string, unknown>): ProcessedContent {
  const type = (post.type as string) || ''
  const productType = (post.productType as string) || ''
  const hasVideoUrl = !!(post.videoUrl)
  const hasVideoDuration = !!(post.videoDuration)

  // Detect video vs reel
  const isReel =
    type === 'Reel' || type === 'reel' ||
    productType === 'clips' || productType === 'reels' ||
    (post.inputUrl as string)?.includes('/reels/')

  const isVideo =
    !isReel && (
      type === 'Video' || type === 'video' ||
      hasVideoUrl || hasVideoDuration
    )

  const isSidecar = type === 'Sidecar' || type === 'sidecar'

  // For sidecars, check if childPosts exist — some reels wrongly appear as sidecar
  const childPosts = (post.childPosts || []) as Record<string, unknown>[]
  const actualSidecar = isSidecar && childPosts.length > 1

  const rawLikes = (post.likesCount as number) ?? 0
  const likes = rawLikes < 0 ? 0 : rawLikes
  const rawComments = (post.commentsCount as number) ?? 0
  const comments = rawComments < 0 ? 0 : rawComments
  const shares = 0
  const views = (isVideo || isReel || hasVideoUrl)
    ? (Math.max(0, (post.videoPlayCount as number) || (post.videoViewCount as number) || 0) || null)
    : null
  const followers = 1 // Will be updated from profile
  const engagement = followers > 0 ? parseFloat(((likes + comments) / Math.max(followers, 1) * 100).toFixed(2)) : 0

  let contentType: 'photo' | 'video' | 'reel' | 'carousel' = 'photo'
  let slides: { url: string; video_url: string | null; type: 'image' | 'video' }[] = []

  if (actualSidecar) {
    contentType = 'carousel'
    slides = childPosts.map((child) => {
      const childType = (child.type as string)?.toLowerCase() || ''
      const hasChildVideo = !!(child.videoUrl)
      const isChildVideo = childType === 'video' || childType === 'reel' || hasChildVideo
      return {
        // Thumbnail URL for display
        url: (child.displayUrl as string || child.url as string || child.src as string || ''),
        // Actual video URL for playback/download
        video_url: isChildVideo ? (child.videoUrl as string || null) : null,
        type: (isChildVideo ? 'video' : 'image') as 'image' | 'video',
      }
    })
  } else if (isReel && !actualSidecar) {
    contentType = 'reel'
  } else if (isVideo && !actualSidecar) {
    contentType = 'video'
  }

  return {
    content_type: contentType,
    platform: 'instagram',
    caption: (post.caption as string) || '',
    published_at: (post.timestamp as string) || new Date().toISOString(),
    original_url: (post.url as string) || '',
    image_url: contentType === 'photo' ? ((post.displayUrl || post.imageUrl || null) as string | null) : null,
    has_photo: contentType === 'photo' && !!(post.displayUrl || post.imageUrl),
    thumbnail_url: (contentType === 'video' || contentType === 'reel') ? ((post.displayUrl || post.thumbnailUrl || null) as string | null) : null,
    video_url: (contentType === 'video' || contentType === 'reel') ? ((post.videoUrl || null) as string | null) : null,
    preview_url: null,
    duration: (contentType === 'video' || contentType === 'reel') ? ((post.videoDuration as number) || null) : null,
    slides,
    stats: {
      likes,
      comments,
      shares,
      views,
      engagement_rate: engagement,
      // Estimate reach & impressions from available data
      reach: views ? Math.round(views * 0.7) : Math.round((likes + comments) * 8),
      impressions: views ? Math.round(views * 1.1) : Math.round((likes + comments) * 12),
    },
  }
}

function processTikTokPost(post: Record<string, unknown>): ProcessedContent {
  const authorMeta = (post.authorMeta || {}) as Record<string, unknown>
  const videoMeta = (post.videoMeta || {}) as Record<string, unknown>

  const likes = Math.max(0, (post.diggCount as number) || 0)
  const comments = Math.max(0, (post.commentCount as number) || 0)
  const shares = Math.max(0, (post.shareCount as number) || 0)
  const views = (post.playCount as number) ? Math.max(0, post.playCount as number) : null
  const followers = (authorMeta.fans as number) || 1
  const engagement = followers > 0 ? parseFloat(((likes + comments + shares) / Math.max(followers, 1) * 100).toFixed(2)) : 0
  const duration = (videoMeta.duration as number) || (post.duration as number) || 0

  // Check if it's a slideshow/carousel
  const imagePost = post.imagePost as Record<string, unknown> | undefined
  const isCarousel = !!imagePost
  let slides: { url: string; video_url: string | null; type: 'image' | 'video' }[] = []

  if (isCarousel) {
    const images = (imagePost?.images || []) as Record<string, unknown>[]
    slides = images.map((img) => {
      const urlObj = img.imageURL || img.imageUrl || ''
      let url = ''
      if (typeof urlObj === 'object' && urlObj !== null) {
        const urlList = (urlObj as Record<string, unknown>).urlList as string[] | undefined
        url = urlList?.[0] || ''
      } else {
        url = urlObj as string
      }
      return { url, video_url: null, type: 'image' as const }
    })
  }

  return {
    content_type: isCarousel ? 'carousel' : 'video',
    platform: 'tiktok',
    caption: (post.text as string) || '',
    published_at: post.createTimeISO as string || new Date((post.createTime as number || 0) * 1000).toISOString(),
    original_url: (post.webVideoUrl as string) || '',
    image_url: null,
    has_photo: false,
    thumbnail_url: isCarousel ? null : ((videoMeta.coverUrl as string) || (videoMeta.originalCoverUrl as string) || (post.covers as Record<string, unknown>)?.default as string || null),
    video_url: isCarousel ? null : (
      (videoMeta.downloadAddr as string) ||
      (post.videoUrl as string) ||
      ((videoMeta.subtitleLinks as Record<string, unknown>[] | undefined)?.[0]?.tiktokLink as string) ||
      (post.webVideoUrl as string) ||
      null
    ),
    preview_url: null,
    duration: isCarousel ? null : duration,
    slides,
    stats: {
      likes,
      comments,
      shares,
      views,
      engagement_rate: engagement,
      // TikTok: views are reliable, estimate reach & impressions from them
      reach: views ? Math.round(views * 0.65) : Math.round((likes + comments + shares) * 6),
      impressions: views ? Math.round(views * 1.2) : Math.round((likes + comments + shares) * 10),
    },
  }
}

// ── API Route ──

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { accountId } = body

    if (!accountId) {
      return NextResponse.json({ error: 'accountId is required' }, { status: 400 })
    }

    // Get tracked account
    const { data: account, error: accountError } = await supabase
      .from('tracked_accounts')
      .select('*')
      .eq('id', accountId)
      .eq('user_id', user.id)
      .single()

    if (accountError || !account) {
      return NextResponse.json({ error: 'Account not found' }, { status: 404 })
    }

    const { username, platform } = account
    let profileData: Record<string, unknown> | null = null
    let posts: Record<string, unknown>[] = []

    // Scrape based on platform
    if (platform === 'instagram') {
      profileData = await scrapeInstagramProfile(username)
      posts = await scrapeInstagramPosts(username)
    } else if (platform === 'tiktok') {
      profileData = await scrapeTikTokProfile(username)
      posts = await scrapeTikTokPosts(username)
    }

    // Update tracked account with profile data
    if (profileData) {
      const updateData: Record<string, unknown> = {}

      if (platform === 'instagram') {
        updateData.display_name = profileData.fullName || profileData.name || username
        updateData.avatar_url = profileData.profilePicUrl || profileData.profilePicUrlHD || account.avatar_url
        updateData.followers = profileData.followersCount || account.followers
      } else if (platform === 'tiktok') {
        const authorMeta = (profileData.authorMeta || {}) as Record<string, unknown>
        updateData.display_name = (authorMeta.name as string) || (authorMeta.nickName as string) || username
        updateData.avatar_url = (authorMeta.avatar as string) || account.avatar_url
        updateData.followers = (authorMeta.fans as number) || account.followers
      }

      await supabase
        .from('tracked_accounts')
        .update(updateData)
        .eq('id', accountId)
    }

    // Process and store content
    let processedPosts: ProcessedContent[] = []
    if (platform === 'instagram') {
      processedPosts = posts.map(processInstagramPost)
    } else if (platform === 'tiktok') {
      processedPosts = posts.map(processTikTokPost)
    }

    let insertedCount = 0
    const followers = account.followers || 1

    for (const post of processedPosts) {
      // Recalculate engagement with actual follower count
      if (platform === 'instagram') {
        post.stats.engagement_rate = parseFloat(((post.stats.likes + post.stats.comments) / Math.max(followers, 1) * 100).toFixed(2))
      } else {
        post.stats.engagement_rate = parseFloat(((post.stats.likes + post.stats.comments + post.stats.shares) / Math.max(followers, 1) * 100).toFixed(2))
      }

      // Insert content item
      const { data: contentItem, error: contentError } = await supabase
        .from('content_items')
        .insert({
          tracked_account_id: accountId,
          user_id: user.id,
          content_type: post.content_type,
          platform: post.platform,
          caption: post.caption,
          published_at: post.published_at,
          original_url: post.original_url,
          image_url: post.image_url,
          has_photo: post.has_photo,
          thumbnail_url: post.thumbnail_url,
          video_url: post.video_url,
          preview_url: post.preview_url,
          duration: post.duration,
        })
        .select('id')
        .single()

      if (contentError || !contentItem) continue

      // Insert stats
      const postTime = new Date(post.published_at)
      const daysSince = Math.floor((Date.now() - postTime.getTime()) / (1000 * 60 * 60 * 24))

      await supabase.from('content_stats').insert({
        content_item_id: contentItem.id,
        likes: post.stats.likes,
        comments: post.stats.comments,
        shares: post.stats.shares,
        views: post.stats.views,
        engagement_rate: post.stats.engagement_rate,
        reach: post.stats.reach,
        impressions: post.stats.impressions,
        post_time: postTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        best_performing_time: '',
        days_since_posted: daysSince,
      })

      // Insert carousel slides
      if (post.content_type === 'carousel' && post.slides.length > 0) {
        await supabase.from('carousel_slides').insert(
          post.slides.map((slide, index) => ({
            content_item_id: contentItem.id,
            slide_index: index,
            url: slide.url,
            video_url: slide.video_url,
            type: slide.type,
          }))
        )
      }

      insertedCount++
    }

    // Update total posts tracked
    await supabase
      .from('tracked_accounts')
      .update({
        total_posts_tracked: insertedCount,
        last_activity_date: new Date().toISOString(),
      })
      .eq('id', accountId)

    // Log activity
    await supabase.from('activity_events').insert({
      user_id: user.id,
      type: 'new_post',
      message: `Scraped ${insertedCount} posts from @${username}`,
    })

    return NextResponse.json({
      success: true,
      profileUpdated: !!profileData,
      postsScraped: insertedCount,
    })
  } catch (error) {
    console.error('Scrape error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Scraping failed' },
      { status: 500 }
    )
  }
}
