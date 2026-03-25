/** Settings tab identifiers */
export type SettingsTab = 'appearance' | 'account'

/** Theme options */
export type Theme = 'light' | 'dark' | 'system'

/** Appearance preferences */
export interface AppearanceSettings {
  theme: Theme
}

/** Password change form data */
export interface PasswordChangeForm {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}

export interface SettingsProps {
  activeTab: SettingsTab
  appearance: AppearanceSettings
  passwordForm: PasswordChangeForm
  isDeleteConfirmOpen: boolean
  isSaving: boolean
  errors: Record<string, string>

  onChangeTab?: (tab: SettingsTab) => void
  onChangeTheme?: (theme: Theme) => void
  onUpdatePasswordField?: (field: keyof PasswordChangeForm, value: string) => void
  onChangePassword?: () => void
  onRequestDeleteAccount?: () => void
  onConfirmDeleteAccount?: () => void
  onCancelDeleteAccount?: () => void
}
