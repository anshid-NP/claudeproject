/**
 * Proxy external image URLs through our API to avoid CDN hotlinking restrictions.
 * Only proxies URLs from known CDN domains (Instagram, TikTok).
 * Local/safe URLs are returned as-is.
 */
export function proxyImageUrl(url: string | null | undefined): string {
  if (!url) return ''

  // Only proxy CDN URLs that have hotlinking restrictions
  const needsProxy =
    url.includes('cdninstagram.com') ||
    url.includes('instagram.com/v/') ||
    url.includes('instagram.') && url.includes('fbcdn.net') ||
    url.includes('fbcdn.net') ||
    url.includes('tiktokcdn.com') ||
    url.includes('tiktokcdn-') ||
    url.includes('muscdn.com')

  if (needsProxy) {
    return `/api/image?url=${encodeURIComponent(url)}`
  }

  return url
}
