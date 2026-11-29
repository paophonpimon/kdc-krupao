import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import type { DynamicPageDocument, EditorBlock } from '../types/editor'

export interface HomeLayoutDocument {
  blocks: EditorBlock[]
  updatedAt: unknown
  publishedBy: string
}

const PAGES_COLLECTION = collection(db, 'pages')
const HOME_PAGE_DOC_REF = doc(db, 'pages', 'home_layout')

export const BUILTIN_PAGE_IDS = [
  'home_layout',
  'builtin_classrooms',
  'builtin_lessons',
  'builtin_media',
  'builtin_downloads',
  'builtin_about',
] as const

export async function publishPageBlocks(
  pageId: string,
  title: string,
  blocks: EditorBlock[],
  publishedBy: string = 'ครูเภา',
): Promise<void> {
  const ref = doc(db, 'pages', pageId)
  await setDoc(ref, {
    id: pageId,
    slug: pageId,
    title,
    showInNav: false,
    order: 0,
    blocks,
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

export async function fetchPageBlocks(pageId: string): Promise<EditorBlock[]> {
  try {
    const snap = await getDoc(doc(db, 'pages', pageId))
    if (snap.exists()) {
      const data = snap.data() as HomeLayoutDocument
      if (Array.isArray(data.blocks)) return data.blocks
    }
  } catch (error) {
    console.warn(`[KDC Firebase] Could not fetch ${pageId}:`, error)
  }
  return []
}

export function subscribeToPageBlocks(
  pageId: string,
  onUpdate: (blocks: EditorBlock[]) => void,
): () => void {
  try {
    return onSnapshot(
      doc(db, 'pages', pageId),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as HomeLayoutDocument
          if (Array.isArray(data.blocks)) {
            onUpdate(data.blocks)
            return
          }
        }
        onUpdate([])
      },
      () => onUpdate([]),
    )
  } catch {
    onUpdate([])
    return () => {}
  }
}

/**
 * Publish / Save block layout to Firestore pages/home_layout
 */
export async function publishHomeLayout(
  blocks: EditorBlock[],
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  await setDoc(HOME_PAGE_DOC_REF, {
    id: 'home_layout',
    slug: 'home',
    title: 'หน้าแรก',
    showInNav: false,
    order: 0,
    blocks,
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

/**
 * Clear published home_layout so the built-in Bento Studio homepage renders
 */
export async function resetHomeLayoutToDefault(): Promise<void> {
  await deleteDoc(HOME_PAGE_DOC_REF)
}

/**
 * Fetch published block layout from Firestore with graceful fallback
 */
export async function fetchHomeLayout(): Promise<EditorBlock[] | null> {
  try {
    const snap = await getDoc(HOME_PAGE_DOC_REF)
    if (snap.exists()) {
      const data = snap.data() as HomeLayoutDocument
      if (Array.isArray(data.blocks) && data.blocks.length > 0) {
        return data.blocks
      }
    }
  } catch (error) {
    console.warn('[KDC Firebase] Could not fetch home_layout from Firestore:', error)
  }
  return null
}

/**
 * Subscribe to real-time updates of home_layout
 */
export function subscribeToHomeLayout(
  onUpdate: (blocks: EditorBlock[] | null) => void,
): () => void {
  try {
    return onSnapshot(
      HOME_PAGE_DOC_REF,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as HomeLayoutDocument
          if (Array.isArray(data.blocks)) {
            onUpdate(data.blocks)
            return
          }
        }
        onUpdate(null)
      },
      (error) => {
        console.warn('[KDC Firebase] Realtime snapshot error:', error)
        onUpdate(null)
      },
    )
  } catch (error) {
    console.warn('[KDC Firebase] Failed to subscribe to Firestore:', error)
    onUpdate(null)
    return () => {}
  }
}

/**
 * Save / Publish a custom multi-page document to Firestore pages/{pageId}
 */
export async function publishDynamicPage(
  page: Omit<DynamicPageDocument, 'updatedAt'>,
  publishedBy: string = 'paopornpimon@gmail.com',
): Promise<void> {
  const safeId = page.id.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase()
  const ref = doc(db, 'pages', safeId)
  await setDoc(ref, {
    ...page,
    id: safeId,
    slug: page.slug.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase(),
    updatedAt: serverTimestamp(),
    publishedBy,
  })
}

/**
 * Delete a custom dynamic page from Firestore
 */
export async function deleteDynamicPage(pageId: string): Promise<void> {
  if (!pageId || pageId === 'home_layout') return
  await deleteDoc(doc(db, 'pages', pageId))
}

/**
 * Fetch all custom pages (excluding home_layout)
 */
export async function fetchAllDynamicPages(): Promise<DynamicPageDocument[]> {
  try {
    const snap = await getDocs(PAGES_COLLECTION)
    const result: DynamicPageDocument[] = []
    snap.forEach((docSnap) => {
      if ((BUILTIN_PAGE_IDS as readonly string[]).includes(docSnap.id)) return
      const data = docSnap.data() as Partial<DynamicPageDocument>
      if (data.slug && data.title && Array.isArray(data.blocks)) {
        result.push({
          id: docSnap.id,
          slug: data.slug,
          title: data.title,
          description: data.description || '',
          showInNav: Boolean(data.showInNav),
          order: typeof data.order === 'number' ? data.order : 99,
          blocks: data.blocks,
          updatedAt: data.updatedAt,
          publishedBy: data.publishedBy,
        })
      }
    })
    return result.sort((a, b) => a.order - b.order)
  } catch (error) {
    console.warn('[KDC Firebase] Could not fetch dynamic pages:', error)
    return []
  }
}

/**
 * Subscribe to all custom pages for live navigation & dynamic routing
 */
export function subscribeToDynamicPages(
  onUpdate: (pages: DynamicPageDocument[]) => void,
): () => void {
  try {
    return onSnapshot(
      PAGES_COLLECTION,
      (snap) => {
        const result: DynamicPageDocument[] = []
        snap.forEach((docSnap) => {
          if (docSnap.id === 'home_layout') return
          const data = docSnap.data() as Partial<DynamicPageDocument>
          if (data.slug && data.title && Array.isArray(data.blocks)) {
            result.push({
              id: docSnap.id,
              slug: data.slug,
              title: data.title,
              description: data.description || '',
              showInNav: Boolean(data.showInNav),
              order: typeof data.order === 'number' ? data.order : 99,
              blocks: data.blocks,
              updatedAt: data.updatedAt,
              publishedBy: data.publishedBy,
            })
          }
        })
        onUpdate(result.sort((a, b) => a.order - b.order))
      },
      (error) => {
        console.warn('[KDC Firebase] Dynamic pages subscription error:', error)
        onUpdate([])
      },
    )
  } catch (error) {
    console.warn('[KDC Firebase] Failed to subscribe to dynamic pages:', error)
    onUpdate([])
    return () => {}
  }
}
