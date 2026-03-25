import { useState } from 'react'
import { CheckSquare, X, BarChart3, ImageOff, Image, Video, Layers, TrendingUp, Eye, Calendar, ChevronDown } from 'lucide-react'
import type {
  ContentProps,
  ContentTypeFilter,
  PlatformFilter,
  ContentItem,
  ContentAccount,
} from '../types'
import { ContentCard } from './ContentCard'
import { ContentDetailPage } from './ContentDetailPage'
import { CombinedAnalysisModal } from './CombinedAnalysisModal'

const contentTypeFilters: { value: ContentTypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'photo', label: 'Photos' },
  { value: 'video', label: 'Videos' },
  { value: 'carousel', label: 'Carousels' },
]

const platformFilters: { value: PlatformFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'twitter', label: 'Twitter' },
]

type DatePreset = 'all' | '24h' | '1w' | '1m' | 'custom'
type EngagementStep = 'all' | '1' | '3' | '5' | '8' | 'custom'
type ViewsStep = 'all' | '1000' | '10000' | '100000' | '1000000' | 'custom'

function getDateFromPreset(preset: DatePreset): string | null {
  if (preset === 'all') return null
  const now = new Date()
  if (preset === '24h') now.setHours(now.getHours() - 24)
  else if (preset === '1w') now.setDate(now.getDate() - 7)
  else if (preset === '1m') now.setMonth(now.getMonth() - 1)
  else return null
  return now.toISOString()
}

function formatViewsLabel(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

const datePresetLabels: Record<DatePreset, string> = {
  all: 'All Time',
  '24h': 'Last 24 Hours',
  '1w': 'Last 7 Days',
  '1m': 'Last 30 Days',
  custom: 'Custom Range',
}

const engagementSteps: { value: EngagementStep; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: '1', label: '>1%' },
  { value: '3', label: '>3%' },
  { value: '5', label: '>5%' },
  { value: '8', label: '>8%' },
  { value: 'custom', label: 'Custom' },
]

const viewsSteps: { value: ViewsStep; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: '1000', label: '>1K' },
  { value: '10000', label: '>10K' },
  { value: '100000', label: '>100K' },
  { value: '1000000', label: '>1M' },
  { value: 'custom', label: 'Custom' },
]

export function ContentScreen({
  items,
  accounts,
  contentTypeFilter,
  platformFilter,
  accountFilter,
  dateRange,
  isSelectMode,
  selectedItemIds,
  isCombinedAnalysisOpen,
  combinedAnalysis,
  activeItemId,
  savedContentIds = [],
  onFilterContentType,
  onFilterPlatform,
  onFilterAccount,
  onFilterDateRange,
  onToggleSelectMode,
  onToggleItemSelection,
  onSelectAll,
  onClearSelection,
  onOpenCombinedAnalysis,
  onCloseCombinedAnalysis,
  onOpenItemDetail,
  onCloseItemDetail,
  onSaveToWatchlist,
}: ContentProps) {
  const [datePreset, setDatePreset] = useState<DatePreset>('all')
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false)
  const [dateModalOpen, setDateModalOpen] = useState(false)
  const [customDateFrom, setCustomDateFrom] = useState('')
  const [customDateTo, setCustomDateTo] = useState('')
  const [engagementStep, setEngagementStep] = useState<EngagementStep>('all')
  const [engagementDropdownOpen, setEngagementDropdownOpen] = useState(false)
  const [engagementModalOpen, setEngagementModalOpen] = useState(false)
  const [customEngagement, setCustomEngagement] = useState('')
  const [viewsStep, setViewsStep] = useState<ViewsStep>('all')
  const [viewsDropdownOpen, setViewsDropdownOpen] = useState(false)
  const [viewsModalOpen, setViewsModalOpen] = useState(false)
  const [customViews, setCustomViews] = useState('')

  const findAccount = (item: ContentItem): ContentAccount | undefined =>
    accounts.find((a) => a.id === item.accountId)

  // Detail page
  if (activeItemId) {
    const activeItem = items.find((i) => i.id === activeItemId)
    if (activeItem) {
      return (
        <ContentDetailPage
          item={activeItem}
          account={findAccount(activeItem)}
          onBack={onCloseItemDetail}
          isSaved={savedContentIds.includes(activeItem.id)}
          onSaveToWatchlist={onSaveToWatchlist ? () => onSaveToWatchlist(activeItem.id) : undefined}
        />
      )
    }
  }

  // Compute min thresholds
  const minEngagement =
    engagementStep === 'all' ? 0 :
    engagementStep === 'custom' ? (parseFloat(customEngagement) || 0) :
    parseFloat(engagementStep)

  const minViews =
    viewsStep === 'all' ? 0 :
    viewsStep === 'custom' ? (parseInt(customViews) || 0) :
    parseInt(viewsStep)

  // Compute date boundaries
  const dateFromISO = datePreset === 'custom'
    ? (customDateFrom ? new Date(customDateFrom).toISOString() : null)
    : getDateFromPreset(datePreset)
  const dateToISO = datePreset === 'custom' && customDateTo
    ? new Date(customDateTo + 'T23:59:59').toISOString()
    : null

  // Filter
  const filtered = items.filter((i) => {
    const matchesType = contentTypeFilter === 'all' || i.contentType === contentTypeFilter
    const matchesPlatform = platformFilter === 'all' || i.platform === platformFilter
    const matchesAccount = accountFilter === 'all' || i.accountId === accountFilter
    const matchesDateFrom = !dateFromISO || i.publishedAt >= dateFromISO
    const matchesDateTo = !dateToISO || i.publishedAt <= dateToISO
    const matchesEngagement = i.stats.engagementRate >= minEngagement
    const matchesViews = viewsStep === 'all' || (i.stats.views != null && i.stats.views >= minViews)
    return matchesType && matchesPlatform && matchesAccount && matchesDateFrom && matchesDateTo && matchesEngagement && matchesViews
  })

  // Sort by date descending
  const sorted = [...filtered].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  const photoCount = items.filter((i) => i.contentType === 'photo').length
  const videoCount = items.filter((i) => i.contentType === 'video').length
  const carouselCount = items.filter((i) => i.contentType === 'carousel').length

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Content
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400" style={{ fontFamily: 'Inter, sans-serif' }}>
              {photoCount} photo{photoCount !== 1 ? 's' : ''}
              <span className="mx-1.5 text-slate-300 dark:text-slate-700">&middot;</span>
              {videoCount} video{videoCount !== 1 ? 's' : ''}
              <span className="mx-1.5 text-slate-300 dark:text-slate-700">&middot;</span>
              {carouselCount} carousel{carouselCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Toolbar row 1: Type + Platform + Account + Date */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap flex-1">
            {/* Content type filter */}
            <FilterToggleGroup
              options={contentTypeFilters}
              value={contentTypeFilter}
              onChange={(v) => onFilterContentType?.(v as ContentTypeFilter)}
            />

            {/* Platform filter */}
            <FilterToggleGroup
              options={platformFilters}
              value={platformFilter}
              onChange={(v) => onFilterPlatform?.(v as PlatformFilter)}
            />

            {/* Account filter */}
            <select
              value={accountFilter}
              onChange={(e) => onFilterAccount?.(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <option value="all">All Accounts</option>
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>@{a.username}</option>
              ))}
            </select>

            {/* Date filter dropdown */}
            <div className="relative">
              <button
                onClick={() => setDateDropdownOpen(!dateDropdownOpen)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                  datePreset !== 'all'
                    ? 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <Calendar className="w-3.5 h-3.5" />
                {datePreset === 'custom' && customDateFrom
                  ? `${customDateFrom}${customDateTo ? ` — ${customDateTo}` : ''}`
                  : datePresetLabels[datePreset]}
                <ChevronDown className="w-3 h-3 opacity-50" />
              </button>
              {dateDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setDateDropdownOpen(false)} />
                  <div className="absolute left-0 top-9 z-20 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
                    {(['all', '24h', '1w', '1m', 'custom'] as DatePreset[]).map((preset) => (
                      <button
                        key={preset}
                        onClick={() => {
                          if (preset === 'custom') {
                            setDatePreset('custom')
                            setDateDropdownOpen(false)
                            setDateModalOpen(true)
                          } else {
                            setDatePreset(preset)
                            setCustomDateFrom('')
                            setCustomDateTo('')
                            setDateDropdownOpen(false)
                          }
                        }}
                        className={`flex items-center w-full px-3 py-2 text-sm transition-colors ${
                          datePreset === preset
                            ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                        }`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {datePresetLabels[preset]}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Select mode */}
          <div className="flex items-center gap-2">
            {isSelectMode && selectedItemIds.length > 0 && (
              <>
                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400" style={{ fontFamily: 'Inter, sans-serif' }}>{selectedItemIds.length} selected</span>
                <button onClick={onSelectAll} className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>Select All</button>
                <button onClick={onClearSelection} className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>Clear</button>
              </>
            )}
            {isSelectMode && selectedItemIds.length >= 2 && (
              <button
                onClick={onOpenCombinedAnalysis}
                className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif', paddingLeft: 10, paddingRight: 10 }}
              >
                <BarChart3 className="w-3.5 h-3.5" /> View Analysis
              </button>
            )}
            <button
              onClick={onToggleSelectMode}
              className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                isSelectMode
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
              style={{ fontFamily: 'Inter, sans-serif', paddingLeft: 10, paddingRight: 10 }}
            >
              {isSelectMode ? <><X className="w-3.5 h-3.5" /> Exit Select</> : <><CheckSquare className="w-3.5 h-3.5" /> Select</>}
            </button>
          </div>
        </div>

        {/* Toolbar row 2: Engagement + Views dropdowns */}
        <div className="flex items-center gap-2 flex-wrap mb-6">
          {/* Engagement dropdown */}
          <div className="relative">
            <button
              onClick={() => setEngagementDropdownOpen(!engagementDropdownOpen)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                engagementStep !== 'all'
                  ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              {engagementStep === 'custom' && customEngagement
                ? `Engagement >${customEngagement}%`
                : engagementStep !== 'all'
                  ? `Engagement >${engagementStep}%`
                  : 'Engagement'}
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>
            {engagementDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setEngagementDropdownOpen(false)} />
                <div className="absolute left-0 top-9 z-20 w-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
                  {engagementSteps.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => {
                        if (s.value === 'custom') {
                          setEngagementStep('custom')
                          setEngagementDropdownOpen(false)
                          setEngagementModalOpen(true)
                        } else {
                          setEngagementStep(s.value)
                          if (s.value === 'all') setCustomEngagement('')
                          setEngagementDropdownOpen(false)
                        }
                      }}
                      className={`flex items-center w-full px-3 py-2 text-sm transition-colors ${
                        engagementStep === s.value
                          ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Views dropdown */}
          <div className="relative">
            <button
              onClick={() => setViewsDropdownOpen(!viewsDropdownOpen)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                viewsStep !== 'all'
                  ? 'border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <Eye className="w-3.5 h-3.5" />
              {viewsStep === 'custom' && customViews
                ? `Views >${formatViewsLabel(parseInt(customViews))}`
                : viewsStep !== 'all'
                  ? `Views >${viewsSteps.find((s) => s.value === viewsStep)?.label.replace('>', '')}`
                  : 'Views'}
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>
            {viewsDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setViewsDropdownOpen(false)} />
                <div className="absolute left-0 top-9 z-20 w-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl py-1">
                  {viewsSteps.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => {
                        if (s.value === 'custom') {
                          setViewsStep('custom')
                          setViewsDropdownOpen(false)
                          setViewsModalOpen(true)
                        } else {
                          setViewsStep(s.value)
                          if (s.value === 'all') setCustomViews('')
                          setViewsDropdownOpen(false)
                        }
                      }}
                      className={`flex items-center w-full px-3 py-2 text-sm transition-colors ${
                        viewsStep === s.value
                          ? 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
              <ImageOff className="w-8 h-8 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>No content matches your filters</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm" style={{ fontFamily: 'Inter, sans-serif' }}>Try adjusting your filters to find what you're looking for.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {sorted.map((item) => (
              <ContentCard
                key={item.id}
                item={item}
                account={findAccount(item)}
                isSelectMode={isSelectMode}
                isSelected={selectedItemIds.includes(item.id)}
                isSaved={savedContentIds.includes(item.id)}
                onToggleSelection={() => onToggleItemSelection?.(item.id)}
                onOpenDetail={() => onOpenItemDetail?.(item.id)}
                onSaveToWatchlist={onSaveToWatchlist ? () => onSaveToWatchlist(item.id) : undefined}
              />
            ))}
          </div>
        )}
      </div>

      {/* Combined analysis modal */}
      <CombinedAnalysisModal
        isOpen={isCombinedAnalysisOpen}
        analysis={combinedAnalysis}
        accounts={accounts}
        onClose={onCloseCombinedAnalysis}
      />

      {/* Custom engagement modal */}
      {engagementModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setEngagementModalOpen(false)} />
          <div className="relative w-full max-w-xs bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Custom Engagement
              </h3>
              <button
                onClick={() => setEngagementModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                Minimum engagement rate
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">&gt;</span>
                <input
                  type="number"
                  value={customEngagement}
                  onChange={(e) => setCustomEngagement(e.target.value)}
                  placeholder="e.g. 5"
                  min="0"
                  max="100"
                  step="0.1"
                  className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors tabular-nums"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
                <span className="text-sm text-slate-500">%</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-6">
              <button
                onClick={() => {
                  setCustomEngagement('')
                  setEngagementStep('all')
                  setEngagementModalOpen(false)
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Clear
              </button>
              <button
                onClick={() => setEngagementModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom views modal */}
      {viewsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setViewsModalOpen(false)} />
          <div className="relative w-full max-w-xs bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Custom Views
              </h3>
              <button
                onClick={() => setViewsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                Minimum view count
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400">&gt;</span>
                <input
                  type="number"
                  value={customViews}
                  onChange={(e) => setCustomViews(e.target.value)}
                  placeholder="e.g. 50000"
                  min="0"
                  step="1000"
                  className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-colors tabular-nums"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-6">
              <button
                onClick={() => {
                  setCustomViews('')
                  setViewsStep('all')
                  setViewsModalOpen(false)
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Clear
              </button>
              <button
                onClick={() => setViewsModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom date range modal */}
      {dateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDateModalOpen(false)} />
          <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Custom Date Range
              </h3>
              <button
                onClick={() => setDateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                  From
                </label>
                <input
                  type="date"
                  value={customDateFrom}
                  onChange={(e) => setCustomDateFrom(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                  To
                </label>
                <input
                  type="date"
                  value={customDateTo}
                  onChange={(e) => setCustomDateTo(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-6">
              <button
                onClick={() => {
                  setCustomDateFrom('')
                  setCustomDateTo('')
                  setDatePreset('all')
                  setDateModalOpen(false)
                }}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Clear
              </button>
              <button
                onClick={() => setDateModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FilterToggleGroup({ options, value, onChange }: { options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      {options.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`px-3 py-1.5 text-xs font-medium transition-colors ${
            value === f.value
              ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
