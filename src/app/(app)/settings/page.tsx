'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { SettingsScreen } from '@/components/settings'
import { createClient } from '@/lib/supabase/client'
import { useTheme } from '@/components/ThemeProvider'
import type { SettingsTab, Theme, PasswordChangeForm } from '@/components/settings/types'

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState<SettingsTab>('appearance')
  const [passwordForm, setPasswordForm] = useState<PasswordChangeForm>({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  })
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleUpdatePasswordField = (field: keyof PasswordChangeForm, value: string) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => { const next = { ...prev }; delete next[field]; return next })
  }

  const handleChangePassword = async () => {
    const newErrors: Record<string, string> = {}
    if (!passwordForm.currentPassword) newErrors.currentPassword = 'Current password is required'
    if (!passwordForm.newPassword) newErrors.newPassword = 'New password is required'
    else if (passwordForm.newPassword.length < 8) newErrors.newPassword = 'Password must be at least 8 characters'
    if (!passwordForm.confirmNewPassword) newErrors.confirmNewPassword = 'Please confirm your new password'
    else if (passwordForm.newPassword !== passwordForm.confirmNewPassword) newErrors.confirmNewPassword = 'Passwords do not match'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.email) {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: passwordForm.currentPassword,
      })
      if (signInError) {
        setIsSaving(false)
        setErrors({ currentPassword: 'Current password is incorrect' })
        return
      }
    }

    const { error } = await supabase.auth.updateUser({ password: passwordForm.newPassword })
    setIsSaving(false)

    if (error) {
      setErrors({ newPassword: error.message })
      return
    }
    setPasswordForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' })
    setErrors({})
  }

  const handleConfirmDelete = async () => {
    setIsDeleteConfirmOpen(false)
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <SettingsScreen
      activeTab={activeTab}
      appearance={{ theme: theme as Theme }}
      passwordForm={passwordForm}
      isDeleteConfirmOpen={isDeleteConfirmOpen}
      isSaving={isSaving}
      errors={errors}
      onChangeTab={setActiveTab}
      onChangeTheme={(t) => setTheme(t)}
      onUpdatePasswordField={handleUpdatePasswordField}
      onChangePassword={handleChangePassword}
      onRequestDeleteAccount={() => setIsDeleteConfirmOpen(true)}
      onConfirmDeleteAccount={handleConfirmDelete}
      onCancelDeleteAccount={() => setIsDeleteConfirmOpen(false)}
    />
  )
}
