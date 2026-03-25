import { Palette, Shield, Sun, Moon, Monitor, AlertTriangle, Loader2, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type {
  SettingsProps,
  SettingsTab,
  Theme,
  PasswordChangeForm,
} from '../types'

const tabs: { id: SettingsTab; label: string; icon: typeof Palette }[] = [
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'account', label: 'Account', icon: Shield },
]

const themeOptions: { value: Theme; label: string; icon: typeof Sun; description: string }[] = [
  { value: 'light', label: 'Light', icon: Sun, description: 'Always use light mode' },
  { value: 'dark', label: 'Dark', icon: Moon, description: 'Always use dark mode' },
  { value: 'system', label: 'System', icon: Monitor, description: 'Follow your OS setting' },
]

export function SettingsScreen({
  activeTab,
  appearance,
  passwordForm,
  isDeleteConfirmOpen,
  isSaving,
  errors,
  onChangeTab,
  onChangeTheme,
  onUpdatePasswordField,
  onChangePassword,
  onRequestDeleteAccount,
  onConfirmDeleteAccount,
  onCancelDeleteAccount,
}: SettingsProps) {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Page header */}
        <div className="mb-6">
          <h1
            className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Settings
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => onChangeTab?.(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab content */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          {activeTab === 'appearance' && (
            <AppearanceTab
              theme={appearance.theme}
              onChangeTheme={onChangeTheme}
            />
          )}
          {activeTab === 'account' && (
            <AccountTab
              passwordForm={passwordForm}
              isDeleteConfirmOpen={isDeleteConfirmOpen}
              isSaving={isSaving}
              errors={errors}
              onUpdatePasswordField={onUpdatePasswordField}
              onChangePassword={onChangePassword}
              onRequestDeleteAccount={onRequestDeleteAccount}
              onConfirmDeleteAccount={onConfirmDeleteAccount}
              onCancelDeleteAccount={onCancelDeleteAccount}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Appearance Tab ── */

function AppearanceTab({
  theme,
  onChangeTheme,
}: {
  theme: Theme
  onChangeTheme?: (theme: Theme) => void
}) {
  return (
    <div>
      <p
        className="text-sm text-slate-500 dark:text-slate-400 mb-4"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        Choose how ContentRadar looks to you.
      </p>
      <div className="grid grid-cols-3 gap-3">
        {themeOptions.map((opt) => {
          const Icon = opt.icon
          const isActive = theme === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => onChangeTheme?.(opt.value)}
              className={`flex flex-col items-center gap-2 p-5 rounded-xl border-2 transition-all ${
                isActive
                  ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/10'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isActive
                    ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-sm font-medium ${
                  isActive ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-300'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {opt.label}
              </span>
              <span
                className="text-[10px] text-slate-500 dark:text-slate-400 text-center"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {opt.description}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ── Account Tab ── */

function AccountTab({
  passwordForm,
  isDeleteConfirmOpen,
  isSaving,
  errors,
  onUpdatePasswordField,
  onChangePassword,
  onRequestDeleteAccount,
  onConfirmDeleteAccount,
  onCancelDeleteAccount,
}: {
  passwordForm: PasswordChangeForm
  isDeleteConfirmOpen: boolean
  isSaving: boolean
  errors: Record<string, string>
  onUpdatePasswordField?: (field: keyof PasswordChangeForm, value: string) => void
  onChangePassword?: () => void
  onRequestDeleteAccount?: () => void
  onConfirmDeleteAccount?: () => void
  onCancelDeleteAccount?: () => void
}) {
  return (
    <div className="space-y-8">
      {/* Change password */}
      <div>
        <h3
          className="text-sm font-semibold text-slate-900 dark:text-white mb-4"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          Change Password
        </h3>
        <div className="space-y-4">
          <PasswordField
            label="Current Password"
            value={passwordForm.currentPassword}
            error={errors.currentPassword}
            onChange={(v) => onUpdatePasswordField?.('currentPassword', v)}
          />
          <PasswordField
            label="New Password"
            value={passwordForm.newPassword}
            error={errors.newPassword}
            onChange={(v) => onUpdatePasswordField?.('newPassword', v)}
          />
          <PasswordField
            label="Confirm New Password"
            value={passwordForm.confirmNewPassword}
            error={errors.confirmNewPassword}
            onChange={(v) => onUpdatePasswordField?.('confirmNewPassword', v)}
          />
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={onChangePassword}
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
            style={{ fontFamily: 'Inter, sans-serif', paddingLeft: 16, paddingRight: 16 }}
          >
            {isSaving ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Updating...</> : 'Update Password'}
          </button>
        </div>
      </div>

      {/* Danger zone */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-8">
        <h3
          className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          Danger Zone
        </h3>
        <p
          className="text-xs text-slate-500 dark:text-slate-400 mb-4"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Once you delete your account, there is no going back. All tracked accounts, content data, and settings will be permanently removed.
        </p>
        <button
          onClick={onRequestDeleteAccount}
          className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          style={{ fontFamily: 'Inter, sans-serif', paddingLeft: 16, paddingRight: 16 }}
        >
          Delete Account
        </button>
      </div>

      {/* Delete confirmation dialog */}
      {isDeleteConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancelDeleteAccount} />
          <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <h3
              className="text-lg font-bold text-slate-900 dark:text-white mb-2"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Delete Account
            </h3>
            <p
              className="text-sm text-slate-500 dark:text-slate-400 mb-6"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              This action is permanent and cannot be undone. All your data will be deleted.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={onCancelDeleteAccount}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Cancel
              </button>
              <button
                onClick={onConfirmDeleteAccount}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Shared form components ── */

function PasswordField({
  label,
  value,
  error,
  onChange,
}: {
  label: string
  value: string
  error?: string
  onChange?: (value: string) => void
}) {
  const [show, setShow] = useState(false)

  return (
    <div className="space-y-1.5">
      <label
        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full px-4 py-2.5 pr-10 rounded-xl border text-sm transition-colors bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
            error ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'
          }`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && (
        <p className="text-xs text-red-500 dark:text-red-400" style={{ fontFamily: 'Inter, sans-serif' }}>
          {error}
        </p>
      )}
    </div>
  )
}
