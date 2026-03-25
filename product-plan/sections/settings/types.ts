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

  /** Switch active tab */
  onChangeTab?: (tab: SettingsTab) => void
  /** Change theme */
  onChangeTheme?: (theme: Theme) => void
  /** Update a password form field */
  onUpdatePasswordField?: (field: keyof PasswordChangeForm, value: string) => void
  /** Submit password change */
  onChangePassword?: () => void
  /** Open delete account confirmation */
  onRequestDeleteAccount?: () => void
  /** Confirm account deletion */
  onConfirmDeleteAccount?: () => void
  /** Cancel account deletion */
  onCancelDeleteAccount?: () => void
}
