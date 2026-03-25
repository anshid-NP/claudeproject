import { Image, Film, Images } from 'lucide-react'
import type { ContentItem } from '../types'

interface ContentCardProps {
  item: ContentItem
  showEngagement?: boolean
  showTime?: boolean
  onClick?: () => void
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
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

const typeIcon = {
  post: Image,
  video: Film,
  carousel: Images,
}

const platformConfig: Record<string, { bg: string; icon: string }> = {
  instagram: { bg: 'bg-gradient-to-br from-purple-500 to-pink-500', icon: 'IG' },
  tiktok: { bg: 'bg-slate-900 dark:bg-white', icon: 'TK' },
  twitter: { bg: 'bg-sky-500', icon: 'X' },
}

export function ContentCard({ item, showEngagement, showTime, onClick }: ContentCardProps) {
  const TypeIcon = typeIcon[item.type]
  const platform = platformConfig[item.platform] || platformConfig.twitter

  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-indigo-200 dark:hover:border-indigo-900 hover:shadow-md hover:shadow-indigo-500/5 transition-all duration-200 text-left group"
    >
      {/* Thumbnail */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={item.thumbnailUrl}
          alt={item.caption}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Type badge */}
        <div className="absolute top-2 left-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-black/50 backdrop-blur-sm text-white">
            <TypeIcon className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Platform badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`inline-flex items-center justify-center w-5 h-5 rounded-md ${platform.bg} text-white text-[7px] font-bold`}
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <span className={item.platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{platform.icon}</span>
          </span>
        </div>

        {/* Engagement badge */}
        {showEngagement && (
          <div className="absolute bottom-2 right-2">
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-emerald-500/90 text-white text-[10px] font-bold tabular-nums"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {item.engagementRate}%
            </span>
          </div>
        )}

        {/* Time badge */}
        {showTime && (
          <div className="absolute bottom-2 right-2">
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-black/50 backdrop-blur-sm text-white text-[10px] font-medium"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {relativeTime(item.publishedAt)}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-2.5">
        <p
          className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-2"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {item.caption}
        </p>
        <div className="flex items-center gap-1.5">
          <img
            src={item.accountAvatar}
            alt={item.accountUsername}
            className="w-4 h-4 rounded-full object-cover"
          />
          <span
            className="text-[10px] text-slate-500 dark:text-slate-400 truncate"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            @{item.accountUsername}
          </span>
        </div>
      </div>
    </button>
  )
}
