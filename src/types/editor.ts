export type BlockType = 'hero' | 'pdf' | 'media' | 'courseGrid'

export interface HeroBlockData {
  title: string
  subtitle: string
  description: string
  ctaText: string
  ctaLink: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  bgImageUrl?: string
  bgTheme?: 'purple' | 'indigo' | 'sunset' | 'dark'
}

export interface PdfBlockData {
  title: string
  description?: string
  rawUrl: string
  embedUrl: string
  height: number
}

export interface MediaBlockData {
  title: string
  description?: string
  mediaType: 'youtube' | 'slides' | 'auto'
  rawUrl: string
  embedUrl: string
  aspectRatio: '16/9' | '4/3'
}

export interface CourseCardItem {
  id: string
  title: string
  code: string
  room: string
  students: number
  symbol: string
  accent: 'pink' | 'blue' | 'orange' | 'green' | 'purple'
  link: string
}

export interface CourseGridBlockData {
  sectionTitle: string
  sectionSubtitle?: string
  columns: 2 | 3 | 4
  courses: CourseCardItem[]
}

export type BlockDataMap = {
  hero: HeroBlockData
  pdf: PdfBlockData
  media: MediaBlockData
  courseGrid: CourseGridBlockData
}

export type HeroBlock = {
  id: string
  type: 'hero'
  order: number
  data: HeroBlockData
}

export type PdfBlock = {
  id: string
  type: 'pdf'
  order: number
  data: PdfBlockData
}

export type MediaBlock = {
  id: string
  type: 'media'
  order: number
  data: MediaBlockData
}

export type CourseGridBlock = {
  id: string
  type: 'courseGrid'
  order: number
  data: CourseGridBlockData
}

export type EditorBlock = HeroBlock | PdfBlock | MediaBlock | CourseGridBlock

export type EditorViewMode = 'edit' | 'student'
