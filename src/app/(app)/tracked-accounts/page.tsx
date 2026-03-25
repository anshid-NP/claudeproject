'use client'

import { useState, useEffect } from 'react'
import { TrackedAccountsScreen } from '@/components/tracked-accounts'
import { createClient } from '@/lib/supabase/client'
import { toTrackedAccount } from '@/lib/supabase/transforms'
import type {
  TrackedAccount,
  ViewMode,
  PlatformFilter,
  StatusFilter,
  AddAccountForm,
} from '@/components/tracked-accounts/types'

export default function TrackedAccountsPage() {
  const supabase = createClient()
  const [accounts, setAccounts] = useState<TrackedAccount[]>([])
  const [viewMode, setViewMode] = useState<ViewMode>('cards')
  const [searchQuery, setSearchQuery] = useState('')
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isRemoveConfirmOpen, setIsRemoveConfirmOpen] = useState(false)
  const [accountToRemove, setAccountToRemove] = useState<TrackedAccount | null>(null)

  const fetchAccounts = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase
      .from('tracked_accounts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (data) setAccounts(data.map(toTrackedAccount))
  }

  useEffect(() => { fetchAccounts() }, [])

  const handleAddAccount = async (form: AddAccountForm) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: newAccount, error } = await supabase.from('tracked_accounts').insert({
      user_id: user.id,
      username: form.username,
      display_name: form.username,
      platform: form.platform,
      avatar_url: `https://i.pravatar.cc/150?u=${form.username}`,
    }).select('id').single()

    if (!error && newAccount) {
      // Log activity
      await supabase.from('activity_events').insert({
        user_id: user.id,
        type: 'account_added',
        message: `Started tracking @${form.username} on ${form.platform.charAt(0).toUpperCase() + form.platform.slice(1)}`,
      })
      await fetchAccounts()
      setIsAddModalOpen(false)

      // Trigger scraping in the background
      fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId: newAccount.id }),
      }).then(async (res) => {
        if (res.ok) {
          // Refresh accounts to show updated profile data & post count
          await fetchAccounts()
        }
      }).catch(console.error)
    }
  }

  const handlePause = async (id: string) => {
    const account = accounts.find((a) => a.id === id)
    await supabase.from('tracked_accounts').update({ status: 'paused' }).eq('id', id)
    if (account) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase.from('activity_events').insert({
          user_id: user.id, type: 'account_paused',
          message: `Tracking paused for @${account.username}`,
        })
      }
    }
    await fetchAccounts()
  }

  const handleResume = async (id: string) => {
    const account = accounts.find((a) => a.id === id)
    await supabase.from('tracked_accounts').update({ status: 'active' }).eq('id', id)
    if (account) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase.from('activity_events').insert({
          user_id: user.id, type: 'account_resumed',
          message: `Tracking resumed for @${account.username}`,
        })
      }
    }
    await fetchAccounts()
  }

  const handleRescrape = async (accountId: string) => {
    // Delete existing content for this account, then re-scrape
    await supabase.from('content_items').delete().eq('tracked_account_id', accountId)

    fetch('/api/scrape', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountId }),
    }).then(async (res) => {
      if (res.ok) await fetchAccounts()
    }).catch(console.error)
  }

  const handleRequestRemove = (account: TrackedAccount) => {
    setAccountToRemove(account)
    setIsRemoveConfirmOpen(true)
  }

  const handleConfirmRemove = async (id: string) => {
    await supabase.from('tracked_accounts').delete().eq('id', id)
    await fetchAccounts()
    setIsRemoveConfirmOpen(false)
    setAccountToRemove(null)
  }

  const handleCancelRemove = () => {
    setIsRemoveConfirmOpen(false)
    setAccountToRemove(null)
  }

  return (
    <TrackedAccountsScreen
      accounts={accounts}
      viewMode={viewMode}
      searchQuery={searchQuery}
      platformFilter={platformFilter}
      statusFilter={statusFilter}
      isAddModalOpen={isAddModalOpen}
      isRemoveConfirmOpen={isRemoveConfirmOpen}
      accountToRemove={accountToRemove}
      isLoading={false}
      onChangeViewMode={setViewMode}
      onSearch={setSearchQuery}
      onFilterPlatform={setPlatformFilter}
      onFilterStatus={setStatusFilter}
      onOpenAddModal={() => setIsAddModalOpen(true)}
      onCloseAddModal={() => setIsAddModalOpen(false)}
      onAddAccount={handleAddAccount}
      onPauseAccount={handlePause}
      onResumeAccount={handleResume}
      onEditAccount={(id, form) => console.log('Edit account', id, form)}
      onRescrapeAccount={handleRescrape}
      onRequestRemove={handleRequestRemove}
      onConfirmRemove={handleConfirmRemove}
      onCancelRemove={handleCancelRemove}
    />
  )
}
