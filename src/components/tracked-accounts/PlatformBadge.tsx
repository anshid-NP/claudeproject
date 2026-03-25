'use client'

import type { Platform } from './types'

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
}

export function PlatformIcon({ platform }: { platform: Platform }) {
  const config = platformConfig[platform]
  return (
    <span
      className={`inline-flex items-center justify-center w-6 h-6 rounded-md ${config.bgClass} text-white text-[9px] font-bold`}
    >
      <span className={platform === 'tiktok' ? 'dark:text-slate-900' : ''}>{config.icon}</span>
    </span>
  )
}
