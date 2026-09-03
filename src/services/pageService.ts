import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import type { EditorBlock } from '../types/editor'

export interface HomeLayoutDocument {
  blocks: EditorBlock[]
  updatedAt: unknown
  publishedBy: string
}

const HOME_PAGE_DOC_REF = doc(db, 'pages', 'home_layout')

/**
 * Publish / Save block layout to Firestore pages/home_layout
 */
export async function publishHomeLayout(
  blocks: EditorBlock[],
  publishedBy: string = 'teacher',
): Promise<void> {
  await setDoc(HOME_PAGE_DOC_REF, {
    blocks,
    updatedAt: serverTimestamp(),
    publishedBy,
  })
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
    console.warn('[KDC Firebase] Could not fetch home_layout from Firestore, falling back to local defaults:', error)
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
