import { X, Heart, MessageCircle, Repeat2, Eye, BarChart3, TrendingUp, Clock, Trophy, TrendingDown } from 'lucide-react'
import type { CombinedContentAnalysis, ContentItem, ContentAccount } from '../types'

interface CombinedAnalysisModalProps {
  isOpen: boolean
  analysis: CombinedContentAnalysis | null
  accounts: ContentAccount[]
  onClose?: () => void
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

function getItemThumbnail(item: ContentItem): string | null {
  if (item.contentType === 'photo') return item.imageUrl
  if (item.contentType === 'video') return item.thumbnailUrl
  if (item.contentType === 'carousel') return item.slides[0]?.url || null
  return null
}

export function CombinedAnalysisModal({ isOpen, analysis, accounts, onClose }: CombinedAnalysisModalProps) {
  if (!isOpen || !analysis) return null

  const findAccount = (item: ContentItem) => accounts.find((a) => a.id === item.accountId)
  const avg = analysis.averageStats

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Combined Analysis
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>
              {analysis.selectedCount} items selected
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Average stats */}
          <div>
            <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
              Average Statistics
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              <StatChip icon={<Heart className="w-3.5 h-3.5" />} value={formatCount(avg.likes)} label="Likes" color="text-rose-500" />
              <StatChip icon={<MessageCircle className="w-3.5 h-3.5" />} value={formatCount(avg.comments)} label="Comments" color="text-indigo-500" />
              <StatChip icon={<Repeat2 className="w-3.5 h-3.5" />} value={formatCount(avg.shares)} label="Shares" color="text-sky-500" />
              <StatChip icon={<TrendingUp className="w-3.5 h-3.5" />} value={`${avg.engagementRate}%`} label="Engagement" color="text-emerald-500" />
              <StatChip icon={<Eye className="w-3.5 h-3.5" />} value={formatCount(avg.reach)} label="Reach" color="text-amber-500" />
              <StatChip icon={<BarChart3 className="w-3.5 h-3.5" />} value={formatCount(avg.impressions)} label="Impressions" color="text-violet-500" />
              <StatChip icon={<Clock className="w-3.5 h-3.5" />} value={avg.bestPerformingTime} label="Best Time" color="text-emerald-500" />
            </div>
          </div>

          {/* Most engaged */}
          <PostStatSection
            title="Most Engaged"
            icon={<Trophy className="w-4 h-4 text-amber-500" />}
            item={analysis.mostEngaged}
            account={findAccount(analysis.mostEngaged)}
          />

          {/* Least engaged */}
          <PostStatSection
            title="Least Engaged"
            icon={<TrendingDown className="w-4 h-4 text-slate-400" />}
            item={analysis.leastEngaged}
            account={findAccount(analysis.leastEngaged)}
          />
        </div>
      </div>
    </div>
  )
}

function StatChip({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 px-3 py-2.5">
      <div className={`${color} mb-1`}>{icon}</div>
      <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
      <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
    </div>
  )
}

function PostStatSection({ title, icon, item, account }: { title: string; icon: React.ReactNode; item: ContentItem; account: ContentAccount | undefined }) {
  const thumbnail = getItemThumbnail(item)
  const stats = item.stats

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>
          {title}
        </h3>
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex gap-3 mb-3">
          {thumbnail && (
            <img src={thumbnail} alt="" className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {account && <img src={account.avatar} alt="" className="w-5 h-5 rounded-full" />}
              <span className="text-xs text-slate-500 dark:text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>@{account?.username}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 capitalize" style={{ fontFamily: 'Inter, sans-serif' }}>{item.contentType}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2" style={{ fontFamily: 'Inter, sans-serif' }}>{item.caption}</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          <MiniStat value={formatCount(stats.likes)} label="Likes" />
          <MiniStat value={formatCount(stats.comments)} label="Comments" />
          <MiniStat value={formatCount(stats.shares)} label="Shares" />
          <MiniStat value={`${stats.engagementRate}%`} label="Engagement" />
          <MiniStat value={formatCount(stats.reach)} label="Reach" />
          <MiniStat value={formatCount(stats.impressions)} label="Impressions" />
          <MiniStat value={stats.postTime} label="Posted At" />
          <MiniStat value={stats.bestPerformingTime} label="Best Time" />
        </div>
      </div>
    </div>
  )
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold text-slate-900 dark:text-white tabular-nums" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
      <p className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
    </div>
  )
}
