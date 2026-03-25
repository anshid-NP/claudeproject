'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { ContentScreen } from '@/components/content'
import { createClient } from '@/lib/supabase/client'
import { toContentItem, toContentAccount } from '@/lib/supabase/transforms'
import type {
  ContentTypeFilter,
  PlatformFilter,
  ContentItem,
  ContentAccount,
  ContentStats,
  CombinedContentAnalysis,
} from '@/components/content/types'

export default function ContentPage() {
  const router = useRouter()
  const supabase = createClient()
  const [items, setItems] = useState<ContentItem[]>([])
  const [accounts, setAccounts] = useState<ContentAccount[]>([])
  const [contentTypeFilter, setContentTypeFilter] = useState<ContentTypeFilter>('all')
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all')
  const [accountFilter, setAccountFilter] = useState<string | 'all'>('all')
  const [isSelectMode, setIsSelectMode] = useState(false)
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([])
  const [isCombinedAnalysisOpen, setIsCombinedAnalysisOpen] = useState(false)
  const [savedContentIds, setSavedContentIds] = useState<string[]>([])

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: contentRows } = await supabase
        .from('content_items')
        .select('*, content_stats(*), carousel_slides(*), tracked_accounts(username, display_name, avatar_url, platform)')
        .eq('user_id', user.id)
        .order('published_at', { ascending: false })

      const { data: accountRows } = await supabase
        .from('tracked_accounts')
        .select('*')
        .eq('user_id', user.id)

      const { data: watchlistRows } = await supabase
        .from('watchlist_items')
        .select('content_item_id')
        .eq('user_id', user.id)

      if (contentRows) {
        const parsed: typeof items = []
        for (const row of contentRows) {
          try {
            parsed.push(toContentItem(row))
          } catch (e) {
            console.error('Failed to parse content item:', row.id, e)
          }
        }
        setItems(parsed)
      }
      if (accountRows) setAccounts(accountRows.map(toContentAccount))
      if (watchlistRows) setSavedContentIds(watchlistRows.map((w) => w.content_item_id))
    }
    fetchData()
  }, [])

  const handleToggleSelectMode = () => {
    setIsSelectMode((prev) => !prev)
    setSelectedItemIds([])
  }

  const handleToggleItemSelection = (itemId: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    )
  }

  const combinedAnalysis = useMemo((): CombinedContentAnalysis | null => {
    if (selectedItemIds.length < 2) return null
    const selected = items.filter((i) => selectedItemIds.includes(i.id))
    if (selected.length < 2) return null

    const avgStats: ContentStats = {
      likes: Math.round(selected.reduce((sum, i) => sum + i.stats.likes, 0) / selected.length),
      comments: Math.round(selected.reduce((sum, i) => sum + i.stats.comments, 0) / selected.length),
      shares: Math.round(selected.reduce((sum, i) => sum + i.stats.shares, 0) / selected.length),
      engagementRate: parseFloat((selected.reduce((sum, i) => sum + i.stats.engagementRate, 0) / selected.length).toFixed(2)),
      reach: Math.round(selected.reduce((sum, i) => sum + i.stats.reach, 0) / selected.length),
      impressions: Math.round(selected.reduce((sum, i) => sum + i.stats.impressions, 0) / selected.length),
      postTime: '',
      bestPerformingTime: selected[0].stats.bestPerformingTime,
      daysSincePosted: Math.round(selected.reduce((sum, i) => sum + i.stats.daysSincePosted, 0) / selected.length),
    }

    const mostEngaged = selected.reduce((best, i) => i.stats.engagementRate > best.stats.engagementRate ? i : best)
    const leastEngaged = selected.reduce((worst, i) => i.stats.engagementRate < worst.stats.engagementRate ? i : worst)

    return { selectedCount: selected.length, averageStats: avgStats, mostEngaged, leastEngaged }
  }, [selectedItemIds, items])

  const handleSaveToWatchlist = async (contentId: string) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    if (savedContentIds.includes(contentId)) {
      await supabase.from('watchlist_items').delete().eq('user_id', user.id).eq('content_item_id', contentId)
      setSavedContentIds((prev) => prev.filter((id) => id !== contentId))
    } else {
      await supabase.from('watchlist_items').insert({ user_id: user.id, content_item_id: contentId })
      setSavedContentIds((prev) => [...prev, contentId])
    }
  }

  return (
    <ContentScreen
      items={items}
      accounts={accounts}
      contentTypeFilter={contentTypeFilter}
      platformFilter={platformFilter}
      accountFilter={accountFilter}
      isSelectMode={isSelectMode}
      selectedItemIds={selectedItemIds}
      isCombinedAnalysisOpen={isCombinedAnalysisOpen}
      combinedAnalysis={combinedAnalysis}
      savedContentIds={savedContentIds}
      onFilterContentType={setContentTypeFilter}
      onFilterPlatform={setPlatformFilter}
      onFilterAccount={setAccountFilter}
      onToggleSelectMode={handleToggleSelectMode}
      onToggleItemSelection={handleToggleItemSelection}
      onSelectAll={() => setSelectedItemIds(items.map((i) => i.id))}
      onClearSelection={() => setSelectedItemIds([])}
      onOpenCombinedAnalysis={() => setIsCombinedAnalysisOpen(true)}
      onCloseCombinedAnalysis={() => setIsCombinedAnalysisOpen(false)}
      onOpenItemDetail={(itemId) => router.push(`/content/${itemId}`)}
      onSaveToWatchlist={handleSaveToWatchlist}
    />
  )
}
