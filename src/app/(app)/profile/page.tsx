'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ProfileScreen } from '@/components/profile'
import { createClient } from '@/lib/supabase/client'
import { toUserProfile, toTrackedAccountSummary, toProfileActivityEvent } from '@/lib/supabase/transforms'
import type { EditableProfileFields, UserProfile, TrackedAccountSummary, ActivityEvent } from '@/components/profile/types'

export default function ProfilePage() {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [trackedAccounts, setTrackedAccounts] = useState<TrackedAccountSummary[]>([])
  const [activity, setActivity] = useState<ActivityEvent[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<EditableProfileFields>({ fullName: '', email: '', bio: '', location: '' })
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    async function fetchData() {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (!authUser) return

      const [profileRes, accountsRes, activityRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', authUser.id).single(),
        supabase.from('tracked_accounts').select('*').eq('user_id', authUser.id).order('created_at', { ascending: false }).limit(5),
        supabase.from('activity_events').select('*').eq('user_id', authUser.id).order('timestamp', { ascending: false }).limit(5),
      ])

      if (profileRes.data) setUser(toUserProfile(profileRes.data))
      if (accountsRes.data) setTrackedAccounts(accountsRes.data.map(toTrackedAccountSummary))
      if (activityRes.data) setActivity(activityRes.data.map(toProfileActivityEvent))
    }
    fetchData()
  }, [])

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-sm text-slate-500 dark:text-slate-400">Loading...</div>
      </div>
    )
  }

  const handleEditProfile = () => {
    setEditForm({ fullName: user.fullName, email: user.email, bio: user.bio, location: user.location })
    setErrors({})
    setIsEditing(true)
  }

  const handleUpdateField = (field: keyof EditableProfileFields, value: string) => {
    setEditForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => { const next = { ...prev }; delete next[field]; return next })
  }

  const handleSaveProfile = async () => {
    const newErrors: Record<string, string> = {}
    if (!editForm.fullName.trim()) newErrors.fullName = 'Name is required'
    if (!editForm.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(editForm.email)) newErrors.email = 'Invalid email address'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsSaving(true)
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (authUser) {
      await supabase.from('profiles').update({
        full_name: editForm.fullName.trim(),
        email: editForm.email.trim(),
        bio: editForm.bio.trim(),
        location: editForm.location.trim(),
      }).eq('id', authUser.id)

      setUser((prev) => prev ? {
        ...prev,
        fullName: editForm.fullName.trim(),
        email: editForm.email.trim(),
        bio: editForm.bio.trim(),
        location: editForm.location.trim(),
      } : prev)
    }
    setIsSaving(false)
    setIsEditing(false)
  }

  return (
    <ProfileScreen
      user={user}
      trackedAccounts={trackedAccounts}
      recentActivity={activity}
      isEditing={isEditing}
      editForm={editForm}
      isSaving={isSaving}
      errors={errors}
      onViewAllAccounts={() => router.push('/tracked-accounts')}
      onNavigateToDashboard={() => router.push('/dashboard')}
      onEditProfile={handleEditProfile}
      onUpdateField={handleUpdateField}
      onUploadAvatar={() => console.log('Upload avatar')}
      onSaveProfile={handleSaveProfile}
      onCancelEdit={() => { setIsEditing(false); setErrors({}) }}
    />
  )
}
