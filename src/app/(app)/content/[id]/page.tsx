'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ContentDetailPage } from '@/components/content'
import { createClient } from '@/lib/supabase/client'
import { toContentItem } from '@/lib/supabase/transforms'
import { proxyImageUrl } from '@/lib/utils'
import type { ContentItem, ContentAccount } from '@/components/content/types'

export default function ContentDetailRoute() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const supabase = createClient()

  const [item, setItem] = useState<ContentItem | null>(null)
  const [account, setAccount] = useState<ContentAccount | undefined>(undefined)
  const [isSaved, setIsSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: contentRow } = await supabase
        .from('content_items')
        .select('*, content_stats(*), carousel_slides(*), tracked_accounts(username, display_name, avatar_url, platform)')
        .eq('id', id)
        .single()

      if (contentRow) {
        setItem(toContentItem(contentRow))
        if (contentRow.tracked_accounts) {
          setAccount({
            id: contentRow.tracked_account_id,
            username: contentRow.tracked_accounts.username,
            displayName: contentRow.tracked_accounts.display_name,
            avatar: proxyImageUrl(contentRow.tracked_accounts.avatar_url) || '',
            platform: contentRow.tracked_accounts.platform,
          })
        }
      }

      const { data: watchlistRow } = await supabase
        .from('watchlist_items')
        .select('id')
        .eq('user_id', user.id)
        .eq('content_item_id', id)
        .maybeSingle()

      setIsSaved(!!watchlistRow)
      setLoading(false)
    }
    fetchData()
  }, [id])

  const handleSaveToWatchlist = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user || !item) return

    if (isSaved) {
      await supabase.from('watchlist_items').delete().eq('user_id', user.id).eq('content_item_id', item.id)
      setIsSaved(false)
    } else {
      await supabase.from('watchlist_items').insert({ user_id: user.id, content_item_id: item.id })
      setIsSaved(true)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-sm text-slate-500 dark:text-slate-400">Loading...</div>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white font-heading mb-2">Content not found</h1>
          <button
            onClick={() => router.push('/content')}
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
          >
            Back to Content
          </button>
        </div>
      </div>
    )
  }

  return (
    <ContentDetailPage
      item={item}
      account={account}
      onBack={() => router.push('/content')}
      isSaved={isSaved}
      onSaveToWatchlist={handleSaveToWatchlist}
    />
  )
}
