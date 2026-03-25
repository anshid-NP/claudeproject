'use client'

import { useState, useEffect } from 'react'
import {
  ArrowLeft, Heart, MessageCircle, Repeat2, Eye, BarChart3,
  Clock, Calendar, TrendingUp, ExternalLink, Download, Play,
  ChevronLeft, ChevronRight, Images, Bookmark,
} from 'lucide-react'
import type { ContentDetailPageProps } from './types'

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

/** Extract the original URL from a proxied /api/image?url=... path */
function extractRawUrl(url: string): string {
  if (url.startsWith('/api/image?url=')) {
    try {
      return decodeURIComponent(url.replace('/api/image?url=', ''))
    } catch {
      return url
    }
  }
  return url
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

const platformConfig: Record<string, { bg: string; icon: string }> = {
  instagram: { bg: 'bg-gradient-to-br from-purple-500 to-pink-500', icon: 'IG' },
  tiktok: { bg: 'bg-slate-900 dark:bg-white', icon: 'TK' },
}

export function ContentDetailPage({ item, account, onBack, isSaved, onSaveToWatchlist }: ContentDetailPageProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const stats = item.stats
  const platform = platformConfig[item.platform] || platformConfig.instagram

  const publishedDate = new Date(item.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const publishedTime = new Date(item.publishedAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

  const handleDownload = () => {
    let url: string | null = null
    let filename = `${account?.username || 'content'}-${item.id}`

    if (item.contentType === 'photo' && item.imageUrl) {
      // imageUrl might be proxied, extract raw URL
      url = extractRawUrl(item.imageUrl)
      filename += '.jpg'
    } else if (item.contentType === 'video' || item.contentType === 'reel') {
      url = item.videoUrl
      filename += '.mp4'
    } else if (item.contentType === 'carousel') {
      const slide = item.slides[currentSlide]
      if (slide) {
        if (slide.type === 'video' && slide.videoUrl) {
          // Download the actual video, not the thumbnail
          url = slide.videoUrl
          filename += `-slide${currentSlide + 1}.mp4`
        } else {
          url = slide.rawUrl || extractRawUrl(slide.url)
          filename += `-slide${currentSlide + 1}.jpg`
        }
      }
    }

    if (!url) return
    const downloadUrl = `/api/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`
    window.open(downloadUrl, '_blank')
  }

  const currentSlideData = item.contentType === 'carousel' ? item.slides[currentSlide] : null
  const downloadLabel =
    item.contentType === 'video' ? 'Download Video' :
    item.contentType === 'reel' ? 'Download Reel' :
    item.contentType === 'carousel' ? `Download Slide ${currentSlide + 1}${currentSlideData?.type === 'video' ? ' (Video)' : ''}` :
    'Download Image'

  const showDownload =
    item.contentType === 'video' ||
    item.contentType === 'reel' ||
    item.contentType === 'carousel' ||
    (item.contentType === 'photo' && item.hasPhoto && item.imageUrl)

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Content
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          {/* Left: Media */}
          <div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <MediaViewer item={item} account={account} currentSlide={currentSlide} onSlideChange={setCurrentSlide} />
            </div>

            {/* Caption + Account */}
            <div className="mt-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
              <div className="flex items-center gap-3 mb-3">
                {account && <img src={account.avatar} alt={account.displayName} className="w-9 h-9 rounded-full object-cover" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white font-heading">{account?.displayName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">@{account?.username}</p>
                </div>
                <span className={`inline-flex items-center justify-center w-6 h-6 rounded-md ${platform.bg} text-white text-[9px] font-bold`}>
                  <span className={item.platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{platform.icon}</span>
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.caption}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-3">{publishedDate} at {publishedTime}</p>
            </div>
          </div>

          {/* Right: Actions + Stats */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <a
                href={item.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Original Post
              </a>
              {showDownload && (
                <button
                  onClick={handleDownload}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {downloadLabel}
                </button>
              )}
              {onSaveToWatchlist && (
                <button
                  onClick={onSaveToWatchlist}
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isSaved
                      ? 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Saved to Watchlist' : 'Save to Watchlist'}
                </button>
              )}
            </div>

            {/* Engagement */}
            <StatsSection title="Engagement">
              <StatBox icon={<Heart className="w-4 h-4" />} label="Likes" value={formatCount(stats.likes)} color="text-rose-500" />
              <StatBox icon={<MessageCircle className="w-4 h-4" />} label="Comments" value={formatCount(stats.comments)} color="text-indigo-500" />
              <StatBox icon={<Repeat2 className="w-4 h-4" />} label="Shares" value={formatCount(stats.shares)} color="text-sky-500" />
            </StatsSection>

            {/* Performance */}
            <StatsSection title="Performance">
              {stats.views != null && (
                <StatBox icon={<Eye className="w-4 h-4" />} label="Views" value={formatCount(stats.views)} color="text-purple-500" />
              )}
              <StatBox icon={<TrendingUp className="w-4 h-4" />} label="Engagement" value={`${stats.engagementRate}%`} color="text-emerald-500" />
              <StatBox icon={<Eye className="w-4 h-4" />} label="Reach" value={formatCount(stats.reach)} color="text-amber-500" />
              <StatBox icon={<BarChart3 className="w-4 h-4" />} label="Impressions" value={formatCount(stats.impressions)} color="text-violet-500" />
            </StatsSection>

            {/* Timing */}
            <StatsSection title="Timing">
              <StatBox icon={<Clock className="w-4 h-4" />} label="Posted At" value={stats.postTime} color="text-slate-500" />
              <StatBox icon={<Clock className="w-4 h-4" />} label="Best Time" value={stats.bestPerformingTime} color="text-emerald-500" />
              <StatBox icon={<Calendar className="w-4 h-4" />} label="Days Ago" value={String(stats.daysSincePosted)} color="text-slate-500" />
            </StatsSection>
          </div>
        </div>
      </div>
    </div>
  )
}

function MediaViewer({ item, account, currentSlide, onSlideChange }: { item: ContentDetailPageProps['item']; account: ContentDetailPageProps['account']; currentSlide: number; onSlideChange: (i: number) => void }) {
  const [isPlaying, setIsPlaying] = useState(false)

  if (item.contentType === 'photo') {
    return item.hasPhoto && item.imageUrl ? (
      <img src={item.imageUrl} alt={item.caption} className="w-full object-contain max-h-[70vh]" />
    ) : (
      <div className="aspect-square flex items-center justify-center bg-slate-100 dark:bg-slate-800 p-10">
        <p className="text-lg text-slate-700 dark:text-slate-300 text-center leading-relaxed">{item.caption}</p>
      </div>
    )
  }

  if (item.contentType === 'video' || item.contentType === 'reel') {
    const isTikTokWebUrl = item.videoUrl.includes('tiktok.com/@') || item.videoUrl.includes('tiktok.com/video/')
    const isDirectVideo = item.videoUrl && !isTikTokWebUrl
    const proxyVideoUrl = isDirectVideo ? `/api/image?url=${encodeURIComponent(item.videoUrl)}` : ''

    if (isPlaying) {
      if (isTikTokWebUrl) {
        // Open TikTok video in new tab since we can't embed it
        window.open(item.videoUrl, '_blank')
        setIsPlaying(false)
        return (
          <div className="relative aspect-video bg-slate-900 cursor-pointer" onClick={() => setIsPlaying(true)}>
            {item.thumbnailUrl ? (
              <img src={item.thumbnailUrl} alt={item.caption} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-slate-800" />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
                <Play className="w-7 h-7 text-white ml-1" fill="white" />
              </div>
            </div>
            <div className="absolute bottom-3 right-3">
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-black/70 text-white text-xs font-semibold tabular-nums font-mono">
                {formatDuration(item.duration)}
              </span>
            </div>
          </div>
        )
      }

      return (
        <div className="relative aspect-video bg-slate-900">
          <video
            src={proxyVideoUrl || undefined}
            controls
            autoPlay
            className="w-full h-full"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      )
    }

    return (
      <div className="relative aspect-video bg-slate-900 cursor-pointer" onClick={() => setIsPlaying(true)}>
        {item.thumbnailUrl ? (
          <img src={item.thumbnailUrl} alt={item.caption} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-slate-800" />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
            <Play className="w-7 h-7 text-white ml-1" fill="white" />
          </div>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center px-2 py-1 rounded-md bg-black/70 text-white text-xs font-semibold tabular-nums font-mono">
            {formatDuration(item.duration)}
          </span>
        </div>
      </div>
    )
  }

  // Carousel
  const slide = item.slides[currentSlide]
  const total = item.slides.length
  const isVideoSlide = slide?.type === 'video'
  const [playingSlide, setPlayingSlide] = useState(false)

  // Reset play state when slide changes
  useEffect(() => { setPlayingSlide(false) }, [currentSlide])

  return (
    <>
      <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
        {isVideoSlide && playingSlide && slide.videoUrl ? (
          <video
            key={currentSlide}
            src={`/api/image?url=${encodeURIComponent(slide.videoUrl)}`}
            controls
            autoPlay
            className="w-full h-full object-contain"
          />
        ) : (
          <>
            <img src={slide?.url} alt={`Slide ${currentSlide + 1}`} className="w-full h-full object-contain" />
            {isVideoSlide && slide.videoUrl && (
              <div
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
                onClick={() => setPlayingSlide(true)}
              >
                <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
                  <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                </div>
              </div>
            )}
            {isVideoSlide && !slide.videoUrl && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                </div>
              </div>
            )}
          </>
        )}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 text-white text-xs font-semibold tabular-nums">
            <Images className="w-3.5 h-3.5" />
            {currentSlide + 1} / {total}
          </span>
        </div>
        {currentSlide > 0 && (
          <button onClick={() => onSlideChange(currentSlide - 1)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {currentSlide < total - 1 && (
          <button onClick={() => onSlideChange(currentSlide + 1)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm flex items-center justify-center text-white transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
      <div className="flex gap-2 p-3 overflow-x-auto justify-center">
        {item.slides.map((s, i) => (
          <button
            key={i}
            onClick={() => onSlideChange(i)}
            className={`flex-shrink-0 rounded-lg overflow-hidden transition-all duration-150 ${
              i === currentSlide ? 'ring-2 ring-indigo-500 w-14 h-14 opacity-100' : 'w-12 h-12 opacity-50 hover:opacity-80'
            }`}
          >
            <img src={s.url} alt={`Slide ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </>
  )
}

function StatsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
      <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">{title}</h2>
      <div className="grid grid-cols-3 gap-3">{children}</div>
    </div>
  )
}

function StatBox({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3">
      <div className={`${color} mb-1.5`}>{icon}</div>
      <p className="text-lg font-bold text-slate-900 dark:text-white tabular-nums font-heading">{value}</p>
      <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</p>
    </div>
  )
}
