/**
 * Converts a Google Drive sharing URL into an iframe-embeddable /preview URL.
 * Supports:
 * - https://drive.google.com/file/d/{FILE_ID}/view?usp=sharing
 * - https://drive.google.com/file/d/{FILE_ID}/edit
 * - https://drive.google.com/file/d/{FILE_ID}/preview
 * - https://drive.google.com/open?id={FILE_ID}
 */
export function convertGoogleDriveUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  // Match /file/d/{ID}
  const fileIdMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (fileIdMatch && fileIdMatch[1]) {
    return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`
  }

  // Match ?id={ID} or &id={ID}
  const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (queryIdMatch && queryIdMatch[1]) {
    return `https://drive.google.com/file/d/${queryIdMatch[1]}/preview`
  }

  return trimmed
}

/**
 * Converts YouTube watch, short, or share URLs into embed URLs.
 * Supports:
 * - https://www.youtube.com/watch?v={ID}
 * - https://youtu.be/{ID}
 * - https://www.youtube.com/shorts/{ID}
 * - https://www.youtube.com/embed/{ID}
 */
export function convertYouTubeUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  // Short URL youtu.be/{ID}
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]+)/)
  if (shortMatch && shortMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${shortMatch[1]}`
  }

  // Shorts youtube.com/shorts/{ID}
  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/)
  if (shortsMatch && shortsMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${shortsMatch[1]}`
  }

  // Standard watch?v={ID}
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]+)/)
  if (watchMatch && watchMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${watchMatch[1]}`
  }

  // Direct embed
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/)
  if (embedMatch && embedMatch[1]) {
    return `https://www.youtube-nocookie.com/embed/${embedMatch[1]}`
  }

  return trimmed
}

/**
 * Converts Google Slides sharing URL into an embed URL.
 * Supports:
 * - https://docs.google.com/presentation/d/{ID}/edit...
 * - https://docs.google.com/presentation/d/{ID}/pub...
 */
export function convertGoogleSlidesUrl(url: string): string {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()

  const slideIdMatch = trimmed.match(/docs\.google\.com\/presentation\/d\/([a-zA-Z0-9_-]+)/)
  if (slideIdMatch && slideIdMatch[1]) {
    return `https://docs.google.com/presentation/d/${slideIdMatch[1]}/embed?start=false&loop=false&delayms=3000`
  }

  return trimmed
}

/**
 * Automatically detects whether an input URL is YouTube, Google Slides, or generic.
 */
export function detectMediaType(url: string): 'youtube' | 'slides' | 'auto' {
  if (!url) return 'auto'
  const lower = url.toLowerCase()
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube'
  if (lower.includes('docs.google.com/presentation')) return 'slides'
  return 'auto'
}

/**
 * Unified embed converter for media items.
 */
export function resolveMediaEmbedUrl(url: string, type: 'youtube' | 'slides' | 'auto'): string {
  const resolvedType = type === 'auto' ? detectMediaType(url) : type
  if (resolvedType === 'youtube') {
    return convertYouTubeUrl(url)
  }
  if (resolvedType === 'slides') {
    return convertGoogleSlidesUrl(url)
  }
  return url.trim()
}
