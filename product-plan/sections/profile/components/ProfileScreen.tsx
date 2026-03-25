import { MapPin, Calendar, Mail, ChevronRight, ImagePlus, UserPlus, Pause, Play, Pencil, Camera, X, Loader2 } from 'lucide-react'
import type { ProfileProps, ActivityEventType, EditableProfileFields } from '../types'

const platformConfig: Record<string, { bg: string; icon: string }> = {
  instagram: { bg: 'bg-gradient-to-br from-purple-500 to-pink-500', icon: 'IG' },
  tiktok: { bg: 'bg-slate-900 dark:bg-white', icon: 'TK' },
  twitter: { bg: 'bg-sky-500', icon: 'X' },
}

const activityIcons: Record<ActivityEventType, { icon: typeof ImagePlus; color: string }> = {
  new_post: { icon: ImagePlus, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' },
  account_added: { icon: UserPlus, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' },
  account_paused: { icon: Pause, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
  account_resumed: { icon: Play, color: 'text-sky-500 bg-sky-50 dark:bg-sky-900/20' },
}

function relativeTime(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

export function ProfileScreen({
  user,
  trackedAccounts,
  recentActivity,
  isEditing = false,
  editForm,
  isSaving = false,
  errors = {},
  onViewAllAccounts,
  onNavigateToDashboard,
  onEditProfile,
  onUpdateField,
  onUploadAvatar,
  onSaveProfile,
  onCancelEdit,
}: ProfileProps) {
  const memberDate = new Date(user.memberSince).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Left column: Profile info */}
          <div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              {/* Avatar */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative mb-4">
                  <img
                    src={user.avatar}
                    alt={user.fullName}
                    className="w-24 h-24 rounded-full object-cover ring-4 ring-slate-100 dark:ring-slate-800"
                  />
                  {isEditing && (
                    <button
                      onClick={onUploadAvatar}
                      className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center transition-opacity hover:bg-black/50"
                    >
                      <Camera className="w-5 h-5 text-white" />
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <input
                    type="text"
                    value={editForm?.fullName ?? user.fullName}
                    onChange={(e) => onUpdateField?.('fullName', e.target.value)}
                    className="w-full text-center text-xl font-bold text-slate-900 dark:text-white bg-transparent border-b-2 border-indigo-500 focus:outline-none pb-1"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  />
                ) : (
                  <h1
                    className="text-xl font-bold text-slate-900 dark:text-white text-center"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    {user.fullName}
                  </h1>
                )}
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{errors.fullName}</p>
                )}
              </div>

              {/* Bio */}
              {isEditing ? (
                <div className="mb-6">
                  <textarea
                    value={editForm?.bio ?? user.bio}
                    onChange={(e) => onUpdateField?.('bio', e.target.value)}
                    rows={3}
                    placeholder="Write a short bio..."
                    className="w-full text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-center bg-transparent border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    style={{ fontFamily: 'Inter, sans-serif', resize: 'none' }}
                  />
                </div>
              ) : user.bio ? (
                <p
                  className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-center mb-6"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {user.bio}
                </p>
              ) : null}

              {/* Info rows */}
              <div className="space-y-3 mb-6">
                {isEditing ? (
                  <>
                    <EditableInfoRow
                      icon={<Mail className="w-4 h-4" />}
                      value={editForm?.email ?? user.email}
                      type="email"
                      error={errors.email}
                      onChange={(v) => onUpdateField?.('email', v)}
                    />
                    <EditableInfoRow
                      icon={<MapPin className="w-4 h-4" />}
                      value={editForm?.location ?? user.location}
                      placeholder="Add location"
                      onChange={(v) => onUpdateField?.('location', v)}
                    />
                    <InfoRow icon={<Calendar className="w-4 h-4" />} text={`Member since ${memberDate}`} />
                  </>
                ) : (
                  <>
                    <InfoRow icon={<Mail className="w-4 h-4" />} text={user.email} />
                    {user.location && (
                      <InfoRow icon={<MapPin className="w-4 h-4" />} text={user.location} />
                    )}
                    <InfoRow icon={<Calendar className="w-4 h-4" />} text={`Member since ${memberDate}`} />
                  </>
                )}
              </div>

              {/* Action buttons */}
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={onCancelEdit}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                  <button
                    onClick={onSaveProfile}
                    disabled={isSaving}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {isSaving ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...</> : 'Save'}
                  </button>
                </div>
              ) : (
                <button
                  onClick={onEditProfile}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {/* Right column: Tracked accounts + Activity */}
          <div className="min-w-0 space-y-6">
            {/* Tracked Accounts */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2
                  className="text-sm font-semibold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  Tracked Accounts
                </h2>
                <button
                  onClick={onViewAllAccounts}
                  className="flex items-center gap-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  View all <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1">
                {trackedAccounts.map((account) => {
                  const platform = platformConfig[account.platform] || platformConfig.twitter
                  return (
                    <div
                      key={account.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <img
                        src={account.avatar}
                        alt={account.displayName}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-sm font-medium text-slate-900 dark:text-white truncate"
                          style={{ fontFamily: 'Manrope, sans-serif' }}
                        >
                          {account.displayName}
                        </p>
                        <p
                          className="text-xs text-slate-500 dark:text-slate-400 truncate"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          @{account.username}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-md ${platform.bg} text-white text-[8px] font-bold flex-shrink-0`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <span className={account.platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{platform.icon}</span>
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2
                  className="text-sm font-semibold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  Recent Activity
                </h2>
                <button
                  onClick={onNavigateToDashboard}
                  className="flex items-center gap-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  View all <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1">
                {recentActivity.map((event) => {
                  const config = activityIcons[event.type]
                  const Icon = config.icon
                  return (
                    <div
                      key={event.id}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center ${config.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {event.message}
                        </p>
                        <p
                          className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {relativeTime(event.timestamp)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-slate-400 dark:text-slate-500">{icon}</span>
      <span
        className="text-sm text-slate-600 dark:text-slate-400"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {text}
      </span>
    </div>
  )
}

function EditableInfoRow({
  icon,
  value,
  type = 'text',
  placeholder,
  error,
  onChange,
}: {
  icon: React.ReactNode
  value: string
  type?: string
  placeholder?: string
  error?: string
  onChange?: (value: string) => void
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="text-slate-400 dark:text-slate-500">{icon}</span>
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          className="flex-1 text-sm text-slate-600 dark:text-slate-400 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:outline-none pb-0.5"
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
      </div>
      {error && (
        <p className="text-xs text-red-500 ml-7 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{error}</p>
      )}
    </div>
  )
}
