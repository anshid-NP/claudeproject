'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { WatchlistScreen } from '@/components/watchlist'
import { createClient } from '@/lib/supabase/client'
import { toWatchlistGroup, toWatchlistItem, toContentItem, toContentAccount } from '@/lib/supabase/transforms'
import type { WatchlistGroup, WatchlistItem, WatchlistGroupFilter } from '@/components/watchlist/types'
import type { ContentItem, ContentAccount } from '@/components/content/types'

export default function WatchlistPage() {
  const router = useRouter()
  const supabase = createClient()
  const [groups, setGroups] = useState<WatchlistGroup[]>([])
  const [items, setItems] = useState<WatchlistItem[]>([])
  const [contentItems, setContentItems] = useState<ContentItem[]>([])
  const [accounts, setAccounts] = useState<ContentAccount[]>([])
  const [activeGroupFilter, setActiveGroupFilter] = useState<WatchlistGroupFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const [isCreateGroupModalOpen, setIsCreateGroupModalOpen] = useState(false)
  const [isEditGroupModalOpen, setIsEditGroupModalOpen] = useState(false)
  const [editingGroup, setEditingGroup] = useState<WatchlistGroup | null>(null)
  const [isDeleteGroupConfirmOpen, setIsDeleteGroupConfirmOpen] = useState(false)
  const [deletingGroup, setDeletingGroup] = useState<WatchlistGroup | null>(null)

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const [groupsRes, itemsRes, contentRes, accountsRes] = await Promise.all([
      supabase.from('watchlist_groups').select('*').eq('user_id', user.id).order('created_at'),
      supabase.from('watchlist_items').select('*').eq('user_id', user.id).order('saved_at', { ascending: false }),
      supabase.from('content_items').select('*, content_stats(*), carousel_slides(*), tracked_accounts(username, display_name, avatar_url, platform)').eq('user_id', user.id),
      supabase.from('tracked_accounts').select('*').eq('user_id', user.id),
    ])

    if (groupsRes.data) setGroups(groupsRes.data.map(toWatchlistGroup))
    if (itemsRes.data) setItems(itemsRes.data.map(toWatchlistItem))
    if (contentRes.data) setContentItems(contentRes.data.flatMap((row) => { try { return [toContentItem(row)] } catch { return [] } }))
    if (accountsRes.data) setAccounts(accountsRes.data.map(toContentAccount))
  }

  useEffect(() => { fetchData() }, [])

  const handleCreateGroup = async (name: string, color: string) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('watchlist_groups').insert({ user_id: user.id, name, color })
    await fetchData()
    setIsCreateGroupModalOpen(false)
  }

  const handleUpdateGroup = async (groupId: string, name: string, color: string) => {
    await supabase.from('watchlist_groups').update({ name, color }).eq('id', groupId)
    await fetchData()
    setIsEditGroupModalOpen(false)
    setEditingGroup(null)
  }

  const handleDeleteGroup = async (groupId: string) => {
    // Items become ungrouped (group_id set to null via ON DELETE SET NULL)
    await supabase.from('watchlist_groups').delete().eq('id', groupId)
    await fetchData()
    setIsDeleteGroupConfirmOpen(false)
    setDeletingGroup(null)
    if (activeGroupFilter === groupId) setActiveGroupFilter('all')
  }

  const handleRemoveFromWatchlist = async (watchlistItemId: string) => {
    await supabase.from('watchlist_items').delete().eq('id', watchlistItemId)
    await fetchData()
  }

  const handleMoveToGroup = async (watchlistItemId: string, groupId: string | null) => {
    await supabase.from('watchlist_items').update({ group_id: groupId }).eq('id', watchlistItemId)
    await fetchData()
  }

  return (
    <WatchlistScreen
      watchlistItems={items}
      groups={groups}
      contentItems={contentItems}
      accounts={accounts}
      activeGroupFilter={activeGroupFilter}
      searchQuery={searchQuery}
      isCreateGroupModalOpen={isCreateGroupModalOpen}
      isEditGroupModalOpen={isEditGroupModalOpen}
      editingGroup={editingGroup}
      isDeleteGroupConfirmOpen={isDeleteGroupConfirmOpen}
      deletingGroup={deletingGroup}
      onFilterGroup={setActiveGroupFilter}
      onSearch={setSearchQuery}
      onRemoveFromWatchlist={handleRemoveFromWatchlist}
      onMoveToGroup={handleMoveToGroup}
      onOpenCreateGroup={() => setIsCreateGroupModalOpen(true)}
      onCloseCreateGroup={() => setIsCreateGroupModalOpen(false)}
      onCreateGroup={handleCreateGroup}
      onOpenEditGroup={(group) => { setEditingGroup(group); setIsEditGroupModalOpen(true) }}
      onCloseEditGroup={() => { setIsEditGroupModalOpen(false); setEditingGroup(null) }}
      onUpdateGroup={handleUpdateGroup}
      onOpenDeleteGroupConfirm={(group) => { setDeletingGroup(group); setIsDeleteGroupConfirmOpen(true) }}
      onCloseDeleteGroupConfirm={() => { setIsDeleteGroupConfirmOpen(false); setDeletingGroup(null) }}
      onDeleteGroup={handleDeleteGroup}
      onOpenItemDetail={(contentId) => router.push(`/content/${contentId}`)}
    />
  )
}
