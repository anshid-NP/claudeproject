'use client'

import { Heart, MessageCircle, Repeat2, Check, Play, Images, Bookmark } from 'lucide-react'
import { useState, useRef, useEffect, useCallback } from 'react'
import type { ContentItem, ContentAccount } from './types'

interface ContentCardProps {
  item: ContentItem
  account: ContentAccount | undefined
  isSelectMode: boolean
  isSelected: boolean
  isSaved?: boolean
  onToggleSelection?: () => void
  onOpenDetail?: () => void
  onSaveToWatchlist?: () => void
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function ContentCard({ item, account, isSelectMode, isSelected, isSaved, onToggleSelection, onOpenDetail, onSaveToWatchlist }: ContentCardProps) {
  const handleClick = () => {
    if (isSelectMode) onToggleSelection?.()
    else onOpenDetail?.()
  }

  return (
    <div
      className={`group relative rounded-2xl border overflow-hidden transition-all duration-200 bg-white dark:bg-slate-900 cursor-pointer ${
        isSelected
          ? 'border-indigo-500 ring-2 ring-indigo-500/20'
          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
      }`}
      onClick={handleClick}
    >
      {/* Thumbnail area */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <ThumbnailContent item={item} account={account} isSelectMode={isSelectMode} />

        {/* Hover engagement overlay */}
        {!isSelectMode && (
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-5 pointer-events-none z-0">
            <StatOverlay icon={<Heart className="w-5 h-5 text-white mb-1" />} value={formatCount(item.stats.likes)} />
            <StatOverlay icon={<MessageCircle className="w-5 h-5 text-white mb-1" />} value={formatCount(item.stats.comments)} />
            <StatOverlay icon={<Repeat2 className="w-5 h-5 text-white mb-1" />} value={formatCount(item.stats.shares)} />
          </div>
        )}

        {/* Select checkbox */}
        {isSelectMode && (
          <div className="absolute top-3 left-3 z-10">
            <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
              isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white/80 dark:bg-slate-900/80 border-slate-300 dark:border-slate-600'
            }`}>
              {isSelected && <Check className="w-4 h-4 text-white" />}
            </div>
          </div>
        )}

        {/* Bookmark button */}
        {!isSelectMode && onSaveToWatchlist && (
          <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => { e.stopPropagation(); onSaveToWatchlist() }}
              className={`p-1.5 rounded-lg transition-colors ${
                isSaved
                  ? 'bg-indigo-600 text-white'
                  : 'bg-black/40 hover:bg-black/60 text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        )}

        {/* Type badge */}
        <TypeBadge item={item} />
      </div>

      {/* Footer */}
      <div className="p-3">
        {!(item.contentType === 'photo' && !item.hasPhoto) && (
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3 leading-relaxed">
            {item.caption}
          </p>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {account && <img src={account.avatar} alt={account.displayName} className="w-5 h-5 rounded-full object-cover" />}
            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              @{account?.username}
            </span>
          </div>
          <PlatformDot platform={item.platform} />
        </div>
      </div>
    </div>
  )
}

function ThumbnailContent({ item, account, isSelectMode }: { item: ContentItem; account: ContentAccount | undefined; isSelectMode: boolean }) {
  const [activeSlide, setActiveSlide] = useState(0)

  if (item.contentType === 'photo') {
    const displayImage = item.hasPhoto ? item.imageUrl : account?.avatar
    const isTextOnly = !item.hasPhoto
    return (
      <>
        {displayImage ? (
          <img src={displayImage} alt={item.caption} className={`w-full h-full object-cover ${isTextOnly ? 'opacity-30 blur-sm scale-110' : ''}`} />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl text-slate-300 dark:text-slate-600">{account?.displayName?.[0] || '?'}</span>
          </div>
        )}
        {isTextOnly && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <p className="text-center text-sm font-medium text-slate-900 dark:text-white leading-relaxed line-clamp-6">{item.caption}</p>
          </div>
        )}
      </>
    )
  }

  if (item.contentType === 'video' || item.contentType === 'reel') {
    return (
      <>
        {item.thumbnailUrl ? (
          <img src={item.thumbnailUrl} alt={item.caption} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-slate-200 dark:bg-slate-700" />
        )}
        <div className="absolute bottom-2 right-2 z-10">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-black/70 text-white text-[11px] font-semibold tabular-nums font-mono">
            {formatDuration(item.duration)}
          </span>
        </div>
        {!isSelectMode && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[1]">
            <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
              <Play className="w-4 h-4 text-white ml-0.5" fill="white" />
            </div>
          </div>
        )}
      </>
    )
  }

  // Carousel
  const currentSlide = item.slides[activeSlide]
  const isVideoSlide = currentSlide?.type === 'video'
  return (
    <>
      <img src={currentSlide?.url} alt={item.caption} className="w-full h-full object-cover" />
      {isVideoSlide && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-4 h-4 text-white ml-0.5" fill="white" />
          </div>
        </div>
      )}
      <div className="absolute top-2.5 left-2.5 z-10">
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold tabular-nums">
          <Images className="w-3 h-3" />
          {activeSlide + 1}/{item.slides.length}
        </span>
      </div>
      {!isSelectMode && item.slides.length > 1 && (
        <Filmstrip slides={item.slides} activeSlide={activeSlide} onSelect={setActiveSlide} />
      )}
    </>
  )
}

function Filmstrip({ slides, activeSlide, onSelect }: { slides: { url: string }[]; activeSlide: number; onSelect: (i: number) => void }) {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const scrollTo = useCallback((index: number, smooth: boolean) => {
    itemRefs.current[index]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: smooth ? 'smooth' : 'instant' })
  }, [])
  useEffect(() => { requestAnimationFrame(() => scrollTo(activeSlide, false)) }, []) // eslint-disable-line
  useEffect(() => { scrollTo(activeSlide, true) }, [activeSlide, scrollTo])

  return (
    <div className="absolute bottom-0 left-0 right-0 z-10 bg-black/60 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
      <div className="flex overflow-x-auto" style={{ scrollbarWidth: 'none', gap: 4 }}>
        <div className="flex-shrink-0" style={{ width: '50%' }} />
        {slides.map((s, i) => (
          <button
            key={i}
            ref={(el) => { itemRefs.current[i] = el }}
            onClick={(e) => { e.stopPropagation(); onSelect(i) }}
            className={`flex-shrink-0 rounded overflow-hidden transition-all duration-200 ${i === activeSlide ? 'ring-2 ring-white scale-110' : 'opacity-50 hover:opacity-80'}`}
            style={{ width: 30, height: 30 }}
          >
            <img src={s.url} alt={`Slide ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
        <div className="flex-shrink-0" style={{ width: '50%' }} />
      </div>
    </div>
  )
}

function TypeBadge({ item }: { item: ContentItem }) {
  if (item.contentType === 'photo') return null
  const label = item.contentType === 'reel' ? 'Reel' : item.contentType === 'video' ? 'Video' : 'Carousel'
  return (
    <div className="absolute top-10 right-2.5 z-10">
      <span className="px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold">
        {label}
      </span>
    </div>
  )
}

function StatOverlay({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex flex-col items-center">
      {icon}
      <span className="text-white text-sm font-semibold tabular-nums">{value}</span>
    </div>
  )
}

function PlatformDot({ platform }: { platform: string }) {
  const config: Record<string, { bg: string; label: string; icon: string }> = {
    instagram: { bg: 'bg-gradient-to-br from-purple-500 to-pink-500', label: 'Instagram', icon: 'IG' },
    tiktok: { bg: 'bg-slate-900 dark:bg-white', label: 'TikTok', icon: 'TK' },
  }
  const c = config[platform] || config.instagram
  return (
    <span className={`inline-flex items-center justify-center w-5 h-5 rounded-md ${c.bg} text-white text-[8px] font-bold`} title={c.label}>
      <span className={platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{c.icon}</span>
    </span>
  )
}
