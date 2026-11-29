import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HomeBentoView, type EditableHomeSection } from '../../components/bento/HomeBentoView'
import { BlockRenderer } from '../../components/editor/BlockRenderer'
import { BlockSettingsModal } from '../../components/editor/BlockSettingsModal'
import { BlockWrapper } from '../../components/editor/BlockWrapper'
import { HomeSectionModal } from '../../components/editor/HomeSectionModal'
import { BUILTIN_STUDIO_PAGES, StudioSidebar } from '../../components/editor/StudioSidebar'
import '../../components/editor/editor.css'
import { useAuth } from '../../context/AuthContext'
import AboutPage from '../AboutPage'
import ClassroomsPage from '../ClassroomsPage'
import DownloadsPage from '../DownloadsPage'
import LessonsPage from '../LessonsPage'
import MediaPage from '../MediaPage'
import {
  deleteDynamicPage,
  fetchAllDynamicPages,
  fetchHomeLayout,
  fetchPageBlocks,
  publishDynamicPage,
  publishHomeLayout,
  publishPageBlocks,
  resetHomeLayoutToDefault,
} from '../../services/pageService'
import {
  fetchHomeBentoConfig,
  getDefaultHomeBentoConfig,
  publishHomeBentoConfig,
  type HomeBentoConfig,
} from '../../services/siteConfigService'
import type {
  BlockDataMap,
  BlockType,
  DynamicPageDocument,
  EditorBlock,
  EditorViewMode,
} from '../../types/editor'

const LOCAL_STORAGE_KEY = 'kdc_editor_extra_blocks_v2'
const LOCAL_HOME_CONFIG_KEY = 'kdc_editor_home_bento_v2'

function createDefaultBlock(type: BlockType, order: number): EditorBlock {
  const newId = `block-${type}-${Date.now()}`
  switch (type) {
    case 'hero':
      return {
        id: newId,
        type: 'hero',
        order,
        data: {
          title: 'หัวข้อหน้าใหม่',
          subtitle: 'KDC KRUPAO • โรงเรียนคิชฌกูฏวิทยา',
          description: 'เพิ่มคำอธิบายบทเรียน ผลงาน หรือกิจกรรมสำคัญในส่วนนี้',
          ctaText: 'เข้าสู่ห้องเรียน',
          ctaLink: '/classrooms',
          secondaryCtaText: 'สื่อ & นวัตกรรม',
          secondaryCtaLink: '/media',
          bgTheme: 'purple',
        },
      }
    case 'richText':
      return {
        id: newId,
        type: 'richText',
        order,
        data: {
          eyebrow: 'รายละเอียด',
          heading: 'หัวข้อข้อความหรือประกาศใหม่',
          body: 'พิมพ์เนื้อหา คำชี้แจง หรือรายละเอียดผลงานของคุณที่นี่ สามารถขึ้นบรรทัดใหม่ได้หลายย่อหน้า',
          align: 'left',
          style: 'clean',
        },
      }
    case 'imageGallery':
      return {
        id: newId,
        type: 'imageGallery',
        order,
        data: {
          title: 'ภาพสไลด์กิจกรรม & ผลงาน',
          subtitle: 'คลิกที่รูปภาพเพื่อขยายดูขนาดใหญ่',
          layout: 'carousel',
          columns: 3,
          images: [
            {
              id: `img-${Date.now()}-1`,
              imageUrl: '/assets/images/banner-classrooms.png',
              title: 'ภาพกิจกรรมห้องเรียนภาษาไทย',
              caption: 'วางลิงก์รูปจาก Google Drive หรือ URL ได้ในปุ่มตั้งค่า',
            },
            {
              id: `img-${Date.now()}-2`,
              imageUrl: '/assets/images/banner-media.png',
              title: 'สื่อ & นวัตกรรมการเรียนรู้',
              caption: 'สามารถเพิ่มรูปได้ไม่จำกัด',
            },
          ],
        },
      }
    case 'columns':
      return {
        id: newId,
        type: 'columns',
        order,
        data: {
          sectionTitle: 'หมวดหมู่เนื้อหา & ผลงาน',
          columns: 2,
          items: [
            {
              id: `col-${Date.now()}-1`,
              icon: '🎬',
              title: 'สื่อวิดีโอการสอน',
              description: 'รวมคลิปสรุปบทเรียนภาษาไทยเข้าใจง่าย',
              linkText: 'เปิดดูสื่อ',
              linkUrl: '/media',
            },
            {
              id: `col-${Date.now()}-2`,
              icon: '📄',
              title: 'เอกสารใบงาน PDF',
              description: 'ดาวน์โหลดใบงานและใบความรู้ได้ทันที',
              linkText: 'ไปที่คลังเอกสาร',
              linkUrl: '/downloads',
            },
          ],
        },
      }
    case 'pdf':
      return {
        id: newId,
        type: 'pdf',
        order,
        data: {
          title: 'เอกสารประกอบการเรียน (PDF)',
          description: 'วางลิงก์แชร์ Google Drive PDF ระบบแปลงเป็นหน้าต่างอ่านให้ทันที',
          rawUrl: '',
          embedUrl: '',
          height: 560,
        },
      }
    case 'media':
      return {
        id: newId,
        type: 'media',
        order,
        data: {
          title: 'วิดีโอ / สไลด์ / Canva / Google Forms',
          description: 'รองรับลิงก์ YouTube, Google Slides, Canva และ Google Forms',
          mediaType: 'auto',
          rawUrl: '',
          embedUrl: '',
          aspectRatio: '16/9',
        },
      }
    case 'accordion':
      return {
        id: newId,
        type: 'accordion',
        order,
        data: {
          sectionTitle: 'หัวข้อบทเรียน / คำถามที่พบบ่อย',
          sectionSubtitle: 'คลิกแต่ละหัวข้อเพื่อเปิดอ่านรายละเอียด',
          items: [
            {
              id: `acc-${Date.now()}-1`,
              title: 'หน่วยที่ 1 การอ่านจับใจความ',
              content: 'สรุปเนื้อหา ใบงาน และแบบทดสอบประจำหน่วยที่ 1',
              linkText: 'เปิดห้องเรียน',
              linkUrl: '/classrooms',
            },
            {
              id: `acc-${Date.now()}-2`,
              title: 'หน่วยที่ 2 ชนิดของคำในภาษาไทย',
              content: 'ทบทวนคำนาม คำสรรพนาม คำกริยา และคำวิเศษณ์',
            },
          ],
        },
      }
    case 'courseGrid':
      return {
        id: newId,
        type: 'courseGrid',
        order,
        data: {
          sectionTitle: 'ห้องเรียนของฉัน',
          sectionSubtitle: 'เลือกระดับชั้นเพื่อเข้าสู่หน่วยการเรียนรู้',
          columns: 2,
          courses: [
            {
              id: `course-${Date.now()}-1`,
              title: 'ภาษาไทย 1',
              code: 'ท21101',
              room: 'มัธยมศึกษาปีที่ 1',
              students: 76,
              symbol: 'ท',
              accent: 'pink',
              link: '/classrooms/thai-1-m21101',
            },
            {
              id: `course-${Date.now()}-2`,
              title: 'ภาษาไทย 3',
              code: 'ท32101',
              room: 'มัธยมศึกษาปีที่ 5',
              students: 40,
              symbol: 'ท',
              accent: 'purple',
              link: '/classrooms/thai-3-m32101',
            },
          ],
        },
      }
  }
}

export default function VisualEditorPage() {
  const { user, logout } = useAuth()
  const [activePageId, setActivePageId] = useState<string>('home_layout')
  const [pages, setPages] = useState<DynamicPageDocument[]>([])
  const [homeConfig, setHomeConfig] = useState<HomeBentoConfig>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_HOME_CONFIG_KEY)
      if (saved) return JSON.parse(saved) as HomeBentoConfig
    } catch {
      // ignore
    }
    return getDefaultHomeBentoConfig()
  })
  const [editingHomeSection, setEditingHomeSection] = useState<EditableHomeSection | null>(null)
  const [blocks, setBlocks] = useState<EditorBlock[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore
    }
    return []
  })

  const [historyPast, setHistoryPast] = useState<EditorBlock[][]>([])
  const [historyFuture, setHistoryFuture] = useState<EditorBlock[][]>([])
  const [viewMode, setViewMode] = useState<EditorViewMode>('edit')
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop')
  const [activeSettingsBlock, setActiveSettingsBlock] = useState<EditorBlock | null>(null)
  const [isPublishing, setIsPublishing] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  // Initial load of pages + remote home_bento config + extra home blocks
  useEffect(() => {
    async function loadStudioData() {
      const [remotePages, remoteHomeBlocks, remoteHomeConfig] = await Promise.all([
        fetchAllDynamicPages(),
        fetchHomeLayout(),
        fetchHomeBentoConfig(),
      ])
      setPages(remotePages)
      if (!localStorage.getItem(LOCAL_HOME_CONFIG_KEY)) {
        setHomeConfig(remoteHomeConfig)
      }
      if (!localStorage.getItem(LOCAL_STORAGE_KEY) && remoteHomeBlocks) {
        setBlocks(remoteHomeBlocks)
      }
    }
    loadStudioData()
  }, [])

  // Auto-save active home config & extra blocks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_HOME_CONFIG_KEY, JSON.stringify(homeConfig))
    } catch {
      // ignore
    }
  }, [homeConfig])

  useEffect(() => {
    if (activePageId !== 'home_layout') return
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(blocks))
    } catch {
      // ignore
    }
  }, [activePageId, blocks])

  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(() => setNotification(null), 5000)
    return () => clearTimeout(timer)
  }, [notification])

  const activeCustomPage = pages.find((p) => p.id === activePageId) || null
  const activeBuiltinPage = BUILTIN_STUDIO_PAGES.find((p) => p.id === activePageId) || null

  const commitBlocks = (updater: (prev: EditorBlock[]) => EditorBlock[]) => {
    setBlocks((prev) => {
      const next = updater(prev)
      setHistoryPast((past) => [...past.slice(-24), prev])
      setHistoryFuture([])
      if (activePageId !== 'home_layout') {
        setPages((all) =>
          all.map((p) => (p.id === activePageId ? { ...p, blocks: next } : p)),
        )
      }
      return next
    })
  }

  const handleUndo = () => {
    if (historyPast.length === 0) return
    const previous = historyPast[historyPast.length - 1]
    setHistoryPast((past) => past.slice(0, -1))
    setHistoryFuture((future) => [blocks, ...future])
    setBlocks(previous)
  }

  const handleRedo = () => {
    if (historyFuture.length === 0) return
    const next = historyFuture[0]
    setHistoryFuture((future) => future.slice(1))
    setHistoryPast((past) => [...past, blocks])
    setBlocks(next)
  }

  const handleSelectPage = async (pageId: string) => {
    setActivePageId(pageId)
    setHistoryPast([])
    setHistoryFuture([])
    if (pageId === 'home_layout') {
      try {
        const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
        if (saved) {
          const parsed = JSON.parse(saved)
          if (Array.isArray(parsed)) {
            setBlocks(parsed)
            return
          }
        }
      } catch {
        // ignore
      }
      setBlocks([])
    } else if (pageId.startsWith('builtin_')) {
      const remoteBlocks = await fetchPageBlocks(pageId)
      setBlocks(remoteBlocks)
    } else {
      const target = pages.find((p) => p.id === pageId)
      setBlocks(target?.blocks || [])
    }
  }

  const handleCreatePage = (title: string, slug: string, showInNav: boolean) => {
    const newPage: DynamicPageDocument = {
      id: `page-${slug}-${Date.now().toString().slice(-4)}`,
      slug,
      title,
      showInNav,
      order: pages.length + 1,
      blocks: [
        createDefaultBlock('hero', 0),
        createDefaultBlock('richText', 1),
      ],
    }
    if (newPage.blocks[0].type === 'hero') {
      newPage.blocks[0].data.title = title
    }
    setPages((prev) => [...prev, newPage])
    setActivePageId(newPage.id)
    setBlocks(newPage.blocks)
    setNotification({
      type: 'success',
      message: `สร้างหน้า "${title}" (/p/${slug}) แล้ว! กด "เผยแพร่" เพื่อเปิดใช้งานจริง`,
    })
  }

  const handleTogglePageInNav = (pageId: string) => {
    setPages((prev) =>
      prev.map((p) => (p.id === pageId ? { ...p, showInNav: !p.showInNav } : p)),
    )
  }

  const handleDeletePage = async (pageId: string) => {
    try {
      await deleteDynamicPage(pageId)
    } catch {
      // page might not be published yet
    }
    setPages((prev) => prev.filter((p) => p.id !== pageId))
    if (activePageId === pageId) {
      handleSelectPage('home_layout')
    }
    setNotification({ type: 'success', message: 'ลบหน้าเว็บเรียบร้อยแล้ว' })
  }

  const handleAddBlock = (type: BlockType) => {
    const newBlock = createDefaultBlock(type, blocks.length)
    commitBlocks((prev) => [...prev, newBlock])
    setActiveSettingsBlock(newBlock)
  }

  const handleMoveUp = (index: number) => {
    if (index <= 0) return
    commitBlocks((prev) => {
      const next = [...prev]
      ;[next[index - 1], next[index]] = [next[index], next[index - 1]]
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  const handleMoveDown = (index: number) => {
    if (index >= blocks.length - 1) return
    commitBlocks((prev) => {
      const next = [...prev]
      ;[next[index + 1], next[index]] = [next[index], next[index + 1]]
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  const handleDuplicate = (blockId: string) => {
    commitBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === blockId)
      if (idx === -1) return prev
      const target = prev[idx]
      const copy: EditorBlock = {
        ...target,
        id: `block-${target.type}-${Date.now()}`,
        data: JSON.parse(JSON.stringify(target.data)),
      }
      const next = [...prev]
      next.splice(idx + 1, 0, copy)
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  const handleDelete = (blockId: string) => {
    commitBlocks((prev) => prev.filter((b) => b.id !== blockId).map((b, i) => ({ ...b, order: i })))
  }

  const handleSaveSettings = (blockId: string, updatedData: BlockDataMap[BlockType]) => {
    commitBlocks((prev) =>
      prev.map((b) => (b.id === blockId ? ({ ...b, data: updatedData } as EditorBlock) : b)),
    )
  }

  const handlePublish = async () => {
    try {
      setIsPublishing(true)
      const publisher = user?.displayName || 'ครูเภา'
      if (activePageId === 'home_layout') {
        await publishHomeBentoConfig(homeConfig, publisher)
        if (blocks.length > 0) {
          await publishHomeLayout(blocks, publisher)
        } else {
          await resetHomeLayoutToDefault().catch(() => {})
        }
        setNotification({
          type: 'success',
          message: '🚀 เผยแพร่หน้าแรก (/) ขึ้น Cloud Firestore สำเร็จแล้ว! หน้าจริงอัปเดตทันที',
        })
      } else if (activeBuiltinPage) {
        await publishPageBlocks(activeBuiltinPage.id, activeBuiltinPage.title, blocks, publisher)
        setNotification({
          type: 'success',
          message: `🚀 เผยแพร่บล็อกในหน้า "${activeBuiltinPage.title}" (${activeBuiltinPage.path}) สำเร็จแล้ว!`,
        })
      } else if (activeCustomPage) {
        await publishDynamicPage({ ...activeCustomPage, blocks }, publisher)
        setNotification({
          type: 'success',
          message: `🚀 เผยแพร่หน้า "${activeCustomPage.title}" (/p/${activeCustomPage.slug}) สำเร็จแล้ว!`,
        })
      }
    } catch (error: unknown) {
      const err = error as { message?: string }
      setNotification({
        type: 'error',
        message: `ไม่สามารถเผยแพร่ได้: ${err.message || 'กรุณาตรวจสอบว่าล็อกอินด้วยอีเมลครูเภา'}`,
      })
    } finally {
      setIsPublishing(false)
    }
  }

  const handleResetHomeToBento = async () => {
    if (!window.confirm('ต้องการรีเซ็ตหน้าแรกกลับเป็นค่าเริ่มต้น Bento Studio ใช่หรือไม่?')) return
    try {
      const defaults = getDefaultHomeBentoConfig()
      setHomeConfig(defaults)
      setBlocks([])
      localStorage.removeItem(LOCAL_HOME_CONFIG_KEY)
      localStorage.removeItem(LOCAL_STORAGE_KEY)
      await publishHomeBentoConfig(defaults, user?.displayName || 'ครูเภา')
      await resetHomeLayoutToDefault().catch(() => {})
      setNotification({
        type: 'success',
        message: 'รีเซ็ตหน้าแรกกลับเป็นดีไซน์ Bento Studio มาตรฐานเรียบร้อยแล้ว!',
      })
    } catch (error: unknown) {
      const err = error as { message?: string }
      setNotification({ type: 'error', message: err.message || 'เกิดข้อผิดพลาด' })
    }
  }

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        pageId: activePageId,
        title: activeCustomPage?.title || 'หน้าแรก',
        exportedAt: new Date().toISOString(),
        blocks,
      },
      null,
      2,
    )
    const blob = new Blob([payload], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `kdc-studio-${activeCustomPage?.slug || 'home'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportJson = (text: string) => {
    try {
      const parsed = JSON.parse(text)
      const importedBlocks = Array.isArray(parsed) ? parsed : parsed.blocks
      if (!Array.isArray(importedBlocks)) throw new Error('รูปแบบไฟล์ไม่ถูกต้อง')
      commitBlocks(() => importedBlocks)
      setNotification({ type: 'success', message: `นำเข้า ${importedBlocks.length} บล็อกเรียบร้อยแล้ว!` })
    } catch {
      setNotification({ type: 'error', message: 'ไฟล์ JSON ไม่ถูกต้อง ไม่สามารถนำเข้าได้' })
    }
  }

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) setDragOverIndex(index)
  }

  const handleDragEnd = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      commitBlocks((prev) => {
        const next = [...prev]
        const [moved] = next.splice(draggedIndex, 1)
        next.splice(dragOverIndex, 0, moved)
        return next.map((b, i) => ({ ...b, order: i }))
      })
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div className={`visual-editor-page studio-v2 mode-${viewMode}`}>
      {/* Sleek Studio Topbar */}
      <header className="studio-v2-topbar">
        <div className="studio-v2-left">
          <Link to="/" className="editor-back-link">
            ‹ กลับหน้าเว็บ
          </Link>
          <div className="studio-v2-title">
            <strong>KDC Studio</strong>
            <span>
              กำลังแก้ไข:{' '}
              {activeCustomPage
                ? `${activeCustomPage.title} (/p/${activeCustomPage.slug})`
                : activeBuiltinPage
                  ? `${activeBuiltinPage.title} (${activeBuiltinPage.path})`
                  : 'หน้าแรก (/)'}
            </span>
          </div>
        </div>

        <div className="studio-v2-center">
          <div className="studio-pill-switch">
            <button
              type="button"
              className={deviceMode === 'desktop' ? 'active' : ''}
              onClick={() => setDeviceMode('desktop')}
              title="มุมมองคอมพิวเตอร์"
            >
              🖥️ จอคอม
            </button>
            <button
              type="button"
              className={deviceMode === 'mobile' ? 'active' : ''}
              onClick={() => setDeviceMode('mobile')}
              title="มุมมองมือถือ"
            >
              📱 มือถือ
            </button>
          </div>

          <div className="studio-pill-switch">
            <button
              type="button"
              className={viewMode === 'edit' ? 'active' : ''}
              onClick={() => setViewMode('edit')}
            >
              ✏️ แก้ไข ({blocks.length})
            </button>
            <button
              type="button"
              className={viewMode === 'student' ? 'active' : ''}
              onClick={() => setViewMode('student')}
            >
              👁️ ดูตัวอย่าง
            </button>
          </div>
        </div>

        <div className="studio-v2-right">
          {activeCustomPage && (
            <Link
              to={`/p/${activeCustomPage.slug}`}
              target="_blank"
              className="studio-open-live-btn"
            >
              เปิดหน้าจริง ↗
            </Link>
          )}
          <button
            type="button"
            className="btn-publish-changes"
            onClick={handlePublish}
            disabled={isPublishing}
          >
            {isPublishing ? '⏳ กำลังเผยแพร่...' : '🚀 เผยแพร่'}
          </button>
          {user && (
            <button type="button" className="btn-editor-logout" onClick={() => logout()}>
              ออก
            </button>
          )}
        </div>
      </header>

      {notification && (
        <div className={`editor-notification-toast toast-${notification.type}`}>
          <span>{notification.message}</span>
          <button type="button" onClick={() => setNotification(null)}>✕</button>
        </div>
      )}

      {/* 2-Pane Google Sites-Style Workspace */}
      <div className="studio-v2-workspace">
        <main
          className={`studio-v2-canvas-area device-${deviceMode} ${viewMode === 'student' ? 'canvas-student' : 'canvas-edit'}${activePageId === 'home_layout' ? ' is-wysiwyg-home' : ''}`}
        >
          <div className="studio-v2-canvas-frame">
            {activePageId === 'home_layout' ? (
              <HomeBentoView
                config={homeConfig}
                isEditMode={viewMode === 'edit'}
                onEditSection={(sec) => setEditingHomeSection(sec)}
              >
                {blocks.length > 0 && (
                  <div className="bento-extra-blocks">
                    {blocks.map((block, index) => (
                      <BlockWrapper
                        key={block.id}
                        block={block}
                        index={index}
                        totalBlocks={blocks.length}
                        viewMode={viewMode}
                        onMoveUp={handleMoveUp}
                        onMoveDown={handleMoveDown}
                        onOpenSettings={(b) => setActiveSettingsBlock(b)}
                        onDuplicate={handleDuplicate}
                        onDelete={handleDelete}
                        onDragStart={handleDragStart}
                        onDragOver={handleDragOver}
                        onDragEnd={handleDragEnd}
                        isDragOver={dragOverIndex === index && draggedIndex !== index}
                      >
                        <BlockRenderer block={block} isEditMode={viewMode === 'edit'} />
                      </BlockWrapper>
                    ))}
                  </div>
                )}
              </HomeBentoView>
            ) : activeBuiltinPage ? (
              <div className="studio-builtin-preview-wrap">
                <div className="studio-builtin-live-preview" aria-label={`ตัวอย่างหน้า ${activeBuiltinPage.title}`}>
                  {activePageId === 'builtin_classrooms' && <ClassroomsPage hideExtraBlocks />}
                  {activePageId === 'builtin_lessons' && <LessonsPage hideExtraBlocks />}
                  {activePageId === 'builtin_media' && <MediaPage hideExtraBlocks />}
                  {activePageId === 'builtin_downloads' && <DownloadsPage hideExtraBlocks />}
                  {activePageId === 'builtin_about' && <AboutPage hideExtraBlocks />}
                </div>
                <div className="studio-builtin-extra-zone">
                  <div className="studio-builtin-zone-label">
                    ➕ บล็อกเนื้อหาเพิ่มเติมของหน้า "{activeBuiltinPage.title}" ({blocks.length} บล็อก) — กดแท็บ แทรก ด้านขวาเพื่อเพิ่มวิดีโอ, PDF, ภาพสไลด์ หรือข้อความลงหน้านี้ได้เลย
                  </div>
                  {blocks.map((block, index) => (
                    <BlockWrapper
                      key={block.id}
                      block={block}
                      index={index}
                      totalBlocks={blocks.length}
                      viewMode={viewMode}
                      onMoveUp={handleMoveUp}
                      onMoveDown={handleMoveDown}
                      onOpenSettings={(b) => setActiveSettingsBlock(b)}
                      onDuplicate={handleDuplicate}
                      onDelete={handleDelete}
                      onDragStart={handleDragStart}
                      onDragOver={handleDragOver}
                      onDragEnd={handleDragEnd}
                      isDragOver={dragOverIndex === index && draggedIndex !== index}
                    >
                      <BlockRenderer block={block} isEditMode={viewMode === 'edit'} />
                    </BlockWrapper>
                  ))}
                </div>
              </div>
            ) : blocks.length === 0 ? (
              <div className="editor-empty-placeholder" style={{ margin: '48px auto', maxWidth: '540px' }}>
                <span className="placeholder-icon">🎨</span>
                <h3>หน้านี้ยังว่างเปล่า</h3>
                <p>เลือกบล็อกที่ต้องการจากแถบ <strong>➕ แทรก</strong> ด้านขวาเพื่อเริ่มจัดหน้าได้เลย</p>
              </div>
            ) : (
              blocks.map((block, index) => (
                <BlockWrapper
                  key={block.id}
                  block={block}
                  index={index}
                  totalBlocks={blocks.length}
                  viewMode={viewMode}
                  onMoveUp={handleMoveUp}
                  onMoveDown={handleMoveDown}
                  onOpenSettings={(b) => setActiveSettingsBlock(b)}
                  onDuplicate={handleDuplicate}
                  onDelete={handleDelete}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnd={handleDragEnd}
                  isDragOver={dragOverIndex === index && draggedIndex !== index}
                >
                  <BlockRenderer block={block} isEditMode={viewMode === 'edit'} />
                </BlockWrapper>
              ))
            )}
          </div>
        </main>

        {viewMode === 'edit' && (
          <StudioSidebar
            activePageId={activePageId}
            pages={pages}
            onSelectPage={handleSelectPage}
            onCreatePage={handleCreatePage}
            onTogglePageInNav={handleTogglePageInNav}
            onDeletePage={handleDeletePage}
            onAddBlock={handleAddBlock}
            canUndo={historyPast.length > 0}
            canRedo={historyFuture.length > 0}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            onResetHomeToBento={handleResetHomeToBento}
          />
        )}
      </div>

      <BlockSettingsModal
        block={activeSettingsBlock}
        isOpen={Boolean(activeSettingsBlock)}
        onClose={() => setActiveSettingsBlock(null)}
        onSave={handleSaveSettings}
      />

      <HomeSectionModal
        key={editingHomeSection || 'closed'}
        section={editingHomeSection}
        config={homeConfig}
        onClose={() => setEditingHomeSection(null)}
        onSave={(nextConfig) => setHomeConfig(nextConfig)}
      />
    </div>
  )
}
