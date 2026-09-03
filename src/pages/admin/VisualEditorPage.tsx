import { useEffect, useState } from 'react'
import { BlockRenderer } from '../../components/editor/BlockRenderer'
import { BlockSettingsModal } from '../../components/editor/BlockSettingsModal'
import { BlockWrapper } from '../../components/editor/BlockWrapper'
import { EditorTopBar } from '../../components/editor/EditorTopBar'
import '../../components/editor/editor.css'
import { defaultBlocks } from '../../data/defaultBlocks'
import type {
  BlockDataMap,
  BlockType,
  EditorBlock,
  EditorViewMode,
} from '../../types/editor'

const LOCAL_STORAGE_KEY = 'kdc_editor_blocks'

export default function VisualEditorPage() {
  const [blocks, setBlocks] = useState<EditorBlock[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed
        }
      }
    } catch (e) {
      console.error('Error loading blocks from localStorage', e)
    }
    return defaultBlocks
  })

  const [viewMode, setViewMode] = useState<EditorViewMode>('edit')
  const [activeSettingsBlock, setActiveSettingsBlock] = useState<EditorBlock | null>(null)
  const [saveStatus, setSaveStatus] = useState('บันทึกอัตโนมัติแล้ว')
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  // Auto-save to localStorage whenever blocks change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(blocks))
      setSaveStatus('บันทึกอัตโนมัติแล้ว')
    } catch (e) {
      console.error('Failed to save blocks to localStorage', e)
      setSaveStatus('เกิดข้อผิดพลาดในการบันทึก')
    }
  }, [blocks])

  // Move block up
  const handleMoveUp = (index: number) => {
    if (index <= 0) return
    setBlocks((prev) => {
      const next = [...prev]
      const temp = next[index - 1]
      next[index - 1] = next[index]
      next[index] = temp
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  // Move block down
  const handleMoveDown = (index: number) => {
    if (index >= blocks.length - 1) return
    setBlocks((prev) => {
      const next = [...prev]
      const temp = next[index + 1]
      next[index + 1] = next[index]
      next[index] = temp
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  // Duplicate block
  const handleDuplicate = (blockId: string) => {
    setBlocks((prev) => {
      const index = prev.findIndex((b) => b.id === blockId)
      if (index === -1) return prev
      const target = prev[index]
      const duplicated: EditorBlock = {
        ...target,
        id: `block-${target.type}-${Date.now()}`,
        data: JSON.parse(JSON.stringify(target.data)),
      }
      const next = [...prev]
      next.splice(index + 1, 0, duplicated)
      return next.map((b, i) => ({ ...b, order: i }))
    })
  }

  // Delete block
  const handleDelete = (blockId: string) => {
    setBlocks((prev) => {
      const filtered = prev.filter((b) => b.id !== blockId)
      return filtered.map((b, i) => ({ ...b, order: i }))
    })
  }

  // Add new block
  const handleAddBlock = (type: BlockType) => {
    const newId = `block-${type}-${Date.now()}`
    let newBlock: EditorBlock

    switch (type) {
      case 'hero':
        newBlock = {
          id: newId,
          type: 'hero',
          order: blocks.length,
          data: {
            title: 'หัวข้อใหม่สำหรับห้องเรียน',
            subtitle: 'KDC KRUPAO Digital Classroom',
            description: 'เพิ่มคำอธิบายบทเรียนหรือเป้าหมายการเรียนรู้ในส่วนนี้',
            ctaText: 'เข้าสู่บทเรียน',
            ctaLink: '/lessons',
            secondaryCtaText: 'คลังดาวน์โหลด',
            secondaryCtaLink: '/downloads',
            bgTheme: 'purple',
          },
        }
        break
      case 'pdf':
        newBlock = {
          id: newId,
          type: 'pdf',
          order: blocks.length,
          data: {
            title: 'เอกสารประกอบการเรียน (PDF)',
            description: 'เอกสารสรุปเนื้อหาและใบงานจาก Google Drive',
            rawUrl: '',
            embedUrl: '',
            height: 560,
          },
        }
        break
      case 'media':
        newBlock = {
          id: newId,
          type: 'media',
          order: blocks.length,
          data: {
            title: 'วิดีโอหรือสไลด์บทเรียนใหม่',
            description: 'รับชมวิดีโอหรือศึกษาเนื้อหาผ่านสไลด์ประกอบการสอน',
            mediaType: 'auto',
            rawUrl: '',
            embedUrl: '',
            aspectRatio: '16/9',
          },
        }
        break
      case 'courseGrid':
        newBlock = {
          id: newId,
          type: 'courseGrid',
          order: blocks.length,
          data: {
            sectionTitle: 'หมวดวิชาและห้องเรียน',
            sectionSubtitle: 'เลือกระดับชั้นเพื่อเริ่มเรียนรู้',
            columns: 3,
            courses: [
              {
                id: `course-${Date.now()}-1`,
                title: 'ภาษาไทย 2',
                code: 'ท21102',
                room: 'ม.1/2',
                students: 38,
                symbol: 'ท',
                accent: 'pink',
                link: '/classrooms',
              },
              {
                id: `course-${Date.now()}-2`,
                title: 'วรรณคดีไทย',
                code: 'ท21103',
                room: 'ม.1/4',
                students: 37,
                symbol: 'ว',
                accent: 'orange',
                link: '/classrooms',
              },
            ],
          },
        }
        break
    }

    setBlocks((prev) => [...prev, newBlock])
    // Automatically open settings modal for the newly created block
    setActiveSettingsBlock(newBlock)
  }

  // Update block settings from modal
  const handleSaveSettings = (blockId: string, updatedData: BlockDataMap[BlockType]) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === blockId ? ({ ...b, data: updatedData } as EditorBlock) : b)),
    )
  }

  // Reset to default sample blocks
  const handleResetDefaults = () => {
    setBlocks(defaultBlocks)
  }

  // HTML5 Drag & Drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) {
      setDragOverIndex(index)
    }
  }

  const handleDragEnd = () => {
    if (
      draggedIndex !== null &&
      dragOverIndex !== null &&
      draggedIndex !== dragOverIndex
    ) {
      setBlocks((prev) => {
        const next = [...prev]
        const [movedItem] = next.splice(draggedIndex, 1)
        next.splice(dragOverIndex, 0, movedItem)
        return next.map((b, i) => ({ ...b, order: i }))
      })
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div className={`visual-editor-page mode-${viewMode}`}>
      <EditorTopBar
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onAddBlock={handleAddBlock}
        onResetDefaults={handleResetDefaults}
        saveStatus={saveStatus}
        totalBlocks={blocks.length}
      />

      <main className={`editor-canvas ${viewMode === 'student' ? 'canvas-student' : 'canvas-edit'}`}>
        {blocks.length === 0 ? (
          <div className="editor-empty-placeholder" style={{ margin: '60px auto', maxWidth: '600px' }}>
            <span className="placeholder-icon">🎨</span>
            <h3>หน้าเว็บยังว่างเปล่า</h3>
            <p>คลิกปุ่ม <strong>+ เพิ่มบล็อก</strong> ด้านบน เพื่อเริ่มสร้างหน้าเว็บของคุณ</p>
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
      </main>

      {/* Settings Modal */}
      <BlockSettingsModal
        block={activeSettingsBlock}
        isOpen={Boolean(activeSettingsBlock)}
        onClose={() => setActiveSettingsBlock(null)}
        onSave={handleSaveSettings}
      />
    </div>
  )
}
