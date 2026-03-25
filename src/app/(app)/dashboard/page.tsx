'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardScreen } from '@/components/dashboard'
import { createClient } from '@/lib/supabase/client'
import { computeDashboardStats, toDashboardContentItem, toActivityEvent } from '@/lib/supabase/transforms'
import type { DashboardStats, ContentItem, ActivityEvent } from '@/components/dashboard/types'

export default function DashboardPage() {
  const router = useRouter()
  const supabase = createClient()

  const [stats, setStats] = useState<DashboardStats>({ totalAccounts: 0, activeAccounts: 0, pausedAccounts: 0, totalPosts: 0, totalVideos: 0, totalCarousels: 0, totalLikes: 0, totalComments: 0, totalShares: 0, averageEngagementRate: 0 })
  const [topPerforming, setTopPerforming] = useState<ContentItem[]>([])
  const [mostRecent, setMostRecent] = useState<ContentItem[]>([])
  const [activity, setActivity] = useState<ActivityEvent[]>([])

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      // Fetch accounts
      const { data: accounts } = await supabase
        .from('tracked_accounts')
        .select('*')
        .eq('user_id', user.id)

      // Fetch content with stats and account info
      const { data: contentRows } = await supabase
        .from('content_items')
        .select('*, content_stats(*), carousel_slides(*), tracked_accounts(username, display_name, avatar_url, platform)')
        .eq('user_id', user.id)
        .order('published_at', { ascending: false })

      // Fetch activity
      const { data: activityRows } = await supabase
        .from('activity_events')
        .select('*')
        .eq('user_id', user.id)
        .order('timestamp', { ascending: false })
        .limit(10)

      if (accounts && contentRows) {
        setStats(computeDashboardStats(accounts, contentRows))

        const dashItems = contentRows.flatMap((row) => { try { return [toDashboardContentItem(row)] } catch { return [] } })
        // Top performing: sort by engagement rate desc
        const sorted = [...dashItems].sort((a, b) => b.engagementRate - a.engagementRate)
        setTopPerforming(sorted.slice(0, 8))
        // Most recent: already sorted by published_at desc
        setMostRecent(dashItems.slice(0, 8))
      }

      if (activityRows) {
        setActivity(activityRows.map(toActivityEvent))
      }
    }
    fetchData()
  }, [])

  return (
    <DashboardScreen
      stats={stats}
      topPerforming={topPerforming}
      mostRecent={mostRecent}
      recentActivity={activity}
      onNavigateToContent={(item: ContentItem) => router.push(`/content/${item.id}`)}
      onNavigateToAccounts={() => router.push('/tracked-accounts')}
      onNavigateToSection={() => router.push('/content')}
    />
  )
}
