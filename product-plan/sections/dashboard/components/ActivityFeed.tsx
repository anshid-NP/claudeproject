import { ImagePlus, UserPlus, Pause, Play } from 'lucide-react'
import type { ActivityEvent, ActivityEventType } from '../types'

interface ActivityFeedProps {
  events: ActivityEvent[]
}

const eventConfig: Record<ActivityEventType, { icon: typeof ImagePlus; color: string }> = {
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

export function ActivityFeed({ events }: ActivityFeedProps) {
  return (
    <div className="space-y-1">
      {events.map((event) => {
        const config = eventConfig[event.type]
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
  )
}
