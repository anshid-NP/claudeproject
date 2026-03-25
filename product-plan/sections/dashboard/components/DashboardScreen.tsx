import { Users, Image, Film, Images, Heart, MessageCircle, Repeat2, TrendingUp, ChevronRight, ChevronLeft, Activity } from 'lucide-react'
import { useRef, useState, useEffect } from 'react'
import type { DashboardProps, ContentItem } from '../types'
import { ContentCard } from './ContentCard'
import { ActivityFeed } from './ActivityFeed'

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

export function DashboardScreen({
  stats,
  topPerforming,
  mostRecent,
  recentActivity,
  onNavigateToContent,
  onNavigateToAccounts,
  onNavigateToSection,
}: DashboardProps) {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1
            className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Dashboard
          </h1>
          <p
            className="mt-1 text-sm text-slate-500 dark:text-slate-400"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Overview of your tracked content and engagement
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <StatCard
            icon={<Users className="w-4 h-4" />}
            label="Accounts"
            value={String(stats.totalAccounts)}
            subtitle={`${stats.activeAccounts} active · ${stats.pausedAccounts} paused`}
            color="text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
            onClick={onNavigateToAccounts}
          />
          <StatCard
            icon={<Image className="w-4 h-4" />}
            label="Content"
            value={formatCount(stats.totalPosts + stats.totalVideos + stats.totalCarousels)}
            subtitle={`${stats.totalPosts}P · ${stats.totalVideos}V · ${stats.totalCarousels}C`}
            color="text-violet-500 bg-violet-50 dark:bg-violet-900/20"
          />
          <StatCard
            icon={<Heart className="w-4 h-4" />}
            label="Likes"
            value={formatCount(stats.totalLikes)}
            color="text-rose-500 bg-rose-50 dark:bg-rose-900/20"
          />
          <StatCard
            icon={<MessageCircle className="w-4 h-4" />}
            label="Comments"
            value={formatCount(stats.totalComments)}
            color="text-sky-500 bg-sky-50 dark:bg-sky-900/20"
          />
          <StatCard
            icon={<Repeat2 className="w-4 h-4" />}
            label="Shares"
            value={formatCount(stats.totalShares)}
            color="text-amber-500 bg-amber-50 dark:bg-amber-900/20"
          />
          <StatCard
            icon={<TrendingUp className="w-4 h-4" />}
            label="Avg. Engagement"
            value={`${stats.averageEngagementRate}%`}
            color="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
          />
        </div>

        {/* Main content area */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Content rows */}
          <div className="flex-1 min-w-0 space-y-8">
            {/* Top Performing */}
            <ContentScrollRow
              title="Top Performing"
              icon={<TrendingUp className="w-4 h-4 text-emerald-500" />}
              items={topPerforming}
              showEngagement
              onClickItem={onNavigateToContent}
            />

            {/* Most Recent */}
            <ContentScrollRow
              title="Most Recent"
              icon={<Activity className="w-4 h-4 text-indigo-500" />}
              items={mostRecent}
              showTime
              onClickItem={onNavigateToContent}
            />
          </div>

          {/* Right: Activity feed */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-slate-500" />
                <h2
                  className="text-sm font-semibold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  Recent Activity
                </h2>
              </div>
              <ActivityFeed events={recentActivity} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  subtitle,
  color,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  value: string
  subtitle?: string
  color: string
  onClick?: () => void
}) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      onClick={onClick}
      className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-left transition-all ${
        onClick ? 'hover:border-indigo-200 dark:hover:border-indigo-900 hover:shadow-md cursor-pointer' : ''
      }`}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${color}`}>
        {icon}
      </div>
      <p
        className="text-xl font-bold text-slate-900 dark:text-white tabular-nums"
        style={{ fontFamily: 'Manrope, sans-serif' }}
      >
        {value}
      </p>
      <p
        className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {label}
      </p>
      {subtitle && (
        <p
          className="text-[10px] text-slate-400 dark:text-slate-500 mt-1"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {subtitle}
        </p>
      )}
    </Tag>
  )
}

function ContentScrollRow({
  title,
  icon,
  items,
  showEngagement,
  showTime,
  onClickItem,
}: {
  title: string
  icon: React.ReactNode
  items: ContentItem[]
  showEngagement?: boolean
  showTime?: boolean
  onClickItem?: (item: ContentItem) => void
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  useEffect(() => {
    updateScrollState()
    const el = scrollRef.current
    if (el) {
      el.addEventListener('scroll', updateScrollState, { passive: true })
      return () => el.removeEventListener('scroll', updateScrollState)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = el.clientWidth * 0.75
    el.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon}
          <h2
            className="text-sm font-semibold text-slate-900 dark:text-white"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            {title}
          </h2>
        </div>
        <button
          className="flex items-center gap-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          View all <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative">
        {/* Left arrow */}
        {canScrollLeft && (
          <div className="absolute left-0 top-0 bottom-2 z-10 flex items-center" style={{ width: 56 }}>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent dark:from-slate-950 dark:via-slate-950/80" />
            <button
              onClick={() => scroll('left')}
              className="relative z-10 ml-1 w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-2 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              showEngagement={showEngagement}
              showTime={showTime}
              onClick={() => onClickItem?.(item)}
            />
          ))}
        </div>

        {/* Right arrow */}
        {canScrollRight && (
          <div className="absolute right-0 top-0 bottom-2 z-10 flex items-center justify-end" style={{ width: 56 }}>
            <div className="absolute inset-0 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent dark:from-slate-950 dark:via-slate-950/80" />
            <button
              onClick={() => scroll('right')}
              className="relative z-10 mr-1 w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
