import type { Platform } from '../types'

interface PlatformBadgeProps {
  platform: Platform
  size?: 'sm' | 'md'
}

const platformConfig: Record<Platform, { label: string; bgClass: string; icon: string }> = {
  instagram: {
    label: 'Instagram',
    bgClass: 'bg-gradient-to-br from-purple-500 to-pink-500',
    icon: 'IG',
  },
  tiktok: {
    label: 'TikTok',
    bgClass: 'bg-slate-900 dark:bg-white',
    icon: 'TK',
  },
  twitter: {
    label: 'Twitter',
    bgClass: 'bg-sky-500',
    icon: 'X',
  },
}

export function PlatformBadge({ platform, size = 'sm' }: PlatformBadgeProps) {
  const config = platformConfig[platform]
  const sizeClasses = size === 'sm' ? 'w-4.5 h-4.5 text-[8px]' : 'w-5.5 h-5.5 text-[9px]'
  const positionClasses = size === 'sm' ? '-bottom-0.5 -right-0.5' : '-bottom-1 -right-1'

  return (
    <span
      className={`absolute ${positionClasses} ${sizeClasses} ${config.bgClass} rounded-full flex items-center justify-center font-bold text-white ring-2 ring-white dark:ring-slate-900`}
      title={config.label}
      style={{ fontFamily: 'Inter, sans-serif', width: size === 'sm' ? '18px' : '22px', height: size === 'sm' ? '18px' : '22px' }}
    >
      <span className={platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{config.icon}</span>
    </span>
  )
}

export function PlatformIcon({ platform }: { platform: Platform }) {
  const config = platformConfig[platform]
  return (
    <span
      className={`inline-flex items-center justify-center w-6 h-6 rounded-md ${config.bgClass} text-white text-[9px] font-bold`}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <span className={platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{config.icon}</span>
    </span>
  )
}
